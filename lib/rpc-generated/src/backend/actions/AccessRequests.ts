/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/AccessRequests');

export const getAccessRequestKPIs = (...args: Parameters<Actions["getAccessRequestKPIs"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAccessRequestKPIs"]>>>("src.backend.actions.AccessRequests.getAccessRequestKPIs", ...args);
export const getAccessRequests = (...args: Parameters<Actions["getAccessRequests"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAccessRequests"]>>>("src.backend.actions.AccessRequests.getAccessRequests", ...args);
export const getAccessRequestDetail = (...args: Parameters<Actions["getAccessRequestDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAccessRequestDetail"]>>>("src.backend.actions.AccessRequests.getAccessRequestDetail", ...args);
export const approveRequest = (...args: Parameters<Actions["approveRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["approveRequest"]>>>("src.backend.actions.AccessRequests.approveRequest", ...args);
export const rejectRequest = (...args: Parameters<Actions["rejectRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["rejectRequest"]>>>("src.backend.actions.AccessRequests.rejectRequest", ...args);
