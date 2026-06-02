/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/EmployeePersonalDashboard');

export const getEmployeeDashboardData = (...args: Parameters<Actions["getEmployeeDashboardData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeDashboardData"]>>>("src.frontend.actions.EmployeePersonalDashboard.getEmployeeDashboardData", ...args);
export const markNotificationAsRead = (...args: Parameters<Actions["markNotificationAsRead"]>) => 
  rpcCall<Awaited<ReturnType<Actions["markNotificationAsRead"]>>>("src.frontend.actions.EmployeePersonalDashboard.markNotificationAsRead", ...args);
