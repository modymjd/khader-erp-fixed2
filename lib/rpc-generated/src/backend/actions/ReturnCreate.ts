/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ReturnCreate');

export const searchSalesOrders = (...args: Parameters<Actions["searchSalesOrders"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchSalesOrders"]>>>("src.backend.actions.ReturnCreate.searchSalesOrders", ...args);
export const searchMaterialPurchases = (...args: Parameters<Actions["searchMaterialPurchases"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchMaterialPurchases"]>>>("src.backend.actions.ReturnCreate.searchMaterialPurchases", ...args);
export const searchInventoryItems = (...args: Parameters<Actions["searchInventoryItems"]>) => 
  rpcCall<Awaited<ReturnType<Actions["searchInventoryItems"]>>>("src.backend.actions.ReturnCreate.searchInventoryItems", ...args);
export const getSalesOrderReturnContext = (...args: Parameters<Actions["getSalesOrderReturnContext"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSalesOrderReturnContext"]>>>("src.backend.actions.ReturnCreate.getSalesOrderReturnContext", ...args);
export const getMaterialPurchaseReturnContext = (...args: Parameters<Actions["getMaterialPurchaseReturnContext"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMaterialPurchaseReturnContext"]>>>("src.backend.actions.ReturnCreate.getMaterialPurchaseReturnContext", ...args);
export const createReturnDocDraft = (...args: Parameters<Actions["createReturnDocDraft"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createReturnDocDraft"]>>>("src.backend.actions.ReturnCreate.createReturnDocDraft", ...args);
