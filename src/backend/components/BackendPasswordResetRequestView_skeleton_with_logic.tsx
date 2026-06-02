'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackendPasswordResetRequest, BackendLogin } from '@/backend/route-params';
import type { SystemRole, SubmitResetRequestInput } from '@/backend/actions/BackendPasswordResetRequest';
import { submitPasswordResetRequest } from '@/backend/actions/BackendPasswordResetRequest';
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

// ===== 枚举映射 =====
const SYSTEM_ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
interface FormFields {
  account: string;
  email: string;
  role: SystemRole | undefined;
}
export default function BackendPasswordResetRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status
  } = BackendPasswordResetRequest.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState<FormFields>({
    account: '',
    email: '',
    role: undefined
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmit = async () => {
    if (!formData.account || !formData.email || !formData.role) {
      toast.error("Please complete all fields");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload: SubmitResetRequestInput = {
        request_account: formData.account,
        request_email: formData.email,
        request_role: formData.role
      };
      await submitPasswordResetRequest(payload);

      // Navigate to SUCCESS status view upon completion
      BackendPasswordResetRequest.navigateToWithStatus(router, {
        status: 'SUCCESS'
      });
    } catch (error) {
      // Navigate to FAILED status view if the action throws an error (e.g. invalid credentials)
      BackendPasswordResetRequest.navigateToWithStatus(router, {
        status: 'FAILED'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r5795b21f601ffe12-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
      <header data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r60a9babf186f2c4e-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
        <h1 data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r30904e549c5d98b3-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Khader Factory ERP</h1>
        <h2 data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r129ebcec0b4070fc-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Password Reset Request</h2>
        <p data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r21c19c405db9be6b-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Administrative approval workflow is required for password resets.</p>
      </header>

      <section data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r8ac0559965ad7de4-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
        {(!status || status !== 'SUCCESS' && status !== 'FAILED') && <fieldset disabled={isSubmitting} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rcfb78d6b76c78182-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
            <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r2cdc5481d6ec2207-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              <Label htmlFor="account" data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r38017ce35c853c61-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Account ID</Label>
              <Input id="account" type="text" value={formData.account} onChange={e => handleFormFieldChange('account', e.target.value)} placeholder="Enter your account ID" data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r2ab36a34e0a53764-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r9a231dbe89084683-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              <Label htmlFor="email" data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r325c3407045e7754-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Registered Email Address</Label>
              <Input id="email" type="email" value={formData.email} onChange={e => handleFormFieldChange('email', e.target.value)} placeholder="Enter your registered email" data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r63780c6085ba1849-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-ra896d881afe43455-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              <Label data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r4a1c4145aedcb790-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>System Role</Label>
              <Select value={formData.role} onValueChange={(val: SystemRole) => handleFormFieldChange('role', val)} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r51d188502f1ce927-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rfe93affab85172d1-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
                  <SelectValue placeholder="Select a role" data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r5009c888eac7c35d-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rda6abea686bbfeef-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
                  {(Object.keys(SYSTEM_ROLE_LABELS) as SystemRole[]).map((roleKey, index) => <SelectItem key={roleKey} value={roleKey} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r39764cbc4176c833-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic' data-api-in-loop='1'>
                      {SYSTEM_ROLE_LABELS[roleKey]}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r5ff66d81d3164df4-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              <Button onClick={handleSubmit} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r9a96349050b7f3d3-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
                Submit Request
              </Button>
            </div>
          </fieldset>}

        {status === 'SUCCESS' && <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rd54e9c7eaad39cc8-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
            <span data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r9468d0d91e7349f5-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>[Icon: Checkmark]</span>
            <h3 data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r3ea7e4ca9012186f-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Request Logged</h3>
            <p data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rc67633fa299c1fe5-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>An administrator will review your request. Upon approval, a forced password update will be required during your next login attempt.</p>
            <Button onClick={() => BackendLogin.navigateTo(router)} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r2330151272aa2161-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              Go to Login
            </Button>
          </div>}

        {status === 'FAILED' && <div data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r7af3590b951e5d58-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
            <span data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rf4ffa545b9e71b43-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>[Icon: Warning]</span>
            <h3 data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-ra28b20154d6c7e27-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Request Denied</h3>
            <p data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rdb46defbe9fd4ab2-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Your password reset request could not be processed. Please check your credentials and try again.</p>
            <Button onClick={() => BackendPasswordResetRequest.navigateTo(router)} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r14c8e24a80723609-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
              Try Again
            </Button>
          </div>}
      </section>

      <footer data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r0d7f5862552ae5f9-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
        <hr data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-rb27c6221d733cba2-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic' />
        <Button variant="link" onClick={() => BackendLogin.navigateTo(router)} data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r84026032b85d8187-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
          Back to Login
        </Button>
      </footer>

      <aside data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r940ad53adbee236c-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>
        <span data-api-unique-id='backendpasswordresetrequestview-skeleton-with-logic-r6e707278124a00af-s3139994085' data-api-unique-page-name='src/backend/components/BackendPasswordResetRequestView_skeleton_with_logic'>Environment: Production | Secure Connection Established</span>
      </aside>
    </main>;
}