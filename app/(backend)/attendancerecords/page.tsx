// {"router": "/attendancerecords", "id": "b35", "en_name": "AttendanceRecords"}
'use client';

import { useAttendanceRecords } from '@/backend/hooks/useAttendanceRecords';
import { AttendanceRecordsView } from '@/backend/components/AttendanceRecordsView';
export default function AttendanceRecordsPage() {
  const {
    state,
    handlers
  } = useAttendanceRecords();
  return <AttendanceRecordsView state={state} handlers={handlers} />;
}
