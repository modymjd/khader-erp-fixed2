/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ExpenseEdit');

export const getExpenseDetail = (...args: Parameters<Actions["getExpenseDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getExpenseDetail"]>>>("src.backend.actions.ExpenseEdit.getExpenseDetail", ...args);
export const updateExpense = (...args: Parameters<Actions["updateExpense"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateExpense"]>>>("src.backend.actions.ExpenseEdit.updateExpense", ...args);
