/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/DamagedInventoryList');

export const getDamagedInventoryList = (...args: Parameters<Actions["getDamagedInventoryList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getDamagedInventoryList"]>>>("src.backend.actions.DamagedInventoryList.getDamagedInventoryList", ...args);
export const getEmployeeOptions = (...args: Parameters<Actions["getEmployeeOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getEmployeeOptions"]>>>("src.backend.actions.DamagedInventoryList.getEmployeeOptions", ...args);
