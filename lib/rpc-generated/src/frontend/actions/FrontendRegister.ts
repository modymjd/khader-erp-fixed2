/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/FrontendRegister');

export const submitRegistrationRequest = (...args: Parameters<Actions["submitRegistrationRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitRegistrationRequest"]>>>("src.frontend.actions.FrontendRegister.submitRegistrationRequest", ...args);
