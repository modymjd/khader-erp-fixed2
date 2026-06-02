/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/FinalProductList');

export const getFinalProductList = (...args: Parameters<Actions["getFinalProductList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductList"]>>>("src.backend.actions.FinalProductList.getFinalProductList", ...args);
export const getFinalProductKPIs = (...args: Parameters<Actions["getFinalProductKPIs"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductKPIs"]>>>("src.backend.actions.FinalProductList.getFinalProductKPIs", ...args);
export const getFinalProductCategoryOptions = (...args: Parameters<Actions["getFinalProductCategoryOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductCategoryOptions"]>>>("src.backend.actions.FinalProductList.getFinalProductCategoryOptions", ...args);
