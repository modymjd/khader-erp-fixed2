// {"router": "/myaccountsecurity", "id": "f07", "en_name": "MyAccountSecurity"}
'use client';

import { useMyAccountSecurity } from '@/frontend/hooks/useMyAccountSecurity';
import { MyAccountSecurityView } from '@/frontend/components/MyAccountSecurityView';
export default function MyAccountSecurityPage() {
  const {
    state,
    handlers
  } = useMyAccountSecurity();
  return <MyAccountSecurityView state={state} handlers={handlers} />;
}
