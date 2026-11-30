import type {TallshiftCloudflareEnv} from '../cloudflare/env.ts';
/** New sales need both flags; reviewed releases, readiness, tax and FX still gate every quote. */
export const salesFlagsEnabled=(env:TallshiftCloudflareEnv)=>env.COMMERCE_ENABLED==='true'&&env.TON_PAYMENTS_ENABLED==='true';
/** Delivery has its own flag so an emergency stop of new checkouts never blocks existing owners. */
/** Card sales through Polar (merchant of record) need the master flag and their own flag; both default to off. */
export const polarSalesFlagsEnabled=(env:TallshiftCloudflareEnv)=>env.COMMERCE_ENABLED==='true'&&env.POLAR_PAYMENTS_ENABLED==='true';
export const deliveryFlagEnabled=(env:TallshiftCloudflareEnv)=>env.COMMERCE_DELIVERY_ENABLED==='true';
