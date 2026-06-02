// {"router": "/finalproductcreate", "id": "b22", "en_name": "FinalProductCreate"}
'use client';

import { useFinalProductCreate } from '@/backend/hooks/useFinalProductCreate';
import { FinalProductCreateView } from '@/backend/components/FinalProductCreateView';
export default function FinalProductCreatePage() {
  const {
    state,
    handlers
  } = useFinalProductCreate();
  return <FinalProductCreateView state={state} handlers={handlers} />;
}
