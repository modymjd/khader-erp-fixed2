/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/PayrollDetail');

export const getPayrollDetail = (...args: Parameters<Actions["getPayrollDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPayrollDetail"]>>>("src.backend.actions.PayrollDetail.getPayrollDetail", ...args);
export const markPayrollAsPaid = (...args: Parameters<Actions["markPayrollAsPaid"]>) => 
  rpcCall<Awaited<ReturnType<Actions["markPayrollAsPaid"]>>>("src.backend.actions.PayrollDetail.markPayrollAsPaid", ...args);
