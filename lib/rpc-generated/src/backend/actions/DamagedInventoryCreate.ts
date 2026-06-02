/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/DamagedInventoryCreate');

export const getItemsForDamageForm = (...args: Parameters<Actions["getItemsForDamageForm"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getItemsForDamageForm"]>>>("src.backend.actions.DamagedInventoryCreate.getItemsForDamageForm", ...args);
export const getActiveEmployees = (...args: Parameters<Actions["getActiveEmployees"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveEmployees"]>>>("src.backend.actions.DamagedInventoryCreate.getActiveEmployees", ...args);
export const createDamageRecord = (...args: Parameters<Actions["createDamageRecord"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createDamageRecord"]>>>("src.backend.actions.DamagedInventoryCreate.createDamageRecord", ...args);
