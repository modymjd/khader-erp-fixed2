// {"router": "/ordercreate", "id": "b11", "en_name": "OrderCreate"}
'use client';

import { useOrderCreate } from '@/backend/hooks/useOrderCreate';
import { OrderCreateView } from '@/backend/components/OrderCreateView';
export default function OrderCreatePage() {
  const {
    state,
    handlers
  } = useOrderCreate();
  return <OrderCreateView state={state} handlers={handlers} />;
}
