/** Browser side of card billing through Polar. Prices, products and access are decided by the server. */
export type BillingPlan = 'product' | 'all';
export type BillingInterval = 'month' | 'year';
export interface SubscriptionView {
  plan: BillingPlan | null; status: 'active' | 'scheduled' | 'expired' | 'none';
  startsAt?: number; endsAt?: number; accessUntil?: string;
  billing: {provider: 'polar'; interval: BillingInterval; cancelAtPeriodEnd: boolean; renewsAt: number | null} | null;
}
export class BillingError extends Error {
  readonly code: string;
  constructor(code: string) {super(code); this.code = code;}
}

async function csrfToken(signal?: AbortSignal) {
  const response = await fetch('/api/auth/csrf', {method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: {'Content-Type': 'application/json'}, body: '{}', signal});
  const value = await response.json().catch(() => null) as {csrfToken?: unknown} | null;
  if (!response.ok || typeof value?.csrfToken !== 'string') throw new BillingError(response.status === 401 ? 'UNAUTHENTICATED' : 'NETWORK');
  return value.csrfToken;
}

/** POST to /api/v1/polar/{checkout|subscription|portal}; returns the JSON body or throws the server's error code. */
export async function billingAction(path: 'checkout' | 'subscription' | 'portal', body: Record<string, string>, signal?: AbortSignal) {
  try {
    const token = await csrfToken(signal);
    const response = await fetch(`/api/v1/polar/${path}`, {method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: {'Content-Type': 'application/json', 'x-csrf-token': token}, body: JSON.stringify(body), signal});
    const value = await response.json().catch(() => null) as {url?: unknown; error?: {code?: unknown}} | null;
    if (!response.ok) throw new BillingError(typeof value?.error?.code === 'string' ? value.error.code : 'NETWORK');
    return value ?? {};
  } catch (cause) {
    if (cause instanceof BillingError || (cause instanceof DOMException && cause.name === 'AbortError')) throw cause;
    throw new BillingError('NETWORK');
  }
}

/** Whether card checkout is open right now (flags and launch gates on the server). */
export async function readSalesStatus(signal?: AbortSignal) {
  try {
    const response = await fetch('/api/v1/polar/checkout', {credentials: 'same-origin', cache: 'no-store', signal});
    const value = await response.json().catch(() => null) as {open?: unknown} | null;
    return response.ok && value?.open === true;
  } catch {return false;}
}

/** The signed-in user's subscription from the server ledger; null while paid access is not open. */
export async function readSubscription(signal?: AbortSignal): Promise<SubscriptionView | null> {
  const response = await fetch('/api/v1/me/entitlements', {credentials: 'same-origin', cache: 'no-store', signal});
  if (!response.ok) return null;
  const value = await response.json().catch(() => null) as {subscription?: SubscriptionView} | null;
  return value?.subscription ?? null;
}
