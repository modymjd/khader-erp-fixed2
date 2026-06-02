/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ReturnList');

export const getReturnList = (...args: Parameters<Actions["getReturnList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getReturnList"]>>>("src.backend.actions.ReturnList.getReturnList", ...args);
