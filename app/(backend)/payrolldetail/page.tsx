// {"router": "/payrolldetail", "id": "b38", "en_name": "PayrollDetail"}
'use client';

import { usePayrollDetail } from '@/backend/hooks/usePayrollDetail';
import { PayrollDetailView } from '@/backend/components/PayrollDetailView';
export default function PayrollDetailPage() {
  const {
    state,
    handlers
  } = usePayrollDetail();
  return <PayrollDetailView state={state} handlers={handlers} />;
}
