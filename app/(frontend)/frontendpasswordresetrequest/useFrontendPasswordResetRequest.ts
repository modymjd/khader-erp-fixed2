'use client'
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FrontendPasswordResetRequest, FrontendLogin } from '@/frontend/route-params';
import type { SubmitPasswordResetRequestInput } from '@/frontend/actions/FrontendPasswordResetRequest';
import { submitPasswordResetRequest } from '@/frontend/actions/FrontendPasswordResetRequest';
import { toast } from "sonner";

export interface FrontendPasswordResetRequestState {
  /** 表单字段数据 */
  formFields: SubmitPasswordResetRequestInput;
  /** 是否正在提交中 */
  isSubmitting: boolean;
  /** 是否请求成功并显示成功界面 */
  isSuccess: boolean;
}

export interface FrontendPasswordResetRequestHandlers {
  /** 更新表单字段 */
  handleFormFieldChange: <K extends keyof SubmitPasswordResetRequestInput>(
    field: K,
    value: SubmitPasswordResetRequestInput[K]
  ) => void;
  /** 提交重置请求 */
  handleSubmit: () => Promise<void>;
  /** 返回登录页面 */
  handleReturnToLogin: () => void;
}

export function useFrontendPasswordResetRequest(): {
  state: FrontendPasswordResetRequestState;
  handlers: FrontendPasswordResetRequestHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = FrontendPasswordResetRequest.getParams(searchParams);

  const [formFields, setFormFields] = useState<SubmitPasswordResetRequestInput>({
    accountuser_account: params.account || '',
    accountuser_email: params.email || '',
    employee_employeeCode: params.employeeCode || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFormFieldChange = <K extends keyof SubmitPasswordResetRequestInput>(
    field: K,
    value: SubmitPasswordResetRequestInput[K]
  ) => {
    setFormFields(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formFields.accountuser_account || !formFields.accountuser_email || !formFields.employee_employeeCode) {
      toast.error("Please provide all required identity verification fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      await submitPasswordResetRequest(formFields);
      setIsSuccess(true);
      toast.success("Reset sequence initialized.");
    } catch (error) {
      // Errors are handled by the RPC layer globally (toast/throw)
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReturnToLogin = () => {
    FrontendLogin.navigateToDefault(router);
  };

  return {
    state: {
      formFields,
      isSubmitting,
      isSuccess,
    },
    handlers: {
      handleFormFieldChange,
      handleSubmit,
      handleReturnToLogin,
    },
  };
}
