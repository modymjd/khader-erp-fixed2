// {"router": "/rawmateriallist", "id": "b14", "en_name": "RawMaterialList"}
'use client';

import { useRawMaterialList } from '@/backend/hooks/useRawMaterialList';
import { RawMaterialListView } from '@/backend/components/RawMaterialListView';
export default function RawMaterialListPage() {
  const {
    state,
    handlers
  } = useRawMaterialList();
  return <RawMaterialListView state={state} handlers={handlers} />;
}
