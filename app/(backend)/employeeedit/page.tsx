// {"router": "/employeeedit", "id": "b33", "en_name": "EmployeeEdit"}
'use client';

import { useEmployeeEdit } from '@/backend/hooks/useEmployeeEdit';
import { EmployeeEditView } from '@/backend/components/EmployeeEditView';
export default function EmployeeEditPage() {
  const {
    state,
    handlers
  } = useEmployeeEdit();
  return <EmployeeEditView state={state} handlers={handlers} />;
}
