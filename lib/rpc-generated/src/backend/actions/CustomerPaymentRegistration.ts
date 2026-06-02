/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/CustomerPaymentRegistration');

export const searchCustomersForPayment = (...args: Parameters<Actions["searchCustomersForPayment"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchCustomersForPayment"]>>>("src.backend.actions.CustomerPaymentRegistration.searchCustomersForPayment", ...args);
export const getPaymentContext = (...args: Parameters<Actions["getPaymentContext"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getPaymentContext"]>>>("src.backend.actions.CustomerPaymentRegistration.getPaymentContext", ...args);
export const registerPayment = (...args: Parameters<Actions["registerPayment"]>) => 
  rpcCall<Awaited<ReturnType<Actions["registerPayment"]>>>("src.backend.actions.CustomerPaymentRegistration.registerPayment", ...args);
