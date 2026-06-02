// {"router": "/attendancedashboard", "id": "b34", "en_name": "AttendanceDashboard"}
'use client';

import { useAttendanceDashboard } from '@/backend/hooks/useAttendanceDashboard';
import { AttendanceDashboardView } from '@/backend/components/AttendanceDashboardView';
export default function AttendanceDashboardPage() {
  const {
    state,
    handlers
  } = useAttendanceDashboard();
  return <AttendanceDashboardView state={state} handlers={handlers} />;
}
