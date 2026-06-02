// {"router": "/customercreate", "id": "b06", "en_name": "CustomerCreate"}
'use client';

import { useCustomerCreate } from '@/backend/hooks/useCustomerCreate';
import { CustomerCreateView } from '@/backend/components/CustomerCreateView';
export default function CustomerCreatePage() {
  const {
    state,
    handlers
  } = useCustomerCreate();
  return <CustomerCreateView state={state} handlers={handlers} />;
}
