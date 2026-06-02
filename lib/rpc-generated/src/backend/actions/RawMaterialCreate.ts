/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/RawMaterialCreate');

export const getSuppliersForSelect = (...args: Parameters<Actions["getSuppliersForSelect"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSuppliersForSelect"]>>>("src.backend.actions.RawMaterialCreate.getSuppliersForSelect", ...args);
export const getSupplierSnapshot = (...args: Parameters<Actions["getSupplierSnapshot"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getSupplierSnapshot"]>>>("src.backend.actions.RawMaterialCreate.getSupplierSnapshot", ...args);
export const getMaterialTypesForSelect = (...args: Parameters<Actions["getMaterialTypesForSelect"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMaterialTypesForSelect"]>>>("src.backend.actions.RawMaterialCreate.getMaterialTypesForSelect", ...args);
export const getMeasurementUnitsForSelect = (...args: Parameters<Actions["getMeasurementUnitsForSelect"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getMeasurementUnitsForSelect"]>>>("src.backend.actions.RawMaterialCreate.getMeasurementUnitsForSelect", ...args);
export const createRawMaterial = (...args: Parameters<Actions["createRawMaterial"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createRawMaterial"]>>>("src.backend.actions.RawMaterialCreate.createRawMaterial", ...args);
