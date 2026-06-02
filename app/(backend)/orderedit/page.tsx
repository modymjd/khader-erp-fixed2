// {"router": "/orderedit", "id": "b13", "en_name": "OrderEdit"}
'use client';

import { useOrderEdit } from '@/backend/hooks/useOrderEdit';
import { OrderEditView } from '@/backend/components/OrderEditView';
export default function OrderEditPage() {
  const {
    state,
    handlers
  } = useOrderEdit();
  return <OrderEditView state={state} handlers={handlers} />;
}
