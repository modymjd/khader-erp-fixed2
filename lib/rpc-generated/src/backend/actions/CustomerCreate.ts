/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerCreate');

export const createCustomer = (...args: Parameters<Actions["createCustomer"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createCustomer"]>>>("src.backend.actions.CustomerCreate.createCustomer", ...args);
export const getCustomerCategories = (...args: Parameters<Actions["getCustomerCategories"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerCategories"]>>>("src.backend.actions.CustomerCreate.getCustomerCategories", ...args);
