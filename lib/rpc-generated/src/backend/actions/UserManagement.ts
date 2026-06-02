/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/UserManagement');

export const getUserManagementSummary = (...args: Parameters<Actions["getUserManagementSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getUserManagementSummary"]>>>("src.backend.actions.UserManagement.getUserManagementSummary", ...args);
export const getUserList = (...args: Parameters<Actions["getUserList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getUserList"]>>>("src.backend.actions.UserManagement.getUserList", ...args);
export const changeUserRole = (...args: Parameters<Actions["changeUserRole"]>) => 
  rpcCall<Awaited<ReturnType<Actions["changeUserRole"]>>>("src.backend.actions.UserManagement.changeUserRole", ...args);
export const updateUserStatus = (...args: Parameters<Actions["updateUserStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateUserStatus"]>>>("src.backend.actions.UserManagement.updateUserStatus", ...args);
export const forceUserPasswordChange = (...args: Parameters<Actions["forceUserPasswordChange"]>) => 
  rpcCall<Awaited<ReturnType<Actions["forceUserPasswordChange"]>>>("src.backend.actions.UserManagement.forceUserPasswordChange", ...args);
