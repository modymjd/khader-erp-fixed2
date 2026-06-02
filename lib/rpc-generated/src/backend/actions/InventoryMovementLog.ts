/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/InventoryMovementLog');

export const getInventoryMovementLogList = (...args: Parameters<Actions["getInventoryMovementLogList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getInventoryMovementLogList"]>>>("src.backend.actions.InventoryMovementLog.getInventoryMovementLogList", ...args);
export const getRawMaterialOptions = (...args: Parameters<Actions["getRawMaterialOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialOptions"]>>>("src.backend.actions.InventoryMovementLog.getRawMaterialOptions", ...args);
export const getFinalProductOptions = (...args: Parameters<Actions["getFinalProductOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getFinalProductOptions"]>>>("src.backend.actions.InventoryMovementLog.getFinalProductOptions", ...args);
export const getUserOptions = (...args: Parameters<Actions["getUserOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getUserOptions"]>>>("src.backend.actions.InventoryMovementLog.getUserOptions", ...args);
