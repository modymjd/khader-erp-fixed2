// {"router": "/expenseanalytics", "id": "b51", "en_name": "ExpenseAnalytics"}
'use client';

import { useExpenseAnalytics } from '@/backend/hooks/useExpenseAnalytics';
import { ExpenseAnalyticsView } from '@/backend/components/ExpenseAnalyticsView';
export default function ExpenseAnalyticsPage() {
  const {
    state,
    handlers
  } = useExpenseAnalytics();
  return <ExpenseAnalyticsView state={state} handlers={handlers} />;
}
