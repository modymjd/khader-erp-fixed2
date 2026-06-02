// {"router": "/productionorderlist", "id": "b39", "en_name": "ProductionOrderList"}
'use client';

import { useProductionOrderList } from '@/backend/hooks/useProductionOrderList';
import { ProductionOrderListView } from '@/backend/components/ProductionOrderListView';
export default function ProductionOrderListPage() {
  const {
    state,
    handlers
  } = useProductionOrderList();
  return <ProductionOrderListView state={state} handlers={handlers} />;
}
