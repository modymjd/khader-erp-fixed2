/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ReturnDetail');

export const getReturnDetail = (...args: Parameters<Actions["getReturnDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getReturnDetail"]>>>("src.backend.actions.ReturnDetail.getReturnDetail", ...args);
export const processReturn = (...args: Parameters<Actions["processReturn"]>) => 
  rpcCall<Awaited<ReturnType<Actions["processReturn"]>>>("src.backend.actions.ReturnDetail.processReturn", ...args);
export const cancelReturn = (...args: Parameters<Actions["cancelReturn"]>) => 
  rpcCall<Awaited<ReturnType<Actions["cancelReturn"]>>>("src.backend.actions.ReturnDetail.cancelReturn", ...args);
