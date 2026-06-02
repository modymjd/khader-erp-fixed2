// {"router": "/mysalary", "id": "f06", "en_name": "MySalary"}
'use client';

import { useMySalary } from '@/frontend/hooks/useMySalary';
import { MySalaryView } from '@/frontend/components/MySalaryView';
export default function MySalaryPage() {
  const {
    state,
    handlers
  } = useMySalary();
  return <MySalaryView state={state} handlers={handlers} />;
}
