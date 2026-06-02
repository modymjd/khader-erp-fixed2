// {"router": "/backuprestore", "id": "b64", "en_name": "BackupRestore"}
'use client';

import { useBackupRestore } from '@/backend/hooks/useBackupRestore';
import { BackupRestoreView } from '@/backend/components/BackupRestoreView';
export default function BackupRestorePage() {
  const {
    state,
    handlers
  } = useBackupRestore();
  return <BackupRestoreView state={state} handlers={handlers} />;
}
