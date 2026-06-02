/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProductionOrderDetail');

export const getProductionOrderDetail = (...args: Parameters<Actions["getProductionOrderDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductionOrderDetail"]>>>("src.backend.actions.ProductionOrderDetail.getProductionOrderDetail", ...args);
export const startProduction = (...args: Parameters<Actions["startProduction"]>) => 
  rpcCall<Awaited<ReturnType<Actions["startProduction"]>>>("src.backend.actions.ProductionOrderDetail.startProduction", ...args);
export const completeProduction = (...args: Parameters<Actions["completeProduction"]>) => 
  rpcCall<Awaited<ReturnType<Actions["completeProduction"]>>>("src.backend.actions.ProductionOrderDetail.completeProduction", ...args);
export const cancelProduction = (...args: Parameters<Actions["cancelProduction"]>) => 
  rpcCall<Awaited<ReturnType<Actions["cancelProduction"]>>>("src.backend.actions.ProductionOrderDetail.cancelProduction", ...args);
export const getProductionWasteOptions = (...args: Parameters<Actions["getProductionWasteOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductionWasteOptions"]>>>("src.backend.actions.ProductionOrderDetail.getProductionWasteOptions", ...args);
export const logProductionWaste = (...args: Parameters<Actions["logProductionWaste"]>) => 
  rpcCall<Awaited<ReturnType<Actions["logProductionWaste"]>>>("src.backend.actions.ProductionOrderDetail.logProductionWaste", ...args);
