/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SupplierList');

export const getSupplierList = (...args: Parameters<Actions["getSupplierList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierList"]>>>("src.backend.actions.SupplierList.getSupplierList", ...args);
export const getSupplierAnalytics = (...args: Parameters<Actions["getSupplierAnalytics"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierAnalytics"]>>>("src.backend.actions.SupplierList.getSupplierAnalytics", ...args);
export const getSupplierMaterialTypeOptions = (...args: Parameters<Actions["getSupplierMaterialTypeOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierMaterialTypeOptions"]>>>("src.backend.actions.SupplierList.getSupplierMaterialTypeOptions", ...args);
