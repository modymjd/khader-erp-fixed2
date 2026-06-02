/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/BackupRestore');

export const getSnapshotsList = (...args: Parameters<Actions["getSnapshotsList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSnapshotsList"]>>>("src.backend.actions.BackupRestore.getSnapshotsList", ...args);
export const getSnapshotDetail = (...args: Parameters<Actions["getSnapshotDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSnapshotDetail"]>>>("src.backend.actions.BackupRestore.getSnapshotDetail", ...args);
export const getBackupDashboardStats = (...args: Parameters<Actions["getBackupDashboardStats"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getBackupDashboardStats"]>>>("src.backend.actions.BackupRestore.getBackupDashboardStats", ...args);
export const createSnapshot = (...args: Parameters<Actions["createSnapshot"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createSnapshot"]>>>("src.backend.actions.BackupRestore.createSnapshot", ...args);
export const restoreSnapshot = (...args: Parameters<Actions["restoreSnapshot"]>) => 
  rpcCall<Awaited<ReturnType<Actions["restoreSnapshot"]>>>("src.backend.actions.BackupRestore.restoreSnapshot", ...args);
