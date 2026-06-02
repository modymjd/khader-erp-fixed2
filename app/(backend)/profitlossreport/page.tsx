// {"router": "/profitlossreport", "id": "b57", "en_name": "ProfitLossReport"}
'use client';

import { useProfitLossReport } from '@/backend/hooks/useProfitLossReport';
import { ProfitLossReportView } from '@/backend/components/ProfitLossReportView';
export default function ProfitLossReportPage() {
  const {
    state,
    handlers
  } = useProfitLossReport();
  return <ProfitLossReportView state={state} handlers={handlers} />;
}
