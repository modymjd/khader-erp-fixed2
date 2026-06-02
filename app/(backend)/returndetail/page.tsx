// {"router": "/returndetail", "id": "b47", "en_name": "ReturnDetail"}
'use client';

import { useReturnDetail } from '@/backend/hooks/useReturnDetail';
import { ReturnDetailView } from '@/backend/components/ReturnDetailView';
export default function ReturnDetailPage() {
  const {
    state,
    handlers
  } = useReturnDetail();
  return <ReturnDetailView state={state} handlers={handlers} />;
}
