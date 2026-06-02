/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProductionOrderCreate');

export const getFinalProductOptions = (...args: Parameters<Actions["getFinalProductOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductOptions"]>>>("src.backend.actions.ProductionOrderCreate.getFinalProductOptions", ...args);
export const getRawMaterialOptions = (...args: Parameters<Actions["getRawMaterialOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialOptions"]>>>("src.backend.actions.ProductionOrderCreate.getRawMaterialOptions", ...args);
export const getEmployeeOptions = (...args: Parameters<Actions["getEmployeeOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeOptions"]>>>("src.backend.actions.ProductionOrderCreate.getEmployeeOptions", ...args);
export const createProductionOrder = (...args: Parameters<Actions["createProductionOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createProductionOrder"]>>>("src.backend.actions.ProductionOrderCreate.createProductionOrder", ...args);
