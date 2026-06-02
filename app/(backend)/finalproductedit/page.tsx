// {"router": "/finalproductedit", "id": "b24", "en_name": "FinalProductEdit"}
'use client';

import { useFinalProductEdit } from '@/backend/hooks/useFinalProductEdit';
import { FinalProductEditView } from '@/backend/components/FinalProductEditView';
export default function FinalProductEditPage() {
  const {
    state,
    handlers
  } = useFinalProductEdit();
  return <FinalProductEditView state={state} handlers={handlers} />;
}
