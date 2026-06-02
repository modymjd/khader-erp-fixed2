/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerDetail');

export const getCustomerDetail = (...args: Parameters<Actions["getCustomerDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerDetail"]>>>("src.backend.actions.CustomerDetail.getCustomerDetail", ...args);
export const getCustomerOrders = (...args: Parameters<Actions["getCustomerOrders"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerOrders"]>>>("src.backend.actions.CustomerDetail.getCustomerOrders", ...args);
export const getCustomerPayments = (...args: Parameters<Actions["getCustomerPayments"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerPayments"]>>>("src.backend.actions.CustomerDetail.getCustomerPayments", ...args);
export const getCustomerReturns = (...args: Parameters<Actions["getCustomerReturns"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerReturns"]>>>("src.backend.actions.CustomerDetail.getCustomerReturns", ...args);
