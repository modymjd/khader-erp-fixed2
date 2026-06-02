// {"router": "/auditlogs", "id": "b63", "en_name": "AuditLogs"}
'use client';

import { useAuditLogs } from '@/backend/hooks/useAuditLogs';
import { AuditLogsView } from '@/backend/components/AuditLogsView';
export default function AuditLogsPage() {
  const {
    state,
    handlers
  } = useAuditLogs();
  return <AuditLogsView state={state} handlers={handlers} />;
}
