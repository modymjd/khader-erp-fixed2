/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SupplierEdit');

export const getSupplierDetail = (...args: Parameters<Actions["getSupplierDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierDetail"]>>>("src.backend.actions.SupplierEdit.getSupplierDetail", ...args);
export const updateSupplier = (...args: Parameters<Actions["updateSupplier"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateSupplier"]>>>("src.backend.actions.SupplierEdit.updateSupplier", ...args);
