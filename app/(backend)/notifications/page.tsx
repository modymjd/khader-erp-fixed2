// {"router": "/notifications", "id": "b58", "en_name": "Notifications"}
'use client';

import { useNotifications } from '@/backend/hooks/useNotifications';
import { NotificationsView } from '@/backend/components/NotificationsView';
export default function NotificationsPage() {
  const {
    state,
    handlers
  } = useNotifications();
  return <NotificationsView state={state} handlers={handlers} />;
}
