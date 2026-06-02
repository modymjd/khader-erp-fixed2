// {"router": "/returncreate", "id": "b46", "en_name": "ReturnCreate"}
'use client';

import { useReturnCreate } from '@/backend/hooks/useReturnCreate';
import { ReturnCreateView } from '@/backend/components/ReturnCreateView';
export default function ReturnCreatePage() {
  const {
    state,
    handlers
  } = useReturnCreate();
  return <ReturnCreateView state={state} handlers={handlers} />;
}
