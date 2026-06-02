'use client'
import { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  FrontendLogin, 
  FrontendPasswordResetRequest, 
  FrontendRegister, 
  EmployeePersonalDashboard 
} from '@/frontend/route-params';
import { employeeLogin } from '@/frontend/actions/FrontendLogin';
import type { EmployeeLoginInput } from '@/frontend/actions/FrontendLogin';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";

// Export States
export interface FrontendLoginState {
  /** 表单输入数据 */
  formState: EmployeeLoginInput;
  /** 是否进入 2FA 二次验证阶段 */
  requires2FA: boolean;
  /** 是否正在提交请求 */
  isSubmitting: boolean;
  /** 当前选中的语言 */
  language: 'en' | 'ar';
  /** 根据路由参数显示的系统状态提示消息 */
  displayStatusMessage: string | null;
}

// Export Handlers
export interface FrontendLoginHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof EmployeeLoginInput>(field: K, value: EmployeeLoginInput[K]) => void;
  /** 处理语言切换 */
  handleLanguageChange: (val: 'en' | 'ar') => void;
  /** 处理登录表单提交 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 处理找回密码逻辑 */
  handleForgotPassword: () => void;
  /** 处理新员工注册跳转 */
  handleRegister: () => void;
}

export function useFrontendLogin(): {
  state: FrontendLoginState;
  handlers: FrontendLoginHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = FrontendLogin.getParams(searchParams);
  
  const { language, set: setSession } = useUserSession();

  const [formState, setFormState] = useState<EmployeeLoginInput>({
    accountuser_account: '',
    accountuser_passwordText: '',
    accountuser_twoFactorCode: '',
  });

  const [requires2FA, setRequires2FA] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleFormFieldChange = <K extends keyof EmployeeLoginInput>(field: K, value: EmployeeLoginInput[K]) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLanguageChange = (val: 'en' | 'ar') => {
    setSession({ language: val });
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
    LOGOUT_SUCCESS: language === 'ar' ? 'تم تسجيل الخروج' : 'You have been successfully logged out.',
  }), [language]);

  const displayStatusMessage = useMemo(() => {
    if (!status) return null;
    return (statusMessageMap as any)[status] || status;
  }, [status, statusMessageMap]);

  return {
    state: {
      formState,
      requires2FA,
      isSubmitting,
      language,
      displayStatusMessage
    },
    handlers: {
      handleFormFieldChange,
      handleLanguageChange,
      handleSubmit,
      handleForgotPassword,
      handleRegister
    }
  };
}
