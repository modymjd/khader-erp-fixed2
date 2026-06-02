/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/FinalProductDetail');

export const getFinalProductProfile = (...args: Parameters<Actions["getFinalProductProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductProfile"]>>>("src.backend.actions.FinalProductDetail.getFinalProductProfile", ...args);
export const getFinalProductMovements = (...args: Parameters<Actions["getFinalProductMovements"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductMovements"]>>>("src.backend.actions.FinalProductDetail.getFinalProductMovements", ...args);
export const getFinalProductProductionOrders = (...args: Parameters<Actions["getFinalProductProductionOrders"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductProductionOrders"]>>>("src.backend.actions.FinalProductDetail.getFinalProductProductionOrders", ...args);
export const getFinalProductSalesHistory = (...args: Parameters<Actions["getFinalProductSalesHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductSalesHistory"]>>>("src.backend.actions.FinalProductDetail.getFinalProductSalesHistory", ...args);
export const getFinalProductReturnsHistory = (...args: Parameters<Actions["getFinalProductReturnsHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductReturnsHistory"]>>>("src.backend.actions.FinalProductDetail.getFinalProductReturnsHistory", ...args);
