import {commerceRoutes} from '../../../../../src/server/orders/routes';
// Opens the Polar customer portal for the signed-in user.
export const dynamic='force-dynamic';
export const POST=(request:Request)=>commerceRoutes.polarPortal(request);
