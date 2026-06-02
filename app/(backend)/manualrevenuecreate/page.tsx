// {"router": "/manualrevenuecreate", "id": "b53", "en_name": "ManualRevenueCreate"}
'use client';

import { useManualRevenueCreate } from '@/backend/hooks/useManualRevenueCreate';
import { ManualRevenueCreateView } from '@/backend/components/ManualRevenueCreateView';
export default function ManualRevenueCreatePage() {
  const {
    state,
    handlers
  } = useManualRevenueCreate();
  return <ManualRevenueCreateView state={state} handlers={handlers} />;
}
