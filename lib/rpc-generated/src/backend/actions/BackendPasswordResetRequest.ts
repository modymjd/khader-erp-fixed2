/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/BackendPasswordResetRequest');

export const submitPasswordResetRequest = (...args: Parameters<Actions["submitPasswordResetRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitPasswordResetRequest"]>>>("src.backend.actions.BackendPasswordResetRequest.submitPasswordResetRequest", ...args);
