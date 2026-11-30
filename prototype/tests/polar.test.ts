import test from 'node:test';
import assert from 'node:assert/strict';
import type {D1Database} from '@cloudflare/workers-types';
import {createCommerceFixture,memoryBucket} from './helpers/commerce-fixture.ts';
import {createPolarClient,parsePolarProduct,verifyPolarWebhook} from '../src/server/polar/client.ts';
import {createPolarStore,createPolarWebhookHandler,renewalGraceSeconds} from '../src/server/polar/billing.ts';
import {currentAccess} from '../src/server/orders/subscription.ts';
import {createCommerceHost} from '../src/server/orders/host.ts';
import {commerceRoutes} from '../src/server/orders/routes.ts';
import {commerceLaunchDecisions,subscriptionPrice} from '../src/server/orders/launch.ts';
import {createR2ArtifactStore} from '../src/server/delivery/storage.ts';
import {issueCsrf} from '../src/server/auth/security.ts';
import {sessionCookie} from '../src/server/auth/engine.ts';
import {sha256} from '../src/server/auth/policy.ts';
import type {TallshiftCloudflareEnv} from '../src/server/cloudflare/env.ts';

const origin = 'https://tallshift.test', authSecret = 'test-only-secret-at-least-32-characters';
const key = new Uint8Array(32).fill(7), secret = 'whsec_' + Buffer.from(key).toString('base64');
const iso = (s: number) => new Date(s * 1000).toISOString();
const month = 30 * 86400;
async function sign(id: string, at: number, body: string, signingKey: Uint8Array = key) {
  const hmac = await crypto.subtle.importKey('raw', signingKey, {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  return 'v1,' + Buffer.from(await crypto.subtle.sign('HMAC', hmac, new TextEncoder().encode(`${id}.${at}.${body}`))).toString('base64');
}
const subscription = (overrides: Record<string, unknown> = {}) => ({id: 'sub_1', status: 'active', current_period_start: iso(1000), current_period_end: iso(1000 + month), cancel_at_period_end: false, ends_at: null, ended_at: null, recurring_interval: 'month', product_id: 'prod_pm', product: {id: 'prod_pm', metadata: {tier: 'product'}, recurring_interval: 'month'}, customer: {id: 'cus_1', external_id: 'buyer'}, modified_at: iso(1001), ...overrides});
const product = (id: string, tier: string, interval: string, amount: number) => ({id, metadata: {tier}, recurring_interval: interval, is_archived: false, prices: [{amount_type: 'fixed', price_amount: amount, price_currency: 'usd'}]});
const catalog = [product('prod_pm', 'product', 'month', 1600), product('prod_py', 'product', 'year', 16000), product('prod_am', 'all', 'month', 3900), product('prod_ay', 'all', 'year', 39000)];

function fakePolar(products: unknown[] = catalog) {
  const calls: {method: string; url: string; body: Record<string, unknown> | null}[] = [];
  const client = createPolarClient({server: 'sandbox', token: 'polar_oat_test', fetch: (async (url: string, init?: RequestInit) => {
    const body = init?.body ? JSON.parse(String(init.body)) : null;
    calls.push({method: init?.method ?? 'GET', url: String(url), body});
    if (String(url).includes('/products/')) return Response.json({items: products, pagination: {max_page: 1}});
    if (String(url).endsWith('/checkouts/')) return Response.json({id: 'chk_1', url: 'https://sandbox.polar.sh/checkout/chk_1'}, {status: 201});
    if (String(url).includes('/subscriptions/')) return Response.json({id: 'sub_1'});
    if (String(url).endsWith('/customer-sessions/')) return body?.external_customer_id === 'buyer' ? Response.json({customer_portal_url: 'https://sandbox.polar.sh/tallshift/portal?token=x'}, {status: 201}) : new Response('{}', {status: 404});
    return new Response('{}', {status: 500});
  }) as typeof fetch});
  return {client, calls};
}

test('Polar products are matched by metadata tier, billing interval and a fixed USD price', () => {
  assert.deepEqual(parsePolarProduct(catalog[3]), [{id: 'prod_ay', tier: 'all', interval: 'year', priceMinor: 39000, currency: 'usd'}]);
  for (const bad of [{...catalog[0], is_archived: true}, {...catalog[0], metadata: {}}, {...catalog[0], recurring_interval: 'week'}, null]) assert.deepEqual(parsePolarProduct(bad), []);
});

test('webhook signatures follow Standard Webhooks: both secret schemes, 5-minute window, exact body', async () => {
  const body = '{"type":"x","data":{}}', check = (signature: string, overrides: Partial<{body: string; secret: string; now: number}> = {}) => verifyPolarWebhook({id: 'msg_1', timestamp: '1000', signature, body: overrides.body ?? body, secret: overrides.secret ?? secret, now: overrides.now ?? 1100});
  const good = await sign('msg_1', 1000, body);
  assert.equal(await check(good), true);
  assert.equal(await check(`v1,AAAA ${good}`), true, 'any listed signature may match');
  assert.equal(await check(await sign('msg_1', 1000, body, new TextEncoder().encode(secret))), true, 'legacy Polar scheme: UTF-8 of the whole secret');
  assert.equal(await check(good, {secret: 'whsec_' + Buffer.from(new Uint8Array(32).fill(8)).toString('base64')}), false);
  assert.equal(await check(good, {body: body + ' '}), false);
  assert.equal(await check(good, {now: 1400}), false);
  assert.equal(await check('v2,' + good.slice(3)), false);
});

test('signed webhooks mirror the subscription idempotently; access follows Polar state', async () => {
  const f = createCommerceFixture();
  try {
    const store = createPolarStore(f.db), handler = createPolarWebhookHandler({store, secret, now: () => 1100});
    const deliver = async (type: string, data: unknown, id: string = crypto.randomUUID()) => {const body = JSON.stringify({type, timestamp: iso(1100), data}); return handler(new Request(`${origin}/api/v1/polar/webhook`, {method: 'POST', headers: {'webhook-id': id, 'webhook-timestamp': '1100', 'webhook-signature': await sign(id, 1100, body), 'content-type': 'application/json'}, body}));};
    const access = async (at: number) => currentAccess(await store.accessPeriods('buyer'), at);
    assert.equal((await deliver('subscription.active', subscription(), 'evt-1')).status, 202);
    assert.deepEqual(await access(2000), {plan: 'product', startsAt: 1000, endsAt: 1000 + month + renewalGraceSeconds});
    assert.deepEqual(await (await deliver('subscription.active', subscription(), 'evt-1')).json(), {received: true, duplicate: true});
    assert.equal(f.count('polar_webhook_events'), 1);
    const forged = await handler(new Request(`${origin}/api/v1/polar/webhook`, {method: 'POST', headers: {'webhook-id': 'x', 'webhook-timestamp': '1100', 'webhook-signature': 'v1,AAAA'}, body: '{}'}));
    assert.equal(forged.status, 403);
    assert.equal((await createPolarWebhookHandler({store, secret: undefined})(new Request(origin, {method: 'POST', body: '{}'}))).status, 503);
    // An older delivery never rolls the state back; a newer one switches the level.
    await deliver('subscription.updated', subscription({product: {id: 'prod_am', metadata: {tier: 'all'}}, modified_at: iso(900)}));
    assert.equal((await access(2000))?.plan, 'product');
    await deliver('subscription.updated', subscription({product_id: 'prod_am', product: {id: 'prod_am', metadata: {tier: 'all'}}, modified_at: iso(1050)}));
    assert.equal((await access(2000))?.plan, 'all');
    // Canceled at period end: access until exactly that end; revoked: none.
    await deliver('subscription.canceled', subscription({product: {id: 'prod_am', metadata: {tier: 'all'}}, cancel_at_period_end: true, ends_at: iso(1000 + month), modified_at: iso(1060)}));
    assert.equal((await access(2000))?.endsAt, 1000 + month);
    assert.deepEqual(await store.details('buyer', 2000), {provider: 'polar', interval: 'month', cancelAtPeriodEnd: true, renewsAt: null});
    await deliver('subscription.revoked', subscription({status: 'canceled', product: {id: 'prod_am', metadata: {tier: 'all'}}, ended_at: iso(1070), modified_at: iso(1070)}));
    assert.equal(await access(2000), null);
    // Orders, refunds and unknown events are recorded, never fail the delivery.
    await deliver('order.paid', {id: 'ord_1', status: 'paid', billing_reason: 'subscription_create', subscription_id: 'sub_1', total_amount: 1600, currency: 'USD', customer: {external_id: 'buyer'}, created_at: iso(1000), modified_at: iso(1000)});
    await deliver('refund.created', {id: 'ref_1', order_id: 'ord_1', status: 'succeeded', amount: 1600, currency: 'usd', created_at: iso(1080)});
    assert.equal((await deliver('customer.updated', {id: 'cus_1'})).status, 202);
    assert.deepEqual((await store.payments('buyer')).map(payment => [payment.orderId, payment.amountMinor, payment.currency]), [['ord_1', 1600, 'usd']]);
    assert.equal(f.count('polar_refunds'), 1);
    assert.throws(() => f.sqlite.prepare('DELETE FROM polar_subscriptions').run(), /ledger row/);
  } finally {f.sqlite.close();}
});

test('checkout, plan change and portal go through Polar for the signed-in user only; delivery follows the subscription', async () => {
  const f = createCommerceFixture({items: ['S004', 'S005', 'S006', 'C003', 'C004', 'E002', 'S012']});
  try {
    const raw = 'test-session-token-with-enough-entropy', at = Date.now();
    f.sqlite.prepare('INSERT INTO auth_session VALUES(?,?,?,?,?,?,?,?,?)').run('session-1', await sha256(raw), 'buyer', at + 86_400_000, at, at, null, null, 0);
    const csrf = (await issueCsrf(new Request(origin, {method: 'POST', headers: {origin, cookie: `${sessionCookie}=${raw}`}}), origin, authSecret))!;
    const cookie = `${sessionCookie}=${raw}; ${csrf.cookie.split(';')[0]}`;
    const post = (path: string, body: unknown) => new Request(origin + path, {method: 'POST', headers: {origin, cookie, 'content-type': 'application/json', 'x-csrf-token': csrf.csrfToken}, body: JSON.stringify(body)});
    const clock = {now: 2000};
    const env: TallshiftCloudflareEnv = {DB: f.db as unknown as D1Database, APP_URL: origin, AUTH_ENABLED: 'true', AUTH_SECRET: authSecret, COMMERCE_ENABLED: 'true', POLAR_PAYMENTS_ENABLED: 'true', COMMERCE_DELIVERY_ENABLED: 'true'};
    const deps = {readiness: async () => ({deliveryReady: true, sellerTermsReady: false, termsRevision: ''}), tax: async () => ({amountMinor: 0, revision: 'none'}), price: (plan: 'product' | 'all', months: number) => subscriptionPrice(commerceLaunchDecisions.prices, plan, months), exchangeRate: async () => {throw new Error('no crypto');}};
    const polar = fakePolar();
    const host = (overrides: Partial<TallshiftCloudflareEnv> = {}, client = polar.client) => createCommerceHost({...env, ...overrides}, deps, {polarClient: client, releases: f.releases, storage: createR2ArtifactStore(memoryBucket(f.objects).bucket), now: () => clock.now});
    const checkout = await host().polar.checkout(post('/api/v1/polar/checkout', {plan: 'product', interval: 'month', locale: 'ru'}));
    assert.equal(checkout.status, 201); assert.equal((await checkout.json()).url, 'https://sandbox.polar.sh/checkout/chk_1');
    assert.deepEqual(polar.calls.at(-1), {method: 'POST', url: 'https://sandbox-api.polar.sh/v1/checkouts/', body: {products: ['prod_pm'], external_customer_id: 'buyer', customer_email: 'buyer@example.com', success_url: 'https://tallshift.test/ru/account?checkout_id={CHECKOUT_ID}', metadata: {tallshift_user_id: 'buyer', tier: 'product', interval: 'month'}}});
    for (const body of [{plan: 'bundle', interval: 'month'}, {plan: 'product', interval: 'week'}, {plan: 'product', interval: 'month', priceMinor: 1}]) assert.equal((await host().polar.checkout(post('/api/v1/polar/checkout', body))).status, 400);
    const status = async (response: Response) => [response.status, (await response.json()).error?.code];
    assert.deepEqual(await status(await host({POLAR_PAYMENTS_ENABLED: undefined}).polar.checkout(post('/api/v1/polar/checkout', {plan: 'product', interval: 'month'}))), [503, 'COMMERCE_DISABLED']);
    assert.deepEqual(await status(await host({POLAR_SERVER: 'production'}).polar.checkout(post('/api/v1/polar/checkout', {plan: 'product', interval: 'month'}))), [503, 'COMMERCE_DISABLED'], 'production waits for approved terms');
    assert.deepEqual(await status(await host({}, fakePolar([product('prod_pm', 'product', 'month', 1500)]).client).polar.checkout(post('/api/v1/polar/checkout', {plan: 'product', interval: 'month'}))), [503, 'PRICE_MISMATCH']);
    assert.equal((await host().polar.checkout(new Request(origin + '/api/v1/polar/checkout', {method: 'POST', headers: {origin, 'content-type': 'application/json'}, body: '{"plan":"product","interval":"month"}'}))).status, 401);
    // The paid subscription arrives by webhook; delivery and the cabinet read it.
    const handler = createPolarWebhookHandler({store: createPolarStore(f.db), secret, now: () => 1100});
    const body = JSON.stringify({type: 'subscription.active', timestamp: iso(1100), data: subscription()});
    assert.equal((await handler(new Request(origin, {method: 'POST', headers: {'webhook-id': 'evt-a', 'webhook-timestamp': '1100', 'webhook-signature': await sign('evt-a', 1100, body)}, body}))).status, 202);
    const entitlements = await (await host().delivery.entitlements(new Request(origin, {headers: {cookie}}))).json();
    assert.deepEqual([entitlements.subscription.plan, entitlements.subscription.status, entitlements.subscription.billing], ['product', 'active', {provider: 'polar', interval: 'month', cancelAtPeriodEnd: false, renewsAt: 1000 + month}]);
    assert.equal((await host().delivery.issue(post('/api/v1/downloads', {itemId: 'S004'}))).status, 201);
    assert.equal((await host().delivery.issue(post('/api/v1/downloads', {itemId: 'S012'}))).status, 403, 'S012 needs «Всё»');
    assert.deepEqual(await status(await host().polar.checkout(post('/api/v1/polar/checkout', {plan: 'all', interval: 'month'}))), [409, 'SUBSCRIPTION_EXISTS']);
    // Up only: Polar recalculates and invoices the difference.
    assert.equal((await host().polar.changePlan(post('/api/v1/polar/subscription', {plan: 'all', interval: 'year'}))).status, 202);
    assert.deepEqual(polar.calls.at(-1), {method: 'PATCH', url: 'https://sandbox-api.polar.sh/v1/subscriptions/sub_1', body: {product_id: 'prod_ay', proration_behavior: 'invoice'}});
    assert.deepEqual(await status(await host().polar.changePlan(post('/api/v1/polar/subscription', {plan: 'product', interval: 'month'}))), [409, 'PLAN_CHANGE_UNAVAILABLE']);
    const portal = await host({POLAR_PAYMENTS_ENABLED: undefined}).polar.portal(post('/api/v1/polar/portal', {locale: 'vi'}));
    assert.equal(portal.status, 201); assert.match((await portal.json()).url, /^https:\/\/sandbox\.polar\.sh\//);
    assert.deepEqual(polar.calls.at(-1)?.body, {external_customer_id: 'buyer', return_url: 'https://tallshift.test/vi/account'});
    // After Polar revokes the subscription, new downloads stop.
    const revoked = JSON.stringify({type: 'subscription.revoked', timestamp: iso(1100), data: subscription({status: 'canceled', ended_at: iso(1090), modified_at: iso(1090)})});
    await handler(new Request(origin, {method: 'POST', headers: {'webhook-id': 'evt-b', 'webhook-timestamp': '1100', 'webhook-signature': await sign('evt-b', 1100, revoked)}, body: revoked}));
    assert.equal((await (await host().delivery.issue(post('/api/v1/downloads', {itemId: 'S004'}))).json()).error.code, 'SUBSCRIPTION_INACTIVE');
    assert.deepEqual(await status(await host().polar.changePlan(post('/api/v1/polar/subscription', {plan: 'all', interval: 'year'}))), [404, 'NO_SUBSCRIPTION']);
  } finally {f.sqlite.close();}
});

test('Polar routes answer 503 before touching the database while flags or secrets are missing', async () => {
  const untouchable = {prepare() {throw new Error('database touched');}, batch() {throw new Error('database touched');}, withSession() {throw new Error('database touched');}} as unknown as D1Database;
  const env: TallshiftCloudflareEnv = {DB: untouchable, APP_URL: origin, AUTH_ENABLED: 'true', AUTH_SECRET: authSecret};
  const request = () => new Request(origin, {method: 'POST', headers: {origin, 'content-type': 'application/json'}, body: '{}'});
  for (const response of [await commerceRoutes.polarCheckout(request(), env), await commerceRoutes.polarChangePlan(request(), env), await commerceRoutes.polarPortal(request(), {...env, POLAR_ACCESS_TOKEN: 'x'}), await commerceRoutes.polarWebhook(request(), env)]) {
    assert.equal(response.status, 503); assert.equal((await response.json()).error.code, 'COMMERCE_DISABLED');
  }
  const status = async (overrides: Partial<TallshiftCloudflareEnv>) => (await (await commerceRoutes.polarSalesStatus(new Request(origin), {...env, ...overrides})).json()).open;
  assert.equal(await status({}), false);
  assert.equal(await status({COMMERCE_ENABLED: 'true', POLAR_PAYMENTS_ENABLED: 'true', POLAR_ACCESS_TOKEN: 'x'}), true, 'sandbox opens with flags and a token');
  assert.equal(await status({COMMERCE_ENABLED: 'true', POLAR_PAYMENTS_ENABLED: 'true', POLAR_ACCESS_TOKEN: 'x', POLAR_SERVER: 'production'}), false, 'production waits for terms and a deliverable release');
});
