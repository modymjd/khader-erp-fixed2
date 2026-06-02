/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/SupplierCreate');

export const createSupplier = (...args: Parameters<Actions["createSupplier"]>) => 
  rpcCall<Awaited<ReturnType<Actions["createSupplier"]>>>("src.backend.actions.SupplierCreate.createSupplier", ...args);
