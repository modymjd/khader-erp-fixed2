// {"router": "/productionorderdetail", "id": "b41", "en_name": "ProductionOrderDetail"}
'use client';

import { useProductionOrderDetail } from '@/backend/hooks/useProductionOrderDetail';
import { ProductionOrderDetailView } from '@/backend/components/ProductionOrderDetailView';
export default function ProductionOrderDetailPage() {
  const {
    state,
    handlers
  } = useProductionOrderDetail();
  return <ProductionOrderDetailView state={state} handlers={handlers} />;
}
