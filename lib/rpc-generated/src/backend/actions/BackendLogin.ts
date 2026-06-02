/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/BackendLogin');

export const loginBackend = (...args: Parameters<Actions["loginBackend"]>) => 
  rpcCall<Awaited<ReturnType<Actions["loginBackend"]>>>("src.backend.actions.BackendLogin.loginBackend", ...args);
