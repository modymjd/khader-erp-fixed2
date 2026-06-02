/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/MaterialPurchaseDetail');

export const getMaterialPurchaseDetail = (...args: Parameters<Actions["getMaterialPurchaseDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMaterialPurchaseDetail"]>>>("src.backend.actions.MaterialPurchaseDetail.getMaterialPurchaseDetail", ...args);
export const registerSupplierPayment = (...args: Parameters<Actions["registerSupplierPayment"]>) => 
  rpcCall<Awaited<ReturnType<Actions["registerSupplierPayment"]>>>("src.backend.actions.MaterialPurchaseDetail.registerSupplierPayment", ...args);
