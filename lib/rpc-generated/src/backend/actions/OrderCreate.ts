/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/OrderCreate');

export const searchCustomers = (...args: Parameters<Actions["searchCustomers"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchCustomers"]>>>("src.backend.actions.OrderCreate.searchCustomers", ...args);
export const searchProducts = (...args: Parameters<Actions["searchProducts"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchProducts"]>>>("src.backend.actions.OrderCreate.searchProducts", ...args);
export const createSalesOrder = (...args: Parameters<Actions["createSalesOrder"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createSalesOrder"]>>>("src.backend.actions.OrderCreate.createSalesOrder", ...args);
