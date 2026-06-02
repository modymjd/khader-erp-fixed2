'use client'

import React from 'react';
import type { SystemRole } from '@/backend/actions/BackendPasswordResetRequest';
import type { BackendPasswordResetRequestState, BackendPasswordResetRequestHandlers } from '@/backend/hooks/useBackendPasswordResetRequest';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, AlertCircle, ShieldCheck, Factory, User, Mail, ArrowLeft, Loader2 } from "lucide-react";

interface Props {
  state: BackendPasswordResetRequestState;
  handlers: BackendPasswordResetRequestHandlers;
}

/**
 * BackendPasswordResetRequestView
 * Industrial Dark ERP Design - Secure Authorization Gateway
 */
export const BackendPasswordResetRequestView = ({ state, handlers }: Props) => {
  const { formData, isSubmitting, status, systemRoleLabels } = state;
  const { handleFormFieldChange, handleSubmit, navigateToLogin, navigateToTryAgain } = handlers;

  const isFormVisible = !status || (status !== 'SUCCESS' && status !== 'FAILED');

  return (
    <div 
      className="min-h-screen w-full bg-background flex flex-col items-center justify-center overflow-hidden antialiased selection:bg-primary selection:text-primary-foreground font-body"
      data-controller-name="Security Authorization Workflow"
    >
      {/* Main Container Section */}
      <section className="w-full max-w-[420px] px-6 py-12 flex flex-col items-center">
        
        {/* Brand Identity */}
        <div className="mb-8 flex flex-col items-center space-y-2 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shadow-md">
            <Factory className="text-primary-foreground w-7 h-7" />
          </div>
          <h1 className="text-2xl font-display font-bold tracking-tight text-foreground uppercase">
            Khader Factory ERP
          </h1>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-[0.2em]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Secure Access Module</span>
          </div>
        </div>

        {/* Central Action Module */}
        <Card className="w-full border-border bg-card shadow-lg ring-1 ring-white/5 overflow-hidden">
          <CardHeader className="space-y-1.5 pb-6">
            <CardTitle className="text-xl font-header font-semibold text-center leading-none">
              {status === 'SUCCESS' ? "Request Logged" : status === 'FAILED' ? "Request Denied" : "Password Reset"}
            </CardTitle>
            <CardDescription className="text-center text-sm text-muted-foreground font-body leading-relaxed px-4">
              {isFormVisible && "Administrative approval workflow is required for password resets."}
              {status === 'SUCCESS' && "Verification complete. Administrative review is now in progress."}
              {status === 'FAILED' && "The authorization request could not be validated."}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            {isFormVisible && (
              <form suppressHydrationWarning 
                className="space-y-5" 
                onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
              >
                <fieldset disabled={isSubmitting} className="space-y-5 group">
                  <div className="space-y-2">
                    <Label htmlFor="account" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                      Account ID
                    </Label>
                    <div className="relative">
                      <Input
                        id="account"
                        type="text"
                        className="h-11 bg-muted/30 border-input focus:ring-ring focus:border-primary transition-all px-4"
                        value={formData.account}
                        onChange={(e) => handleFormFieldChange('account', e.target.value)}
                        placeholder="Enter your system ID"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                      Registered Email Address
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        className="h-11 bg-muted/30 border-input focus:ring-ring focus:border-primary transition-all px-4"
                        value={formData.email}
                        onChange={(e) => handleFormFieldChange('email', e.target.value)}
                        placeholder="e.g. employee@khader.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                      System Role
                    </Label>
                    <Select
                      value={formData.role}
                      onValueChange={(val: SystemRole) => handleFormFieldChange('role', val)}
                    >
                      <SelectTrigger suppressHydrationWarning className="h-11 bg-muted/30 border-input hover:bg-accent hover:text-accent-foreground transition-colors px-4 rounded-md">
                        <SelectValue placeholder="Select authorization level" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border rounded-md">
                        {(Object.keys(systemRoleLabels) as SystemRole[]).map((roleKey) => (
                          <SelectItem 
                            key={roleKey} 
                            value={roleKey}
                            className="text-sm font-body cursor-pointer focus:bg-accent focus:text-accent-foreground rounded-md"
                          >
                            {systemRoleLabels[roleKey]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button suppressHydrationWarning 
                    type="submit" 
                    className="w-full h-11 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary shadow-sm active:scale-[0.98] transition-all"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      "Submit Authorization Request"
                    )}
                  </Button>
                </fieldset>
              </form>
            )}

            {status === 'SUCCESS' && (
              <div className="flex flex-col items-center space-y-6 py-4 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-success" />
                </div>
                <p className="text-sm text-center text-muted-foreground leading-relaxed font-body">
                  An administrator will review your request. Upon approval, a forced password update will be required during your next login attempt.
                </p>
                <Button suppressHydrationWarning 
                  onClick={navigateToLogin}
                  className="w-full h-11 bg-secondary text-secondary-foreground hover:bg-secondary font-semibold"
                >
                  Return to Gateway
                </Button>
              </div>
            )}

            {status === 'FAILED' && (
              <div className="flex flex-col items-center space-y-6 py-4 animate-in zoom-in-95 duration-500">
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-destructive" />
                </div>
                <p className="text-sm text-center text-muted-foreground leading-relaxed font-body">
                  Your password reset request could not be processed. Please check your credentials or contact system support.
                </p>
                <Button suppressHydrationWarning 
                  onClick={navigateToTryAgain}
                  className="w-full h-11 bg-destructive text-destructive-foreground hover:bg-destructive font-semibold"
                >
                  Try Again
                </Button>
              </div>
            )}
          </CardContent>

          {isFormVisible && (
            <CardFooter className="flex flex-col p-0">
              <Separator className="bg-border" />
              <button 
                onClick={navigateToLogin}
                className="w-full py-4 text-xs font-medium text-muted-foreground hover:text-foreground flex items-center justify-center gap-2 transition-colors duration-200"
              >
                <ArrowLeft className="w-3 h-3" />
                Return to Login Portal
              </button>
            </CardFooter>
          )}
        </Card>

        {/* System Metadata */}
        <div className="mt-12 flex items-center gap-3 px-4 py-2 bg-muted/20 border border-border/50 rounded-full text-[10px] text-muted-foreground font-medium uppercase tracking-widest animate-in fade-in duration-1000">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span>Environment: Production</span>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            <span>Secure Connection</span>
          </div>
        </div>
      </section>
    </div>
  );
};
