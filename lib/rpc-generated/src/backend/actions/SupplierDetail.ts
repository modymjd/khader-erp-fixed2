/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SupplierDetail');

export const getSupplierDetail = (...args: Parameters<Actions["getSupplierDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierDetail"]>>>("src.backend.actions.SupplierDetail.getSupplierDetail", ...args);
export const getSupplierPurchases = (...args: Parameters<Actions["getSupplierPurchases"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierPurchases"]>>>("src.backend.actions.SupplierDetail.getSupplierPurchases", ...args);
export const getSupplierPayments = (...args: Parameters<Actions["getSupplierPayments"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierPayments"]>>>("src.backend.actions.SupplierDetail.getSupplierPayments", ...args);
export const getSupplierReturns = (...args: Parameters<Actions["getSupplierReturns"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierReturns"]>>>("src.backend.actions.SupplierDetail.getSupplierReturns", ...args);
export const getSupplierStatement = (...args: Parameters<Actions["getSupplierStatement"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierStatement"]>>>("src.backend.actions.SupplierDetail.getSupplierStatement", ...args);
export const getUnpaidPurchases = (...args: Parameters<Actions["getUnpaidPurchases"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getUnpaidPurchases"]>>>("src.backend.actions.SupplierDetail.getUnpaidPurchases", ...args);
export const recordSupplierPayment = (...args: Parameters<Actions["recordSupplierPayment"]>) => 
  rpcCall<Awaited<ReturnType<Actions["recordSupplierPayment"]>>>("src.backend.actions.SupplierDetail.recordSupplierPayment", ...args);
