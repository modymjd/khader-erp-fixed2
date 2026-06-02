// {"router": "/suppliercreate", "id": "b27", "en_name": "SupplierCreate"}
'use client';

import { useSupplierCreate } from '@/backend/hooks/useSupplierCreate';
import { SupplierCreateView } from '@/backend/components/SupplierCreateView';
export default function SupplierCreatePage() {
  const {
    state,
    handlers
  } = useSupplierCreate();
  return <SupplierCreateView state={state} handlers={handlers} />;
}
