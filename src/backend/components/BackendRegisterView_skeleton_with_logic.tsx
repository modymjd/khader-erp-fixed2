'use client';

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackendRegister, BackendLogin } from '@/backend/route-params';
import type { RequestedManagementRole, SubmitRegisterRequestInput } from '@/backend/actions/BackendRegister';
import { submitBackendRegisterRequest } from '@/backend/actions/BackendRegister';
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

// ===== Mappings =====
const ROLE_LABELS: Record<RequestedManagementRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager'
};
const VALID_ROLES = Object.keys(ROLE_LABELS);

// ===== Types =====
type FormFields = {
  staffIdentifier: string;
  requestedRole: RequestedManagementRole | '';
  account: string;
  email: string;
  password: string;
};
export default function BackendRegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== Route Params =====
  const params = useMemo(() => BackendRegister.getParams(searchParams), [searchParams]);
  const initialRole = useMemo(() => {
    return VALID_ROLES.includes(params.requestedRole) ? params.requestedRole as RequestedManagementRole : '';
  }, [params.requestedRole]);

  // ===== State =====
  const [form, setForm] = useState<FormFields>({
    staffIdentifier: params.staffIdentifier || '',
    requestedRole: initialRole,
    account: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ===== Computed =====
  const passwordStrength = useMemo(() => {
    if (!form.password) return 0;
    let score = 0;
    if (form.password.length > 5) score += 33;
    if (form.password.length > 8) score += 33;
    if (/[0-9]/.test(form.password) && /[a-zA-Z]/.test(form.password)) score += 34;
    return score;
  }, [form.password]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleTogglePassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);
  const handleGoToLogin = useCallback(() => {
    BackendLogin.navigateTo(router);
  }, [router]);
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.account || !form.email || !form.password || !form.requestedRole) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const payload: SubmitRegisterRequestInput = {
        account: form.account,
        email: form.email,
        password: form.password,
        requestedRole: form.requestedRole as RequestedManagementRole,
        staffIdentifier: form.staffIdentifier || undefined
      };
      await submitBackendRegisterRequest(payload);
      toast.success("Access request submitted successfully. Pending ADMIN approval.");
      handleGoToLogin();
    } catch (error: any) {
      toast.error(error.message || "Failed to submit access request.");
    } finally {
      setLoading(false);
    }
  }, [form, handleGoToLogin]);

  // ===== Render =====
  return <main data-api-unique-id='backendregisterview-skeleton-with-logic-r6b71e92a82f19aef-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
      <section data-api-unique-id='backendregisterview-skeleton-with-logic-r32269df548f197c9-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
        <header data-api-unique-id='backendregisterview-skeleton-with-logic-rbfedc82538ae48c4-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
          <h1 data-api-unique-id='backendregisterview-skeleton-with-logic-r3e8123f2fe03e320-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>KHADER FACTORY ERP</h1>
          <h2 data-api-unique-id='backendregisterview-skeleton-with-logic-rb10f4ea319769c1d-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Management Access Request</h2>
          <span data-api-unique-id='backendregisterview-skeleton-with-logic-r7684f4d5509ad57e-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Encrypted Connection</span>
        </header>

        <Alert variant="default" data-api-unique-id='backendregisterview-skeleton-with-logic-r3eb3becd3bab7ef3-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
          <AlertTitle data-api-unique-id='backendregisterview-skeleton-with-logic-rcab9c9b10661a4be-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Authorization Notice</AlertTitle>
          <AlertDescription data-api-unique-id='backendregisterview-skeleton-with-logic-r25a695b8bdc675cd-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
            Submitting this form creates an access request subject to ADMIN review. No immediate access will be granted upon submission.
            <br data-api-unique-id='backendregisterview-skeleton-with-logic-rf8e13c12a0c6cb76-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
            <span data-api-unique-id='backendregisterview-skeleton-with-logic-rf62512b3c6a5cdf3-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>[Status: PENDING_APPROVAL]</span>
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} data-api-unique-id='backendregisterview-skeleton-with-logic-rd7981af796a03c58-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
          <fieldset disabled={loading} data-api-unique-id='backendregisterview-skeleton-with-logic-r5a5687c7421f20d0-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
            <div data-api-unique-id='backendregisterview-skeleton-with-logic-rdc543faedacc1472-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
              <div data-api-unique-id='backendregisterview-skeleton-with-logic-ra03c697129f14b55-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <label data-api-unique-id='backendregisterview-skeleton-with-logic-r257ec7e00984f614-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Internal Staff Identifier</label>
                <Input value={form.staffIdentifier} onChange={e => handleFormChange('staffIdentifier', e.target.value)} placeholder="e.g. EMP-1234" data-api-unique-id='backendregisterview-skeleton-with-logic-r3e910146772b3a7b-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='backendregisterview-skeleton-with-logic-r131635819550450d-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <label data-api-unique-id='backendregisterview-skeleton-with-logic-r71bc056e3c322192-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Requested Management Role</label>
                <Select value={form.requestedRole} onValueChange={val => handleFormChange('requestedRole', val as RequestedManagementRole)} data-api-unique-id='backendregisterview-skeleton-with-logic-r0184540904d1231f-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='backendregisterview-skeleton-with-logic-rce6a814883e05733-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                    <SelectValue placeholder="Select a role" data-api-unique-id='backendregisterview-skeleton-with-logic-r2e87e5f5398b21b5-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='backendregisterview-skeleton-with-logic-r66f074e6c440eec0-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                    {Object.entries(ROLE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='backendregisterview-skeleton-with-logic-r471b8a21754ed39b-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' data-api-in-loop='1'>
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div data-api-unique-id='backendregisterview-skeleton-with-logic-re2b0d0bfd1fb9f6c-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
              <div data-api-unique-id='backendregisterview-skeleton-with-logic-raf823351d4fbc42a-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <label data-api-unique-id='backendregisterview-skeleton-with-logic-r0464ace912e28ccd-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Account Username</label>
                <Input value={form.account} onChange={e => handleFormChange('account', e.target.value)} placeholder="Enter username" required data-api-unique-id='backendregisterview-skeleton-with-logic-re92d70eda3b42752-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='backendregisterview-skeleton-with-logic-rae2d459b8bf0e098-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <label data-api-unique-id='backendregisterview-skeleton-with-logic-rbe704e07b6b58ea6-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Work Email</label>
                <Input type="email" value={form.email} onChange={e => handleFormChange('email', e.target.value)} placeholder="Enter email" required data-api-unique-id='backendregisterview-skeleton-with-logic-r84a4c96101720336-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
              </div>
            </div>

            <div data-api-unique-id='backendregisterview-skeleton-with-logic-rcb3d60841e5a50ec-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
              <label data-api-unique-id='backendregisterview-skeleton-with-logic-r4ebe20b7590b78e4-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Password</label>
              <div data-api-unique-id='backendregisterview-skeleton-with-logic-r5dd700dfa007c5aa-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <Input type={showPassword ? "text" : "password"} value={form.password} onChange={e => handleFormChange('password', e.target.value)} placeholder="Enter password" required data-api-unique-id='backendregisterview-skeleton-with-logic-re7d98128fc450580-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
                <Button type="button" variant="ghost" onClick={handleTogglePassword} data-api-unique-id='backendregisterview-skeleton-with-logic-r41926c32a436b605-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                  {showPassword ? "Hide" : "Show"}
                </Button>
              </div>
              
              <div data-api-unique-id='backendregisterview-skeleton-with-logic-rf7d3184c4918879b-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                <span data-api-unique-id='backendregisterview-skeleton-with-logic-ra48b9d7978c85561-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>Password Complexity</span>
                <Progress value={passwordStrength} data-api-unique-id='backendregisterview-skeleton-with-logic-r778a24cf901246e9-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic' />
              </div>
            </div>

            <footer data-api-unique-id='backendregisterview-skeleton-with-logic-r17f726eee14ef6c8-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
              <Button type="submit" disabled={loading} data-api-unique-id='backendregisterview-skeleton-with-logic-rb74614e4cbaf17c1-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                {loading ? "Processing..." : "Submit Access Request"}
              </Button>
              <Button type="button" variant="link" onClick={handleGoToLogin} disabled={loading} data-api-unique-id='backendregisterview-skeleton-with-logic-ra6382462530f98ea-s3482058497' data-api-unique-page-name='src/backend/components/BackendRegisterView_skeleton_with_logic'>
                Return to Secure Login
              </Button>
            </footer>
          </fieldset>
        </form>
      </section>
    </main>;
}