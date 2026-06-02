/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ManualRevenueCreate');

export const createManualRevenue = (...args: Parameters<Actions["createManualRevenue"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createManualRevenue"]>>>("src.backend.actions.ManualRevenueCreate.createManualRevenue", ...args);
