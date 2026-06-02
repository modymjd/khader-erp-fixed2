/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ExpenseCreate');

export const getExpenseSubCategoryOptions = (...args: Parameters<Actions["getExpenseSubCategoryOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getExpenseSubCategoryOptions"]>>>("src.backend.actions.ExpenseCreate.getExpenseSubCategoryOptions", ...args);
export const createExpense = (...args: Parameters<Actions["createExpense"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createExpense"]>>>("src.backend.actions.ExpenseCreate.createExpense", ...args);
