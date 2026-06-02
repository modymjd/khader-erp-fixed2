/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ExpenseAnalytics');

export const getExpenseAnalytics = (...args: Parameters<Actions["getExpenseAnalytics"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getExpenseAnalytics"]>>>("src.backend.actions.ExpenseAnalytics.getExpenseAnalytics", ...args);
