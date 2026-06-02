'use client'

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackendPasswordResetRequest, BackendLogin } from '@/backend/route-params';
import type { SystemRole, SubmitResetRequestInput } from '@/backend/actions/BackendPasswordResetRequest';
import { submitPasswordResetRequest } from '@/backend/actions/BackendPasswordResetRequest';
import { toast } from "sonner";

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

// Export States
export interface BackendPasswordResetRequestState {
  /** 表单数据 */
  formData: FormFields;
  /** 是否正在提交 */
  isSubmitting: boolean;
  /** 当前流程状态 (SUCCESS/FAILED/undefined) */
  status: string | undefined;
  /** 系统角色标签映射 */
  systemRoleLabels: Record<SystemRole, string>;
}

// Export Handlers
export interface BackendPasswordResetRequestHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 提交重置请求 */
  handleSubmit: () => Promise<void>;
  /** 跳转至登录页 */
  navigateToLogin: () => void;
  /** 尝试重新提交（跳转回初始表单页） */
  navigateToTryAgain: () => void;
}

export function useBackendPasswordResetRequest(): {
  state: BackendPasswordResetRequestState;
  handlers: BackendPasswordResetRequestHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = BackendPasswordResetRequest.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState<FormFields>({
    account: '',
    email: '',
    role: undefined
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
      BackendPasswordResetRequest.navigateToWithStatus(router, { status: 'SUCCESS' });
    } catch (error) {
      // Navigate to FAILED status view if the action throws an error (e.g. invalid credentials)
      BackendPasswordResetRequest.navigateToWithStatus(router, { status: 'FAILED' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigateToLogin = () => {
    BackendLogin.navigateTo(router);
  };

  const navigateToTryAgain = () => {
    BackendPasswordResetRequest.navigateTo(router);
  };

  return {
    state: {
      formData,
      isSubmitting,
      status,
      systemRoleLabels: SYSTEM_ROLE_LABELS
    },
    handlers: {
      handleFormFieldChange,
      handleSubmit,
      navigateToLogin,
      navigateToTryAgain
    }
  };
}
