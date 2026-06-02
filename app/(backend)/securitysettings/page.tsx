// {"router": "/securitysettings", "id": "b62", "en_name": "SecuritySettings"}
'use client';

import { useSecuritySettings } from '@/backend/hooks/useSecuritySettings';
import { SecuritySettingsView } from '@/backend/components/SecuritySettingsView';
export default function SecuritySettingsPage() {
  const {
    state,
    handlers
  } = useSecuritySettings();
  return <SecuritySettingsView state={state} handlers={handlers} />;
}
