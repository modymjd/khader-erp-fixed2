/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/FrontendLogin');

export const employeeLogin = (...args: Parameters<Actions["employeeLogin"]>) => 
  rpcCall<Awaited<ReturnType<Actions["employeeLogin"]>>>("src.frontend.actions.FrontendLogin.employeeLogin", ...args);
