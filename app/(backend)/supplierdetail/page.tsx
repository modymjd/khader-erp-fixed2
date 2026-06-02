// {"router": "/supplierdetail", "id": "b28", "en_name": "SupplierDetail"}
'use client';

import { useSupplierDetail } from '@/backend/hooks/useSupplierDetail';
import { SupplierDetailView } from '@/backend/components/SupplierDetailView';
export default function SupplierDetailPage() {
  const {
    state,
    handlers
  } = useSupplierDetail();
  return <SupplierDetailView state={state} handlers={handlers} />;
}
