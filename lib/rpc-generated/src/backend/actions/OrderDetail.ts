/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/OrderDetail');

export const getOrderDetail = (...args: Parameters<Actions["getOrderDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderDetail"]>>>("src.backend.actions.OrderDetail.getOrderDetail", ...args);
export const updateOrderStatus = (...args: Parameters<Actions["updateOrderStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateOrderStatus"]>>>("src.backend.actions.OrderDetail.updateOrderStatus", ...args);
export const generateInvoiceSnapshot = (...args: Parameters<Actions["generateInvoiceSnapshot"]>) => 
  rpcCall<Awaited<ReturnType<Actions["generateInvoiceSnapshot"]>>>("src.backend.actions.OrderDetail.generateInvoiceSnapshot", ...args);
export const createCustomerReturnDraft = (...args: Parameters<Actions["createCustomerReturnDraft"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createCustomerReturnDraft"]>>>("src.backend.actions.OrderDetail.createCustomerReturnDraft", ...args);
