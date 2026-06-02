// {"router": "/rawmaterialcreate", "id": "b15", "en_name": "RawMaterialCreate"}
'use client';

import { useRawMaterialCreate } from '@/backend/hooks/useRawMaterialCreate';
import { RawMaterialCreateView } from '@/backend/components/RawMaterialCreateView';
export default function RawMaterialCreatePage() {
  const {
    state,
    handlers
  } = useRawMaterialCreate();
  return <RawMaterialCreateView state={state} handlers={handlers} />;
}
