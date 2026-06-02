'use client';

import { useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { BackendLogin, BackendPasswordResetRequest, BackendRegister, MainDashboard } from '@/backend/route-params';
import { loginBackend } from '@/backend/actions/BackendLogin';
import type { BackendLoginInput, ManagementRole } from '@/backend/actions/BackendLogin';
import { useAdminSession } from '@/tools/BackendSession';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ===== 枚举映射 =====
const ROLE_LABELS: Record<ManagementRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager'
};

// ===== 字典 (AR/EN) =====
const DICT = {
  en: {
    title: 'Khader Factory ERP',
    subtitle: 'Management Access Terminal',
    roleAuth: 'Role Authorization',
    account: 'Account',
    password: 'Password',
    code2FA: '2FA Verification Code',
    authenticate: 'Authenticate',
    authenticating: 'Authenticating...',
    forgotPassword: 'Forgot Password?',
    register: 'Request System Access',
    notice: 'End-to-End Encrypted | IP Logged',
    selectRole: 'Select Role'
  },
  ar: {
    title: 'نظام تخطيط موارد مصنع خضر',
    subtitle: 'محطة وصول الإدارة',
    roleAuth: 'تفويض الدور',
    account: 'الحساب',
    password: 'كلمة المرور',
    code2FA: 'رمز التحقق الثنائي',
    authenticate: 'مصادقة',
    authenticating: 'جاري المصادقة...',
    forgotPassword: 'هل نسيت كلمة المرور؟',
    register: 'طلب الوصول للنظام',
    notice: 'مشفر من النهاية إلى النهاية | يتم تسجيل IP',
    selectRole: 'اختر الدور'
  }
};
type FormFields = {
  user_account: string;
  user_password: string;
  user_role: ManagementRole;
  user_2faCode: string;
};
export default function BackendLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    language,
    set: setSession
  } = useAdminSession();
  const {
    role: urlRole,
    redirectUrl
  } = BackendLogin.getParams(searchParams);

  // 校验 urlRole 是否为合法枚举值，否则回退到默认值 ADMIN
  const initialRole: ManagementRole = Object.keys(ROLE_LABELS).includes(urlRole) ? urlRole as ManagementRole : 'ADMIN';

  // ===== State =====
  const [formFields, setFormFields] = useState<FormFields>({
    user_account: '',
    user_password: '',
    user_role: initialRole,
    user_2faCode: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [requires2FA, setRequires2FA] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const text = DICT[language] || DICT.en;

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleLanguageToggle = () => {
    setSession({
      language: language === 'en' ? 'ar' : 'en'
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const payload: BackendLoginInput = {
        user_account: formFields.user_account,
        user_password: formFields.user_password,
        user_role: formFields.user_role
      };
      if (requires2FA) {
        payload.user_2faCode = formFields.user_2faCode;
      }
      const data = await loginBackend(payload);
      if (data.requires_2fa) {
        setRequires2FA(true);
        toast.info('Two-Factor Authentication is required for this account.');
      } else {
        setSession({
          token: data.token,
          role: formFields.user_role,
          username: formFields.user_account
        });
        toast.success('Authentication successful');
        if (redirectUrl) {
          router.push(redirectUrl);
        } else {
          MainDashboard.navigateTo(router);
        }
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='backendloginview-skeleton-with-logic-rb1dc0770cb50a8d2-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
      <form onSubmit={handleSubmit} data-api-unique-id='backendloginview-skeleton-with-logic-r41f57fc1ddd751e5-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
        <header data-api-unique-id='backendloginview-skeleton-with-logic-r2b855faa07aa3d54-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
          <Button type="button" variant="ghost" size="icon" onClick={handleLanguageToggle} data-api-unique-id='backendloginview-skeleton-with-logic-rf75d4ebf22ea507f-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
            <Globe data-api-unique-id='backendloginview-skeleton-with-logic-r855b3de298698cd9-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />
          </Button>
          <span data-api-unique-id='backendloginview-skeleton-with-logic-r4db7d76b48f6724e-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>{language === 'en' ? 'AR' : 'EN'}</span>
          <h1 data-api-unique-id='backendloginview-skeleton-with-logic-r46556869c27419cc-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>{text.title}</h1>
          <h2 data-api-unique-id='backendloginview-skeleton-with-logic-rf0c8c431c197a195-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>{text.subtitle}</h2>
        </header>

        <section data-api-unique-id='backendloginview-skeleton-with-logic-r3cab44334db162e3-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
          <fieldset data-api-unique-id='backendloginview-skeleton-with-logic-r9ecf043e78fcb549-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
            <legend data-api-unique-id='backendloginview-skeleton-with-logic-r5c5e840649b220d8-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>{text.roleAuth}</legend>
            <Select value={formFields.user_role} onValueChange={(val: ManagementRole) => handleFormFieldChange('user_role', val)} disabled={isLoading || requires2FA} data-api-unique-id='backendloginview-skeleton-with-logic-r7eb72f4880076d77-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='backendloginview-skeleton-with-logic-r4241a1f61d019c18-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
                <SelectValue placeholder={text.selectRole} data-api-unique-id='backendloginview-skeleton-with-logic-r045f9550cbf59831-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='backendloginview-skeleton-with-logic-r0727ce01d3eb1b39-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
                {(Object.entries(ROLE_LABELS) as [ManagementRole, string][]).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='backendloginview-skeleton-with-logic-rce5adf177eb4f716-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' data-api-in-loop='1'>
                    {label}
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </fieldset>

          <fieldset data-api-unique-id='backendloginview-skeleton-with-logic-re06cb00a2f004b24-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
            <legend data-api-unique-id='backendloginview-skeleton-with-logic-rfb12014f8eb77112-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>Credentials</legend>
            <label data-api-unique-id='backendloginview-skeleton-with-logic-rac6d443f7ecba76d-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
              {text.account}
              <Input type="text" value={formFields.user_account} onChange={e => handleFormFieldChange('user_account', e.target.value)} disabled={isLoading || requires2FA} required data-api-unique-id='backendloginview-skeleton-with-logic-rfb191ca72bd837e2-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='backendloginview-skeleton-with-logic-r5e45aa7fbb0872a4-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
              {text.password}
              <div data-api-unique-id='backendloginview-skeleton-with-logic-rf9925df7e9bf4f5a-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
                <Input type={showPassword ? 'text' : 'password'} value={formFields.user_password} onChange={e => handleFormFieldChange('user_password', e.target.value)} disabled={isLoading || requires2FA} required data-api-unique-id='backendloginview-skeleton-with-logic-r1529f7f69c3bb09a-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />
                <Button type="button" variant="ghost" size="icon" onClick={() => setShowPassword(prev => !prev)} disabled={isLoading || requires2FA} data-api-unique-id='backendloginview-skeleton-with-logic-r916ba3a5556e1996-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
                  {showPassword ? <EyeOff data-api-unique-id='backendloginview-skeleton-with-logic-r4c01906acd2d53d9-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' /> : <Eye data-api-unique-id='backendloginview-skeleton-with-logic-r2d551f70aa8cef46-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />}
                </Button>
              </div>
            </label>
            
            {requires2FA && <label data-api-unique-id='backendloginview-skeleton-with-logic-r23d2347a6063e295-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
                {text.code2FA}
                <Input type="text" value={formFields.user_2faCode} onChange={e => handleFormFieldChange('user_2faCode', e.target.value)} disabled={isLoading} required data-api-unique-id='backendloginview-skeleton-with-logic-rf339fa005ebb2204-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic' />
              </label>}
          </fieldset>
        </section>

        <footer data-api-unique-id='backendloginview-skeleton-with-logic-r4bf73062931e478f-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
          <Button type="submit" disabled={isLoading || !formFields.user_account || !formFields.user_password} data-api-unique-id='backendloginview-skeleton-with-logic-r53c8cba834201021-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
            {isLoading ? text.authenticating : text.authenticate}
          </Button>
          
          <nav data-api-unique-id='backendloginview-skeleton-with-logic-r4e43394438f3a6b1-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
            <Button type="button" variant="link" onClick={() => BackendPasswordResetRequest.navigateTo(router)} disabled={isLoading} data-api-unique-id='backendloginview-skeleton-with-logic-ra6f40a6b79c61231-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
              {text.forgotPassword}
            </Button>
            <Button type="button" variant="link" onClick={() => BackendRegister.navigateTo(router)} disabled={isLoading} data-api-unique-id='backendloginview-skeleton-with-logic-re9264e0981547ba0-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>
              {text.register}
            </Button>
          </nav>
          
          <p data-api-unique-id='backendloginview-skeleton-with-logic-r4e963e9ff282ca32-s385322842' data-api-unique-page-name='src/backend/components/BackendLoginView_skeleton_with_logic'>{text.notice}</p>
        </footer>
      </form>
    </main>;
}