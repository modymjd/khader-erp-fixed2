// {"router": "/generalsettings", "id": "b59", "en_name": "GeneralSettings"}
'use client';

import { useGeneralSettings } from '@/backend/hooks/useGeneralSettings';
import { GeneralSettingsView } from '@/backend/components/GeneralSettingsView';
export default function GeneralSettingsPage() {
  const {
    state,
    handlers
  } = useGeneralSettings();
  return <GeneralSettingsView state={state} handlers={handlers} />;
}
