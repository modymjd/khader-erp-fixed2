// {"router": "/damagedinventorylist", "id": "b43", "en_name": "DamagedInventoryList"}
'use client';

import { useDamagedInventoryList } from '@/backend/hooks/useDamagedInventoryList';
import { DamagedInventoryListView } from '@/backend/components/DamagedInventoryListView';
export default function DamagedInventoryListPage() {
  const {
    state,
    handlers
  } = useDamagedInventoryList();
  return <DamagedInventoryListView state={state} handlers={handlers} />;
}
