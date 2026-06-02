/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SalesReports');

export const getDashboardSummary = (...args: Parameters<Actions["getDashboardSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDashboardSummary"]>>>("src.backend.actions.SalesReports.getDashboardSummary", ...args);
export const getRevenueTimeline = (...args: Parameters<Actions["getRevenueTimeline"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRevenueTimeline"]>>>("src.backend.actions.SalesReports.getRevenueTimeline", ...args);
export const getProductRevenueList = (...args: Parameters<Actions["getProductRevenueList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProductRevenueList"]>>>("src.backend.actions.SalesReports.getProductRevenueList", ...args);
export const getCustomerRevenueList = (...args: Parameters<Actions["getCustomerRevenueList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getCustomerRevenueList"]>>>("src.backend.actions.SalesReports.getCustomerRevenueList", ...args);
