// {"router": "/expensecreate", "id": "b49", "en_name": "ExpenseCreate"}
'use client';

import { useExpenseCreate } from '@/backend/hooks/useExpenseCreate';
import { ExpenseCreateView } from '@/backend/components/ExpenseCreateView';
export default function ExpenseCreatePage() {
  const {
    state,
    handlers
  } = useExpenseCreate();
  return <ExpenseCreateView state={state} handlers={handlers} />;
}
