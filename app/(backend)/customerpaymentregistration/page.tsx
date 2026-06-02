// {"router": "/customerpaymentregistration", "id": "b09", "en_name": "CustomerPaymentRegistration"}
'use client';

import { useCustomerPaymentRegistration } from '@/backend/hooks/useCustomerPaymentRegistration';
import { CustomerPaymentRegistrationView } from '@/backend/components/CustomerPaymentRegistrationView';
export default function CustomerPaymentRegistrationPage() {
  const {
    state,
    handlers
  } = useCustomerPaymentRegistration();
  return <CustomerPaymentRegistrationView state={state} handlers={handlers} />;
}
