// {"router": "/expenselist", "id": "b48", "en_name": "ExpenseList"}
'use client';

import { useExpenseList } from '@/backend/hooks/useExpenseList';
import { ExpenseListView } from '@/backend/components/ExpenseListView';
export default function ExpenseListPage() {
  const {
    state,
    handlers
  } = useExpenseList();
  return <ExpenseListView state={state} handlers={handlers} />;
}
