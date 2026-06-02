// {"router": "/rawmaterialdetail", "id": "b16", "en_name": "RawMaterialDetail"}
'use client';

import { useRawMaterialDetail } from '@/backend/hooks/useRawMaterialDetail';
import { RawMaterialDetailView } from '@/backend/components/RawMaterialDetailView';
export default function RawMaterialDetailPage() {
  const {
    state,
    handlers
  } = useRawMaterialDetail();
  return <RawMaterialDetailView state={state} handlers={handlers} />;
}
