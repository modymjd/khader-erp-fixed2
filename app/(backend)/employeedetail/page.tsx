// {"router": "/employeedetail", "id": "b32", "en_name": "EmployeeDetail"}
'use client';

import { useEmployeeDetail } from '@/backend/hooks/useEmployeeDetail';
import { EmployeeDetailView } from '@/backend/components/EmployeeDetailView';
export default function EmployeeDetailPage() {
  const {
    state,
    handlers
  } = useEmployeeDetail();
  return <EmployeeDetailView state={state} handlers={handlers} />;
}
