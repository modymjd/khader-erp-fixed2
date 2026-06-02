/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProductionOrderList');

export const getFinalProductOptions = (...args: Parameters<Actions["getFinalProductOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductOptions"]>>>("src.backend.actions.ProductionOrderList.getFinalProductOptions", ...args);
export const getProductionOrderSummary = (...args: Parameters<Actions["getProductionOrderSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductionOrderSummary"]>>>("src.backend.actions.ProductionOrderList.getProductionOrderSummary", ...args);
export const getProductionOrderList = (...args: Parameters<Actions["getProductionOrderList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductionOrderList"]>>>("src.backend.actions.ProductionOrderList.getProductionOrderList", ...args);
