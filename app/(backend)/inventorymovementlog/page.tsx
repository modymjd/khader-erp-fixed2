// {"router": "/inventorymovementlog", "id": "b25", "en_name": "InventoryMovementLog"}
'use client';

import { useInventoryMovementLog } from '@/backend/hooks/useInventoryMovementLog';
import { InventoryMovementLogView } from '@/backend/components/InventoryMovementLogView';
export default function InventoryMovementLogPage() {
  const {
    state,
    handlers
  } = useInventoryMovementLog();
  return <InventoryMovementLogView state={state} handlers={handlers} />;
}
