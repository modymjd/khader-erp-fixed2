/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/AttendanceRecords');

export const getAttendanceList = (...args: Parameters<Actions["getAttendanceList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getAttendanceList"]>>>("src.backend.actions.AttendanceRecords.getAttendanceList", ...args);
export const correctAttendance = (...args: Parameters<Actions["correctAttendance"]>) => 
  rpcCall<Awaited<ReturnType<Actions["correctAttendance"]>>>("src.backend.actions.AttendanceRecords.correctAttendance", ...args);
export const getFilterOptions = (...args: Parameters<Actions["getFilterOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFilterOptions"]>>>("src.backend.actions.AttendanceRecords.getFilterOptions", ...args);
