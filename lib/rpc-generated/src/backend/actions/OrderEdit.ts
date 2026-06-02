/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/OrderEdit');

export const getCustomerOptions = (...args: Parameters<Actions["getCustomerOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerOptions"]>>>("src.backend.actions.OrderEdit.getCustomerOptions", ...args);
export const getProductOptions = (...args: Parameters<Actions["getProductOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductOptions"]>>>("src.backend.actions.OrderEdit.getProductOptions", ...args);
export const getOrderDetails = (...args: Parameters<Actions["getOrderDetails"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderDetails"]>>>("src.backend.actions.OrderEdit.getOrderDetails", ...args);
export const updateSalesOrder = (...args: Parameters<Actions["updateSalesOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateSalesOrder"]>>>("src.backend.actions.OrderEdit.updateSalesOrder", ...args);
