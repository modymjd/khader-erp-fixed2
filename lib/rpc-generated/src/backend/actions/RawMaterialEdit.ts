/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/RawMaterialEdit');

export const getRawMaterialEditDetail = (...args: Parameters<Actions["getRawMaterialEditDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialEditDetail"]>>>("src.backend.actions.RawMaterialEdit.getRawMaterialEditDetail", ...args);
export const getActiveSuppliers = (...args: Parameters<Actions["getActiveSuppliers"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getActiveSuppliers"]>>>("src.backend.actions.RawMaterialEdit.getActiveSuppliers", ...args);
export const updateRawMaterial = (...args: Parameters<Actions["updateRawMaterial"]>) => 
  rpcCall<Awaited<ReturnType<Actions["updateRawMaterial"]>>>("src.backend.actions.RawMaterialEdit.updateRawMaterial", ...args);
