// {"router": "/materialpurchaselist", "id": "b18", "en_name": "MaterialPurchaseList"}
'use client';

import { useMaterialPurchaseList } from '@/backend/hooks/useMaterialPurchaseList';
import { MaterialPurchaseListView } from '@/backend/components/MaterialPurchaseListView';
export default function MaterialPurchaseListPage() {
  const {
    state,
    handlers
  } = useMaterialPurchaseList();
  return <MaterialPurchaseListView state={state} handlers={handlers} />;
}
