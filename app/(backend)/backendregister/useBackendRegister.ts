'use client'

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackendRegister, BackendLogin } from '@/backend/route-params';
import type { RequestedManagementRole, SubmitRegisterRequestInput } from '@/backend/actions/BackendRegister';
import { submitBackendRegisterRequest } from '@/backend/actions/BackendRegister';
import { toast } from "sonner";

// ===== Types =====
type FormFields = {
  staffIdentifier: string;
  requestedRole: RequestedManagementRole | '';
  account: string;
  email: string;
  password: string;
}

// ===== Mappings =====
const ROLE_LABELS: Record<RequestedManagementRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager'
};

const VALID_ROLES = Object.keys(ROLE_LABELS);

export interface BackendRegisterState {
  /** 表单数据对象 */
  form: FormFields;
  /** 提交加载状态 */
  loading: boolean;
  /** 是否明文显示密码 */
  showPassword: boolean;
  /** 密码强度数值 (0-100) */
  passwordStrength: number;
  /** 角色选项映射表 */
  roleLabels: Record<RequestedManagementRole, string>;
}

export interface BackendRegisterHandlers {
  /** 表单字段变更处理 */
  handleFormChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 切换密码可见性 */
  handleTogglePassword: () => void;
  /** 跳转至登录页 */
  handleGoToLogin: () => void;
  /** 提交注册申请表单 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export const useBackendRegister = (): { state: BackendRegisterState; handlers: BackendRegisterHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== Route Params =====
  const params = useMemo(() => BackendRegister.getParams(searchParams), [searchParams]);

  const initialRole = useMemo(() => {
    return VALID_ROLES.includes(params.requestedRole)
      ? (params.requestedRole as RequestedManagementRole)
      : '';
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
  const handleFormChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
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

  return {
    state: {
      form,
      loading,
      showPassword,
      passwordStrength,
      roleLabels: ROLE_LABELS
    },
    handlers: {
      handleFormChange,
      handleTogglePassword,
      handleGoToLogin,
      handleSubmit
    }
  };
};
