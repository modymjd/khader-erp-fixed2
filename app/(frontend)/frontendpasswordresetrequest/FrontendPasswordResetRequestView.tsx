'use client';

import React from 'react';
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AlertCircle, Cpu, Power, ShieldAlert, CheckCircle2, ArrowLeft, KeySquare, ShieldCheck, TerminalSquare } from 'lucide-react';
import type { FrontendPasswordResetRequestState, FrontendPasswordResetRequestHandlers } from '@/frontend/hooks/useFrontendPasswordResetRequest';

interface Props {
    state: FrontendPasswordResetRequestState;
    handlers: FrontendPasswordResetRequestHandlers;
}

export const FrontendPasswordResetRequestView = ({ state, handlers }: Props) => {
    // Success State View
    if (state.isSuccess) {
        return (
            <section data-controller-name="Password Reset Success" className="w-full relative overflow-hidden z-0 bg-[#0A0D14] min-h-screen flex items-center justify-center">
                {/* Environment Textures & Illumination */}
                <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06] bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14B8A6]/20 blur-[150px] rounded-full -z-10 pointer-events-none" />
                <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#E2E8F0_3px,#E2E8F0_3px)]" />

                <div className="container mx-auto px-8 py-20 relative z-10 flex justify-center">
                    <div className="w-full lg:w-[32rem] shrink-0 grid grid-cols-1 gap-6">
                        
                        {/* Success Header Bento Cell */}
                        <Card className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-8 relative overflow-hidden flex flex-col items-center text-center space-y-6">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-70" />
                            
                            <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#14B8A6] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] relative">
                                <div className="absolute inset-0 bg-[#14B8A6]/20 blur-md rounded-[12px]" />
                                <ShieldCheck className="size-8 relative z-10" />
                            </div>
                            
                            <div className="space-y-3 w-full min-w-0">
                                <h1 className="font-display text-3xl font-bold tracking-tight text-[#E2E8F0] truncate uppercase">
                                    Request Pending
                                </h1>
                                <p className="font-body text-sm text-[#94A3B8] line-clamp-3 leading-relaxed">
                                    Security request has been generated successfully and logged into the mainframe.
                                </p>
                            </div>
                        </Card>

                        {/* Telemetry Details Bento Cell */}
                        <Card className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_10px_20px_-10px_rgba(0,0,0,0.5)] p-6 relative overflow-hidden flex flex-col space-y-4">
                            <div className="flex items-center gap-3 w-full min-w-0">
                                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#1E293B] border border-[#334155] text-[#14B8A6] shrink-0">
                                    <TerminalSquare className="size-4 mr-1.5" />
                                    <span className="font-body text-xs font-bold tracking-widest uppercase">Status</span>
                                </span>
                                <h2 className="font-header text-sm font-semibold text-[#E2E8F0] truncate uppercase">Next Steps Required</h2>
                            </div>
                            
                            <div className="bg-[#0F172A] border border-[#334155] rounded-[12px] p-4 flex gap-4 items-start min-w-0">
                                <div className="mt-1 size-2 rounded-full bg-[#14B8A6] shadow-[0_0_8px_#14B8A6] animate-pulse shrink-0" />
                                <p className="font-body text-sm text-[#94A3B8] leading-relaxed line-clamp-4">
                                    Your password reset request is now pending Master Control (Admin) review. Upon approval, a forced password rotation will be mandatory at your next terminal login.
                                </p>
                            </div>
                        </Card>

                        {/* Action Command Bento Cell */}
                        <div className="w-full flex flex-col pt-2">
                            <button
                                onClick={handlers.handleReturnToLogin}
                                className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-bold tracking-wider uppercase rounded-full shrink-0 outline-none bg-transparent text-[#E2E8F0] border border-[#334155] hover:bg-[#1E293B] hover:text-white focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14]"
                            >
                                <ArrowLeft className="size-5 mr-3" />
                                <span className="truncate">Return To Terminal Login</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Default Request Form View
    return (
        <section data-controller-name="Password Reset Authorization" className="w-full relative overflow-hidden z-0 bg-[#0A0D14] min-h-screen flex items-center justify-center">
            {/* Environment Textures & Illumination */}
            <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.06] bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F59E0B]/15 blur-[150px] rounded-full -z-10 pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#E2E8F0_3px,#E2E8F0_3px)]" />

            <div className="container mx-auto px-8 py-20 relative z-10 flex justify-center">
                <div className="w-full lg:w-[32rem] shrink-0 grid grid-cols-1 gap-6">
                    
                    {/* Header Bento Cell */}
                    <Card className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] shadow-[0_0_0_1px_#334155,0_20px_40px_-20px_rgba(0,0,0,0.7)] p-8 relative overflow-hidden flex flex-col items-center text-center space-y-6">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent opacity-60" />
                        
                        <div className="size-16 rounded-[12px] bg-[#1E293B]/50 border border-[#334155] flex items-center justify-center text-[#F59E0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] relative">
                            <div className="absolute inset-0 bg-[#F59E0B]/20 blur-md rounded-[12px]" />
                            <KeySquare className="size-8 relative z-10" />
                        </div>
                        
                        <div className="space-y-3 w-full min-w-0">
                            <h1 className="font-display text-3xl font-bold tracking-tight text-[#E2E8F0] truncate uppercase">
                                System Override
                            </h1>
                            <div className="flex items-center justify-center gap-2">
                                <span className="size-2 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_#F59E0B]" />
                                <span className="font-header text-sm font-semibold tracking-widest text-[#F59E0B] uppercase truncate">Password Reset</span>
                            </div>
                            <p className="font-body text-sm text-[#94A3B8] line-clamp-3 leading-relaxed mt-2">
                                Identity verification required for security clearance. All requests are logged and subject to Administrator authorization.
                            </p>
                        </div>
                    </Card>

                    {/* Telemetry Notice Bento Cell */}
                    <Card className="bg-[#111827]/90 backdrop-blur-md border border-[#F59E0B]/30 rounded-[12px] shadow-[0_0_15px_rgba(245,158,11,0.05)] p-6 relative overflow-hidden flex flex-col space-y-5">
                        <div className="absolute -inset-4 bg-[#F59E0B]/5 blur-2xl pointer-events-none" />
                        
                        <div className="flex items-center justify-between w-full min-w-0 border-b border-[#334155]/50 pb-4">
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] shrink-0">
                                    <ShieldAlert className="size-4 mr-1.5" />
                                    <span className="font-body text-xs font-bold tracking-widest uppercase">Notice</span>
                                </span>
                                <h2 className="font-header text-sm font-semibold text-[#E2E8F0] truncate uppercase">Telemetry Protocol</h2>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            {[
                                "Submitting this form generates a PENDING security request.",
                                "Master Control (Admin) review is required for approval.",
                                "Upon approval, a forced password rotation is mandatory at your next terminal login."
                            ].map((text, i) => (
                                <div key={i} className="flex gap-4 items-start min-w-0 bg-[#0F172A]/50 p-2.5 rounded-lg border border-[#334155]/30">
                                    <span className="text-[#0EA5E9] font-body text-xs font-bold shrink-0 mt-0.5 opacity-80">{`0${i + 1}`}</span>
                                    <p className="font-body text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Identity Input Bento Cell */}
                    <Card className="bg-[#111827]/90 backdrop-blur-md border border-[#334155] rounded-[12px] p-6 relative overflow-hidden flex flex-col">
                        <fieldset disabled={state.isSubmitting} className="space-y-5 w-full">
                            {/* Field: Username */}
                            <div className="space-y-2.5 flex flex-col min-w-0 group">
                                <div className="flex items-center justify-between gap-4">
                                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate">
                                        Account Username
                                    </Label>
                                    {state.formFields.accountuser_account && (
                                        <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse shrink-0 shadow-[0_0_8px_#14B8A6]" />
                                    )}
                                </div>
                                <Input
                                    type="text"
                                    value={state.formFields.accountuser_account}
                                    onChange={(e) => handlers.handleFormFieldChange('accountuser_account', e.target.value)}
                                    className="w-full bg-[#0F172A] border-[#334155] rounded-[12px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#94A3B8]/30 focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:border-transparent transition-all"
                                    placeholder="Enter terminal username..."
                                />
                            </div>

                            {/* Field: Email */}
                            <div className="space-y-2.5 flex flex-col min-w-0 group">
                                <div className="flex items-center justify-between gap-4">
                                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate">
                                        Registered Email Address
                                    </Label>
                                    {state.formFields.accountuser_email && (
                                        <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse shrink-0 shadow-[0_0_8px_#14B8A6]" />
                                    )}
                                </div>
                                <Input
                                    type="email"
                                    value={state.formFields.accountuser_email}
                                    onChange={(e) => handlers.handleFormFieldChange('accountuser_email', e.target.value)}
                                    className="w-full bg-[#0F172A] border-[#334155] rounded-[12px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#94A3B8]/30 focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:border-transparent transition-all"
                                    placeholder="operator@khader.erp"
                                />
                            </div>

                            {/* Field: Employee Code */}
                            <div className="space-y-2.5 flex flex-col min-w-0 group">
                                <div className="flex items-center justify-between gap-4">
                                    <Label className="font-body text-xs font-medium tracking-widest uppercase text-[#94A3B8] group-focus-within:text-[#0EA5E9] transition-colors truncate">
                                        Employee Identification Code
                                    </Label>
                                    {state.formFields.employee_employeeCode && (
                                        <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse shrink-0 shadow-[0_0_8px_#14B8A6]" />
                                    )}
                                </div>
                                <Input
                                    type="text"
                                    value={state.formFields.employee_employeeCode}
                                    onChange={(e) => handlers.handleFormFieldChange('employee_employeeCode', e.target.value)}
                                    className="w-full bg-[#0F172A] border-[#334155] rounded-[12px] px-4 py-3 h-12 text-[#E2E8F0] font-body text-sm placeholder:text-[#94A3B8]/30 focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:border-transparent transition-all"
                                    placeholder="ID-XXXX-XXXX"
                                />
                            </div>
                        </fieldset>
                    </Card>

                    {/* Action Command Bento Cell */}
                    <div className="w-full flex flex-col gap-4 pt-2">
                        <button
                            onClick={handlers.handleSubmit}
                            disabled={state.isSubmitting}
                            className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-bold tracking-wider uppercase rounded-full shrink-0 outline-none bg-[#F59E0B] text-[#111827] hover:bg-[#FCD34D] hover:shadow-[0_0_24px_rgba(245,158,11,0.35)] disabled:opacity-50 disabled:cursor-not-allowed border border-transparent focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14]"
                        >
                            <Power className="size-5 mr-3" />
                            <span className="truncate">Initialize Reset Sequence</span>
                        </button>
                        
                        <button
                            onClick={handlers.handleReturnToLogin}
                            disabled={state.isSubmitting}
                            className="w-full h-14 inline-flex items-center justify-center transition-all duration-300 font-body font-medium tracking-wide rounded-full shrink-0 outline-none bg-transparent text-[#F59E0B] border border-[#F59E0B]/30 hover:bg-[#F59E0B]/10 hover:border-[#F59E0B] focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ArrowLeft className="size-5 mr-3" />
                            <span className="truncate">Abort & Return To Terminal Login</span>
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};
