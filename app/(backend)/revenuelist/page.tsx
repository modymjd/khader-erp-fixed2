// {"router": "/revenuelist", "id": "b52", "en_name": "RevenueList"}
'use client';

import { useRevenueList } from '@/backend/hooks/useRevenueList';
import { RevenueListView } from '@/backend/components/RevenueListView';
export default function RevenueListPage() {
  const {
    state,
    handlers
  } = useRevenueList();
  return <RevenueListView state={state} handlers={handlers} />;
}
