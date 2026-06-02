/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/FrontendPasswordResetRequest');

export const submitPasswordResetRequest = (...args: Parameters<Actions["submitPasswordResetRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitPasswordResetRequest"]>>>("src.frontend.actions.FrontendPasswordResetRequest.submitPasswordResetRequest", ...args);
