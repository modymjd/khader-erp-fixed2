/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/MySalary');

export const getSalaryBreakdown = (...args: Parameters<Actions["getSalaryBreakdown"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSalaryBreakdown"]>>>("src.frontend.actions.MySalary.getSalaryBreakdown", ...args);
export const getSalaryHistory = (...args: Parameters<Actions["getSalaryHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSalaryHistory"]>>>("src.frontend.actions.MySalary.getSalaryHistory", ...args);
export const getAvailablePeriods = (...args: Parameters<Actions["getAvailablePeriods"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAvailablePeriods"]>>>("src.frontend.actions.MySalary.getAvailablePeriods", ...args);
