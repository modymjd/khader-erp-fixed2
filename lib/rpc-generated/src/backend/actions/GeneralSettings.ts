/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/GeneralSettings');

export const getGeneralSettings = (...args: Parameters<Actions["getGeneralSettings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getGeneralSettings"]>>>("src.backend.actions.GeneralSettings.getGeneralSettings", ...args);
export const saveGeneralSettings = (...args: Parameters<Actions["saveGeneralSettings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["saveGeneralSettings"]>>>("src.backend.actions.GeneralSettings.saveGeneralSettings", ...args);
