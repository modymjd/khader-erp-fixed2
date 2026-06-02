/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/frontend/actions/MyAttendance');

export const getMyAttendanceDashboard = (...args: Parameters<Actions["getMyAttendanceDashboard"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMyAttendanceDashboard"]>>>("src.frontend.actions.MyAttendance.getMyAttendanceDashboard", ...args);
export const getMyAttendanceHistory = (...args: Parameters<Actions["getMyAttendanceHistory"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMyAttendanceHistory"]>>>("src.frontend.actions.MyAttendance.getMyAttendanceHistory", ...args);
export const checkIn = (...args: Parameters<Actions["checkIn"]>) => 
  rpcCall<Awaited<ReturnType<Actions["checkIn"]>>>("src.frontend.actions.MyAttendance.checkIn", ...args);
export const checkOut = (...args: Parameters<Actions["checkOut"]>) => 
  rpcCall<Awaited<ReturnType<Actions["checkOut"]>>>("src.frontend.actions.MyAttendance.checkOut", ...args);
