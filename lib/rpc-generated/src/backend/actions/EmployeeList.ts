/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/EmployeeList');

export const getEmployeeList = (...args: Parameters<Actions["getEmployeeList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeList"]>>>("src.backend.actions.EmployeeList.getEmployeeList", ...args);
export const getEmployeeFilterOptions = (...args: Parameters<Actions["getEmployeeFilterOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeFilterOptions"]>>>("src.backend.actions.EmployeeList.getEmployeeFilterOptions", ...args);
export const updateEmployeeStatus = (...args: Parameters<Actions["updateEmployeeStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateEmployeeStatus"]>>>("src.backend.actions.EmployeeList.updateEmployeeStatus", ...args);
export const regenerateEmployeeQr = (...args: Parameters<Actions["regenerateEmployeeQr"]>) => 
  rpcCall<Awaited<ReturnType<Actions["regenerateEmployeeQr"]>>>("src.backend.actions.EmployeeList.regenerateEmployeeQr", ...args);
