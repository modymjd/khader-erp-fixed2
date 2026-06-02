/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/AuditLogs');

export const getAuditLogList = (...args: Parameters<Actions["getAuditLogList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAuditLogList"]>>>("src.backend.actions.AuditLogs.getAuditLogList", ...args);
export const getAuditLogDetail = (...args: Parameters<Actions["getAuditLogDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAuditLogDetail"]>>>("src.backend.actions.AuditLogs.getAuditLogDetail", ...args);
export const getAuditLogFilterOptions = (...args: Parameters<Actions["getAuditLogFilterOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAuditLogFilterOptions"]>>>("src.backend.actions.AuditLogs.getAuditLogFilterOptions", ...args);
