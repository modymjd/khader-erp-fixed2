// {"router": "/payrollgenerate", "id": "b37", "en_name": "PayrollGenerate"}
'use client';

import { usePayrollGenerate } from '@/backend/hooks/usePayrollGenerate';
import { PayrollGenerateView } from '@/backend/components/PayrollGenerateView';
export default function PayrollGeneratePage() {
  const {
    state,
    handlers
  } = usePayrollGenerate();
  return <PayrollGenerateView state={state} handlers={handlers} />;
}
