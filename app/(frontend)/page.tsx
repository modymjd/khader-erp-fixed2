// {"router": "/", "id": "f04", "en_name": "EmployeePersonalDashboard"}
'use client';

import { useEmployeePersonalDashboard } from '@/frontend/hooks/useEmployeePersonalDashboard';
import { EmployeePersonalDashboardView } from '@/frontend/components/EmployeePersonalDashboardView';
export default function EmployeePersonalDashboardPage() {
  const {
    state,
    handlers
  } = useEmployeePersonalDashboard();
  return <EmployeePersonalDashboardView state={state} handlers={handlers} />;
}
