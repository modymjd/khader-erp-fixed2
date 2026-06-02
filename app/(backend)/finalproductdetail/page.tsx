// {"router": "/finalproductdetail", "id": "b23", "en_name": "FinalProductDetail"}
'use client';

import { useFinalProductDetail } from '@/backend/hooks/useFinalProductDetail';
import { FinalProductDetailView } from '@/backend/components/FinalProductDetailView';
export default function FinalProductDetailPage() {
  const {
    state,
    handlers
  } = useFinalProductDetail();
  return <FinalProductDetailView state={state} handlers={handlers} />;
}
