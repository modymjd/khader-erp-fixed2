/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/FinalProductEdit');

export const getFinalProductForEdit = (...args: Parameters<Actions["getFinalProductForEdit"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductForEdit"]>>>("src.backend.actions.FinalProductEdit.getFinalProductForEdit", ...args);
export const updateFinalProduct = (...args: Parameters<Actions["updateFinalProduct"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateFinalProduct"]>>>("src.backend.actions.FinalProductEdit.updateFinalProduct", ...args);
