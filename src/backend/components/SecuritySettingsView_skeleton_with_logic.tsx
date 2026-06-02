'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SecuritySettings, AuditLogs } from '@/backend/route-params';
import type { PasswordPolicyData, TwoFactorRoleMetric, LockoutPolicyData, SessionPolicyData, IpRuleItem, SecurityConcurrencyControl, UpdateSecuritySettingsInput, AddIpRuleInput, RemoveIpRuleInput } from '@/backend/actions/SecuritySettings';
import { getSecuritySettings, updateSecuritySettings, getIpAllowlist, addIpRule, removeIpRule } from '@/backend/actions/SecuritySettings';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, Trash2, Plus } from 'lucide-react';

// ===== 枚举映射 =====
const CONCURRENCY_LABELS: Record<SecurityConcurrencyControl, string> = {
  ALLOW_MULTIPLE: 'Allow multiple devices',
  TERMINATE_PREVIOUS: 'Terminate previous session',
  BLOCK_NEW: 'Block new login'
};
const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
export default function SecuritySettingsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const _params = SecuritySettings.getParams(searchParams);

  // ===== State =====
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

  // ===== API Methods =====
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
      // Framework handles errors/toasts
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
      // Framework handles errors/toasts
    } finally {
      setIpAllowlistLoading(false);
    }
  }, []);
  useEffect(() => {
    loadSettings();
    loadIpAllowlist();
  }, [loadSettings, loadIpAllowlist]);

  // ===== Form Handlers =====
  const handlePasswordPolicyChange = <K extends keyof PasswordPolicyData,>(field: K, value: PasswordPolicyData[K]) => {
    setPasswordPolicy(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  };
  const handleLockoutPolicyChange = <K extends keyof LockoutPolicyData,>(field: K, value: LockoutPolicyData[K]) => {
    setLockoutPolicy(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  };
  const handleSessionPolicyChange = <K extends keyof SessionPolicyData,>(field: K, value: SessionPolicyData[K]) => {
    setSessionPolicy(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  };
  const handleTwoFactorChange = (role: string, isEnforced: boolean) => {
    setTwoFactorEnforcement(prev => ({
      ...prev,
      [role]: isEnforced
    }));
  };

  // ===== Action Handlers =====
  const handleApplyPolicies = async () => {
    if (!passwordPolicy || !lockoutPolicy || !sessionPolicy) return;
    try {
      setIsSaving(true);
      const payload: UpdateSecuritySettingsInput = {
        password_policy: passwordPolicy,
        lockout_policy: lockoutPolicy,
        session_policy: sessionPolicy,
        two_factor_enforcement: twoFactorEnforcement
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
    AuditLogs.navigateToWithActionType(router, {
      actionType: 'SECURITY_EVENT'
    });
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
        rule_description: newIpDesc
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
      const payload: RemoveIpRuleInput = {
        rule_id: ruleId
      };
      await removeIpRule(payload);
      toast.success('IP rule removed.');
      await loadIpAllowlist();
    } catch (error) {
      // Framework handles errors
    } finally {
      setIsRemovingIp(null);
    }
  };

  // ===== Render =====
  if (isPageLoading) {
    return <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rb60210c8d58563e7-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
        <p data-api-unique-id='securitysettingsview-skeleton-with-logic-r6998d0da0329fcc6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Loading security configuration...</p>
      </div>;
  }
  if (!passwordPolicy || !lockoutPolicy || !sessionPolicy) {
    return <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r1b289b4ab433ba3b-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
        <p data-api-unique-id='securitysettingsview-skeleton-with-logic-rbeb490048bda31a9-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Error loading configuration data. Please try again later.</p>
      </div>;
  }
  return <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rd25a29bf75beb7f7-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
      {/* Header Actions Area */}
      <header data-api-unique-id='securitysettingsview-skeleton-with-logic-r67fbe8e702668a21-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
        <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r389196ab6eb19907-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
          <h2 data-api-unique-id='securitysettingsview-skeleton-with-logic-r92170a0a835e5943-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Security & Access Policies</h2>
          <p data-api-unique-id='securitysettingsview-skeleton-with-logic-rf000f6388a96e0e3-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Configure global system authentication, session lifetimes, and network restrictions.</p>
        </div>
        <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r297bd4fca18b57ce-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleViewAuditLogs} data-api-unique-id='securitysettingsview-skeleton-with-logic-rfcf5df3a93c58920-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <ShieldAlert data-api-unique-id='securitysettingsview-skeleton-with-logic-r842755ad40577358-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
            View Security Audit Logs
          </Button>
          <Button variant="secondary" onClick={handleDiscardChanges} disabled={isSaving} data-api-unique-id='securitysettingsview-skeleton-with-logic-r328372b3c9522fab-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            Discard Changes
          </Button>
          <Button onClick={handleApplyPolicies} disabled={isSaving} data-api-unique-id='securitysettingsview-skeleton-with-logic-r37611a401b78f350-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            {isSaving ? 'Applying...' : 'Apply Security Policies'}
          </Button>
        </div>
      </header>

      {/* Main Grid */}
      <main data-api-unique-id='securitysettingsview-skeleton-with-logic-r999527f8eeca0d9e-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
        {/* Column 1: Identity & Authentication Policies */}
        <section data-api-unique-id='securitysettingsview-skeleton-with-logic-r666e9e1c0fdc5eb4-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
          {/* Module A: Password Complexity Rules */}
          <Card data-api-unique-id='securitysettingsview-skeleton-with-logic-reef6bf83fc38f51f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-rcde1f56c8dc2a24b-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-ra4c03c18fb767768-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Password Integrity</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='securitysettingsview-skeleton-with-logic-r2a690d113ed81905-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-re820972d0c3c9401-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-radcef88bb80af8e6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Minimum Length</Label>
                <Input type="number" value={passwordPolicy.policy_min_length.toString()} onChange={e => handlePasswordPolicyChange('policy_min_length', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-skeleton-with-logic-rf0febb0460ce393f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>
              
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r7f13375515a760b5-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rc31ea3c31e3e5767-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-rd9da33b744887ef8-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Require Uppercase Letters</Label>
                  <Switch checked={passwordPolicy.policy_require_uppercase} onCheckedChange={val => handlePasswordPolicyChange('policy_require_uppercase', val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-r7524c348ec204bed-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r9f1cbc313c1a4bd0-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r77fca63cb8a08ae7-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Require Lowercase Letters</Label>
                  <Switch checked={passwordPolicy.policy_require_lowercase} onCheckedChange={val => handlePasswordPolicyChange('policy_require_lowercase', val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-re12bf222135080cb-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rb8c3f3f36510b9db-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r7bbe8d4c85d3a1cf-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Require Numeric Digits</Label>
                  <Switch checked={passwordPolicy.policy_require_numbers} onCheckedChange={val => handlePasswordPolicyChange('policy_require_numbers', val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-rfdbc37de13efbdaf-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='securitysettingsview-skeleton-with-logic-ra59f3dc448b9fb7e-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r8a559cedbdc9ed7c-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Require Special Symbols</Label>
                  <Switch checked={passwordPolicy.policy_require_symbols} onCheckedChange={val => handlePasswordPolicyChange('policy_require_symbols', val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-r04ed7e26f6ed9678-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                </div>
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r3456391cf814d9e6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r66ec9321e03a2c0f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Expiration Period (Days)</Label>
                <Input type="number" value={passwordPolicy.policy_expiration_days.toString()} onChange={e => handlePasswordPolicyChange('policy_expiration_days', parseInt(e.target.value, 10) || 0)} min={0} data-api-unique-id='securitysettingsview-skeleton-with-logic-rac4edaa94b784172-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rfdd30a2017be7f32-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r54b1abda0567a6b6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>History Retention (Restricted old passwords)</Label>
                <Input type="number" value={passwordPolicy.policy_history_retention.toString()} onChange={e => handlePasswordPolicyChange('policy_history_retention', parseInt(e.target.value, 10) || 0)} min={0} data-api-unique-id='securitysettingsview-skeleton-with-logic-r13fa3413f9108aeb-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          {/* Module B: 2FA Enforcement Matrix */}
          <Card data-api-unique-id='securitysettingsview-skeleton-with-logic-r176d1860a56df0d4-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-r3d199a960debd027-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-rf18d1e3ac92040de-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Multi-Factor Authentication</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='securitysettingsview-skeleton-with-logic-r1d383a278c941197-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <Alert data-api-unique-id='securitysettingsview-skeleton-with-logic-re97219f14c25604f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <AlertTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-r62177a0ef6640775-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Enforcement Notification</AlertTitle>
                <AlertDescription data-api-unique-id='securitysettingsview-skeleton-with-logic-r80a0e72a6ec2bd97-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  Roles newly assigned to enforce 2FA will be required to configure it upon their next authentication request.
                </AlertDescription>
              </Alert>

              <Table data-api-unique-id='securitysettingsview-skeleton-with-logic-rc3a2093096e60222-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-r320049d6784de678-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='securitysettingsview-skeleton-with-logic-r6af045b1f948aa0f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-ra4bad86909c29f4f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>System Role</TableHead>
                    <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-r28987b97415c5d69-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Active Accounts</TableHead>
                    <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-r5ea7ff8ab1e724fb-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Enforce 2FA</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='securitysettingsview-skeleton-with-logic-r410e79a4a1590810-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  {twoFactorMetrics.length === 0 ? <TableRow data-api-unique-id='securitysettingsview-skeleton-with-logic-r41043876ba96c0d2-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                      <TableCell colSpan={3} data-api-unique-id='securitysettingsview-skeleton-with-logic-rafa39021663118ed-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>No role metrics available.</TableCell>
                    </TableRow> : twoFactorMetrics.map((metric, index) => <TableRow key={metric.metric_role} data-api-unique-id='securitysettingsview-skeleton-with-logic-r069e133556242707-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-r7ae8fd0c3b22a51c-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>{ROLE_LABELS[metric.metric_role] || metric.metric_role}</TableCell>
                        <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-re9fe39a353a44228-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`twoFactorMetrics-${index}-metric_active_count`} data-api-map-var-name='metric'>{metric.metric_active_count}</TableCell>
                        <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-rdd3bb2a38aa98107-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>
                          <Switch checked={twoFactorEnforcement[metric.metric_role] ?? false} onCheckedChange={val => handleTwoFactorChange(metric.metric_role, val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-rfa936c9c9ca1b14a-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1' />
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* Column 2: Threat Mitigation & Session Control */}
        <section data-api-unique-id='securitysettingsview-skeleton-with-logic-rc0c4b4d72402e30c-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
          {/* Module C: Brute Force & Lockout Defense */}
          <Card data-api-unique-id='securitysettingsview-skeleton-with-logic-r4aabab1cd8ccf982-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-r5667e00274507044-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-r32652cb1bda891c5-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Login Attempt Restrictions</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='securitysettingsview-skeleton-with-logic-r9e39fef0314b4899-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r741da627c1857009-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r47a730425eb31234-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Attempt Threshold (Failed logins before lockout)</Label>
                <Input type="number" value={lockoutPolicy.policy_attempt_threshold.toString()} onChange={e => handleLockoutPolicyChange('policy_attempt_threshold', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-skeleton-with-logic-re226834a25d74647-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rb45d5c6f5f94958e-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r5f920a452800ba2c-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Lockout Duration (Minutes)</Label>
                <Input type="number" value={lockoutPolicy.policy_lockout_duration_minutes.toString()} onChange={e => handleLockoutPolicyChange('policy_lockout_duration_minutes', parseInt(e.target.value, 10) || 0)} min={1} disabled={lockoutPolicy.policy_require_manual_unlock} data-api-unique-id='securitysettingsview-skeleton-with-logic-r00f8f241f488c0ad-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rabc179bb7b1b148e-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r54cae5f8aca42c90-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Require Admin Manual Unlock</Label>
                <Switch checked={lockoutPolicy.policy_require_manual_unlock} onCheckedChange={val => handleLockoutPolicyChange('policy_require_manual_unlock', val)} data-api-unique-id='securitysettingsview-skeleton-with-logic-raaffcdfaac2fef47-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          {/* Module D: Session Lifecycle Management */}
          <Card data-api-unique-id='securitysettingsview-skeleton-with-logic-re1694ebd484e2fe1-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-ra05dc30aacec9d92-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-rde11c013c9838347-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Session Timeout Policy</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='securitysettingsview-skeleton-with-logic-r53b00a0e715e72ba-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-r9297313fea079d75-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r2008bf1370856a8d-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Idle Timeout (Minutes)</Label>
                <Input type="number" value={sessionPolicy.policy_idle_timeout_minutes.toString()} onChange={e => handleSessionPolicyChange('policy_idle_timeout_minutes', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-skeleton-with-logic-r70a32b81ac949c94-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rf361fc66386afd5a-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r8506fbf68cc641d3-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Absolute Token Lifespan (Hours)</Label>
                <Input type="number" value={sessionPolicy.policy_absolute_lifespan_hours.toString()} onChange={e => handleSessionPolicyChange('policy_absolute_lifespan_hours', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-skeleton-with-logic-r2871fbcf4358ae6d-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rabbc63a9ebfa6507-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r214387ebfc2400ee-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Concurrency Control</Label>
                <Select value={sessionPolicy.policy_concurrency_control} onValueChange={val => handleSessionPolicyChange('policy_concurrency_control', val as SecurityConcurrencyControl)} data-api-unique-id='securitysettingsview-skeleton-with-logic-r7bbbec2bb6b15d1f-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='securitysettingsview-skeleton-with-logic-re59066e6b0951899-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                    <SelectValue placeholder="Select concurrency policy" data-api-unique-id='securitysettingsview-skeleton-with-logic-r4a5a19021bd11e85-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='securitysettingsview-skeleton-with-logic-ra02f359dd58fff27-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                    <SelectItem value="ALLOW_MULTIPLE" data-api-unique-id='securitysettingsview-skeleton-with-logic-rfbd877415edde992-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>{CONCURRENCY_LABELS.ALLOW_MULTIPLE}</SelectItem>
                    <SelectItem value="TERMINATE_PREVIOUS" data-api-unique-id='securitysettingsview-skeleton-with-logic-r36aa8e5470fd8e12-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>{CONCURRENCY_LABELS.TERMINATE_PREVIOUS}</SelectItem>
                    <SelectItem value="BLOCK_NEW" data-api-unique-id='securitysettingsview-skeleton-with-logic-r50bdb7a31879d492-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>{CONCURRENCY_LABELS.BLOCK_NEW}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Module E: IP Access Control (Allowlist) */}
          <Card data-api-unique-id='securitysettingsview-skeleton-with-logic-r02e871dc36b553e1-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-r70eb8598f0f1102e-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='securitysettingsview-skeleton-with-logic-r734e5ed397bfcb8c-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Network Restrictions</CardTitle>
              <CardDescription data-api-unique-id='securitysettingsview-skeleton-with-logic-r7d9c5737d8313132-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                Requests originating outside the defined ranges will be denied and trigger a security alert.
              </CardDescription>
            </CardHeader>
            <CardContent data-api-unique-id='securitysettingsview-skeleton-with-logic-rd5d89a436f38fba6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              {ipAllowlistLoading ? <p data-api-unique-id='securitysettingsview-skeleton-with-logic-re9552d1bbf51b2f6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Loading network rules...</p> : <Table data-api-unique-id='securitysettingsview-skeleton-with-logic-r69eb8606e08aaada-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='securitysettingsview-skeleton-with-logic-r0be4d9f6f925ef36-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='securitysettingsview-skeleton-with-logic-rd52c2afaf2a97e5d-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-r7eb5f1d5d66f3ed7-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>IP / CIDR Block</TableHead>
                      <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-r3b34458308e70220-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Description</TableHead>
                      <TableHead data-api-unique-id='securitysettingsview-skeleton-with-logic-r993591033ab34db1-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='securitysettingsview-skeleton-with-logic-r655c03a056fb64ad-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                    {ipAllowlist.length === 0 ? <TableRow data-api-unique-id='securitysettingsview-skeleton-with-logic-r77bfcbe40a1dd090-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                        <TableCell colSpan={3} data-api-unique-id='securitysettingsview-skeleton-with-logic-rdc28605dcf54368a-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>No IP restrictions configured. All traffic is currently allowed.</TableCell>
                      </TableRow> : ipAllowlist.map((rule, index) => <TableRow key={rule.rule_id} data-api-unique-id='securitysettingsview-skeleton-with-logic-rf19eba8dc5cf9285-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>
                          <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-rf42be3e2e55597e9-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`ipAllowlist-${index}-rule_ip_range`} data-api-map-var-name='rule'>{rule.rule_ip_range}</TableCell>
                          <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-ra49ac04083cacca4-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`ipAllowlist-${index}-rule_description`} data-api-map-var-name='rule'>{rule.rule_description}</TableCell>
                          <TableCell data-api-unique-id='securitysettingsview-skeleton-with-logic-rf2fe0362f7d875a6-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveIpRule(rule.rule_id)} disabled={isRemovingIp === rule.rule_id} data-api-unique-id='securitysettingsview-skeleton-with-logic-r59156984bbedc8b1-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1'>
                              <Trash2 data-api-unique-id='securitysettingsview-skeleton-with-logic-r0652e70f8d98dcd5-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
            <CardFooter data-api-unique-id='securitysettingsview-skeleton-with-logic-r189439b6b63e87dc-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rdd5086997b145ea5-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r35ded8f2e146f032-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>New IP Range / CIDR</Label>
                <Input value={newIpRange} onChange={e => setNewIpRange(e.target.value)} placeholder="e.g. 192.168.1.0/24" data-api-unique-id='securitysettingsview-skeleton-with-logic-r54fb84e889716e30-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='securitysettingsview-skeleton-with-logic-rf1ef7a9e4940c36d-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Label data-api-unique-id='securitysettingsview-skeleton-with-logic-r669e7b6fdb1b9ac8-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>Description</Label>
                <Input value={newIpDesc} onChange={e => setNewIpDesc(e.target.value)} placeholder="e.g. Main Factory Floor" data-api-unique-id='securitysettingsview-skeleton-with-logic-r2a906131370514e3-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
              </div>
              <Button onClick={handleAddIpRule} disabled={isAddingIp || !newIpRange.trim()} data-api-unique-id='securitysettingsview-skeleton-with-logic-r2d616e1c5e2d6b5b-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic'>
                <Plus data-api-unique-id='securitysettingsview-skeleton-with-logic-r31c24a096ceed7b5-s1034759407' data-api-unique-page-name='src/backend/components/SecuritySettingsView_skeleton_with_logic' />
                {isAddingIp ? 'Adding...' : 'Add Rule'}
              </Button>
            </CardFooter>
          </Card>
        </section>
      </main>
    </div>;
}