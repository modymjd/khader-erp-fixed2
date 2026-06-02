// {"router": "/payrolllist", "id": "b36", "en_name": "PayrollList"}
'use client';

import { usePayrollList } from '@/backend/hooks/usePayrollList';
import { PayrollListView } from '@/backend/components/PayrollListView';
export default function PayrollListPage() {
  const {
    state,
    handlers
  } = usePayrollList();
  return <PayrollListView state={state} handlers={handlers} />;
}
