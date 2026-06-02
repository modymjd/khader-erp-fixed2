// {"router": "/backendpasswordresetrequest", "id": "b03", "en_name": "BackendPasswordResetRequest"}
'use client';

import { useBackendPasswordResetRequest } from '@/backend/hooks/useBackendPasswordResetRequest';
import { BackendPasswordResetRequestView } from '@/backend/components/BackendPasswordResetRequestView';
export default function BackendPasswordResetRequestPage() {
  const {
    state,
    handlers
  } = useBackendPasswordResetRequest();
  return <BackendPasswordResetRequestView state={state} handlers={handlers} />;
}
