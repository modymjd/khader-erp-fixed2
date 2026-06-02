/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/RevenueList');

export const getRevenueList = (...args: Parameters<Actions["getRevenueList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRevenueList"]>>>("src.backend.actions.RevenueList.getRevenueList", ...args);
