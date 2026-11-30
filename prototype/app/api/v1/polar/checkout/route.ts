import {commerceRoutes} from '../../../../../src/server/orders/routes';
// Creates a Polar checkout for the signed-in user.
export const dynamic='force-dynamic';
export const POST=(request:Request)=>commerceRoutes.polarCheckout(request);
export const GET=(request:Request)=>commerceRoutes.polarSalesStatus(request);
