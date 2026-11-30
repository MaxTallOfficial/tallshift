-- Polar billing mirror (Max Tall, 30.11.2026: card payments through Polar as merchant of record, USD).
-- Polar owns money, tax, renewals, plan changes and refunds; these tables only mirror what its signed
-- webhooks report, so our server can decide access. Additive; never applied in the cloud yet.

-- One row per processed webhook delivery (Standard Webhooks `webhook-id`): retries are no-ops.
CREATE TABLE polar_webhook_events (
  id TEXT PRIMARY KEY CHECK(length(id) BETWEEN 1 AND 256),
  type TEXT NOT NULL,
  object_id TEXT,
  received_at INTEGER NOT NULL
);
CREATE TRIGGER polar_webhook_event_final BEFORE UPDATE ON polar_webhook_events
BEGIN SELECT RAISE(ABORT,'audit row'); END;
CREATE TRIGGER polar_webhook_event_ledger BEFORE DELETE ON polar_webhook_events
BEGIN SELECT RAISE(ABORT,'audit row'); END;

-- Latest known state of each Polar subscription. user_id is our auth user id, sent to Polar as the
-- external customer id at checkout; tier comes from the product's metadata.tier. A newer Polar
-- modified_at always wins, so out-of-order deliveries cannot roll the state back.
CREATE TABLE polar_subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  customer_id TEXT,
  product_id TEXT,
  tier TEXT CHECK(tier IS NULL OR tier IN ('product','all')),
  interval TEXT CHECK(interval IS NULL OR interval IN ('month','year')),
  status TEXT NOT NULL,
  current_period_start INTEGER,
  current_period_end INTEGER,
  cancel_at_period_end INTEGER NOT NULL DEFAULT 0 CHECK(cancel_at_period_end IN (0,1)),
  ends_at INTEGER,
  ended_at INTEGER,
  modified_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX polar_subscription_owner ON polar_subscriptions(user_id,status);
CREATE TRIGGER polar_subscription_ledger BEFORE DELETE ON polar_subscriptions
BEGIN SELECT RAISE(ABORT,'ledger row'); END;

-- Orders (first payment, renewals, plan changes) and refunds as Polar reports them; amounts are USD cents.
CREATE TABLE polar_orders (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  subscription_id TEXT,
  product_id TEXT,
  status TEXT NOT NULL,
  billing_reason TEXT,
  amount_minor INTEGER CHECK(amount_minor IS NULL OR amount_minor>=0),
  refunded_minor INTEGER NOT NULL DEFAULT 0 CHECK(refunded_minor>=0),
  currency TEXT,
  created_at INTEGER,
  modified_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX polar_order_owner ON polar_orders(user_id,created_at);
CREATE TRIGGER polar_order_ledger BEFORE DELETE ON polar_orders
BEGIN SELECT RAISE(ABORT,'ledger row'); END;

CREATE TABLE polar_refunds (
  id TEXT PRIMARY KEY,
  order_id TEXT,
  subscription_id TEXT,
  status TEXT NOT NULL,
  reason TEXT,
  amount_minor INTEGER CHECK(amount_minor IS NULL OR amount_minor>=0),
  currency TEXT,
  created_at INTEGER,
  modified_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX polar_refund_order ON polar_refunds(order_id);
CREATE TRIGGER polar_refund_ledger BEFORE DELETE ON polar_refunds
BEGIN SELECT RAISE(ABORT,'ledger row'); END;
