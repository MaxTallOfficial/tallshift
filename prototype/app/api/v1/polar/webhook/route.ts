import {commerceRoutes} from '../../../../../src/server/orders/routes';
// Signed Polar webhook (Standard Webhooks).
export const dynamic='force-dynamic';
export const POST=(request:Request)=>commerceRoutes.polarWebhook(request);
