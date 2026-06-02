'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FrontendRegister, FrontendLogin } from '@/frontend/route-params';
import type { 
  SubmitRegistrationRequestInput, 
} from '@/frontend/actions/FrontendRegister';
import { submitRegistrationRequest } from '@/frontend/actions/FrontendRegister';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";

export interface FrontendRegisterState {
  /** 表单数据 */
  formData: SubmitRegistrationRequestInput;
  /** 是否正在提交请求 */
  isSubmitting: boolean;
  /** 当前系统语言环境 */
  language: string;
}

export interface FrontendRegisterHandlers {
  /** 处理表单字段变更 */
  handleFormChange: <K extends keyof SubmitRegistrationRequestInput>(
    field: K,
    value: SubmitRegistrationRequestInput[K]
  ) => void;
  /** 切换系统语言 */
  handleLanguageToggle: (lang: 'ar' | 'en') => void;
  /** 提交授权申请 */
  handleSubmit: () => Promise<void>;
  /** 跳转至认证/登录页面 */
  navigateToLogin: () => void;
}

export function useFrontendRegister(): {
  state: FrontendRegisterState;
  handlers: FrontendRegisterHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const session = useUserSession();

  // 页面入参逻辑
  const params = useMemo(() => FrontendRegister.getParams(searchParams), [searchParams]);

  // 状态管理
  const [formData, setFormData] = useState<SubmitRegistrationRequestInput>({
    employee_code: '',
    account_designation: '',
    email_address: '',
    access_key: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 同步 URL 参数到表单
  useEffect(() => {
    if (params.employeeCode) {
      setFormData(prev => ({
        ...prev,
        employee_code: params.employeeCode
      }));
    }
  }, [params.employeeCode]);

  // 事件处理逻辑
  const handleFormChange = <K extends keyof SubmitRegistrationRequestInput>(
    field: K,
    value: SubmitRegistrationRequestInput[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLanguageToggle = (lang: 'ar' | 'en') => {
    session.set({ language: lang });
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
      FrontendLogin.navigateToWithStatus(router, { status: 'PENDING_APPROVAL' });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'System fault: Request failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigateToLogin = () => {
    FrontendLogin.navigateToDefault(router);
  };

  return {
    state: {
      formData,
      isSubmitting,
      language: session.language
    },
    handlers: {
      handleFormChange,
      handleLanguageToggle,
      handleSubmit,
      navigateToLogin
    }
  };
}
