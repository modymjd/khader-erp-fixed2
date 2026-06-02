/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/PayrollReports');

export const getPayrollDashboardData = (...args: Parameters<Actions["getPayrollDashboardData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPayrollDashboardData"]>>>("src.backend.actions.PayrollReports.getPayrollDashboardData", ...args);
export const getPendingPayrollList = (...args: Parameters<Actions["getPendingPayrollList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPendingPayrollList"]>>>("src.backend.actions.PayrollReports.getPendingPayrollList", ...args);
