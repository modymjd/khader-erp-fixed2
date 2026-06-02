'use client'

import React from 'react';
import { ShieldCheck, Lock, UserCheck, Info } from 'lucide-react';
import type { RequestedManagementRole } from '@/backend/actions/BackendRegister';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BackendRegisterState, BackendRegisterHandlers } from '@/backend/hooks/useBackendRegister';

interface Props {
  state: BackendRegisterState;
  handlers: BackendRegisterHandlers;
}

/**
 * BackendRegisterView - Industrial Dark ERP Design
 * A strictly centralized, secure access terminal for management registration.
 */
export const BackendRegisterView = ({ state, handlers }: Props) => {
  return (
    <section 
      data-controller-name="Management Access Request"
      className="min-h-screen w-full flex items-center justify-center bg-background p-4 md:p-8 overflow-hidden font-body"
    >
      <div className="container max-w-2xl mx-auto flex flex-col gap-6">
        {/* Terminal Header */}
        <header className="flex flex-col items-center text-center space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-primary rounded-md">
              <ShieldCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold tracking-tight text-foreground uppercase">
              KHADER FACTORY ERP
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-muted-foreground font-semibold text-sm tracking-wider uppercase">
              Management Access Request
            </h2>
            <Badge variant="outline" className="text-[10px] py-0 px-2 border-primary/30 text-primary uppercase font-mono">
              Encrypted Connection
            </Badge>
          </div>
        </header>

        <Card className="border-border bg-card shadow-md">
          {/* Protocol Notice */}
          <div className="p-6 pb-0">
            <Alert className="bg-muted/50 border-info/20">
              <Info className="h-4 w-4 text-info" />
              <AlertTitle className="text-sm font-semibold font-display text-info uppercase tracking-wide">
                Authorization Notice
              </AlertTitle>
              <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                Submitting this form creates an access request subject to <span className="text-foreground font-medium">ADMIN</span> review. 
                No immediate access will be granted upon submission.
                <div className="mt-2 font-mono text-[10px] text-warning/80">
                  [SYSTEM_STATUS: PENDING_APPROVAL]
                </div>
              </AlertDescription>
            </Alert>
          </div>

          <CardContent className="p-6">
            <form suppressHydrationWarning onSubmit={handlers.handleSubmit} className="space-y-6">
              <fieldset disabled={state.loading} className="space-y-6">
                
                {/* Row 1: Authorization Vector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Internal Staff Identifier
                    </Label>
                    <Input
                      className="h-10 px-3 bg-background border-input focus:ring-1 focus:ring-primary"
                      value={state.form.staffIdentifier}
                      onChange={(e) => handlers.handleFormChange('staffIdentifier', e.target.value)}
                      placeholder="e.g. EMP-1234"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Requested Management Role
                    </Label>
                    <Select
                      value={state.form.requestedRole}
                      onValueChange={(val) => handlers.handleFormChange('requestedRole', val as RequestedManagementRole)}
                    >
                      <SelectTrigger suppressHydrationWarning className="h-10 px-3 bg-background border-input text-sm">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border rounded-md">
                        {Object.entries(state.roleLabels).map(([key, label]) => (
                          <SelectItem key={key} value={key} className="text-sm focus:bg-accent focus:text-accent-foreground">
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Row 2: System Credentials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Account Username
                    </Label>
                    <Input
                      className="h-10 px-3 bg-background border-input"
                      value={state.form.account}
                      onChange={(e) => handlers.handleFormChange('account', e.target.value)}
                      placeholder="Enter username"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Work Email
                    </Label>
                    <Input
                      className="h-10 px-3 bg-background border-input"
                      type="email"
                      value={state.form.email}
                      onChange={(e) => handlers.handleFormChange('email', e.target.value)}
                      placeholder="Enter email"
                      required
                    />
                  </div>
                </div>

                {/* Row 3: Security Key */}
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Security Password
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      className="h-10 px-3 flex-1 bg-background border-input font-mono"
                      type={state.showPassword ? "text" : "password"}
                      value={state.form.password}
                      onChange={(e) => handlers.handleFormChange('password', e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                    <Button suppressHydrationWarning 
                      type="button" 
                      variant="secondary"
                      size="sm"
                      className="h-10 px-4 shrink-0 font-semibold text-xs uppercase bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border"
                      onClick={handlers.handleTogglePassword}
                    >
                      {state.showPassword ? "Hide" : "Show"}
                    </Button>
                  </div>
                  
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase text-muted-foreground">
                      <span>Password Complexity</span>
                      <span className={state.passwordStrength > 70 ? "text-success" : "text-warning"}>
                        {state.passwordStrength}%
                      </span>
                    </div>
                    <Progress value={state.passwordStrength} className="h-1 bg-muted" />
                  </div>
                </div>
              </fieldset>

              <div className="flex flex-col gap-4 pt-4">
                <Button suppressHydrationWarning 
                  type="submit" 
                  disabled={state.loading}
                  className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm shadow-sm transition-all"
                >
                  {state.loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Processing Request
                    </span>
                  ) : (
                    "Submit Access Request"
                  )}
                </Button>
                
                <div className="flex items-center justify-center gap-2">
                  <div className="h-px bg-border flex-1" />
                  <span className="text-[10px] uppercase text-muted-foreground px-2">OR</span>
                  <div className="h-px bg-border flex-1" />
                </div>

                <Button suppressHydrationWarning 
                  type="button" 
                  variant="ghost" 
                  className="w-full text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  onClick={handlers.handleGoToLogin}
                  disabled={state.loading}
                >
                  <Lock className="w-3 h-3 mr-2" />
                  Return to Secure Login Terminal
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="bg-muted/30 border-t border-border py-3 flex justify-center">
            <p className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
              <UserCheck className="w-3 h-3" />
              SYSTEM_ID: REG_v2.4.0_STABLE
            </p>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};
