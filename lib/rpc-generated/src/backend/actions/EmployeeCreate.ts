/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/EmployeeCreate');

export const getShiftOptions = (...args: Parameters<Actions["getShiftOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getShiftOptions"]>>>("src.backend.actions.EmployeeCreate.getShiftOptions", ...args);
export const getDepartmentOptions = (...args: Parameters<Actions["getDepartmentOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDepartmentOptions"]>>>("src.backend.actions.EmployeeCreate.getDepartmentOptions", ...args);
export const createEmployee = (...args: Parameters<Actions["createEmployee"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createEmployee"]>>>("src.backend.actions.EmployeeCreate.createEmployee", ...args);
