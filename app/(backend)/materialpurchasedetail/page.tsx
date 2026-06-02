// {"router": "/materialpurchasedetail", "id": "b20", "en_name": "MaterialPurchaseDetail"}
'use client';

import { useMaterialPurchaseDetail } from '@/backend/hooks/useMaterialPurchaseDetail';
import { MaterialPurchaseDetailView } from '@/backend/components/MaterialPurchaseDetailView';
export default function MaterialPurchaseDetailPage() {
  const {
    state,
    handlers
  } = useMaterialPurchaseDetail();
  return <MaterialPurchaseDetailView state={state} handlers={handlers} />;
}
