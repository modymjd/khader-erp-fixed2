/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/ProfitLossReport');

export const getProfitLossSummary = (...args: Parameters<Actions["getProfitLossSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProfitLossSummary"]>>>("src.backend.actions.ProfitLossReport.getProfitLossSummary", ...args);
export const getProfitLossChartData = (...args: Parameters<Actions["getProfitLossChartData"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProfitLossChartData"]>>>("src.backend.actions.ProfitLossReport.getProfitLossChartData", ...args);
export const getProfitLossTransactions = (...args: Parameters<Actions["getProfitLossTransactions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getProfitLossTransactions"]>>>("src.backend.actions.ProfitLossReport.getProfitLossTransactions", ...args);
