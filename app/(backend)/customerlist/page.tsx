// {"router": "/customerlist", "id": "b05", "en_name": "CustomerList"}
'use client';

import { useCustomerList } from '@/backend/hooks/useCustomerList';
import { CustomerListView } from '@/backend/components/CustomerListView';
export default function CustomerListPage() {
  const {
    state,
    handlers
  } = useCustomerList();
  return <CustomerListView state={state} handlers={handlers} />;
}
