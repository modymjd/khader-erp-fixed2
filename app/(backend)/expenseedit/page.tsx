// {"router": "/expenseedit", "id": "b50", "en_name": "ExpenseEdit"}
'use client';

import { useExpenseEdit } from '@/backend/hooks/useExpenseEdit';
import { ExpenseEditView } from '@/backend/components/ExpenseEditView';
export default function ExpenseEditPage() {
  const {
    state,
    handlers
  } = useExpenseEdit();
  return <ExpenseEditView state={state} handlers={handlers} />;
}
