// {"router": "/orderdetail", "id": "b12", "en_name": "OrderDetail"}
'use client';

import { useOrderDetail } from '@/backend/hooks/useOrderDetail';
import { OrderDetailView } from '@/backend/components/OrderDetailView';
export default function OrderDetailPage() {
  const {
    state,
    handlers
  } = useOrderDetail();
  return <OrderDetailView state={state} handlers={handlers} />;
}
