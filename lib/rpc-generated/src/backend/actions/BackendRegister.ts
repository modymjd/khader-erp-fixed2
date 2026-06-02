/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/BackendRegister');

export const submitBackendRegisterRequest = (...args: Parameters<Actions["submitBackendRegisterRequest"]>) => 
  rpcCall<Awaited<ReturnType<Actions["submitBackendRegisterRequest"]>>>("src.backend.actions.BackendRegister.submitBackendRegisterRequest", ...args);
