/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SecuritySettings');

export const getSecuritySettings = (...args: Parameters<Actions["getSecuritySettings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSecuritySettings"]>>>("src.backend.actions.SecuritySettings.getSecuritySettings", ...args);
export const updateSecuritySettings = (...args: Parameters<Actions["updateSecuritySettings"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateSecuritySettings"]>>>("src.backend.actions.SecuritySettings.updateSecuritySettings", ...args);
export const getIpAllowlist = (...args: Parameters<Actions["getIpAllowlist"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getIpAllowlist"]>>>("src.backend.actions.SecuritySettings.getIpAllowlist", ...args);
export const addIpRule = (...args: Parameters<Actions["addIpRule"]>) => 
  rpcCall<Awaited<ReturnType<Actions["addIpRule"]>>>("src.backend.actions.SecuritySettings.addIpRule", ...args);
export const removeIpRule = (...args: Parameters<Actions["removeIpRule"]>) => 
  rpcCall<Awaited<ReturnType<Actions["removeIpRule"]>>>("src.backend.actions.SecuritySettings.removeIpRule", ...args);
