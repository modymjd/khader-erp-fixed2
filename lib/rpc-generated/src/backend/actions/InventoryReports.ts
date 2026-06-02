/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/InventoryReports');

export const getInventoryKpis = (...args: Parameters<Actions["getInventoryKpis"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInventoryKpis"]>>>("src.backend.actions.InventoryReports.getInventoryKpis", ...args);
export const getStockMovementTrend = (...args: Parameters<Actions["getStockMovementTrend"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getStockMovementTrend"]>>>("src.backend.actions.InventoryReports.getStockMovementTrend", ...args);
export const getAssetAllocation = (...args: Parameters<Actions["getAssetAllocation"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAssetAllocation"]>>>("src.backend.actions.InventoryReports.getAssetAllocation", ...args);
export const getLowStockAlerts = (...args: Parameters<Actions["getLowStockAlerts"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getLowStockAlerts"]>>>("src.backend.actions.InventoryReports.getLowStockAlerts", ...args);
export const getAgingItems = (...args: Parameters<Actions["getAgingItems"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAgingItems"]>>>("src.backend.actions.InventoryReports.getAgingItems", ...args);
