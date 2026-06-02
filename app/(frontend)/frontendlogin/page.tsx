// {"router": "/frontendlogin", "id": "f01", "en_name": "FrontendLogin"}
'use client';

import { useFrontendLogin } from '@/frontend/hooks/useFrontendLogin';
import { FrontendLoginView } from '@/frontend/components/FrontendLoginView';
export default function FrontendLoginPage() {
  const {
    state,
    handlers
  } = useFrontendLogin();
  return <FrontendLoginView state={state} handlers={handlers} />;
}
