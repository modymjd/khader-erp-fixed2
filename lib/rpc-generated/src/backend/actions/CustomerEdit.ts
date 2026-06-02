/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerEdit');

export const getCustomerEditInfo = (...args: Parameters<Actions["getCustomerEditInfo"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerEditInfo"]>>>("src.backend.actions.CustomerEdit.getCustomerEditInfo", ...args);
export const updateCustomer = (...args: Parameters<Actions["updateCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateCustomer"]>>>("src.backend.actions.CustomerEdit.updateCustomer", ...args);
export const getCustomerCategories = (...args: Parameters<Actions["getCustomerCategories"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerCategories"]>>>("src.backend.actions.CustomerEdit.getCustomerCategories", ...args);
