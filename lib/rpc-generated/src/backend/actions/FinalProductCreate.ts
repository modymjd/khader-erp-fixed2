/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/FinalProductCreate');

export const getFinalProductCategories = (...args: Parameters<Actions["getFinalProductCategories"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductCategories"]>>>("src.backend.actions.FinalProductCreate.getFinalProductCategories", ...args);
export const createFinalProduct = (...args: Parameters<Actions["createFinalProduct"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createFinalProduct"]>>>("src.backend.actions.FinalProductCreate.createFinalProduct", ...args);
