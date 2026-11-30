import type {D1Database,R2Bucket} from '@cloudflare/workers-types';
import {getCloudflareContext} from '@opennextjs/cloudflare';

/** Server-only bindings. No environment object is serialized to RSC or a client component. */
export interface TallshiftCloudflareEnv {
  DB?: D1Database;
  APP_ENV?: 'development'|'preview'|'production';
  APP_URL?: string;
  AUTH_ENABLED?: string;
  AUTH_SECRET?: string;
  AUTH_EMAIL_FROM?: string;
  AUTH_EMAIL_API_URL?: string;
  AUTH_EMAIL_API_KEY?: string;
  AUTH_LOCAL_MAIL?: string;
  COMMERCE_ENABLED?: string;
  TON_PAYMENTS_ENABLED?: string;
  /** Entitlements and paid downloads; absent means disabled. Independent of new-sale flags. */
  COMMERCE_DELIVERY_ENABLED?: string;
  /** Private R2 bucket with reviewed paid ZIPs. Never public, never listed, keys from the registry only. */
  PAID_ARTIFACTS?: R2Bucket;
  /** Cron work per run: absent or "small" fits Workers Free limits; "large" needs Workers Paid. */
  COMMERCE_SCHEDULE_BUDGET?: string;
  TONCENTER_API_KEY?: string;
  TONAPI_WEBHOOK_SECRET?: string;
  /** Card sales through Polar; absent or not "true" means closed. */
  POLAR_PAYMENTS_ENABLED?: string;
  /** "production" for live Polar; anything else uses sandbox-api.polar.sh. */
  POLAR_SERVER?: string;
  /** Secret (wrangler secret put): organization access token of that Polar environment. */
  POLAR_ACCESS_TOKEN?: string;
  /** Secret (wrangler secret put): webhook endpoint secret of that Polar environment. */
  POLAR_WEBHOOK_SECRET?: string;
}

/** Node/Vite previews have no Cloudflare bindings and must fail closed at their caller. */
export async function getCloudflareEnv():Promise<TallshiftCloudflareEnv|null> {
  try {
    const {env}=await getCloudflareContext({async:true});
    return env as TallshiftCloudflareEnv;
  } catch { return null; }
}
