// {"router": "/supplieredit", "id": "b29", "en_name": "SupplierEdit"}
'use client';

import { useSupplierEdit } from '@/backend/hooks/useSupplierEdit';
import { SupplierEditView } from '@/backend/components/SupplierEditView';
export default function SupplierEditPage() {
  const {
    state,
    handlers
  } = useSupplierEdit();
  return <SupplierEditView state={state} handlers={handlers} />;
}
