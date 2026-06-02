'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FrontendRegister, FrontendLogin } from '@/frontend/route-params';
import type { SubmitRegistrationRequestInput, AccessRequestStatus, AccessRequestType, SystemUserRole, AuditActionType } from '@/frontend/actions/FrontendRegister';
import { submitRegistrationRequest } from '@/frontend/actions/FrontendRegister';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// ===== 枚举映射 =====
const ACCESS_REQUEST_STATUS_LABELS: Record<AccessRequestStatus, string> = {
  PENDING: 'Pending Approval',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
};
const ACCESS_REQUEST_TYPE_LABELS: Record<AccessRequestType, string> = {
  FRONTEND_REGISTER: 'Frontend Register',
  BACKEND_REGISTER: 'Backend Register',
  PASSWORD_RESET: 'Password Reset'
};
const SYSTEM_USER_ROLE_LABELS: Record<SystemUserRole, string> = {
  EMPLOYEE: 'Employee'
};
const AUDIT_ACTION_TYPE_LABELS: Record<AuditActionType, string> = {
  CREATE: 'Create'
};
export default function FrontendRegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const session = useUserSession();

  // ===== 页面入参 =====
  const params = useMemo(() => FrontendRegister.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [formData, setFormData] = useState<SubmitRegistrationRequestInput>({
    employee_code: '',
    account_designation: '',
    email_address: '',
    access_key: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    if (params.employeeCode) {
      setFormData(prev => ({
        ...prev,
        employee_code: params.employeeCode
      }));
    }
  }, [params.employeeCode]);

  // ===== Handlers =====
  const handleFormChange = <K extends keyof SubmitRegistrationRequestInput,>(field: K, value: SubmitRegistrationRequestInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleLanguageToggle = (lang: 'ar' | 'en') => {
    session.set({
      language: lang
    });
  };
  const handleSubmit = async () => {
    if (!formData.account_designation || !formData.email_address || !formData.access_key) {
      toast.error('Please fill in all required fields.');
      return;
    }
    try {
      setIsSubmitting(true);
      const output = await submitRegistrationRequest(formData);
      toast.success(output.message);
      FrontendLogin.navigateToWithStatus(router, {
        status: 'PENDING_APPROVAL'
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'System fault: Request failed');
    } finally {
      setIsSubmitting(false);
    }
  };
  const navigateToLogin = () => {
    FrontendLogin.navigateToDefault(router);
  };

  // ===== Render =====
  return <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r0b7d6524b586ebd0-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
      <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r9e9ceabc77cc247c-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
        <Button variant={session.language === 'ar' ? 'default' : 'outline'} onClick={() => handleLanguageToggle('ar')} data-api-unique-id='frontendregisterview-skeleton-with-logic-rba8c756fa5959879-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
          AR
        </Button>
        <Button variant={session.language === 'en' ? 'default' : 'outline'} onClick={() => handleLanguageToggle('en')} data-api-unique-id='frontendregisterview-skeleton-with-logic-r91e4d08b126bf0a0-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
          EN
        </Button>
      </div>

      <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r6530596ef1d07996-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
        <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r01d8ac6d0207d07c-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r12b9dfc2219b7db7-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <h2 data-api-unique-id='frontendregisterview-skeleton-with-logic-r71e60c28eddf8041-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>PERSONNEL AUTHORIZATION</h2>
            <p data-api-unique-id='frontendregisterview-skeleton-with-logic-r570cdc4bcc03cec1-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>Initialize system access request protocol</p>
          </div>

          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-ra6a037a304ebfb61-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-rc1b31b40b5338754-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendregisterview-skeleton-with-logic-r5e3585f485b904b0-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>EMPLOYEE ID</Label>
              <Input type="text" value={formData.employee_code} onChange={e => handleFormChange('employee_code', e.target.value)} data-api-unique-id='frontendregisterview-skeleton-with-logic-r940cd348d3ec7861-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic' />
            </div>
            
            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r01848cdda633868a-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendregisterview-skeleton-with-logic-r8efb2167f2bf8b51-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>ACCOUNT DESIGNATION</Label>
              <Input type="text" value={formData.account_designation} onChange={e => handleFormChange('account_designation', e.target.value)} data-api-unique-id='frontendregisterview-skeleton-with-logic-ra06e02ec97cb3a39-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-rfe9cbeed619f8d90-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendregisterview-skeleton-with-logic-r2d358048885c5523-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>SECURE COMMUNICATION (EMAIL)</Label>
              <Input type="email" value={formData.email_address} onChange={e => handleFormChange('email_address', e.target.value)} data-api-unique-id='frontendregisterview-skeleton-with-logic-rf802cd0aafc85961-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-ra0f698629553687b-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendregisterview-skeleton-with-logic-r79c6f0eb32e0f390-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>ACCESS KEY (PASSWORD)</Label>
              <Input type="password" value={formData.access_key} onChange={e => handleFormChange('access_key', e.target.value)} data-api-unique-id='frontendregisterview-skeleton-with-logic-rb8a7c45b494834de-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic' />
            </div>
          </div>

          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-rdeef63bbd862cda9-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <Button disabled={isSubmitting} onClick={handleSubmit} data-api-unique-id='frontendregisterview-skeleton-with-logic-re172d8f06b54eb91-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              SUBMIT AUTHORIZATION REQUEST
            </Button>
          </div>

          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-ra2f261e70ef93547-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <span data-api-unique-id='frontendregisterview-skeleton-with-logic-r3e51f4016d13c0a8-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>ALREADY HOLD CLEARANCE?</span>
            <Button variant="ghost" onClick={navigateToLogin} data-api-unique-id='frontendregisterview-skeleton-with-logic-r3e58a7f9918e2f3b-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              AUTHENTICATE
            </Button>
          </div>
        </div>

        <div data-api-unique-id='frontendregisterview-skeleton-with-logic-rb996e10ea737d583-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r51438892494efdae-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r45e8a44465629e35-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'></div>
            <h2 data-api-unique-id='frontendregisterview-skeleton-with-logic-r17c42354be8c0dec-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>KHADER FACTORY MASTER CONTROL</h2>
          </div>

          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r1d9e7841af8e9962-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-ra85ab4979cedd537-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'></div>
            <h3 data-api-unique-id='frontendregisterview-skeleton-with-logic-ra1f4fdb57103b970-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>IDENTITY VERIFICATION PROTOCOL</h3>
            <p data-api-unique-id='frontendregisterview-skeleton-with-logic-re98dbcdaa8055847-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
              The system will automatically cross-reference the submitted Employee ID and Email against active master data. A confirmed cryptographic match will auto-link your profile. Unmatched or new entries will default to a PENDING_APPROVAL state requiring central administrator clearance. All requests are strictly logged in the audit registry.
            </p>
          </div>

          <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r0277aad376a1f5d9-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='frontendregisterview-skeleton-with-logic-r96d387eb52a5a9c2-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'></div>
            <span data-api-unique-id='frontendregisterview-skeleton-with-logic-ra32775994a2c345a-s2491127384' data-api-unique-page-name='src/frontend/components/FrontendRegisterView_skeleton_with_logic'>SECURE UPLINK ESTABLISHED</span>
          </div>
        </div>
      </div>
    </div>;
}