/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/MainDashboard');

export const getDashboardKPIs = (...args: Parameters<Actions["getDashboardKPIs"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDashboardKPIs"]>>>("src.backend.actions.MainDashboard.getDashboardKPIs", ...args);
export const getSalesVsExpensesChart = (...args: Parameters<Actions["getSalesVsExpensesChart"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSalesVsExpensesChart"]>>>("src.backend.actions.MainDashboard.getSalesVsExpensesChart", ...args);
export const getRecentPaymentActivity = (...args: Parameters<Actions["getRecentPaymentActivity"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRecentPaymentActivity"]>>>("src.backend.actions.MainDashboard.getRecentPaymentActivity", ...args);
export const getInventoryAlerts = (...args: Parameters<Actions["getInventoryAlerts"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInventoryAlerts"]>>>("src.backend.actions.MainDashboard.getInventoryAlerts", ...args);
export const getOrderWorkflowSummary = (...args: Parameters<Actions["getOrderWorkflowSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getOrderWorkflowSummary"]>>>("src.backend.actions.MainDashboard.getOrderWorkflowSummary", ...args);
export const getFloorOperationsSnapshot = (...args: Parameters<Actions["getFloorOperationsSnapshot"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFloorOperationsSnapshot"]>>>("src.backend.actions.MainDashboard.getFloorOperationsSnapshot", ...args);
