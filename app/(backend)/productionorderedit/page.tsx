// {"router": "/productionorderedit", "id": "b42", "en_name": "ProductionOrderEdit"}
'use client';

import { useProductionOrderEdit } from '@/backend/hooks/useProductionOrderEdit';
import { ProductionOrderEditView } from '@/backend/components/ProductionOrderEditView';
export default function ProductionOrderEditPage() {
  const {
    state,
    handlers
  } = useProductionOrderEdit();
  return <ProductionOrderEditView state={state} handlers={handlers} />;
}
