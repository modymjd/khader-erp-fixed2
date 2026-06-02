// {"router": "/finalproductlist", "id": "b21", "en_name": "FinalProductList"}
'use client';

import { useFinalProductList } from '@/backend/hooks/useFinalProductList';
import { FinalProductListView } from '@/backend/components/FinalProductListView';
export default function FinalProductListPage() {
  const {
    state,
    handlers
  } = useFinalProductList();
  return <FinalProductListView state={state} handlers={handlers} />;
}
