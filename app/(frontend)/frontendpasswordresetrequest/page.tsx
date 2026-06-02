// {"router": "/frontendpasswordresetrequest", "id": "f03", "en_name": "FrontendPasswordResetRequest"}
'use client';

import { useFrontendPasswordResetRequest } from '@/frontend/hooks/useFrontendPasswordResetRequest';
import { FrontendPasswordResetRequestView } from '@/frontend/components/FrontendPasswordResetRequestView';
export default function FrontendPasswordResetRequestPage() {
  const {
    state,
    handlers
  } = useFrontendPasswordResetRequest();
  return <FrontendPasswordResetRequestView state={state} handlers={handlers} />;
}
