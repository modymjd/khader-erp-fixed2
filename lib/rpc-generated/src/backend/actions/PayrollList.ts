/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/PayrollList');

export const getPayrollList = (...args: Parameters<Actions["getPayrollList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPayrollList"]>>>("src.backend.actions.PayrollList.getPayrollList", ...args);
export const getDepartmentOptions = (...args: Parameters<Actions["getDepartmentOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDepartmentOptions"]>>>("src.backend.actions.PayrollList.getDepartmentOptions", ...args);
