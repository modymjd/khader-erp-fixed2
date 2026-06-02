/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/AttendanceDashboard');

export const getDashboardStats = (...args: Parameters<Actions["getDashboardStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDashboardStats"]>>>("src.backend.actions.AttendanceDashboard.getDashboardStats", ...args);
export const getShiftOptions = (...args: Parameters<Actions["getShiftOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getShiftOptions"]>>>("src.backend.actions.AttendanceDashboard.getShiftOptions", ...args);
export const getTodayAttendanceList = (...args: Parameters<Actions["getTodayAttendanceList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getTodayAttendanceList"]>>>("src.backend.actions.AttendanceDashboard.getTodayAttendanceList", ...args);
export const getExceptionsList = (...args: Parameters<Actions["getExceptionsList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getExceptionsList"]>>>("src.backend.actions.AttendanceDashboard.getExceptionsList", ...args);
export const processCheckIn = (...args: Parameters<Actions["processCheckIn"]>) => 
  rpcCall<Awaited<ReturnType<Actions["processCheckIn"]>>>("src.backend.actions.AttendanceDashboard.processCheckIn", ...args);
export const processCheckOut = (...args: Parameters<Actions["processCheckOut"]>) => 
  rpcCall<Awaited<ReturnType<Actions["processCheckOut"]>>>("src.backend.actions.AttendanceDashboard.processCheckOut", ...args);
export const addAttendanceNote = (...args: Parameters<Actions["addAttendanceNote"]>) => 
  rpcCall<Awaited<ReturnType<Actions["addAttendanceNote"]>>>("src.backend.actions.AttendanceDashboard.addAttendanceNote", ...args);
export const escalateException = (...args: Parameters<Actions["escalateException"]>) => 
  rpcCall<Awaited<ReturnType<Actions["escalateException"]>>>("src.backend.actions.AttendanceDashboard.escalateException", ...args);
export const escalateAllExceptions = (...args: Parameters<Actions["escalateAllExceptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["escalateAllExceptions"]>>>("src.backend.actions.AttendanceDashboard.escalateAllExceptions", ...args);
