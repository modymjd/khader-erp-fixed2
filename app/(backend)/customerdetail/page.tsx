// {"router": "/customerdetail", "id": "b07", "en_name": "CustomerDetail"}
'use client';

import { useCustomerDetail } from '@/backend/hooks/useCustomerDetail';
import { CustomerDetailView } from '@/backend/components/CustomerDetailView';
export default function CustomerDetailPage() {
  const {
    state,
    handlers
  } = useCustomerDetail();
  return <CustomerDetailView state={state} handlers={handlers} />;
}
