// {"router": "/inventoryreports", "id": "b55", "en_name": "InventoryReports"}
'use client';

import { useInventoryReports } from '@/backend/hooks/useInventoryReports';
import { InventoryReportsView } from '@/backend/components/InventoryReportsView';
export default function InventoryReportsPage() {
  const {
    state,
    handlers
  } = useInventoryReports();
  return <InventoryReportsView state={state} handlers={handlers} />;
}
