// {"router": "/myattendance", "id": "f05", "en_name": "MyAttendance"}
'use client';

import { useMyAttendance } from '@/frontend/hooks/useMyAttendance';
import { MyAttendanceView } from '@/frontend/components/MyAttendanceView';
export default function MyAttendancePage() {
  const {
    state,
    handlers
  } = useMyAttendance();
  return <MyAttendanceView state={state} handlers={handlers} />;
}
