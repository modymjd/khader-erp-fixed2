/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerList');

export const getCustomerList = (...args: Parameters<Actions["getCustomerList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerList"]>>>("src.backend.actions.CustomerList.getCustomerList", ...args);
export const getCustomerCategories = (...args: Parameters<Actions["getCustomerCategories"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerCategories"]>>>("src.backend.actions.CustomerList.getCustomerCategories", ...args);
