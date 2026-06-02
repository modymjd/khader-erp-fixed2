'use client'

import React from 'react'
import { 
  ShieldAlert, 
  RotateCcw, 
  Save, 
  Trash2, 
  Plus, 
  Lock, 
  Fingerprint, 
  ShieldCheck, 
  History, 
  Globe, 
  Clock, 
  Smartphone,
  Info
} from 'lucide-react'
import type { SecurityConcurrencyControl } from '@/backend/actions/SecuritySettings'
import type { SecuritySettingsState, SecuritySettingsHandlers } from '@/backend/hooks/useSecuritySettings'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

// ===== Enumeration Mappings =====
const CONCURRENCY_LABELS: Record<SecurityConcurrencyControl, string> = {
  ALLOW_MULTIPLE: 'Allow multiple devices',
  TERMINATE_PREVIOUS: 'Terminate previous session',
  BLOCK_NEW: 'Block new login',
};

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee',
};

interface Props {
  state: SecuritySettingsState
  handlers: SecuritySettingsHandlers
}

export const SecuritySettingsView = ({ state, handlers }: Props) => {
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
    isRemovingIp,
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
    setNewIpDesc,
  } = handlers;

  if (isPageLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
        <p className="text-muted-foreground animate-pulse font-body text-sm">Initializing secure environment...</p>
      </div>
    );
  }

  if (!passwordPolicy || !lockoutPolicy || !sessionPolicy) {
    return (
      <div className="container mx-auto px-8 py-12">
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle className="font-header">Initialization Failure</AlertTitle>
          <AlertDescription className="font-body">
            Security configuration could not be synchronized with the vault. Please check your administrative permissions.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* --- Sticky Header --- */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <section data-controller-name="Security Toolbar" className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-header tracking-tight text-foreground flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Security & Access Policies
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Configure global authentication mandates, session integrity, and perimeter controls.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleViewAuditLogs} className="h-9 px-4 border-border hover:bg-accent hover:text-accent-foreground">
              <History className="mr-2 h-4 w-4" />
              Audit Logs
            </Button>
            <Button variant="secondary" size="sm" onClick={handleDiscardChanges} disabled={isSaving} className="h-9 px-4 bg-secondary text-secondary-foreground hover:bg-secondary/80">
              <RotateCcw className="mr-2 h-4 w-4" />
              Discard
            </Button>
            <Button size="sm" onClick={handleApplyPolicies} disabled={isSaving} className="h-9 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-xs">
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin h-3 w-3 border-2 border-primary-foreground border-t-transparent rounded-full" />
                  Applying
                </span>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Apply Policies
                </>
              )}
            </Button>
          </div>
        </section>
      </header>

      {/* --- Main Content --- */}
      <main className="container mx-auto px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
          
          {/* Column 1: Identity & Authentication */}
          <div className="space-y-8">
            
            {/* Module A: Password Complexity */}
            <section data-controller-name="Identity Authentication">
              <Card className="border-border shadow-none bg-card overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30 py-4">
                  <div className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg font-header">Password Integrity</CardTitle>
                      <CardDescription className="text-xs">Define algorithmic requirements for user credentials.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Minimum Characters</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-background border-input focus-visible:ring-primary"
                        value={passwordPolicy.policy_min_length}
                        onChange={(e) => handlePasswordPolicyChange('policy_min_length', parseInt(e.target.value, 10) || 0)}
                        min={1}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Expiration Cycle (Days)</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-background border-input focus-visible:ring-primary"
                        value={passwordPolicy.policy_expiration_days}
                        onChange={(e) => handlePasswordPolicyChange('policy_expiration_days', parseInt(e.target.value, 10) || 0)}
                        min={0}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-md border border-border bg-background/50">
                    {[
                      { label: 'Uppercase Letters', key: 'policy_require_uppercase' },
                      { label: 'Lowercase Letters', key: 'policy_require_lowercase' },
                      { label: 'Numeric Digits', key: 'policy_require_numbers' },
                      { label: 'Special Symbols', key: 'policy_require_symbols' }
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between gap-4">
                        <Label className="text-sm font-medium">{item.label}</Label>
                        <Switch
                          checked={passwordPolicy[item.key as keyof typeof passwordPolicy] as boolean}
                          onCheckedChange={(val) => handlePasswordPolicyChange(item.key as any, val)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">History Retention</Label>
                    <Input
                      type="number"
                      placeholder="Number of previous passwords restricted"
                      className="h-10 px-3 bg-background border-input focus-visible:ring-primary"
                      value={passwordPolicy.policy_history_retention}
                      onChange={(e) => handlePasswordPolicyChange('policy_history_retention', parseInt(e.target.value, 10) || 0)}
                      min={0}
                    />
                    <p className="text-[10px] text-muted-foreground italic">Prevents re-use of historical passwords.</p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module B: 2FA Enforcement */}
            <section data-controller-name="MFA Enforcement">
              <Card className="border-border shadow-none bg-card overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30 py-4">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-5 h-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg font-header">Multi-Factor Authentication</CardTitle>
                      <CardDescription className="text-xs">Enforce secondary verification per system role.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-6">
                    <Alert className="bg-info/5 border-info/20 py-3 px-4 flex flex-col gap-1 items-start">
                      <div className="flex items-center gap-2">
                        <Info className="h-4 w-4 text-info" />
                        <AlertTitle className="text-xs font-bold text-info uppercase m-0 leading-none">Policy Notice</AlertTitle>
                      </div>
                      <AlertDescription className="text-xs text-info-foreground/80 leading-relaxed ml-6">
                        Enabling 2FA for a role will trigger a setup workflow for all members upon their next authentication event.
                      </AlertDescription>
                    </Alert>
                  </div>

                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent border-t border-border">
                        <TableHead className="w-[200px] h-10 text-xs font-bold text-muted-foreground uppercase">System Role</TableHead>
                        <TableHead className="h-10 text-xs font-bold text-muted-foreground uppercase text-center">Active Accounts</TableHead>
                        <TableHead className="h-10 text-xs font-bold text-muted-foreground uppercase text-right px-6">Enforce 2FA</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {twoFactorMetrics.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="h-24 text-center text-muted-foreground italic">No role metrics synchronized.</TableCell>
                        </TableRow>
                      ) : (
                        twoFactorMetrics.map((metric) => (
                          <TableRow key={metric.metric_role} className="border-border hover:bg-muted/30 transition-colors">
                            <TableCell className="font-medium py-3">{ROLE_LABELS[metric.metric_role] || metric.metric_role}</TableCell>
                            <TableCell className="text-center py-3">
                              <Badge variant="outline" className="font-mono text-xs border-border bg-background">
                                {metric.metric_active_count}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right px-6 py-3">
                              <Switch
                                checked={twoFactorEnforcement[metric.metric_role] ?? false}
                                onCheckedChange={(val) => handleTwoFactorChange(metric.metric_role, val)}
                              />
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Column 2: Mitigation & Session Control */}
          <div className="space-y-8">
            
            {/* Module C: Brute Force Protection */}
            <section data-controller-name="Threat Mitigation">
              <Card className="border-border shadow-none bg-card overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30 py-4">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-destructive" />
                    <div>
                      <CardTitle className="text-lg font-header">Brute Force Defense</CardTitle>
                      <CardDescription className="text-xs">Mitigate automated credential attacks.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Attempt Threshold</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-background border-input"
                        value={lockoutPolicy.policy_attempt_threshold}
                        onChange={(e) => handleLockoutPolicyChange('policy_attempt_threshold', parseInt(e.target.value, 10) || 0)}
                        min={1}
                      />
                      <p className="text-[10px] text-muted-foreground">Failed logins before account status transitions to <span className="text-destructive uppercase font-bold">Locked</span>.</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lockout Duration (Minutes)</Label>
                      <Input
                        type="number"
                        disabled={lockoutPolicy.policy_require_manual_unlock}
                        className="h-10 px-3 bg-background border-input disabled:opacity-50"
                        value={lockoutPolicy.policy_lockout_duration_minutes}
                        onChange={(e) => handleLockoutPolicyChange('policy_lockout_duration_minutes', parseInt(e.target.value, 10) || 0)}
                        min={1}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border border-border rounded-md bg-destructive/5 mt-4">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-semibold">Require Admin Manual Unlock</Label>
                        <p className="text-xs text-muted-foreground">Automatic timeout will be disabled.</p>
                      </div>
                      <Switch
                        checked={lockoutPolicy.policy_require_manual_unlock}
                        onCheckedChange={(val) => handleLockoutPolicyChange('policy_require_manual_unlock', val)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module D: Session Control */}
            <section data-controller-name="Session Management">
              <Card className="border-border shadow-none bg-card overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30 py-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg font-header">Session Lifecycle</CardTitle>
                      <CardDescription className="text-xs">Govern token longevity and concurrent access.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Idle Timeout (Min)</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-background border-input"
                        value={sessionPolicy.policy_idle_timeout_minutes}
                        onChange={(e) => handleSessionPolicyChange('policy_idle_timeout_minutes', parseInt(e.target.value, 10) || 0)}
                        min={1}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Absolute Lifespan (Hrs)</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-background border-input"
                        value={sessionPolicy.policy_absolute_lifespan_hours}
                        onChange={(e) => handleSessionPolicyChange('policy_absolute_lifespan_hours', parseInt(e.target.value, 10) || 0)}
                        min={1}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Concurrency Control</Label>
                    <Select
                      value={sessionPolicy.policy_concurrency_control}
                      onValueChange={(val) => handleSessionPolicyChange('policy_concurrency_control', val as SecurityConcurrencyControl)}
                    >
                      <SelectTrigger className="h-10 px-3 bg-background border-input">
                        <SelectValue placeholder="Select concurrency policy" />
                      </SelectTrigger>
                      <SelectContent className="rounded-md">
                        <SelectItem value="ALLOW_MULTIPLE">{CONCURRENCY_LABELS.ALLOW_MULTIPLE}</SelectItem>
                        <SelectItem value="TERMINATE_PREVIOUS">{CONCURRENCY_LABELS.TERMINATE_PREVIOUS}</SelectItem>
                        <SelectItem value="BLOCK_NEW">{CONCURRENCY_LABELS.BLOCK_NEW}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Module E: IP Allowlist */}
            <section data-controller-name="Network Security">
              <Card className="border-border shadow-none bg-card overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/30 py-4">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg font-header">Network Restrictions</CardTitle>
                      <CardDescription className="text-xs">IP perimeter enforcement (Allowlist model).</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="px-6 py-4 border-b border-border bg-warning/5">
                    <p className="text-[11px] text-warning-foreground font-medium leading-relaxed">
                      WARNING: Traffic originating from addresses outside these ranges will be immediately terminated and logged as a SECURITY_ALERT event.
                    </p>
                  </div>
                  <div className="max-h-[300px] overflow-auto">
                    <Table>
                      <TableHeader className="bg-muted/50 sticky top-0 z-10">
                        <TableRow className="hover:bg-transparent border-b border-border">
                          <TableHead className="text-xs font-bold uppercase py-2">CIDR Range</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-2">Label</TableHead>
                          <TableHead className="text-xs font-bold uppercase py-2 text-right px-6 w-[80px]">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ipAllowlistLoading ? (
                          <TableRow>
                            <TableCell colSpan={3} className="h-32 text-center">
                              <span className="flex items-center justify-center gap-2 text-muted-foreground italic">
                                <span className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                                Analyzing firewall rules...
                              </span>
                            </TableCell>
                          </TableRow>
                        ) : ipAllowlist.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={3} className="h-24 text-center text-muted-foreground italic">
                              Perimeter open. All networks currently permitted.
                            </TableCell>
                          </TableRow>
                        ) : (
                          ipAllowlist.map((rule) => (
                            <TableRow key={rule.rule_id} className="border-border hover:bg-muted/30 group transition-colors">
                              <TableCell className="font-mono text-xs py-2">{rule.rule_ip_range}</TableCell>
                              <TableCell className="text-xs py-2 text-muted-foreground">{rule.rule_description}</TableCell>
                              <TableCell className="text-right px-6 py-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                  onClick={() => handleRemoveIpRule(rule.rule_id)}
                                  disabled={isRemovingIp === rule.rule_id}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/20 border-t border-border flex flex-wrap gap-3 items-end">
                  <div className="flex-1 min-w-[180px] space-y-1.5">
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground px-1">IP/CIDR Block</Label>
                    <Input
                      value={newIpRange}
                      onChange={(e) => setNewIpRange(e.target.value)}
                      placeholder="10.0.0.0/24"
                      className="h-9 px-3 bg-background border-input text-xs"
                    />
                  </div>
                  <div className="flex-[2] min-w-[240px] space-y-1.5">
                    <Label className="text-[10px] font-bold uppercase text-muted-foreground px-1">Description</Label>
                    <Input
                      value={newIpDesc}
                      onChange={(e) => setNewIpDesc(e.target.value)}
                      placeholder="Primary HQ Data Center"
                      className="h-9 px-3 bg-background border-input text-xs"
                    />
                  </div>
                  <Button 
                    onClick={handleAddIpRule} 
                    disabled={isAddingIp || !newIpRange.trim()} 
                    size="sm"
                    className="h-9 px-4 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isAddingIp ? (
                      <span className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Rule
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
