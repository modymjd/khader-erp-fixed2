// {"router": "/orderlist", "id": "b10", "en_name": "OrderList"}
'use client';

import { useOrderList } from '@/backend/hooks/useOrderList';
import { OrderListView } from '@/backend/components/OrderListView';
export default function OrderListPage() {
  const {
    state,
    handlers
  } = useOrderList();
  return <OrderListView state={state} handlers={handlers} />;
}
