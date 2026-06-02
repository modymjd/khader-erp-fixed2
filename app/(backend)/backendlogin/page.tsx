// {"router": "/backendlogin", "id": "b01", "en_name": "BackendLogin"}
'use client';

import { useBackendLogin } from '@/backend/hooks/useBackendLogin';
import { BackendLoginView } from '@/backend/components/BackendLoginView';
export default function BackendLoginPage() {
  const {
    state,
    handlers
  } = useBackendLogin();
  return <BackendLoginView state={state} handlers={handlers} />;
}
