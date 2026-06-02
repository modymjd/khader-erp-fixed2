/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ExpenseList');

export const getExpenseList = (...args: Parameters<Actions["getExpenseList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getExpenseList"]>>>("src.backend.actions.ExpenseList.getExpenseList", ...args);
export const deleteExpense = (...args: Parameters<Actions["deleteExpense"]>) => 
  rpcCall<Awaited<ReturnType<Actions["deleteExpense"]>>>("src.backend.actions.ExpenseList.deleteExpense", ...args);
