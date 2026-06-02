// {"router": "/materialpurchasecreate", "id": "b19", "en_name": "MaterialPurchaseCreate"}
'use client';

import { useMaterialPurchaseCreate } from '@/backend/hooks/useMaterialPurchaseCreate';
import { MaterialPurchaseCreateView } from '@/backend/components/MaterialPurchaseCreateView';
export default function MaterialPurchaseCreatePage() {
  const {
    state,
    handlers
  } = useMaterialPurchaseCreate();
  return <MaterialPurchaseCreateView state={state} handlers={handlers} />;
}
