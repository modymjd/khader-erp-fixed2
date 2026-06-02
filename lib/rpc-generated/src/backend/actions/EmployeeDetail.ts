/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/EmployeeDetail');

export const getEmployeeDetail = (...args: Parameters<Actions["getEmployeeDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeDetail"]>>>("src.backend.actions.EmployeeDetail.getEmployeeDetail", ...args);
export const getEmployeeMonthlyKpi = (...args: Parameters<Actions["getEmployeeMonthlyKpi"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeMonthlyKpi"]>>>("src.backend.actions.EmployeeDetail.getEmployeeMonthlyKpi", ...args);
export const getEmployeeRecentAttendance = (...args: Parameters<Actions["getEmployeeRecentAttendance"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeRecentAttendance"]>>>("src.backend.actions.EmployeeDetail.getEmployeeRecentAttendance", ...args);
export const getEmployeePayrollHistory = (...args: Parameters<Actions["getEmployeePayrollHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeePayrollHistory"]>>>("src.backend.actions.EmployeeDetail.getEmployeePayrollHistory", ...args);
export const updateEmployeeStatus = (...args: Parameters<Actions["updateEmployeeStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateEmployeeStatus"]>>>("src.backend.actions.EmployeeDetail.updateEmployeeStatus", ...args);
