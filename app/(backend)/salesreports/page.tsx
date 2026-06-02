// {"router": "/salesreports", "id": "b54", "en_name": "SalesReports"}
'use client';

import { useSalesReports } from '@/backend/hooks/useSalesReports';
import { SalesReportsView } from '@/backend/components/SalesReportsView';
export default function SalesReportsPage() {
  const {
    state,
    handlers
  } = useSalesReports();
  return <SalesReportsView state={state} handlers={handlers} />;
}
