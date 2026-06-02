// {"router": "/supplierlist", "id": "b26", "en_name": "SupplierList"}
'use client';

import { useSupplierList } from '@/backend/hooks/useSupplierList';
import { SupplierListView } from '@/backend/components/SupplierListView';
export default function SupplierListPage() {
  const {
    state,
    handlers
  } = useSupplierList();
  return <SupplierListView state={state} handlers={handlers} />;
}
