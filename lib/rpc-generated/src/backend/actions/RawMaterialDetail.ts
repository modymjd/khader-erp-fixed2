/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/RawMaterialDetail');

export const getRawMaterialDetail = (...args: Parameters<Actions["getRawMaterialDetail"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialDetail"]>>>("src.backend.actions.RawMaterialDetail.getRawMaterialDetail", ...args);
export const getRawMaterialConsumptionSummary = (...args: Parameters<Actions["getRawMaterialConsumptionSummary"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialConsumptionSummary"]>>>("src.backend.actions.RawMaterialDetail.getRawMaterialConsumptionSummary", ...args);
export const getRawMaterialMovements = (...args: Parameters<Actions["getRawMaterialMovements"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialMovements"]>>>("src.backend.actions.RawMaterialDetail.getRawMaterialMovements", ...args);
export const getRawMaterialPurchases = (...args: Parameters<Actions["getRawMaterialPurchases"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getRawMaterialPurchases"]>>>("src.backend.actions.RawMaterialDetail.getRawMaterialPurchases", ...args);
export const logManualMovement = (...args: Parameters<Actions["logManualMovement"]>) => 
  rpcCall<Awaited<ReturnType<Actions["logManualMovement"]>>>("src.backend.actions.RawMaterialDetail.logManualMovement", ...args);
