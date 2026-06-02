// {"router": "/accessrequests", "id": "b61", "en_name": "AccessRequests"}
'use client';

import { useAccessRequests } from '@/backend/hooks/useAccessRequests';
import { AccessRequestsView } from '@/backend/components/AccessRequestsView';
export default function AccessRequestsPage() {
  const {
    state,
    handlers
  } = useAccessRequests();
  return <AccessRequestsView state={state} handlers={handlers} />;
}
