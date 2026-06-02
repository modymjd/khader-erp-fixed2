// {"router": "/productionordercreate", "id": "b40", "en_name": "ProductionOrderCreate"}
'use client';

import { useProductionOrderCreate } from '@/backend/hooks/useProductionOrderCreate';
import { ProductionOrderCreateView } from '@/backend/components/ProductionOrderCreateView';
export default function ProductionOrderCreatePage() {
  const {
    state,
    handlers
  } = useProductionOrderCreate();
  return <ProductionOrderCreateView state={state} handlers={handlers} />;
}
