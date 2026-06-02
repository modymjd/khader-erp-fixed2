// {"router": "/rawmaterialedit", "id": "b17", "en_name": "RawMaterialEdit"}
'use client';

import { useRawMaterialEdit } from '@/backend/hooks/useRawMaterialEdit';
import { RawMaterialEditView } from '@/backend/components/RawMaterialEditView';
export default function RawMaterialEditPage() {
  const {
    state,
    handlers
  } = useRawMaterialEdit();
  return <RawMaterialEditView state={state} handlers={handlers} />;
}
