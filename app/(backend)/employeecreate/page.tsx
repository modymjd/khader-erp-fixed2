// {"router": "/employeecreate", "id": "b31", "en_name": "EmployeeCreate"}
'use client';

import { useEmployeeCreate } from '@/backend/hooks/useEmployeeCreate';
import { EmployeeCreateView } from '@/backend/components/EmployeeCreateView';
export default function EmployeeCreatePage() {
  const {
    state,
    handlers
  } = useEmployeeCreate();
  return <EmployeeCreateView state={state} handlers={handlers} />;
}
