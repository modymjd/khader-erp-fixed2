'use client'
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SecuritySettings, AuditLogs } from '@/backend/route-params';
import type {
  PasswordPolicyData,
  TwoFactorRoleMetric,
  LockoutPolicyData,
  SessionPolicyData,
  IpRuleItem,
  SecurityConcurrencyControl,
  UpdateSecuritySettingsInput,
  AddIpRuleInput,
  RemoveIpRuleInput
} from '@/backend/actions/SecuritySettings';
import {
  getSecuritySettings,
  updateSecuritySettings,
  getIpAllowlist,
  addIpRule,
  removeIpRule
} from '@/backend/actions/SecuritySettings';
import { toast } from 'sonner';

export interface SecuritySettingsState {
  /** 页面整体加载状态 */
  isPageLoading: boolean;
  /** 全局保存中状态 */
  isSaving: boolean;
  /** 密码复杂度策略 */
  passwordPolicy: PasswordPolicyData | null;
  /** 账户锁定策略 */
  lockoutPolicy: LockoutPolicyData | null;
  /** 会话管理策略 */
  sessionPolicy: SessionPolicyData | null;
  /** 2FA 角色统计数据 */
  twoFactorMetrics: TwoFactorRoleMetric[];
  /** 2FA 强制执行状态映射 */
  twoFactorEnforcement: Record<string, boolean>;
  /** IP 白名单规则列表 */
  ipAllowlist: IpRuleItem[];
  /** IP 白名单加载状态 */
  ipAllowlistLoading: boolean;
  /** 新增 IP 段输入 */
  newIpRange: string;
  /** 新增 IP 描述输入 */
  newIpDesc: string;
  /** 是否正在添加 IP */
  isAddingIp: boolean;
  /** 正在删除的 IP ID */
  isRemovingIp: string | null;
}

export interface SecuritySettingsHandlers {
  /** 修改密码策略字段 */
  handlePasswordPolicyChange: <K extends keyof PasswordPolicyData>(field: K, value: PasswordPolicyData[K]) => void;
  /** 修改锁定策略字段 */
  handleLockoutPolicyChange: <K extends keyof LockoutPolicyData>(field: K, value: LockoutPolicyData[K]) => void;
  /** 修改会话策略字段 */
  handleSessionPolicyChange: <K extends keyof SessionPolicyData>(field: K, value: SessionPolicyData[K]) => void;
  /** 切换角色 2FA 强制执行状态 */
  handleTwoFactorChange: (role: string, isEnforced: boolean) => void;
  /** 应用并保存所有安全策略 */
  handleApplyPolicies: () => Promise<void>;
  /** 放弃修改并重置数据 */
  handleDiscardChanges: () => void;
  /** 跳转至安全审计日志 */
  handleViewAuditLogs: () => void;
  /** 添加 IP 规则 */
  handleAddIpRule: () => Promise<void>;
  /** 移除 IP 规则 */
  handleRemoveIpRule: (ruleId: string) => Promise<void>;
  /** 设置新 IP 范围文本 */
  setNewIpRange: (val: string) => void;
  /** 设置新 IP 描述文本 */
  setNewIpDesc: (val: string) => void;
}

export const useSecuritySettings = (): { state: SecuritySettingsState, handlers: SecuritySettingsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const _params = SecuritySettings.getParams(searchParams);

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [passwordPolicy, setPasswordPolicy] = useState<PasswordPolicyData | null>(null);
  const [lockoutPolicy, setLockoutPolicy] = useState<LockoutPolicyData | null>(null);
  const [sessionPolicy, setSessionPolicy] = useState<SessionPolicyData | null>(null);
  const [twoFactorMetrics, setTwoFactorMetrics] = useState<TwoFactorRoleMetric[]>([]);
  const [twoFactorEnforcement, setTwoFactorEnforcement] = useState<Record<string, boolean>>({});
  const [ipAllowlist, setIpAllowlist] = useState<IpRuleItem[]>([]);
  const [ipAllowlistLoading, setIpAllowlistLoading] = useState(true);
  const [newIpRange, setNewIpRange] = useState('');
  const [newIpDesc, setNewIpDesc] = useState('');
  const [isAddingIp, setIsAddingIp] = useState(false);
  const [isRemovingIp, setIsRemovingIp] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    try {
      setIsPageLoading(true);
      const data = await getSecuritySettings();
      setPasswordPolicy(data.password_policy);
      setLockoutPolicy(data.lockout_policy);
      setSessionPolicy(data.session_policy);
      setTwoFactorMetrics(data.two_factor_matrix);

      const initialEnforcement: Record<string, boolean> = {};
      data.two_factor_matrix.forEach(metric => {
        initialEnforcement[metric.metric_role] = metric.metric_is_enforced;
      });
      setTwoFactorEnforcement(initialEnforcement);
    } catch (error) {
      // Framework handles errors
    } finally {
      setIsPageLoading(false);
    }
  }, []);

  const loadIpAllowlist = useCallback(async () => {
    try {
      setIpAllowlistLoading(true);
      const data = await getIpAllowlist();
      setIpAllowlist(data.rules);
    } catch (error) {
      // Framework handles errors
    } finally {
      setIpAllowlistLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
    loadIpAllowlist();
  }, [loadSettings, loadIpAllowlist]);

  const handlePasswordPolicyChange = <K extends keyof PasswordPolicyData>(field: K, value: PasswordPolicyData[K]) => {
    setPasswordPolicy(prev => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleLockoutPolicyChange = <K extends keyof LockoutPolicyData>(field: K, value: LockoutPolicyData[K]) => {
    setLockoutPolicy(prev => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleSessionPolicyChange = <K extends keyof SessionPolicyData>(field: K, value: SessionPolicyData[K]) => {
    setSessionPolicy(prev => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleTwoFactorChange = (role: string, isEnforced: boolean) => {
    setTwoFactorEnforcement(prev => ({ ...prev, [role]: isEnforced }));
  };

  const handleApplyPolicies = async () => {
    if (!passwordPolicy || !lockoutPolicy || !sessionPolicy) return;
    try {
      setIsSaving(true);
      const payload: UpdateSecuritySettingsInput = {
        password_policy: passwordPolicy,
        lockout_policy: lockoutPolicy,
        session_policy: sessionPolicy,
        two_factor_enforcement: twoFactorEnforcement,
      };
      await updateSecuritySettings(payload);
      toast.success('Security policies applied successfully.');
      await loadSettings();
    } catch (error) {
      // Framework handles errors
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    loadSettings();
    toast.info('Discarded unsaved changes.');
  };

  const handleViewAuditLogs = () => {
    AuditLogs.navigateToWithActionType(router, { actionType: 'SECURITY_EVENT' });
  };

  const handleAddIpRule = async () => {
    if (!newIpRange) {
      toast.error('IP range is required.');
      return;
    }
    try {
      setIsAddingIp(true);
      const payload: AddIpRuleInput = {
        rule_ip_range: newIpRange,
        rule_description: newIpDesc,
      };
      await addIpRule(payload);
      toast.success('IP rule added.');
      setNewIpRange('');
      setNewIpDesc('');
      await loadIpAllowlist();
    } catch (error) {
      // Framework handles errors
    } finally {
      setIsAddingIp(false);
    }
  };

  const handleRemoveIpRule = async (ruleId: string) => {
    try {
      setIsRemovingIp(ruleId);
      const payload: RemoveIpRuleInput = { rule_id: ruleId };
      await removeIpRule(payload);
      toast.success('IP rule removed.');
      await loadIpAllowlist();
    } catch (error) {
      // Framework handles errors
    } finally {
      setIsRemovingIp(null);
    }
  };

  return {
    state: {
      isPageLoading,
      isSaving,
      passwordPolicy,
      lockoutPolicy,
      sessionPolicy,
      twoFactorMetrics,
      twoFactorEnforcement,
      ipAllowlist,
      ipAllowlistLoading,
      newIpRange,
      newIpDesc,
      isAddingIp,
      isRemovingIp,
    },
    handlers: {
      handlePasswordPolicyChange,
      handleLockoutPolicyChange,
      handleSessionPolicyChange,
      handleTwoFactorChange,
      handleApplyPolicies,
      handleDiscardChanges,
      handleViewAuditLogs,
      handleAddIpRule,
      handleRemoveIpRule,
      setNewIpRange,
      setNewIpDesc,
    }
  };
};
