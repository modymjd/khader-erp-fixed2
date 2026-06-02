/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProductionOrderEdit');

export const getProductionOrder = (...args: Parameters<Actions["getProductionOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductionOrder"]>>>("src.backend.actions.ProductionOrderEdit.getProductionOrder", ...args);
export const getFinalProductOptions = (...args: Parameters<Actions["getFinalProductOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductOptions"]>>>("src.backend.actions.ProductionOrderEdit.getFinalProductOptions", ...args);
export const getRawMaterialOptions = (...args: Parameters<Actions["getRawMaterialOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialOptions"]>>>("src.backend.actions.ProductionOrderEdit.getRawMaterialOptions", ...args);
export const getEmployeeOptions = (...args: Parameters<Actions["getEmployeeOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeOptions"]>>>("src.backend.actions.ProductionOrderEdit.getEmployeeOptions", ...args);
export const updateProductionOrder = (...args: Parameters<Actions["updateProductionOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateProductionOrder"]>>>("src.backend.actions.ProductionOrderEdit.updateProductionOrder", ...args);
