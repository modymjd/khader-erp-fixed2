/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/MaterialPurchaseList');

export const getSupplierOptions = (...args: Parameters<Actions["getSupplierOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierOptions"]>>>("src.backend.actions.MaterialPurchaseList.getSupplierOptions", ...args);
export const getMaterialPurchaseList = (...args: Parameters<Actions["getMaterialPurchaseList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMaterialPurchaseList"]>>>("src.backend.actions.MaterialPurchaseList.getMaterialPurchaseList", ...args);
export const recordPurchasePayment = (...args: Parameters<Actions["recordPurchasePayment"]>) => 
  rpcCall<Awaited<ReturnType<Actions["recordPurchasePayment"]>>>("src.backend.actions.MaterialPurchaseList.recordPurchasePayment", ...args);
