/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/MaterialPurchaseCreate');

export const getSupplierOptions = (...args: Parameters<Actions["getSupplierOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierOptions"]>>>("src.backend.actions.MaterialPurchaseCreate.getSupplierOptions", ...args);
export const getRawMaterialOptions = (...args: Parameters<Actions["getRawMaterialOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialOptions"]>>>("src.backend.actions.MaterialPurchaseCreate.getRawMaterialOptions", ...args);
export const createMaterialPurchase = (...args: Parameters<Actions["createMaterialPurchase"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createMaterialPurchase"]>>>("src.backend.actions.MaterialPurchaseCreate.createMaterialPurchase", ...args);
