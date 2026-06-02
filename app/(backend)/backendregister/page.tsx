// {"router": "/backendregister", "id": "b02", "en_name": "BackendRegister"}
'use client';

import { useBackendRegister } from '@/backend/hooks/useBackendRegister';
import { BackendRegisterView } from '@/backend/components/BackendRegisterView';
export default function BackendRegisterPage() {
  const {
    state,
    handlers
  } = useBackendRegister();
  return <BackendRegisterView state={state} handlers={handlers} />;
}
