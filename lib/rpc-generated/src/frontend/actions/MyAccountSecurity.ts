/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/MyAccountSecurity');

export const getMyAccountProfile = (...args: Parameters<Actions["getMyAccountProfile"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMyAccountProfile"]>>>("src.frontend.actions.MyAccountSecurity.getMyAccountProfile", ...args);
export const updateLanguage = (...args: Parameters<Actions["updateLanguage"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateLanguage"]>>>("src.frontend.actions.MyAccountSecurity.updateLanguage", ...args);
export const updatePassword = (...args: Parameters<Actions["updatePassword"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updatePassword"]>>>("src.frontend.actions.MyAccountSecurity.updatePassword", ...args);
export const getActiveSessions = (...args: Parameters<Actions["getActiveSessions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveSessions"]>>>("src.frontend.actions.MyAccountSecurity.getActiveSessions", ...args);
export const revokeSession = (...args: Parameters<Actions["revokeSession"]>) => 
  rpcCall<Awaited<ReturnType<Actions["revokeSession"]>>>("src.frontend.actions.MyAccountSecurity.revokeSession", ...args);
export const revokeAllOtherSessions = (...args: Parameters<Actions["revokeAllOtherSessions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["revokeAllOtherSessions"]>>>("src.frontend.actions.MyAccountSecurity.revokeAllOtherSessions", ...args);
export const toggle2FA = (...args: Parameters<Actions["toggle2FA"]>) => 
  rpcCall<Awaited<ReturnType<Actions["toggle2FA"]>>>("src.frontend.actions.MyAccountSecurity.toggle2FA", ...args);
export const generate2FARecoveryCodes = (...args: Parameters<Actions["generate2FARecoveryCodes"]>) => 
  rpcCall<Awaited<ReturnType<Actions["generate2FARecoveryCodes"]>>>("src.frontend.actions.MyAccountSecurity.generate2FARecoveryCodes", ...args);
