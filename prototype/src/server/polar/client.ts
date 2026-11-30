import type {SubscriptionPlan} from '../orders/subscription.ts';

/**
 * Polar is the merchant of record (Max Tall, 30.11.2026): card payments in USD, tax, invoices,
 * renewals, plan changes with proration and refunds are Polar's. Our server only creates checkouts
 * for a signed-in user and mirrors the subscription state from signed webhooks. Plain fetch, no SDK.
 */
export type PolarServer = 'sandbox' | 'production';
export type BillingInterval = 'month' | 'year';
export const polarApiBase: Readonly<Record<PolarServer, string>> = Object.freeze({sandbox: 'https://sandbox-api.polar.sh/v1', production: 'https://api.polar.sh/v1'});
export const isBillingInterval = (value: unknown): value is BillingInterval => value === 'month' || value === 'year';
export const intervalMonths = (interval: BillingInterval) => interval === 'year' ? 12 : 1;

export class PolarError extends Error {
  readonly code: 'POLAR_NOT_FOUND' | 'POLAR_UNAUTHORIZED' | 'POLAR_REJECTED' | 'POLAR_RATE_LIMITED' | 'POLAR_UNAVAILABLE';
  readonly status: number;
  constructor(code: PolarError['code'], status = 0) {super(code); this.code = code; this.status = status;}
}

/** A sellable Polar product: our level from `metadata.tier`, the billing interval and its fixed price. */
export interface PolarProduct {id: string; tier: SubscriptionPlan; interval: BillingInterval; priceMinor: number | null; currency: string | null}

type Json = Record<string, unknown>;
const object = (value: unknown): Json | null => value && typeof value === 'object' && !Array.isArray(value) ? value as Json : null;

export function parsePolarProduct(value: unknown): PolarProduct[] {
  const item = object(value), metadata = object(item?.metadata);
  if (!item || typeof item.id !== 'string' || item.is_archived === true) return [];
  const tier = metadata?.tier, interval = item.recurring_interval;
  if ((tier !== 'product' && tier !== 'all') || !isBillingInterval(interval)) return [];
  const prices = Array.isArray(item.prices) ? item.prices.map(object).filter((price): price is Json => price !== null && price.is_archived !== true) : [];
  const fixed = prices.find(price => price.amount_type === 'fixed' && Number.isSafeInteger(price.price_amount));
  return [{id: item.id, tier, interval, priceMinor: fixed ? Number(fixed.price_amount) : null, currency: fixed && typeof fixed.price_currency === 'string' ? fixed.price_currency.toLowerCase() : null}];
}

export function createPolarClient(options: {server: PolarServer; token: string; fetch?: typeof fetch}) {
  const base = polarApiBase[options.server], call = options.fetch ?? fetch;
  async function request(method: 'GET' | 'POST' | 'PATCH', path: string, body?: Json): Promise<Json> {
    const response = await call(`${base}${path}`, {method, redirect: 'manual', headers: {Authorization: `Bearer ${options.token}`, Accept: 'application/json', ...(body ? {'Content-Type': 'application/json'} : {})}, body: body ? JSON.stringify(body) : undefined});
    const text = await response.text();
    if (!response.ok) {
      const status = response.status;
      throw new PolarError(status === 404 ? 'POLAR_NOT_FOUND' : status === 401 || status === 403 ? 'POLAR_UNAUTHORIZED' : status === 409 || status === 422 || status === 400 ? 'POLAR_REJECTED' : status === 429 ? 'POLAR_RATE_LIMITED' : 'POLAR_UNAVAILABLE', status);
    }
    try {return object(text ? JSON.parse(text) : {}) ?? {};} catch {throw new PolarError('POLAR_UNAVAILABLE', response.status);}
  }
  return {
    /** Active products of the organization the token belongs to (archived ones are skipped). */
    async products(): Promise<PolarProduct[]> {
      const found: PolarProduct[] = [];
      for (let page = 1; page <= 5; page++) {
        const data = await request('GET', `/products/?limit=100&page=${page}`);
        for (const item of Array.isArray(data.items) ? data.items : []) found.push(...parsePolarProduct(item));
        if (page >= Number(object(data.pagination)?.max_page ?? 1)) break;
      }
      return found;
    },
    async createCheckout(input: {productId: string; externalCustomerId: string; email: string | null; successUrl: string; metadata: Record<string, string>}) {
      const data = await request('POST', '/checkouts/', {products: [input.productId], external_customer_id: input.externalCustomerId, ...(input.email ? {customer_email: input.email} : {}), success_url: input.successUrl, metadata: input.metadata});
      if (typeof data.url !== 'string' || !data.url.startsWith('https://')) throw new PolarError('POLAR_UNAVAILABLE');
      return {id: String(data.id ?? ''), url: data.url};
    },
    /** Polar recalculates the rest of the paid period and invoices the difference right away. */
    async changeProduct(subscriptionId: string, productId: string) {
      await request('PATCH', `/subscriptions/${encodeURIComponent(subscriptionId)}`, {product_id: productId, proration_behavior: 'invoice'});
    },
    /** A pre-authenticated link to Polar's customer portal: invoices, card, cancellation. */
    async customerPortal(externalCustomerId: string, returnUrl: string) {
      const data = await request('POST', '/customer-sessions/', {external_customer_id: externalCustomerId, return_url: returnUrl});
      if (typeof data.customer_portal_url !== 'string' || !data.customer_portal_url.startsWith('https://')) throw new PolarError('POLAR_UNAVAILABLE');
      return data.customer_portal_url;
    },
  };
}
export type PolarClient = ReturnType<typeof createPolarClient>;

const encoder = new TextEncoder();
const fromBase64 = (value: string) => Uint8Array.from(atob(value), character => character.charCodeAt(0));
function toBase64(bytes: Uint8Array) {let text = ''; for (const byte of bytes) text += String.fromCharCode(byte); return btoa(text);}
function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}
/**
 * Keys derived from one endpoint secret: the Standard Webhooks key (`whsec_` + base64, endpoints made
 * since 08.09.2026) and Polar's earlier scheme (the UTF-8 bytes of the whole string). Both come from
 * the same secret, so accepting either does not weaken the check.
 */
function signingKeys(secret: string) {
  const keys = [encoder.encode(secret)];
  if (secret.startsWith('whsec_')) {try {keys.unshift(fromBase64(secret.slice(6)));} catch {/* not base64: legacy key only */}}
  return keys;
}

/** Standard Webhooks check: `{id}.{timestamp}.{raw body}`, HMAC-SHA256, at most 5 minutes off. */
export async function verifyPolarWebhook(input: {id: string | null; timestamp: string | null; signature: string | null; body: string; secret: string; now: number}) {
  const {id, timestamp, signature, body, secret, now} = input;
  if (!secret || !id || !timestamp || !signature || id.length > 256 || signature.length > 4096 || !/^[0-9]{1,12}$/.test(timestamp) || Math.abs(now - Number(timestamp)) > 300) return false;
  const provided = signature.split(' ').map(part => part.split(',')).filter(([version, value]) => version === 'v1' && value).map(([, value]) => value);
  if (!provided.length) return false;
  const content = encoder.encode(`${id}.${timestamp}.${body}`);
  for (const key of signingKeys(secret)) {
    const hmac = await crypto.subtle.importKey('raw', key, {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
    const expected = toBase64(new Uint8Array(await crypto.subtle.sign('HMAC', hmac, content)));
    if (provided.some(candidate => sameText(candidate, expected))) return true;
  }
  return false;
}
