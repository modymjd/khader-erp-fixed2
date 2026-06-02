// {"router": "/returnlist", "id": "b45", "en_name": "ReturnList"}
'use client';

import { useReturnList } from '@/backend/hooks/useReturnList';
import { ReturnListView } from '@/backend/components/ReturnListView';
export default function ReturnListPage() {
  const {
    state,
    handlers
  } = useReturnList();
  return <ReturnListView state={state} handlers={handlers} />;
}
