// {"router": "/employeelist", "id": "b30", "en_name": "EmployeeList"}
'use client';

import { useEmployeeList } from '@/backend/hooks/useEmployeeList';
import { EmployeeListView } from '@/backend/components/EmployeeListView';
export default function EmployeeListPage() {
  const {
    state,
    handlers
  } = useEmployeeList();
  return <EmployeeListView state={state} handlers={handlers} />;
}
