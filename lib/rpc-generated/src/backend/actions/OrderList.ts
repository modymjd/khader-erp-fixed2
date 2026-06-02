/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/OrderList');

export const getOrderList = (...args: Parameters<Actions["getOrderList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderList"]>>>("src.backend.actions.OrderList.getOrderList", ...args);
export const getCustomerOptions = (...args: Parameters<Actions["getCustomerOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerOptions"]>>>("src.backend.actions.OrderList.getCustomerOptions", ...args);
export const getInvoiceSnapshots = (...args: Parameters<Actions["getInvoiceSnapshots"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInvoiceSnapshots"]>>>("src.backend.actions.OrderList.getInvoiceSnapshots", ...args);
