/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/RawMaterialList');

export const getRawMaterialList = (...args: Parameters<Actions["getRawMaterialList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialList"]>>>("src.backend.actions.RawMaterialList.getRawMaterialList", ...args);
export const getRawMaterialFilterOptions = (...args: Parameters<Actions["getRawMaterialFilterOptions"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialFilterOptions"]>>>("src.backend.actions.RawMaterialList.getRawMaterialFilterOptions", ...args);
export const exportRawMaterialList = (...args: Parameters<Actions["exportRawMaterialList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["exportRawMaterialList"]>>>("src.backend.actions.RawMaterialList.exportRawMaterialList", ...args);
