import type {D1DatabaseLike,D1StatementLike} from '../payments/ton/store.ts';
import {isSubscriptionPlan,type AccessPeriod,type SubscriptionPlan} from '../orders/subscription.ts';
import {intervalMonths,isBillingInterval,PolarError,verifyPolarWebhook,type BillingInterval,type PolarClient,type PolarProduct} from './client.ts';

type Json = Record<string, unknown>;
type Row = Record<string, unknown>;
const object = (value: unknown): Json | null => value && typeof value === 'object' && !Array.isArray(value) ? value as Json : null;
const text = (value: unknown, max = 256) => typeof value === 'string' && value.length > 0 && value.length <= max ? value : null;
const amount = (value: unknown) => Number.isSafeInteger(value) && Number(value) >= 0 ? Number(value) : null;
const seconds = (value: unknown) => {if (typeof value !== 'string' || !value) return null; const ms = Date.parse(value); return Number.isFinite(ms) ? Math.floor(ms / 1000) : null;};

/** A renewal charge and its webhook can land shortly after the period boundary; access waits this long. */
export const renewalGraceSeconds = 3 * 3600;
const grantingStatuses = new Set(['active', 'trialing', 'past_due']);

/**
 * A mirrored Polar subscription as an access period for the delivery code. Access lasts while Polar
 * keeps the subscription active (also during payment retries), until the paid period ends after a
 * cancellation, and stops at revocation (`ended_at`). Polar is the only access source.
 */
function toPeriod(row: Row): AccessPeriod {
  const tier = isSubscriptionPlan(row.tier) ? row.tier : null, interval: BillingInterval = row.interval === 'year' ? 'year' : 'month';
  const start = row.current_period_start == null ? null : Number(row.current_period_start), periodEnd = row.current_period_end == null ? null : Number(row.current_period_end);
  const cancels = Number(row.cancel_at_period_end) === 1;
  const end = periodEnd === null ? null : cancels ? (row.ends_at == null ? periodEnd : Number(row.ends_at)) : periodEnd + renewalGraceSeconds;
  const grants = tier !== null && start !== null && end !== null && end > start && row.ended_at == null && grantingStatuses.has(String(row.status));
  return {orderId: String(row.id), plan: tier ?? 'product', kind: 'term', months: intervalMonths(interval), startsAt: start ?? 0, endsAt: end !== null && start !== null && end > start ? end : (start ?? 0) + 1, status: grants ? 'active' : 'revoked', paidMinor: 0};
}

export function createPolarStore(db: D1DatabaseLike) {
  const statement = (sql: string, ...values: unknown[]) => db.prepare(sql).bind(...values);
  const rows = async (userId: string) => (await statement('SELECT * FROM polar_subscriptions WHERE user_id=? ORDER BY current_period_end DESC,id', userId).all<Row>()).results;
  /** The subscription that grants access at `now`, if any. */
  const current = async (userId: string, now: number) => {
    for (const row of await rows(userId)) {
      const period = toPeriod(row);
      if (period.status === 'active' && period.startsAt <= now && now < period.endsAt && isSubscriptionPlan(row.tier) && isBillingInterval(row.interval)) return {id: String(row.id), tier: row.tier as SubscriptionPlan, interval: row.interval as BillingInterval, cancelAtPeriodEnd: Number(row.cancel_at_period_end) === 1, periodEnd: Number(row.current_period_end)};
    }
    return null;
  };
  return {
    async processed(eventId: string) {return Boolean(await statement('SELECT 1 AS seen FROM polar_webhook_events WHERE id=?', eventId).first());},
    /** One D1 batch: the mirrored object and the delivery record, so a failed write is retried whole by Polar. */
    async apply(event: {id: string; type: string; data: Json; at: number}, now: number) {
      const {data} = event, id = text(data.id), statements: D1StatementLike[] = [];
      const customer = object(data.customer), externalId = text(customer?.external_id, 128) ?? text(data.external_customer_id, 128);
      const modified = seconds(data.modified_at) ?? seconds(data.created_at) ?? event.at;
      if (id && event.type.startsWith('subscription.')) {
        const product = object(data.product), tier = object(product?.metadata)?.tier;
        const interval = isBillingInterval(data.recurring_interval) ? data.recurring_interval : isBillingInterval(product?.recurring_interval) ? product?.recurring_interval as BillingInterval : null;
        statements.push(statement(`INSERT INTO polar_subscriptions(id,user_id,customer_id,product_id,tier,interval,status,current_period_start,current_period_end,cancel_at_period_end,ends_at,ended_at,modified_at,updated_at)
          VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET user_id=coalesce(excluded.user_id,polar_subscriptions.user_id),customer_id=excluded.customer_id,product_id=excluded.product_id,tier=excluded.tier,interval=excluded.interval,status=excluded.status,
          current_period_start=excluded.current_period_start,current_period_end=excluded.current_period_end,cancel_at_period_end=excluded.cancel_at_period_end,ends_at=excluded.ends_at,ended_at=excluded.ended_at,modified_at=excluded.modified_at,updated_at=excluded.updated_at
          WHERE excluded.modified_at>=polar_subscriptions.modified_at`,
          id, externalId, text(data.customer_id) ?? text(customer?.id), text(data.product_id) ?? text(product?.id), isSubscriptionPlan(tier) ? tier : null, interval, text(data.status, 32) ?? 'unknown',
          seconds(data.current_period_start), seconds(data.current_period_end), data.cancel_at_period_end === true ? 1 : 0, seconds(data.ends_at), seconds(data.ended_at), modified, now));
      } else if (id && event.type.startsWith('order.')) {
        statements.push(statement(`INSERT INTO polar_orders(id,user_id,subscription_id,product_id,status,billing_reason,amount_minor,refunded_minor,currency,created_at,modified_at,updated_at)
          VALUES(?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET user_id=coalesce(excluded.user_id,polar_orders.user_id),status=excluded.status,billing_reason=excluded.billing_reason,amount_minor=excluded.amount_minor,
          refunded_minor=max(excluded.refunded_minor,polar_orders.refunded_minor),currency=excluded.currency,modified_at=excluded.modified_at,updated_at=excluded.updated_at WHERE excluded.modified_at>=polar_orders.modified_at`,
          id, externalId, text(data.subscription_id), text(data.product_id), text(data.status, 32) ?? 'unknown', text(data.billing_reason, 64), amount(data.total_amount) ?? amount(data.amount), amount(data.refunded_amount) ?? 0,
          text(data.currency, 8)?.toLowerCase() ?? null, seconds(data.created_at), modified, now));
      } else if (id && event.type.startsWith('refund.')) {
        statements.push(statement(`INSERT INTO polar_refunds(id,order_id,subscription_id,status,reason,amount_minor,currency,created_at,modified_at,updated_at)
          VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,reason=excluded.reason,amount_minor=excluded.amount_minor,modified_at=excluded.modified_at,updated_at=excluded.updated_at WHERE excluded.modified_at>=polar_refunds.modified_at`,
          id, text(data.order_id), text(data.subscription_id), text(data.status, 32) ?? 'unknown', text(data.reason, 64), amount(data.amount), text(data.currency, 8)?.toLowerCase() ?? null, seconds(data.created_at), modified, now));
      }
      statements.push(statement('INSERT INTO polar_webhook_events(id,type,object_id,received_at) VALUES(?,?,?,?) ON CONFLICT DO NOTHING', event.id, event.type.slice(0, 64), id, now));
      const result = await db.batch(statements);
      if (result.length !== statements.length || result.some(item => !item.success)) throw new Error('POLAR_STORE_FAILED');
    },
    async accessPeriods(userId: string): Promise<AccessPeriod[]> {return (await rows(userId)).map(toPeriod).sort((a, b) => a.startsAt - b.startsAt);},
    async payments(userId: string) {
      const result = await statement('SELECT id,subscription_id,status,billing_reason,amount_minor,refunded_minor,currency,created_at FROM polar_orders WHERE user_id=? ORDER BY created_at DESC,id', userId).all<Row>();
      return result.results.map(row => ({orderId: String(row.id), subscriptionId: row.subscription_id == null ? null : String(row.subscription_id), status: String(row.status), billingReason: row.billing_reason == null ? null : String(row.billing_reason), amountMinor: row.amount_minor == null ? null : Number(row.amount_minor), refundedMinor: Number(row.refunded_minor), currency: row.currency == null ? null : String(row.currency), createdAt: row.created_at == null ? null : Number(row.created_at)}));
    },
    /** Billing facts for the cabinet: provider, interval, and whether and when Polar renews it. */
    async details(userId: string, now: number) {
      const live = await current(userId, now);
      return live ? {provider: 'polar' as const, interval: live.interval, cancelAtPeriodEnd: live.cancelAtPeriodEnd, renewsAt: live.cancelAtPeriodEnd ? null : live.periodEnd} : null;
    },
    current,
  };
}
export type PolarStore = ReturnType<typeof createPolarStore>;

const headers = {'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer'};
const json = (value: unknown, status = 200) => Response.json(value, {status, headers});
const fail = (code: string, status: number) => json({error: {code, retryable: status === 429 || status >= 500}}, status);
class Failure extends Error {readonly status: number; constructor(code: string, status: number) {super(code); this.status = status;}}

async function readBody(request: Request, limit: number) {
  if (Number(request.headers.get('content-length') ?? 0) > limit || !request.body) return null;
  const reader = request.body.getReader(), chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {const next = await reader.read(); if (next.done) break; size += next.value.byteLength; if (size > limit) {await reader.cancel(); return null;} chunks.push(next.value);}
  } finally {reader.releaseLock();}
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) {bytes.set(chunk, offset); offset += chunk.byteLength;}
  try {return new TextDecoder('utf-8', {fatal: true}).decode(bytes);} catch {return null;}
}
async function readJson(request: Request, allowed: readonly string[]) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') throw new Failure('INVALID_INPUT', 400);
  const body = await readBody(request, 1024);
  let value: unknown; try {value = JSON.parse(body ?? '');} catch {throw new Failure('INVALID_INPUT', 400);}
  const input = object(value);
  if (!input || Object.keys(input).some(key => !allowed.includes(key))) throw new Failure('INVALID_INPUT', 400);
  return input;
}
const locale = (value: unknown) => value === 'ru' || value === 'vi' ? value : 'en';

export interface PolarBillingDependencies {
  mainOrigin: string;
  store: PolarStore;
  /** Null when no Polar access token is configured. */
  polar: PolarClient | null;
  /** Flags plus launch gates (in production also approved terms and a deliverable release). */
  salesOpen: () => Promise<boolean>;
  /** Approved price in USD cents for a level and a term in months; null when that term is not sold. */
  price: (plan: SubscriptionPlan, months: number) => number | null;
  /** Products of the organization; cached by the host. */
  products: () => Promise<PolarProduct[]>;
  authenticate(request: Request): Promise<{userId: string; email: string | null} | null>;
  verifyCsrf(request: Request): Promise<boolean>;
  rateLimit(request: Request, userId: string, action: 'billing-checkout' | 'billing-change' | 'billing-portal'): Promise<boolean>;
  now?: () => number;
}

/** Signed-in, same-origin, CSRF-checked billing actions. Prices, products and access are decided here, never by the client. */
export function createPolarBillingHandlers(deps: PolarBillingDependencies) {
  const origin = new URL(deps.mainOrigin);
  if (origin.protocol !== 'https:' || origin.origin !== deps.mainOrigin) throw new Error('EXACT_HTTPS_ORIGIN_REQUIRED');
  const now = deps.now ?? (() => Math.floor(Date.now() / 1000));
  async function run(request: Request, action: 'billing-checkout' | 'billing-change' | 'billing-portal', work: (session: {userId: string; email: string | null}) => Promise<Response>) {
    if (request.method !== 'POST') return fail('METHOD_NOT_ALLOWED', 405);
    try {
      if (request.headers.get('origin') !== deps.mainOrigin) return fail('INVALID_ORIGIN', 403);
      const session = await deps.authenticate(request);
      if (!session) return fail('UNAUTHENTICATED', 401);
      if (!await deps.verifyCsrf(request)) return fail('INVALID_CSRF', 403);
      if (!await deps.rateLimit(request, session.userId, action)) return fail('RATE_LIMITED', 429);
      return await work(session);
    } catch (cause) {
      if (cause instanceof Failure) return fail(cause.message, cause.status);
      if (cause instanceof PolarError) return cause.code === 'POLAR_REJECTED' ? fail('PAYMENT_PROVIDER_REJECTED', 409) : fail('PAYMENT_PROVIDER_UNAVAILABLE', 502);
      return fail('TEMPORARILY_UNAVAILABLE', 503);
    }
  }
  /** Exactly one active product for the level and term, priced as approved, in USD; otherwise sales stay closed. */
  async function product(plan: SubscriptionPlan, interval: BillingInterval) {
    const expected = deps.price(plan, intervalMonths(interval));
    if (expected === null) throw new Failure('TERM_UNAVAILABLE', 409);
    const matches = (await deps.products()).filter(item => item.tier === plan && item.interval === interval);
    if (matches.length !== 1) throw new Failure('PRODUCT_UNAVAILABLE', 503);
    if (matches[0].priceMinor !== expected || matches[0].currency !== 'usd') throw new Failure('PRICE_MISMATCH', 503);
    return matches[0];
  }
  async function choice(request: Request) {
    const input = await readJson(request, ['plan', 'interval', 'locale']);
    if (!isSubscriptionPlan(input.plan) || !isBillingInterval(input.interval) || (input.locale !== undefined && !['en', 'ru', 'vi'].includes(String(input.locale)))) throw new Failure('INVALID_INPUT', 400);
    return {plan: input.plan, interval: input.interval, locale: locale(input.locale)};
  }
  return {
    /** POST {plan, interval, locale?} → {url} of a Polar checkout for this user (201). */
    checkout: (request: Request) => run(request, 'billing-checkout', async session => {
      if (!deps.polar || !await deps.salesOpen()) return fail('COMMERCE_DISABLED', 503);
      const input = await choice(request);
      // One subscription per account: changes go through the plan change, so nobody pays twice.
      if (await deps.store.current(session.userId, now())) return fail('SUBSCRIPTION_EXISTS', 409);
      const item = await product(input.plan, input.interval);
      const checkout = await deps.polar.createCheckout({productId: item.id, externalCustomerId: session.userId, email: session.email, successUrl: `${deps.mainOrigin}/${input.locale}/account?checkout_id={CHECKOUT_ID}`, metadata: {tallshift_user_id: session.userId, tier: input.plan, interval: input.interval}});
      return json({url: checkout.url}, 201);
    }),
    /** POST {plan, interval}: only up (Product → «Всё», month → year); Polar recalculates and invoices the difference (202). */
    changePlan: (request: Request) => run(request, 'billing-change', async session => {
      if (!deps.polar || !await deps.salesOpen()) return fail('COMMERCE_DISABLED', 503);
      const input = await choice(request), live = await deps.store.current(session.userId, now());
      if (!live) return fail('NO_SUBSCRIPTION', 404);
      const level = {product: 0, all: 1}, term = {month: 0, year: 1};
      const up = level[input.plan] > level[live.tier] || term[input.interval] > term[live.interval];
      if (!up || level[input.plan] < level[live.tier] || term[input.interval] < term[live.interval]) return fail('PLAN_CHANGE_UNAVAILABLE', 409);
      await deps.polar.changeProduct(live.id, (await product(input.plan, input.interval)).id);
      return json({status: 'pending'}, 202);
    }),
    /** POST {locale?} → {url} of Polar's customer portal (invoices, card, cancellation). Works while new sales are stopped. */
    portal: (request: Request) => run(request, 'billing-portal', async session => {
      if (!deps.polar) return fail('COMMERCE_DISABLED', 503);
      const input = await readJson(request, ['locale']);
      try {return json({url: await deps.polar.customerPortal(session.userId, `${deps.mainOrigin}/${locale(input.locale)}/account`)}, 201);}
      catch (cause) {if (cause instanceof PolarError && (cause.code === 'POLAR_NOT_FOUND' || cause.code === 'POLAR_REJECTED')) return fail('NO_BILLING_ACCOUNT', 404); throw cause;}
    }),
  };
}

/** Polar webhook: signature first, then one idempotent write per delivery. Never logs payloads or secrets. */
export function createPolarWebhookHandler(deps: {store: PolarStore; secret: string | undefined; now?: () => number}) {
  const now = deps.now ?? (() => Math.floor(Date.now() / 1000));
  return async (request: Request) => {
    if (request.method !== 'POST') return fail('METHOD_NOT_ALLOWED', 405);
    if (!deps.secret) return fail('COMMERCE_DISABLED', 503);
    const body = await readBody(request, 1024 * 1024);
    if (body === null) return fail('INVALID_INPUT', 400);
    const id = request.headers.get('webhook-id'), timestamp = request.headers.get('webhook-timestamp');
    if (!await verifyPolarWebhook({id, timestamp, signature: request.headers.get('webhook-signature'), body, secret: deps.secret, now: now()})) return fail('INVALID_SIGNATURE', 403);
    let envelope: Json | null;
    try {envelope = object(JSON.parse(body));} catch {return fail('INVALID_INPUT', 400);}
    const type = text(envelope?.type, 64), data = object(envelope?.data);
    if (!type || !data) return fail('INVALID_INPUT', 400);
    try {
      if (await deps.store.processed(id!)) return json({received: true, duplicate: true}, 202);
      await deps.store.apply({id: id!, type, data, at: seconds(envelope?.timestamp) ?? Number(timestamp)}, now());
      return json({received: true}, 202);
    } catch {return fail('TEMPORARILY_UNAVAILABLE', 500);}
  };
}
