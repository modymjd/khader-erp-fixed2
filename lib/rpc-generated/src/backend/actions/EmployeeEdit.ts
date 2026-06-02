/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/EmployeeEdit');

export const getEmployeeEditDetail = (...args: Parameters<Actions["getEmployeeEditDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeEditDetail"]>>>("src.backend.actions.EmployeeEdit.getEmployeeEditDetail", ...args);
export const updateEmployee = (...args: Parameters<Actions["updateEmployee"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateEmployee"]>>>("src.backend.actions.EmployeeEdit.updateEmployee", ...args);
export const getShiftOptions = (...args: Parameters<Actions["getShiftOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getShiftOptions"]>>>("src.backend.actions.EmployeeEdit.getShiftOptions", ...args);
export const getDepartmentOptions = (...args: Parameters<Actions["getDepartmentOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDepartmentOptions"]>>>("src.backend.actions.EmployeeEdit.getDepartmentOptions", ...args);
export const getPositionOptions = (...args: Parameters<Actions["getPositionOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPositionOptions"]>>>("src.backend.actions.EmployeeEdit.getPositionOptions", ...args);
export const checkEmployeeCodeUnique = (...args: Parameters<Actions["checkEmployeeCodeUnique"]>) => 
  rpcCall<Awaited<ReturnType<Actions["checkEmployeeCodeUnique"]>>>("src.backend.actions.EmployeeEdit.checkEmployeeCodeUnique", ...args);
export const checkNationalIdUnique = (...args: Parameters<Actions["checkNationalIdUnique"]>) => 
  rpcCall<Awaited<ReturnType<Actions["checkNationalIdUnique"]>>>("src.backend.actions.EmployeeEdit.checkNationalIdUnique", ...args);
