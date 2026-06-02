'use client';

import React from 'react';
import { ShieldAlert, RotateCcw, Save, Trash2, Plus, Lock, Fingerprint, ShieldCheck, History, Globe, Clock, Info, ChevronRight, Shield } from 'lucide-react';
import type { SecurityConcurrencyControl } from '@/backend/actions/SecuritySettings';
import type { SecuritySettingsState, SecuritySettingsHandlers } from '@/backend/hooks/useSecuritySettings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

// ===== Enumeration Mappings =====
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
interface Props {
  state: SecuritySettingsState;
  handlers: SecuritySettingsHandlers;
}
export const SecuritySettingsView = ({
  state,
  handlers
}: Props) => {
  const {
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
    isRemovingIp
  } = state;
  const {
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
    setNewIpDesc
  } = handlers;
  if (isPageLoading) {
    return <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-6 bg-background" data-api-unique-id='securitysettingsview-rc3f7ec84621684b4-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
        <div className="relative" data-api-unique-id='securitysettingsview-r6ddf40f38153ca23-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
          <Skeleton className="h-16 w-16 rounded-xl rotate-45" data-api-unique-id='securitysettingsview-rdf06b4144a7a57d6-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
          <div className="absolute inset-0 flex items-center justify-center" data-api-unique-id='securitysettingsview-rdeda22d3d87565bc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            <Shield className="h-6 w-6 text-primary animate-pulse" data-api-unique-id='securitysettingsview-rf83e19774fbbc23f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
          </div>
        </div>
        <div className="space-y-2 text-center" data-api-unique-id='securitysettingsview-r668dcdf30a900bc1-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
          <Skeleton className="h-5 w-48 mx-auto" data-api-unique-id='securitysettingsview-r079f47c5174e0a3d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
          <Skeleton className="h-4 w-64 mx-auto opacity-60" data-api-unique-id='securitysettingsview-rd9410d9669f717e3-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
        </div>
      </div>;
  }
  if (!passwordPolicy || !lockoutPolicy || !sessionPolicy) {
    return <div className="container mx-auto px-8 py-12" data-api-unique-id='securitysettingsview-ref59b8de4d2aef93-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
        <Alert variant="destructive" className="border-destructive/30 bg-destructive/5" data-api-unique-id='securitysettingsview-re1ad56a006bee820-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
          <ShieldAlert className="h-5 w-5" data-api-unique-id='securitysettingsview-r564cb349d476878b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
          <AlertTitle className="font-header text-base" data-api-unique-id='securitysettingsview-re70512665effa3cf-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Vault Synchronization Failure</AlertTitle>
          <AlertDescription className="font-body opacity-90" data-api-unique-id='securitysettingsview-r9a95e36b9f9aa45d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            Critical security configurations could not be retrieved. This may be due to expired administrative credentials or restricted network access.
          </AlertDescription>
        </Alert>
      </div>;
  }
  const complexityRequirements = [{
    label: 'Uppercase Letters',
    key: 'policy_require_uppercase'
  }, {
    label: 'Lowercase Letters',
    key: 'policy_require_lowercase'
  }, {
    label: 'Numeric Digits',
    key: 'policy_require_numbers'
  }, {
    label: 'Special Symbols',
    key: 'policy_require_symbols'
  }];
  return <div className="min-h-screen bg-slate-50/50 text-foreground font-body" data-api-unique-id='securitysettingsview-r9589eaf99de89bdb-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
      {/* --- Global Controls Toolbar --- */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md" data-api-unique-id='securitysettingsview-r858dea0df50fd98b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
        <section data-controller-name="Security Toolbar" className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='securitysettingsview-r79ecfed43b1093f3-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
          <div className="space-y-1" data-api-unique-id='securitysettingsview-rae5d86f7c2df7292-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            <div className="flex items-center gap-2.5" data-api-unique-id='securitysettingsview-r8b9ed5af901e0296-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <div className="bg-primary/10 p-1.5 rounded-md" data-api-unique-id='securitysettingsview-r86fff3085b7b376e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <ShieldCheck className="w-5 h-5 text-primary" data-api-unique-id='securitysettingsview-re21587e8fa21a2f5-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
              </div>
              <h1 className="text-xl font-bold font-header tracking-tight text-slate-900" data-api-unique-id='securitysettingsview-r637945164904c02d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                Security Governance
              </h1>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground ml-9" data-api-unique-id='securitysettingsview-r578925010fc032a8-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <span data-api-unique-id='securitysettingsview-r56fe93d52e4d02dd-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Admin Console</span>
              <ChevronRight className="w-3 h-3" data-api-unique-id='securitysettingsview-rcfd32bc940824ae2-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
              <span data-api-unique-id='securitysettingsview-rb796658f6dfea95f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Global Policies</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5" data-api-unique-id='securitysettingsview-r7650ff6bfc31b742-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            <Button variant="outline" size="sm" onClick={handleViewAuditLogs} className="h-9 px-4 border-slate-200 hover:bg-slate-50 transition-all font-medium" data-api-unique-id='securitysettingsview-red8c02fa83e84809-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <History className="mr-2 h-4 w-4 text-slate-500" data-api-unique-id='securitysettingsview-r024eaa2a4cd0c5b8-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
              Audit Logs
            </Button>
            <Separator orientation="vertical" className="h-6 mx-1" data-api-unique-id='securitysettingsview-r1b0b09c9f12298ba-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
            <Button variant="secondary" size="sm" onClick={handleDiscardChanges} disabled={isSaving} className="h-9 px-4 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors" data-api-unique-id='securitysettingsview-r2197d829a6bcb142-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <RotateCcw className="mr-2 h-4 w-4" data-api-unique-id='securitysettingsview-r2beafd86a701436f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
              Reset
            </Button>
            <Button size="sm" onClick={handleApplyPolicies} disabled={isSaving} className="h-9 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-all active:scale-[0.98]" data-api-unique-id='securitysettingsview-r7426794c57e2646d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              {isSaving ? <span className="flex items-center gap-2" data-api-unique-id='securitysettingsview-r7037a9107bf36111-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-primary-foreground border-t-transparent rounded-full" data-api-unique-id='securitysettingsview-r0a5f85ec26f8d0cc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                  Updating...
                </span> : <>
                  <Save className="mr-2 h-4 w-4" data-api-unique-id='securitysettingsview-rbdc45d517694b40c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                  Apply Changes
                </>}
            </Button>
          </div>
        </section>
      </header>

      <main className="container mx-auto px-8 py-10" data-api-unique-id='securitysettingsview-rf6fbad330848e5cf-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start" data-api-unique-id='securitysettingsview-r3e4aa5db6c2384ec-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
          
          {/* Column 1: Identity & Authentication (7 cols) */}
          <div className="xl:col-span-7 space-y-8" data-api-unique-id='securitysettingsview-red6f09f38be95054-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            
            {/* Module: Password Integrity */}
            <section data-controller-name="Identity Authentication" data-api-unique-id='securitysettingsview-r20a58305553f3a9b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden ring-1 ring-slate-200/50 h-full" data-api-unique-id='securitysettingsview-r265f9b1fbf3d762d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-5" data-api-unique-id='securitysettingsview-r21a72edb49cc86f7-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='securitysettingsview-r50cbeeae34db8531-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="bg-blue-500/10 p-2 rounded-lg" data-api-unique-id='securitysettingsview-r68b5d5915865dc6b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Lock className="w-5 h-5 text-blue-600" data-api-unique-id='securitysettingsview-r8ef6a15507f42d43-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div data-api-unique-id='securitysettingsview-r563f1ccc5461b735-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <CardTitle className="text-lg font-bold font-header text-slate-800" data-api-unique-id='securitysettingsview-rdc3dc386412d54b9-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Credential Complexity</CardTitle>
                      <CardDescription className="text-xs font-medium text-slate-500 mt-0.5" data-api-unique-id='securitysettingsview-rf8a1fa1437ab59b0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Define minimum strength requirements for user passwords.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8" data-api-unique-id='securitysettingsview-r0f8d7443e5266a78-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='securitysettingsview-r601b5447fe2e7993-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="space-y-2.5" data-api-unique-id='securitysettingsview-r6d5d15a374868bce-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r11e229eb6ac9c8fc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Min. Character Length</Label>
                      <Input type="number" className="h-10 px-4 bg-white border-slate-200 focus:ring-primary/20 transition-all" value={passwordPolicy.policy_min_length} onChange={e => handlePasswordPolicyChange('policy_min_length', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-r8a356d0d9a77dc51-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='securitysettingsview-r52262ce42c459263-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-ra8419dcca4620491-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Rotation Cycle (Days)</Label>
                      <Input type="number" className="h-10 px-4 bg-white border-slate-200" value={passwordPolicy.policy_expiration_days} onChange={e => handlePasswordPolicyChange('policy_expiration_days', parseInt(e.target.value, 10) || 0)} min={0} data-api-unique-id='securitysettingsview-rada70c8f4236c90a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-api-unique-id='securitysettingsview-rb7dac20afdbf2bf0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    {complexityRequirements.map((item, index) => <div key={item.key} className="flex items-center justify-between p-3.5 rounded-lg border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors" data-api-unique-id='securitysettingsview-rd8b410863c739321-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                        <Label className="text-sm font-semibold text-slate-700" data-api-unique-id='securitysettingsview-r79a3f73b789ed63b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' data-api-bind-info={`complexityRequirements-${index}-label`} data-api-map-var-name='item'>{item.label}</Label>
                        <Switch checked={passwordPolicy[item.key as keyof typeof passwordPolicy] as boolean} onCheckedChange={val => handlePasswordPolicyChange(item.key as any, val)} data-api-unique-id='securitysettingsview-r268e2569dea8a2bf-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' />
                      </div>)}
                  </div>

                  <div className="space-y-2.5 pt-4" data-api-unique-id='securitysettingsview-r4771f4955aaf180a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r218993422e3c626f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Historical Lockout</Label>
                    <div className="relative" data-api-unique-id='securitysettingsview-r7679c309b23c4701-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Input type="number" placeholder="Retention count" className="h-11 pl-4 pr-12 bg-white border-slate-200" value={passwordPolicy.policy_history_retention} onChange={e => handlePasswordPolicyChange('policy_history_retention', parseInt(e.target.value, 10) || 0)} min={0} data-api-unique-id='securitysettingsview-r7bfea067d4398bad-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400" data-api-unique-id='securitysettingsview-r17d5d89ff6d3dacf-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>PASWDS</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed italic" data-api-unique-id='securitysettingsview-r3781ae468cfbdc53-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      System will block reuse of the last {passwordPolicy.policy_history_retention} unique passwords per user.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module: IP Perimeter Enforcement */}
            <section data-controller-name="Network Security" data-api-unique-id='securitysettingsview-rabeb94ee87f62c00-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden ring-1 ring-slate-200/50" data-api-unique-id='securitysettingsview-r91515a12b72dadfa-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-5" data-api-unique-id='securitysettingsview-re4fd8b7d8aa487b5-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='securitysettingsview-rf956baba97e65631-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="bg-emerald-500/10 p-2 rounded-lg" data-api-unique-id='securitysettingsview-r6714c1264be53ba2-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Globe className="w-5 h-5 text-emerald-600" data-api-unique-id='securitysettingsview-r1dcc4928091753c9-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div data-api-unique-id='securitysettingsview-r512e21ca50aca212-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <CardTitle className="text-lg font-bold font-header text-slate-800" data-api-unique-id='securitysettingsview-rbeee93574a1ca42e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>IP Perimeter Control</CardTitle>
                      <CardDescription className="text-xs font-medium text-slate-500 mt-0.5" data-api-unique-id='securitysettingsview-r9f817a631ccc511e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Restrict access to known CIDR ranges only.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='securitysettingsview-r12dfeab7f855e3a2-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="px-8 py-3 bg-amber-50/50 border-b border-amber-100" data-api-unique-id='securitysettingsview-r9e581554ee41af71-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <p className="text-[10px] text-amber-700 font-bold uppercase flex items-center gap-2" data-api-unique-id='securitysettingsview-r0104b1c73d084b62-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Info className="w-3 h-3" data-api-unique-id='securitysettingsview-r334d658df0524247-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                      Restrictive Mode Enabled: All unspecified traffic is terminated.
                    </p>
                  </div>
                  <div className="max-h-[320px] overflow-auto" data-api-unique-id='securitysettingsview-r6d9533ac6248a1bb-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <Table data-api-unique-id='securitysettingsview-rea655d9c6211f687-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <TableHeader className="bg-slate-50 sticky top-0 z-10" data-api-unique-id='securitysettingsview-r1c07ecc8b2d83442-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <TableRow className="border-b border-slate-100" data-api-unique-id='securitysettingsview-rc644f86ee5b409d3-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                          <TableHead className="text-[10px] font-bold uppercase text-slate-500 h-10 px-8" data-api-unique-id='securitysettingsview-r68fcbc296ebf4b78-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>CIDR Range</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase text-slate-500 h-10 px-4" data-api-unique-id='securitysettingsview-r89b4033ad3873295-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Identification</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase text-slate-500 h-10 px-8 text-right" data-api-unique-id='securitysettingsview-r5e76d4892c5cf47e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Removal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='securitysettingsview-r81c90f016ee5794a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        {ipAllowlistLoading ? <TableRow data-api-unique-id='securitysettingsview-rae9889bb98e871cc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                            <TableCell colSpan={3} className="h-40 text-center" data-api-unique-id='securitysettingsview-r44e0a438b4037d6d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                              <div className="flex flex-col items-center gap-2 text-slate-400" data-api-unique-id='securitysettingsview-r89eedeb4cdd8e1b0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                                <span className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full" data-api-unique-id='securitysettingsview-r502bddfa73b14faa-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                                <span className="text-xs font-medium" data-api-unique-id='securitysettingsview-rfdaa296d9d7cbbe1-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Syncing firewall rules...</span>
                              </div>
                            </TableCell>
                          </TableRow> : ipAllowlist.length === 0 ? <TableRow data-api-unique-id='securitysettingsview-r31bbb12d890b6d66-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                            <TableCell colSpan={3} className="h-32 text-center" data-api-unique-id='securitysettingsview-rb0da107333fe08a9-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                              <div className="flex flex-col items-center gap-1 text-slate-400" data-api-unique-id='securitysettingsview-rf6e584054c5cfec1-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                                <ShieldAlert className="w-6 h-6 opacity-20" data-api-unique-id='securitysettingsview-ra54a91e411613a6b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                                <p className="text-xs italic" data-api-unique-id='securitysettingsview-r424be4f828d775d9-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>No IP restrictions active. Global access permitted.</p>
                              </div>
                            </TableCell>
                          </TableRow> : ipAllowlist.map((rule, index) => <TableRow key={rule.rule_id} className="border-b border-slate-50 group transition-colors hover:bg-slate-50/50" data-api-unique-id='securitysettingsview-r0526d135ff911b51-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                            <TableCell className="px-8 py-3.5" data-api-unique-id='securitysettingsview-r3567248e35edc585-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                              <Badge variant="secondary" className="font-mono text-[11px] bg-slate-100 border-slate-200 text-slate-700" data-api-unique-id='securitysettingsview-r03eefb3c9fdd8011-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' data-api-bind-info={`ipAllowlist-${index}-rule_ip_range`} data-api-map-var-name='rule'>
                                {rule.rule_ip_range}
                              </Badge>
                            </TableCell>
                            <TableCell className="px-4 py-3.5 text-sm font-medium text-slate-600 line-clamp-1 max-w-[200px]" data-api-unique-id='securitysettingsview-r4bfe5da1f7aa9e4c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' data-api-bind-info={`ipAllowlist-${index}-rule_description`} data-api-map-var-name='rule'>
                              {rule.rule_description}
                            </TableCell>
                            <TableCell className="px-8 py-3.5 text-right" data-api-unique-id='securitysettingsview-r9eab2884ca4420ac-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-destructive hover:bg-destructive/10 transition-colors" onClick={() => handleRemoveIpRule(rule.rule_id)} disabled={isRemovingIp === rule.rule_id} data-api-unique-id='securitysettingsview-r5f24dac4faa60a55-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                                <Trash2 className="h-4 w-4" data-api-unique-id='securitysettingsview-r4700d81b7473fe76-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' />
                              </Button>
                            </TableCell>
                          </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
                <CardFooter className="p-6 bg-slate-50/50 border-t border-slate-100 flex flex-wrap gap-4 items-end" data-api-unique-id='securitysettingsview-rd722d50d515e0b44-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex-1 min-w-[160px] space-y-2" data-api-unique-id='securitysettingsview-raaa8e0e88ead1dae-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <Label className="text-[10px] font-bold uppercase text-slate-500 ml-1" data-api-unique-id='securitysettingsview-r03f11d37c0263d63-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>IP/CIDR Block</Label>
                    <Input value={newIpRange} onChange={e => setNewIpRange(e.target.value)} placeholder="e.g. 192.168.1.1/24" className="h-9 px-3 bg-white border-slate-200 text-xs" data-api-unique-id='securitysettingsview-rb58e5d021f1e172f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                  </div>
                  <div className="flex-[2] min-w-[220px] space-y-2" data-api-unique-id='securitysettingsview-r80da1d52d8790982-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <Label className="text-[10px] font-bold uppercase text-slate-500 ml-1" data-api-unique-id='securitysettingsview-r5131d6e7d6457951-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Rule Description</Label>
                    <Input value={newIpDesc} onChange={e => setNewIpDesc(e.target.value)} placeholder="e.g. Head Office Primary WAN" className="h-9 px-3 bg-white border-slate-200 text-xs" data-api-unique-id='securitysettingsview-r282080267298ae5c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                  </div>
                  <Button onClick={handleAddIpRule} disabled={isAddingIp || !newIpRange.trim()} size="sm" className="h-9 px-5 bg-emerald-600 text-white hover:bg-emerald-700 transition-all font-semibold" data-api-unique-id='securitysettingsview-rf898e2d453e70838-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    {isAddingIp ? <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" data-api-unique-id='securitysettingsview-r796a94413a199a6d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' /> : <Plus className="h-4 w-4 mr-2" data-api-unique-id='securitysettingsview-r0adf7a15e93be843-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />}
                    Add Rule
                  </Button>
                </CardFooter>
              </Card>
            </section>
          </div>

          {/* Column 2: Mitigation & Session Control (5 cols) */}
          <div className="xl:col-span-5 space-y-8" data-api-unique-id='securitysettingsview-rb922f4b0adcfcea4-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
            
            {/* Module: Threat Mitigation */}
            <section data-controller-name="Threat Mitigation" data-api-unique-id='securitysettingsview-raa4846e78e757664-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden ring-1 ring-slate-200/50" data-api-unique-id='securitysettingsview-r5f001c2484d4957f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-5" data-api-unique-id='securitysettingsview-r0fd08aa0c1a6b367-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='securitysettingsview-rf251332544ec59b8-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="bg-rose-500/10 p-2 rounded-lg" data-api-unique-id='securitysettingsview-r7b0e88edfcd84642-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <ShieldAlert className="w-5 h-5 text-rose-600" data-api-unique-id='securitysettingsview-r1462a7c4f280384b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div data-api-unique-id='securitysettingsview-r7ec390ce361de431-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <CardTitle className="text-lg font-bold font-header text-slate-800" data-api-unique-id='securitysettingsview-r848a1f3efeeb131e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Brute Force Protection</CardTitle>
                      <CardDescription className="text-xs font-medium text-slate-500 mt-0.5" data-api-unique-id='securitysettingsview-r3aeecd84267d9f5a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Automated account lockout parameters.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8" data-api-unique-id='securitysettingsview-rc197b2d8ea2d911a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="space-y-6" data-api-unique-id='securitysettingsview-r7edcf3448249666a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="flex flex-col gap-2.5" data-api-unique-id='securitysettingsview-r5128185e0f1b9b1e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r34be187a80c9981a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Max. Authentication Failures</Label>
                      <div className="relative" data-api-unique-id='securitysettingsview-rc66542f0e4206211-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <Input type="number" className="h-11 pl-4 pr-12 bg-white border-slate-200" value={lockoutPolicy.policy_attempt_threshold} onChange={e => handleLockoutPolicyChange('policy_attempt_threshold', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-ra92f13406702b942-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400" data-api-unique-id='securitysettingsview-r3687543b6eeeef46-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>TRIES</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight" data-api-unique-id='securitysettingsview-r144519dec948ce02-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Threshold before account transitions to locked state.</p>
                    </div>

                    <div className="flex flex-col gap-2.5" data-api-unique-id='securitysettingsview-rf3f02cca75759dd9-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r363b89cbb73e3113-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Lockout Duration</Label>
                      <div className="relative" data-api-unique-id='securitysettingsview-r658bfa33a88384c7-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <Input type="number" disabled={lockoutPolicy.policy_require_manual_unlock} className="h-11 pl-4 pr-12 bg-white border-slate-200 disabled:bg-slate-50 disabled:text-slate-400" value={lockoutPolicy.policy_lockout_duration_minutes} onChange={e => handleLockoutPolicyChange('policy_lockout_duration_minutes', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-reb297e881a8a3b38-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400" data-api-unique-id='securitysettingsview-r287cebd568768393-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>MINS</span>
                      </div>
                    </div>

                    <div className="p-5 border border-rose-100 rounded-xl bg-rose-50/20 mt-2" data-api-unique-id='securitysettingsview-rd221d240d44dc0fa-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <div className="flex items-center justify-between gap-4" data-api-unique-id='securitysettingsview-rb0d700807daaf18c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <div className="space-y-1" data-api-unique-id='securitysettingsview-r9833b0aa32b5c4ac-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                          <Label className="text-sm font-bold text-rose-900" data-api-unique-id='securitysettingsview-r3de8a0519b06ed86-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Mandatory Manual Unlock</Label>
                          <p className="text-[11px] text-rose-700/70 font-medium" data-api-unique-id='securitysettingsview-r849753fdf508c5fc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Require IT Admin intervention to restore access.</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-rose-600" checked={lockoutPolicy.policy_require_manual_unlock} onCheckedChange={val => handleLockoutPolicyChange('policy_require_manual_unlock', val)} data-api-unique-id='securitysettingsview-rcb7ce96bc0e7e25c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module: Session Control */}
            <section data-controller-name="Session Management" data-api-unique-id='securitysettingsview-r0a127bf926f5277c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden ring-1 ring-slate-200/50" data-api-unique-id='securitysettingsview-r296c61b38ee164a5-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-5" data-api-unique-id='securitysettingsview-rb3e24a2112e5854a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='securitysettingsview-r51f19242ac128767-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="bg-indigo-500/10 p-2 rounded-lg" data-api-unique-id='securitysettingsview-r836a6ab074c986e0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Clock className="w-5 h-5 text-indigo-600" data-api-unique-id='securitysettingsview-r973f49ff40d88390-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div data-api-unique-id='securitysettingsview-r5fdf4c8ed3aa466d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <CardTitle className="text-lg font-bold font-header text-slate-800" data-api-unique-id='securitysettingsview-r371ec823622cde36-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Session Lifecycle</CardTitle>
                      <CardDescription className="text-xs font-medium text-slate-500 mt-0.5" data-api-unique-id='securitysettingsview-r52a7f39acf690b65-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Control token persistence and concurrency.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8" data-api-unique-id='securitysettingsview-rb9e959dc9131a069-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="grid grid-cols-1 gap-6" data-api-unique-id='securitysettingsview-r8c92ca4121e6ceaa-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="space-y-2.5" data-api-unique-id='securitysettingsview-r1dcf644e9d731866-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r7b60bacadf1bc60f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Inactivity Timeout (Mins)</Label>
                      <Input type="number" className="h-10 px-4 bg-white border-slate-200" value={sessionPolicy.policy_idle_timeout_minutes} onChange={e => handleSessionPolicyChange('policy_idle_timeout_minutes', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-r9dc415f21f6a40d0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='securitysettingsview-r9c23df0c5965ae4e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r3f40f557f349e1d0-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Max. Token Lifespan (Hrs)</Label>
                      <Input type="number" className="h-10 px-4 bg-white border-slate-200" value={sessionPolicy.policy_absolute_lifespan_hours} onChange={e => handleSessionPolicyChange('policy_absolute_lifespan_hours', parseInt(e.target.value, 10) || 0)} min={1} data-api-unique-id='securitysettingsview-rf582ab69d5eec891-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div className="space-y-2.5" data-api-unique-id='securitysettingsview-r68e08cf99b9dbbab-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500" data-api-unique-id='securitysettingsview-r6976d7e629010c64-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Device Concurrency</Label>
                      <Select value={sessionPolicy.policy_concurrency_control} onValueChange={val => handleSessionPolicyChange('policy_concurrency_control', val as SecurityConcurrencyControl)} data-api-unique-id='securitysettingsview-r9509558c36444a84-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <SelectTrigger className="h-11 px-4 bg-white border-slate-200 focus:ring-primary/20" data-api-unique-id='securitysettingsview-ra1a9ab76816b58bf-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                          <SelectValue placeholder="Select policy" data-api-unique-id='securitysettingsview-r4d51b2b3c9414d38-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                        </SelectTrigger>
                        <SelectContent className="border-slate-200 shadow-xl" data-api-unique-id='securitysettingsview-rd479d23116312b1c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                          <SelectItem value="ALLOW_MULTIPLE" className="py-2.5 rounded-none" data-api-unique-id='securitysettingsview-rcaecb33a582377ed-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>{CONCURRENCY_LABELS.ALLOW_MULTIPLE}</SelectItem>
                          <SelectItem value="TERMINATE_PREVIOUS" className="py-2.5 rounded-none" data-api-unique-id='securitysettingsview-r1b0c0fcab1dbe948-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>{CONCURRENCY_LABELS.TERMINATE_PREVIOUS}</SelectItem>
                          <SelectItem value="BLOCK_NEW" className="py-2.5 rounded-none" data-api-unique-id='securitysettingsview-r9af9bc5eb873082c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>{CONCURRENCY_LABELS.BLOCK_NEW}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module: MFA Enforcement */}
            <section data-controller-name="MFA Enforcement" data-api-unique-id='securitysettingsview-r5532fb8565c31be5-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
              <Card className="border-slate-200 shadow-sm overflow-hidden ring-1 ring-slate-200/50" data-api-unique-id='securitysettingsview-r8cc45490ccec4f2c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-5" data-api-unique-id='securitysettingsview-rd37a791953caad7e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <div className="flex items-center gap-3" data-api-unique-id='securitysettingsview-r62fbce2695cc1e90-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <div className="bg-violet-500/10 p-2 rounded-lg" data-api-unique-id='securitysettingsview-rf3b3268ce0b9ec8c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <Fingerprint className="w-5 h-5 text-violet-600" data-api-unique-id='securitysettingsview-r31cbd42f447fc60a-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' />
                    </div>
                    <div data-api-unique-id='securitysettingsview-r9e50d1f3934cf8ef-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <CardTitle className="text-lg font-bold font-header text-slate-800" data-api-unique-id='securitysettingsview-r7d2bd49ef420fb7b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>MFA Rollout</CardTitle>
                      <CardDescription className="text-xs font-medium text-slate-500 mt-0.5" data-api-unique-id='securitysettingsview-r17fd457be16d283c-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Enforce 2FA per organizational role.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='securitysettingsview-r29d772b3134038ff-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                  <Table data-api-unique-id='securitysettingsview-r2c0916f92606168b-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                    <TableHeader className="bg-slate-50/80" data-api-unique-id='securitysettingsview-r474e7968febbc16d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      <TableRow className="border-b border-slate-100" data-api-unique-id='securitysettingsview-r2cdd20090d9bf70d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                        <TableHead className="text-[10px] font-bold uppercase px-8 h-10" data-api-unique-id='securitysettingsview-r3601a9830ceb2e5e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Role Name</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase px-4 h-10 text-center" data-api-unique-id='securitysettingsview-r257b665dbe128f77-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Users</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase px-8 h-10 text-right" data-api-unique-id='securitysettingsview-r0267c08431e90261-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>Mandatory</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='securitysettingsview-r362f3a4a8c6d1c2e-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                      {twoFactorMetrics.length === 0 ? <TableRow data-api-unique-id='securitysettingsview-rd3f14aed91752201-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                          <TableCell colSpan={3} className="h-24 text-center text-slate-400 italic text-xs" data-api-unique-id='securitysettingsview-rf89a85d755faab16-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView'>
                            No organizational roles synchronized.
                          </TableCell>
                        </TableRow> : twoFactorMetrics.map((metric, index) => <TableRow key={metric.metric_role} className="border-b border-slate-50 transition-colors hover:bg-slate-50/30" data-api-unique-id='securitysettingsview-r679cc94f1bcdc304-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                          <TableCell className="px-8 py-3.5 font-semibold text-slate-700 text-sm" data-api-unique-id='securitysettingsview-ra579eb1fb31350b6-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                            {ROLE_LABELS[metric.metric_role] || metric.metric_role}
                          </TableCell>
                          <TableCell className="px-4 py-3.5 text-center" data-api-unique-id='securitysettingsview-r92817cd3b6b8e28f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                            <Badge variant="outline" className="font-mono text-[10px] bg-white text-slate-500" data-api-unique-id='securitysettingsview-r8b74fc5e643919cc-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' data-api-bind-info={`twoFactorMetrics-${index}-metric_active_count`} data-api-map-var-name='metric'>
                              {metric.metric_active_count}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-8 py-3.5 text-right" data-api-unique-id='securitysettingsview-r7c9145f2f0f85a6f-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1'>
                            <Switch checked={twoFactorEnforcement[metric.metric_role] ?? false} onCheckedChange={val => handleTwoFactorChange(metric.metric_role, val)} data-api-unique-id='securitysettingsview-r8e00b468ed16df1d-s1730511515' data-api-unique-page-name='src/backend/components/SecuritySettingsView' data-api-in-loop='1' />
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>;
};
export default SecuritySettingsView;