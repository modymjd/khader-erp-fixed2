// {"router": "/payrollreports", "id": "b56", "en_name": "PayrollReports"}
'use client';

import { usePayrollReports } from '@/backend/hooks/usePayrollReports';
import { PayrollReportsView } from '@/backend/components/PayrollReportsView';
export default function PayrollReportsPage() {
  const {
    state,
    handlers
  } = usePayrollReports();
  return <PayrollReportsView state={state} handlers={handlers} />;
}
