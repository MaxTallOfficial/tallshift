import {commerceRoutes} from '../../../../../src/server/orders/routes';
// Upgrades the subscription through Polar (Polar recalculates).
export const dynamic='force-dynamic';
export const POST=(request:Request)=>commerceRoutes.polarChangePlan(request);
