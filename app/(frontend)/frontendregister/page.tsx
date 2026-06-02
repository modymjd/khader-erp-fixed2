// {"router": "/frontendregister", "id": "f02", "en_name": "FrontendRegister"}
'use client';

import { useFrontendRegister } from '@/frontend/hooks/useFrontendRegister';
import { FrontendRegisterView } from '@/frontend/components/FrontendRegisterView';
export default function FrontendRegisterPage() {
  const {
    state,
    handlers
  } = useFrontendRegister();
  return <FrontendRegisterView state={state} handlers={handlers} />;
}
