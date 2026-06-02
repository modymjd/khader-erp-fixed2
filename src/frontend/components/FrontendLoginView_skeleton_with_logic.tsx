'use client';

import { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FrontendLogin, FrontendPasswordResetRequest, FrontendRegister, EmployeePersonalDashboard } from '@/frontend/route-params';
import { employeeLogin } from '@/frontend/actions/FrontendLogin';
import type { EmployeeLoginInput } from '@/frontend/actions/FrontendLogin';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
export default function FrontendLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status
  } = FrontendLogin.getParams(searchParams);
  const {
    language,
    set: setSession
  } = useUserSession();
  const [formState, setFormState] = useState<EmployeeLoginInput>({
    accountuser_account: '',
    accountuser_passwordText: '',
    accountuser_twoFactorCode: ''
  });
  const [requires2FA, setRequires2FA] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const handleFormFieldChange = <K extends keyof EmployeeLoginInput,>(field: K, value: EmployeeLoginInput[K]) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleLanguageChange = (val: 'en' | 'ar') => {
    setSession({
      language: val
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload: EmployeeLoginInput = {
        ...formState,
        accountuser_preferredLanguage: language
      };
      const result = await employeeLogin(payload);
      if (result.requires2FA) {
        setRequires2FA(true);
        toast.info(language === 'ar' ? 'مطلوب التحقق بخطوتين' : '2FA Verification Required');
      } else if (result.token) {
        setSession({
          token: result.token,
          employee_id: result.employee_id || '',
          language: language
        });
        toast.success(language === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Session Initialized Successfully');
        EmployeePersonalDashboard.navigateToDefault(router);
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication Failed');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleForgotPassword = () => {
    if (formState.accountuser_account) {
      FrontendPasswordResetRequest.navigateToWithAccountEmail(router, {
        account: formState.accountuser_account,
        email: ''
      });
    } else {
      FrontendPasswordResetRequest.navigateToDefault(router);
    }
  };
  const handleRegister = () => {
    FrontendRegister.navigateToDefault(router);
  };
  const statusMessageMap = useMemo(() => ({
    SESSION_EXPIRED: language === 'ar' ? 'انتهت صلاحية الجلسة' : 'Your session has expired. Please log in again.',
    ACCOUNT_LOCKED: language === 'ar' ? 'الحساب مقفول' : 'Your account has been locked due to security policies.',
    LOGOUT_SUCCESS: language === 'ar' ? 'تم تسجيل الخروج' : 'You have been successfully logged out.'
  }), [language]);
  const displayStatusMessage = useMemo(() => {
    if (!status) return null;
    return statusMessageMap[status as keyof typeof statusMessageMap] || status;
  }, [status, statusMessageMap]);
  return <main data-api-unique-id='frontendloginview-skeleton-with-logic-r0953f16a064dd529-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
      <section data-api-unique-id='frontendloginview-skeleton-with-logic-re61ae9fffcd0cd43-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
        <div data-api-unique-id='frontendloginview-skeleton-with-logic-r368ea87be1056859-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
          <div data-api-unique-id='frontendloginview-skeleton-with-logic-r1bb298cccf05c146-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Khader Factory Operations</div>
          <div data-api-unique-id='frontendloginview-skeleton-with-logic-rf8e515f1245c9ae8-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Master Control & Telemetry System</div>
          <div data-api-unique-id='frontendloginview-skeleton-with-logic-rad04128ffb11b14d-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Authorized Personnel Only</div>
        </div>
        
        <div data-api-unique-id='frontendloginview-skeleton-with-logic-rbdc55c6e68d66ede-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
          <div data-api-unique-id='frontendloginview-skeleton-with-logic-rebcbdf1e4ed3878b-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>System Status</div>
          <div data-api-unique-id='frontendloginview-skeleton-with-logic-r62f0211f2533de8b-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Secure Connection Active</div>
        </div>
      </section>

      <section data-api-unique-id='frontendloginview-skeleton-with-logic-r527b77ea27509676-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
        <header data-api-unique-id='frontendloginview-skeleton-with-logic-r5ca08a35308dab10-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
          <Select value={language} onValueChange={handleLanguageChange} data-api-unique-id='frontendloginview-skeleton-with-logic-r7e3a3de7ebe90d19-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='frontendloginview-skeleton-with-logic-rd427213498e18832-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              <SelectValue placeholder="Language" data-api-unique-id='frontendloginview-skeleton-with-logic-rb37fe83048d30dff-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='frontendloginview-skeleton-with-logic-r98978dcced954678-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              <SelectItem value="en" data-api-unique-id='frontendloginview-skeleton-with-logic-r15787ed25f9a9584-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>EN</SelectItem>
              <SelectItem value="ar" data-api-unique-id='frontendloginview-skeleton-with-logic-rb02569f67ee8439e-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>AR</SelectItem>
            </SelectContent>
          </Select>
          <h2 data-api-unique-id='frontendloginview-skeleton-with-logic-rec5fb6d1337e8ae1-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Operator Login</h2>
        </header>

        {displayStatusMessage && <Alert variant="destructive" data-api-unique-id='frontendloginview-skeleton-with-logic-r0c8a017c3b6c5826-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
            <AlertTitle data-api-unique-id='frontendloginview-skeleton-with-logic-rfe2dd0b45d4e8fa2-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>System Notice</AlertTitle>
            <AlertDescription data-api-unique-id='frontendloginview-skeleton-with-logic-r1a4917a7c709389a-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>{displayStatusMessage}</AlertDescription>
          </Alert>}

        <form onSubmit={handleSubmit} data-api-unique-id='frontendloginview-skeleton-with-logic-r9d126d33fa2d4bff-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
          {!requires2FA ? <fieldset disabled={isSubmitting} data-api-unique-id='frontendloginview-skeleton-with-logic-rad2ff774a9467dbd-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              <div data-api-unique-id='frontendloginview-skeleton-with-logic-r8a305c920970067a-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
                <Label htmlFor="accountInput" data-api-unique-id='frontendloginview-skeleton-with-logic-r1291e95ef00fec0b-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Account ID</Label>
                <Input id="accountInput" type="text" value={formState.accountuser_account} onChange={e => handleFormFieldChange('accountuser_account', e.target.value)} placeholder="Enter your account identifier" required data-api-unique-id='frontendloginview-skeleton-with-logic-r71fbabc947783fe3-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='frontendloginview-skeleton-with-logic-r75663c19f0432d46-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
                <Label htmlFor="passwordInput" data-api-unique-id='frontendloginview-skeleton-with-logic-r765ad405dbbdd6e6-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>Security Key</Label>
                <Input id="passwordInput" type="password" value={formState.accountuser_passwordText} onChange={e => handleFormFieldChange('accountuser_passwordText', e.target.value)} placeholder="Enter your password" required data-api-unique-id='frontendloginview-skeleton-with-logic-r068139d965ea616f-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic' />
              </div>
            </fieldset> : <fieldset disabled={isSubmitting} data-api-unique-id='frontendloginview-skeleton-with-logic-rea657b032e99a282-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              <div data-api-unique-id='frontendloginview-skeleton-with-logic-r12eb1ce0f5b05bc7-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
                <Label htmlFor="twoFactorInput" data-api-unique-id='frontendloginview-skeleton-with-logic-r436e28eb15ae5d06-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>2FA Verification Code</Label>
                <Input id="twoFactorInput" type="text" value={formState.accountuser_twoFactorCode} onChange={e => handleFormFieldChange('accountuser_twoFactorCode', e.target.value)} placeholder="6-digit code or recovery code" required data-api-unique-id='frontendloginview-skeleton-with-logic-r37b0001f20cd4b81-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic' />
              </div>
            </fieldset>}

          <nav data-api-unique-id='frontendloginview-skeleton-with-logic-rfa56976ae2571b80-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
            <Button type="button" variant="link" onClick={handleForgotPassword} disabled={isSubmitting} data-api-unique-id='frontendloginview-skeleton-with-logic-rbb937cc2e923da5f-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              Forgot Password?
            </Button>
            <Button type="button" variant="link" onClick={handleRegister} disabled={isSubmitting} data-api-unique-id='frontendloginview-skeleton-with-logic-r7205a2d6a3ba7abf-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              New Employee Register
            </Button>
          </nav>

          <footer data-api-unique-id='frontendloginview-skeleton-with-logic-r74ee48b45c3381ca-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
            <Button type="submit" disabled={isSubmitting} data-api-unique-id='frontendloginview-skeleton-with-logic-rec6826bc636cd4c5-s538268170' data-api-unique-page-name='src/frontend/components/FrontendLoginView_skeleton_with_logic'>
              {isSubmitting ? 'Processing...' : 'Initialize Session'}
            </Button>
          </footer>
        </form>
      </section>
    </main>;
}