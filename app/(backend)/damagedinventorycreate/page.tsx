// {"router": "/damagedinventorycreate", "id": "b44", "en_name": "DamagedInventoryCreate"}
'use client';

import { useDamagedInventoryCreate } from '@/backend/hooks/useDamagedInventoryCreate';
import { DamagedInventoryCreateView } from '@/backend/components/DamagedInventoryCreateView';
export default function DamagedInventoryCreatePage() {
  const {
    state,
    handlers
  } = useDamagedInventoryCreate();
  return <DamagedInventoryCreateView state={state} handlers={handlers} />;
}
