/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/PayrollGenerate');

export const getGenerateOptions = (...args: Parameters<Actions["getGenerateOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getGenerateOptions"]>>>("src.backend.actions.PayrollGenerate.getGenerateOptions", ...args);
export const previewPayroll = (...args: Parameters<Actions["previewPayroll"]>) => 
  rpcCall<Awaited<ReturnType<Actions["previewPayroll"]>>>("src.backend.actions.PayrollGenerate.previewPayroll", ...args);
export const generatePayroll = (...args: Parameters<Actions["generatePayroll"]>) => 
  rpcCall<Awaited<ReturnType<Actions["generatePayroll"]>>>("src.backend.actions.PayrollGenerate.generatePayroll", ...args);
