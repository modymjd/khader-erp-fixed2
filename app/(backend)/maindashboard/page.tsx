// {"router": "/maindashboard", "id": "b04", "en_name": "MainDashboard"}
'use client';

import { useMainDashboard } from '@/backend/hooks/useMainDashboard';
import { MainDashboardView } from '@/backend/components/MainDashboardView';
export default function MainDashboardPage() {
  const {
    state,
    handlers
  } = useMainDashboard();
  return <MainDashboardView state={state} handlers={handlers} />;
}
