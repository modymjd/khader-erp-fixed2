// {"router": "/customeredit", "id": "b08", "en_name": "CustomerEdit"}
'use client';

import { useCustomerEdit } from '@/backend/hooks/useCustomerEdit';
import { CustomerEditView } from '@/backend/components/CustomerEditView';
export default function CustomerEditPage() {
  const {
    state,
    handlers
  } = useCustomerEdit();
  return <CustomerEditView state={state} handlers={handlers} />;
}
