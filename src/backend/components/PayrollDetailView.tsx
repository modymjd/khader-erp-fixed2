'use client';

import React from 'react';
import { FileText, Printer, CheckCircle2, User, Calendar, CreditCard, Clock, ArrowRight, TrendingUp, TrendingDown, Calculator, History, ChevronRight, AlertCircle, Hash, Briefcase, Building2, CalendarDays } from 'lucide-react';
import type { PaymentMethod } from '@/backend/actions/PayrollDetail';
import type { PayrollDetailState, PayrollDetailHandlers } from '@/backend/hooks/usePayrollDetail';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Label } from '@/components/ui/label';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: PayrollDetailState;
  handlers: PayrollDetailHandlers;
}
export const PayrollDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    detail,
    payrollId,
    payDialogOpen,
    submittingPay,
    payForm,
    grossEarnings,
    totalDeductions,
    attendanceSummary,
    PAY_STATUS_MAP,
    PAY_METHOD_MAP
  } = state;
  const {
    setPayDialogOpen,
    handlePayFormChange,
    handleOpenPayDialog,
    handlePaySubmit,
    handleExport,
    handleViewEmployee
  } = handlers;
  if (!payrollId) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] text-destructive gap-4" data-api-unique-id='payrolldetailview-r47db67a38e416e76-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <AlertCircle className="w-12 h-12" data-api-unique-id='payrolldetailview-rc93ca8f095e812fd-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
        <h2 className="text-xl font-bold font-header" data-api-unique-id='payrolldetailview-raeeceb588b3992d9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Missing Payroll Identification</h2>
        <p className="text-muted-foreground" data-api-unique-id='payrolldetailview-rd351ef1102f68797-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>The system could not locate the required Payroll ID in the session context.</p>
      </div>;
  }
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" data-api-unique-id='payrolldetailview-ra4593f47415ac398-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="relative" data-api-unique-id='payrolldetailview-r111bc0851f4a32d0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='payrolldetailview-r80e2e7286fcd0b07-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
        </div>
        <p className="text-muted-foreground font-body text-sm animate-pulse" data-api-unique-id='payrolldetailview-r9959ab71b29b6256-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Syncing industrial payroll ledger...</p>
      </div>;
  }
  if (!detail) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] text-muted-foreground gap-4" data-api-unique-id='payrolldetailview-r5bb58800f9e95ae9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <Hash className="w-12 h-12 opacity-20" data-api-unique-id='payrolldetailview-r02a7edab9777786a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
        <p className="font-body" data-api-unique-id='payrolldetailview-r66fd838eaaa9b83a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Record not found or administrative access restricted.</p>
      </div>;
  }
  const isPaid = detail.payment_status === 'PAID';
  return <div className="bg-background min-h-screen font-body text-foreground pb-20" data-api-unique-id='payrolldetailview-r5faf6b36d1f47af0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
      {/* SECTION: Header & Actions */}
      <section data-controller-name="Payroll Action Control" className="w-full border-b border-border bg-card" data-api-unique-id='payrolldetailview-r24f6ecd8c07370d5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='payrolldetailview-r2076c76619354897-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='payrolldetailview-rb518a6f6f78538e4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            <div className="space-y-3" data-api-unique-id='payrolldetailview-r5a9f5bf47ebc7df1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <nav className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold" data-api-unique-id='payrolldetailview-r49d03a7e7cd613dc-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='payrolldetailview-r267ba14b5a4cb01e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Financial Hub</span>
                <ChevronRight className="w-3 h-3" data-api-unique-id='payrolldetailview-r71edc8694fbfbec3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='payrolldetailview-r03fe72b3f49408ac-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Payroll Execution</span>
                <ChevronRight className="w-3 h-3" data-api-unique-id='payrolldetailview-r39a0d37b81a61033-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                <span className="text-foreground" data-api-unique-id='payrolldetailview-r00fc344be7de5ada-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.period_year} Cycle {detail.period_month}</span>
              </nav>
              <div className="flex items-center gap-4" data-api-unique-id='payrolldetailview-r16a3c61d2c7973a8-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <h1 className="text-3xl font-display font-bold tracking-tight text-foreground" data-api-unique-id='payrolldetailview-rce9569b83cda34dd-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  {detail.employee_name}
                </h1>
                <Badge className={`px-3 py-1 font-bold text-[10px] uppercase border-0 ${isPaid ? 'bg-primary text-primary-foreground' : 'bg-amber-500 text-white'}`} data-api-unique-id='payrolldetailview-r3137e82766d68038-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  {PAY_STATUS_MAP[detail.payment_status]}
                </Badge>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground" data-api-unique-id='payrolldetailview-r26bc6141e85239b3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <span className="flex items-center gap-1.5" data-api-unique-id='payrolldetailview-r62bdd1c709964f6f-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'><CalendarDays className="w-4 h-4" data-api-unique-id='payrolldetailview-r83d034c396da9f5e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Period: {detail.period_year}-{detail.period_month}</span>
                <span className="flex items-center gap-1.5" data-api-unique-id='payrolldetailview-r3c70f2b9a789f485-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'><Clock className="w-4 h-4" data-api-unique-id='payrolldetailview-r0375f615045be602-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Generated: {new Date(detail.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='payrolldetailview-r6eb1861ce5253930-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <Button variant="outline" onClick={handleExport} className="h-10 px-5 border-border hover:bg-muted hover:text-muted-foreground transition-all font-semibold" data-api-unique-id='payrolldetailview-reb87d9c0fc012298-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <Printer className="w-4 h-4 mr-2" data-api-unique-id='payrolldetailview-r7e6810fd0d7fdf46-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                Export Ledger
              </Button>
              
              {!isPaid && <Dialog open={payDialogOpen} onOpenChange={setPayDialogOpen} data-api-unique-id='payrolldetailview-r834ee98f79b38f88-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <DialogTrigger asChild data-api-unique-id='payrolldetailview-r7979e02c9cf1c5da-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <Button onClick={handleOpenPayDialog} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-bold" data-api-unique-id='payrolldetailview-r227b9ce509156232-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <CheckCircle2 className="w-4 h-4 mr-2" data-api-unique-id='payrolldetailview-r61a9b43a91c341bc-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                      Execute Payment
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md bg-card border-border p-0 overflow-hidden" data-api-unique-id='payrolldetailview-r9bb703a29e1cb873-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <DialogHeader className="p-6 bg-muted/30 border-b border-border" data-api-unique-id='payrolldetailview-r01319230f89720d2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <DialogTitle className="font-display text-xl flex items-center gap-2" data-api-unique-id='payrolldetailview-r373b1413548c0a2e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <CreditCard className="w-5 h-5 text-primary" data-api-unique-id='payrolldetailview-rcfac6ef52c69d3ab-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                        Confirm Salary Disbursement
                      </DialogTitle>
                    </DialogHeader>
                    <div className="p-6 space-y-5" data-api-unique-id='payrolldetailview-rcbc20819b3383755-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <div className="space-y-2" data-api-unique-id='payrolldetailview-r0930af08ee1ae29b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <Label className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-r03091535ef17a3ef-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Payment Method</Label>
                        <Select value={payForm.payment_method} onValueChange={val => handlePayFormChange('payment_method', val as PaymentMethod)} data-api-unique-id='payrolldetailview-r1501da717ac9c4c8-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                          <SelectTrigger className="h-11 bg-background" data-api-unique-id='payrolldetailview-r997e1824564d4653-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                            <SelectValue placeholder="Select transfer method" data-api-unique-id='payrolldetailview-r13784dd7c896a082-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-none border-border" data-api-unique-id='payrolldetailview-r6b1bd7d5f1de0cbd-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                            {Object.entries(PAY_METHOD_MAP).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-none py-3 cursor-pointer" data-api-unique-id='payrolldetailview-r56186ffa23b78b9a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                                {label}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-4" data-api-unique-id='payrolldetailview-r2bb818f5a33186b3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <div className="space-y-2" data-api-unique-id='payrolldetailview-re35f7ca50966a513-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                          <Label className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-r28f2174ed7b29c33-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Disbursement Date</Label>
                          <Input type="date" className="h-11 px-4 bg-background" value={payForm.payment_date} onChange={e => handlePayFormChange('payment_date', e.target.value)} data-api-unique-id='payrolldetailview-raa8c824db5300dc9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                        </div>
                        <div className="space-y-2" data-api-unique-id='payrolldetailview-r7f7266714641d4a1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                          <Label className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-rbe48b3b9d9a0ba4c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Ref Code</Label>
                          <Input className="h-11 px-4 bg-background font-mono" value={payForm.reference} onChange={e => handlePayFormChange('reference', e.target.value)} placeholder="TXN-XXXXXX" data-api-unique-id='payrolldetailview-rc028eb04a94ec0a4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                        </div>
                      </div>
                      <div className="space-y-2" data-api-unique-id='payrolldetailview-r071b7d5deabf3fcc-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <Label className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-r56a3c20566ccf8cd-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Audit Notes</Label>
                        <Textarea className="resize-none bg-background min-h-[80px]" value={payForm.notes} onChange={e => handlePayFormChange('notes', e.target.value)} placeholder="Optional administrative notes for this transaction..." data-api-unique-id='payrolldetailview-rb5b94fff77458e2c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                      </div>
                    </div>
                    <DialogFooter className="p-6 bg-muted/10 border-t border-border gap-3" data-api-unique-id='payrolldetailview-re033cb14f875c5c7-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <Button variant="outline" className="h-10" onClick={() => setPayDialogOpen(false)} disabled={submittingPay} data-api-unique-id='payrolldetailview-r63d5be94cd7dd8b5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Cancel</Button>
                      <Button onClick={handlePaySubmit} disabled={submittingPay} className="h-10 bg-primary text-primary-foreground hover:bg-primary/90 min-w-[140px]" data-api-unique-id='payrolldetailview-r328e1557842b84e5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {submittingPay ? "Processing..." : "Authorize Payment"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Core Identity & Period Matrix */}
      <section data-controller-name="Core Identity Grid" className="w-full" data-api-unique-id='payrolldetailview-r1647b616bcbed9d2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrolldetailview-r9b534f9272eed07c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='payrolldetailview-rea94c0207079f023-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            <Card className="border-border shadow-xs overflow-hidden flex flex-col" data-api-unique-id='payrolldetailview-rfc5daddfd9daa3c0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <CardHeader className="py-4 border-b border-border/50 bg-muted/10" data-api-unique-id='payrolldetailview-r74dd0e1f7dd9d25a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardTitle className="text-[10px] font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest" data-api-unique-id='payrolldetailview-r64fc3f5abffa4571-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <User className="w-3.5 h-3.5 text-primary" data-api-unique-id='payrolldetailview-r30d442852f2782a9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Employee Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 space-y-5" data-api-unique-id='payrolldetailview-rc50b1b6a6189afd8-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <div className="flex items-center gap-4" data-api-unique-id='payrolldetailview-r4d51d3a34a8eae17-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-border bg-muted shrink-0 shadow-inner" data-api-unique-id='payrolldetailview-re36a9636e3c7fe8f-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <EditableImg propKey="employee_avatar" keywords={detail.employee_avatar} description={detail.employee_name} className="w-full h-full object-cover" data-api-unique-id='payrolldetailview-r67826ba58aa9101b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                  </div>
                  <div className="min-w-0" data-api-unique-id='payrolldetailview-r812a86d9a78a523e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <h3 className="font-bold text-lg truncate leading-tight" data-api-unique-id='payrolldetailview-rfe0bad5a1d95e43f-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.employee_name}</h3>
                    <p className="text-sm text-primary font-mono mt-0.5" data-api-unique-id='payrolldetailview-r8fb0553cc4d058f0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>ID: {detail.employee_code}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 py-2 border-y border-border/30" data-api-unique-id='payrolldetailview-r7c4ebded2afd1dec-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="flex justify-between items-center text-sm" data-api-unique-id='payrolldetailview-r3071879df8388dae-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-muted-foreground flex items-center gap-2" data-api-unique-id='payrolldetailview-r16b0d4534a41fc1e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'><Building2 className="w-3.5 h-3.5" data-api-unique-id='payrolldetailview-r76150dd52e67735a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Department</span>
                    <span className="font-semibold text-right truncate max-w-[150px]" data-api-unique-id='payrolldetailview-rc760d8ef84988cc0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.employee_department}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm" data-api-unique-id='payrolldetailview-r6da34cbd931e8c53-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-muted-foreground flex items-center gap-2" data-api-unique-id='payrolldetailview-r1a4c385fc4f0be1a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'><Briefcase className="w-3.5 h-3.5" data-api-unique-id='payrolldetailview-rc8be7abf0c881a8c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Position</span>
                    <span className="font-semibold text-right truncate max-w-[150px]" data-api-unique-id='payrolldetailview-r5040d73db1a5e8d6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.employee_position}</span>
                  </div>
                </div>
                <Button variant="link" onClick={handleViewEmployee} className="p-0 h-auto text-xs text-primary hover:text-primary/80 flex items-center gap-1 font-bold uppercase tracking-tighter" data-api-unique-id='payrolldetailview-r258421bf88a2a52e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  Inspect Full Dossier <ArrowRight className="w-3 h-3" data-api-unique-id='payrolldetailview-raa58113ef10f24cd-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs overflow-hidden flex flex-col" data-api-unique-id='payrolldetailview-r5b47b8acda989f0a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <CardHeader className="py-4 border-b border-border/50 bg-muted/10" data-api-unique-id='payrolldetailview-rb5a8a749c8ee1c38-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardTitle className="text-[10px] font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest" data-api-unique-id='payrolldetailview-r25e4cc7cfef4b439-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <Calendar className="w-3.5 h-3.5 text-primary" data-api-unique-id='payrolldetailview-rf875ae0cd78b5e44-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Accounting Period
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-between" data-api-unique-id='payrolldetailview-r4f20946cc58f7ce5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <div className="flex flex-col items-center justify-center p-6 bg-primary/5 rounded border border-primary/10" data-api-unique-id='payrolldetailview-r7c55edf3bbbf26d0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <span className="text-4xl font-black font-display tracking-tighter text-primary" data-api-unique-id='payrolldetailview-re6a06c41b1ab0a55-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.period_year}</span>
                  <span className="text-sm font-bold text-primary/60 uppercase tracking-[0.3em]" data-api-unique-id='payrolldetailview-r212999b9a94a448b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Month {detail.period_month}</span>
                </div>
                <div className="space-y-3 pt-4 text-xs" data-api-unique-id='payrolldetailview-rcbb442a499c91342-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="flex justify-between items-center" data-api-unique-id='payrolldetailview-r43c998099adf7c08-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r01786fd039ce545e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Ledger Timestamp</span>
                    <span className="font-medium" data-api-unique-id='payrolldetailview-r475e4201b0b104ec-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{new Date(detail.created_at).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center" data-api-unique-id='payrolldetailview-r5e3661df9a9fc549-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-ra089ef74e3c00670-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Processor</span>
                    <span className="font-bold text-foreground bg-muted px-2 py-0.5 rounded" data-api-unique-id='payrolldetailview-r5593462330427b29-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.generated_by_name || 'System Auto'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs overflow-hidden flex flex-col" data-api-unique-id='payrolldetailview-redfadb87fe171a18-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <CardHeader className="py-4 border-b border-border/50 bg-muted/10" data-api-unique-id='payrolldetailview-ra3f851c082af48d6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardTitle className="text-[10px] font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest" data-api-unique-id='payrolldetailview-r4934f4e5ef9605f9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <CreditCard className="w-3.5 h-3.5 text-primary" data-api-unique-id='payrolldetailview-r0fbca6758ede6028-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Settlement Status
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 space-y-6" data-api-unique-id='payrolldetailview-r8af488e20575ec99-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <div className={`p-5 rounded border flex items-center justify-between transition-colors ${isPaid ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-amber-50 border-amber-200 text-amber-700'}`} data-api-unique-id='payrolldetailview-r9c6add4472ee2779-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="flex flex-col gap-0.5" data-api-unique-id='payrolldetailview-ra923376da47e6249-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-[10px] uppercase font-black tracking-widest opacity-60" data-api-unique-id='payrolldetailview-rcc76a68eb550387b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Status</span>
                    <span className="text-lg font-bold" data-api-unique-id='payrolldetailview-rbbf180d3cec8744b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{PAY_STATUS_MAP[detail.payment_status]}</span>
                  </div>
                  {isPaid ? <CheckCircle2 className="w-8 h-8 opacity-80" data-api-unique-id='payrolldetailview-r0c717c989e5f65a4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> : <Clock className="w-8 h-8 opacity-80" data-api-unique-id='payrolldetailview-r6bd39eaa8db3ce56-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />}
                </div>
                {isPaid && detail.payment_date && <div className="space-y-3 text-xs border-t border-border/30 pt-4" data-api-unique-id='payrolldetailview-r68fba418347cff2d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="flex justify-between items-center" data-api-unique-id='payrolldetailview-rfe15a8ebeb2cf2b3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-raf8327ce82465db4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Settlement Date</span>
                      <span className="font-bold text-emerald-600" data-api-unique-id='payrolldetailview-r9ea8d176f299f572-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{new Date(detail.payment_date).toLocaleDateString()}</span>
                    </div>
                    {detail.salary_payments.length > 0 && <div className="flex justify-between items-center" data-api-unique-id='payrolldetailview-rd217bc13ea3658a2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r66c3006a8e88b23e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Ref Code</span>
                        <span className="font-mono text-[10px] bg-muted px-2 py-0.5 rounded" data-api-unique-id='payrolldetailview-rc3e0791dd6174687-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.salary_payments[0].reference || 'N/A'}</span>
                      </div>}
                  </div>}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: Attendance snapshot - High density grid */}
      <section data-controller-name="Operational Metrics" className="w-full bg-muted/30 border-y border-border/50" data-api-unique-id='payrolldetailview-r7ece68dd98fbb4e9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrolldetailview-r52757b2681b96acb-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <div className="flex items-center gap-2 mb-6" data-api-unique-id='payrolldetailview-r7fba0b14553466f3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            <div className="h-6 w-1 bg-primary rounded-full" data-api-unique-id='payrolldetailview-r0d840748a24f6c5d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'></div>
            <h2 className="text-sm font-black uppercase tracking-widest text-foreground" data-api-unique-id='payrolldetailview-r3a4b1e1dfe2d82ee-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Operational Attendance Basis</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4" data-api-unique-id='payrolldetailview-r54d1bbca802869f0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            {[{
            label: "Working Hours",
            value: detail.calculation_snapshot?.workingHours ?? '0',
            unit: "HRS",
            icon: Clock
          }, {
            label: "Present Days",
            value: attendanceSummary?.presentDays ?? '0',
            unit: "DAYS",
            icon: CheckCircle2
          }, {
            label: "Absence Days",
            value: detail.absence_days,
            unit: "DAYS",
            sub: `Sys Flag: ${attendanceSummary?.absenceDays ?? 0}`,
            variant: 'destructive'
          }, {
            label: "Late Hours",
            value: detail.late_hours,
            unit: "HRS",
            icon: Clock
          }, {
            label: "Early Departure",
            value: attendanceSummary?.earlyLeaveDays ?? '0',
            unit: "DAYS",
            icon: Clock
          }].map((item, index) => <div key={index} className="bg-card border border-border p-5 rounded group hover:border-primary/30 transition-all flex flex-col items-center text-center shadow-xs" data-api-unique-id='payrolldetailview-rcb681c0ad1967ada-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-3" data-api-unique-id='payrolldetailview-r7b85e9acbd769de6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='item'>{item.label}</span>
                <span className={`text-3xl font-black font-display tracking-tighter ${item.variant === 'destructive' ? 'text-destructive' : 'text-foreground'}`} data-api-unique-id='payrolldetailview-r95f1db7e9ce3467d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-value`} data-api-map-var-name='item'>
                  {item.value}
                </span>
                <span className="text-[9px] font-bold text-muted-foreground/60 mt-1" data-api-unique-id='payrolldetailview-r7bfecbf0d89ce4c3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-unit`} data-api-map-var-name='item'>{item.unit}</span>
                {item.sub && <span className="text-[8px] font-mono text-primary italic mt-2 opacity-70" data-api-unique-id='payrolldetailview-r2661e3f32a1c9c84-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-sub`} data-api-map-var-name='item'>{item.sub}</span>}
              </div>)}
          </div>
        </div>
      </section>

      {/* SECTION: Ledger Breakdown - The "Heart" of the page */}
      <section data-controller-name="Financial Ledger Breakdown" className="w-full" data-api-unique-id='payrolldetailview-ra981371de4e4fae9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='payrolldetailview-rbbab1c7c6218fc69-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='payrolldetailview-r23f10807e442dcda-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            
            {/* Left Ledger Column */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='payrolldetailview-rbe66f073c772576c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              
              {/* Earnings Table */}
              <Card className="border-border shadow-xs border-t-4 border-t-emerald-500" data-api-unique-id='payrolldetailview-r5d920e6c4e2bddf5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardHeader className="bg-muted/5 pb-4 border-b border-border/30" data-api-unique-id='payrolldetailview-rbeb48b346a7e71cb-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <CardTitle className="text-sm font-bold flex items-center gap-2 text-emerald-700 uppercase tracking-widest" data-api-unique-id='payrolldetailview-rbeb99c471b4b69a4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <TrendingUp className="w-4 h-4" data-api-unique-id='payrolldetailview-r010e45ab87b5d270-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Credits / Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4" data-api-unique-id='payrolldetailview-rec75e31b92370fe2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="space-y-3" data-api-unique-id='payrolldetailview-r4969d3d6f9d86bf6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="flex justify-between items-center text-sm py-1 border-b border-border/20" data-api-unique-id='payrolldetailview-rf1f11a96c817c50a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r5d9672f351d85e26-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Base Contract Salary</span>
                      <span className="font-mono font-bold" data-api-unique-id='payrolldetailview-ra8c37a6808503c38-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.base_salary.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm py-1 border-b border-border/20" data-api-unique-id='payrolldetailview-r2ba961963722426d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r3335c3eab3f5391a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Aggregated Allowances</span>
                      <span className="font-mono font-bold text-primary" data-api-unique-id='payrolldetailview-rf139469cba5368ea-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>+{detail.allowances.toLocaleString()}</span>
                    </div>
                    <div className="pt-4 flex justify-between items-baseline" data-api-unique-id='payrolldetailview-r27c92bc29c146910-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-xs font-black uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-raccc38c9576e9230-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Gross Revenue</span>
                      <span className="text-2xl font-black font-display text-emerald-600 tabular-nums" data-api-unique-id='payrolldetailview-reef6ff4d34147c33-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {grossEarnings.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Deductions Table */}
              <Card className="border-border shadow-xs border-t-4 border-t-destructive" data-api-unique-id='payrolldetailview-r4360dfe2d02078e2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardHeader className="bg-muted/5 pb-4 border-b border-border/30" data-api-unique-id='payrolldetailview-r49aef96d59df8252-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <CardTitle className="text-sm font-bold flex items-center gap-2 text-destructive uppercase tracking-widest" data-api-unique-id='payrolldetailview-rd67dfd2f76cd7b79-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <TrendingDown className="w-4 h-4" data-api-unique-id='payrolldetailview-r5170967df65d6d66-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Debits / Deductions
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-5" data-api-unique-id='payrolldetailview-rf71fe1a229a01a84-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="space-y-4" data-api-unique-id='payrolldetailview-r98c6363f8a1e9b20-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="flex flex-col gap-1.5 pb-2 border-b border-border/20" data-api-unique-id='payrolldetailview-re1b526e6da0becde-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <div className="flex justify-between items-center text-sm" data-api-unique-id='payrolldetailview-r12406664521e2490-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r2a8e73d40f61e6e1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Absence Deductions</span>
                        <span className="font-mono font-bold text-destructive" data-api-unique-id='payrolldetailview-r3421805c2628ce81-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>-{detail.absence_deductions.toLocaleString()}</span>
                      </div>
                      <p className="text-[9px] text-muted-foreground/60 font-mono italic leading-none truncate" data-api-unique-id='payrolldetailview-re588ff4aa75f85b9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {detail.calculation_snapshot?.formula?.absence || 'Policy Default Calc'}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 pb-2 border-b border-border/20" data-api-unique-id='payrolldetailview-r7cb68d77b00293e2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <div className="flex justify-between items-center text-sm" data-api-unique-id='payrolldetailview-ra9dd34267f236ac0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <span className="text-muted-foreground" data-api-unique-id='payrolldetailview-r88b55dfdd9780732-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Late Arrival Penalties</span>
                        <span className="font-mono font-bold text-destructive" data-api-unique-id='payrolldetailview-r9e60ade525b00615-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>-{detail.late_deductions.toLocaleString()}</span>
                      </div>
                      <p className="text-[9px] text-muted-foreground/60 font-mono italic leading-none truncate" data-api-unique-id='payrolldetailview-r24925f104e36e54e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {detail.calculation_snapshot?.formula?.late || 'Tiered Late Policy'}
                      </p>
                    </div>
                    <div className="pt-2 flex justify-between items-baseline" data-api-unique-id='payrolldetailview-rbe6a8899d40a739c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-xs font-black uppercase text-muted-foreground" data-api-unique-id='payrolldetailview-r451a2f3bff4d7ca9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Total Liabilities</span>
                      <span className="text-2xl font-black font-display text-destructive tabular-nums" data-api-unique-id='payrolldetailview-rfd0a48450dec59b3-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {totalDeductions.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calculation Ledger Audit (Conditional) */}
              {isPaid && detail.linked_expenses.length > 0 && <Card className="md:col-span-2 border-border bg-muted/10" data-api-unique-id='payrolldetailview-rffc8ea909bf1084d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <CardHeader className="py-3 border-b border-border/30" data-api-unique-id='payrolldetailview-r08b1b9cd2571b304-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='payrolldetailview-rbf65b494f878da59-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>ERP Linked Expenditure Records</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0" data-api-unique-id='payrolldetailview-rbf89fb9da394a0a1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border" data-api-unique-id='payrolldetailview-r94cab67943d3679a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      {detail.linked_expenses.map((exp, index) => <div key={exp.expense_code} className="bg-card p-4 flex flex-col gap-1" data-api-unique-id='payrolldetailview-r6b8689262de6044d-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                          <div className="flex justify-between items-center" data-api-unique-id='payrolldetailview-reee78279dcb117d6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            <span className="text-[10px] font-mono font-bold text-primary" data-api-unique-id='payrolldetailview-rf1171f6c96088717-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`detail.linked_expenses-${index}-expense_code`} data-api-map-var-name='exp'>{exp.expense_code}</span>
                            <Badge variant="outline" className="text-[8px] h-4 uppercase" data-api-unique-id='payrolldetailview-r575c0fd173d5f927-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`detail.linked_expenses-${index}-expense_source_type`} data-api-map-var-name='exp'>{exp.expense_source_type}</Badge>
                          </div>
                          <p className="text-xs font-medium truncate" data-api-unique-id='payrolldetailview-ra9ca07138058a60b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`detail.linked_expenses-${index}-expense_category`} data-api-map-var-name='exp'>{exp.expense_category}</p>
                        </div>)}
                    </div>
                  </CardContent>
                </Card>}
            </div>

            {/* Right Summary Sidebar */}
            <div className="lg:col-span-4 sticky top-8" data-api-unique-id='payrolldetailview-r7a711478ae471b02-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <Card className="bg-slate-900 text-white shadow-xl border-0 overflow-hidden" data-api-unique-id='payrolldetailview-rfa6317d598db4c09-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <div className="p-8 space-y-8" data-api-unique-id='payrolldetailview-r9b02dcdb43936dd9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="space-y-2" data-api-unique-id='payrolldetailview-rb289cd7999bbe483-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400" data-api-unique-id='payrolldetailview-r045e2c9d1edc51e2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Net Disbursement</span>
                    <div className="flex items-baseline gap-1" data-api-unique-id='payrolldetailview-rc3eba6a90eda6243-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-5xl font-black font-display tracking-tighter text-white" data-api-unique-id='payrolldetailview-r39904f8f670ed87c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        {detail.final_salary.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold text-slate-500" data-api-unique-id='payrolldetailview-r3bd8d9cc517d18df-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>LC</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-slate-800" data-api-unique-id='payrolldetailview-r24c3c8dac8bf4818-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="flex justify-between text-xs items-center" data-api-unique-id='payrolldetailview-reb7fcfc85203fa9a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-slate-400 font-bold uppercase tracking-widest" data-api-unique-id='payrolldetailview-r3dc53241937e4fff-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Gross Yield</span>
                      <span className="text-emerald-400 font-mono" data-api-unique-id='payrolldetailview-r58eac85edb6505a9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>+{grossEarnings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs items-center" data-api-unique-id='payrolldetailview-r98255986ff626026-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-slate-400 font-bold uppercase tracking-widest" data-api-unique-id='payrolldetailview-rf749aad7d05cc236-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Tax & Deductions</span>
                      <span className="text-rose-400 font-mono" data-api-unique-id='payrolldetailview-rac18448184086aee-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>-{totalDeductions.toLocaleString()}</span>
                    </div>
                    <div className="h-px bg-slate-800 my-2" data-api-unique-id='payrolldetailview-raa6029184f5fad42-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'></div>
                    <div className="flex justify-between text-sm items-center font-black" data-api-unique-id='payrolldetailview-r14b584fa6c858426-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <span className="text-white uppercase tracking-widest" data-api-unique-id='payrolldetailview-r6606935363d05589-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Final Ledger</span>
                      <span className="text-primary-foreground font-display text-xl" data-api-unique-id='payrolldetailview-r0163d14d8b0784d0-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>{detail.final_salary.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button className="w-full h-12 bg-white text-slate-900 hover:bg-slate-200 font-black uppercase tracking-widest text-[11px]" onClick={handleExport} data-api-unique-id='payrolldetailview-r394af517e4b36848-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    Generate Digital Slip
                  </Button>
                </div>
                <div className="px-8 py-3 bg-slate-800/50 flex items-center justify-between" data-api-unique-id='payrolldetailview-r806f328394dd4f4b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <span className="text-[8px] font-mono text-slate-500" data-api-unique-id='payrolldetailview-ree5629b1fd8f4b12-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>CRC-8273-X92-AL</span>
                  <div className="flex gap-1" data-api-unique-id='payrolldetailview-r563a01ca0fa9c4a7-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" data-api-unique-id='payrolldetailview-rade24e93e7f07ee9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'></div>
                    <span className="text-[8px] font-bold text-emerald-500 uppercase" data-api-unique-id='payrolldetailview-rebdec6e3dfe8ee65-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Verified</span>
                  </div>
                </div>
              </Card>
              
              <div className="mt-4 p-4 rounded border border-dashed border-border flex items-start gap-3" data-api-unique-id='payrolldetailview-r2076527a5ca2f0be-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <Calculator className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" data-api-unique-id='payrolldetailview-rf5fc041ce68ceff5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                <p className="text-[10px] leading-relaxed text-muted-foreground font-mono" data-api-unique-id='payrolldetailview-r9d3f2742e3492904-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  This payroll computation is derived from active contract snapshots and real-time attendance hardware logs. Final settlement is subject to administrative review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: History Table */}
      <section data-controller-name="Historical Ledger Transactions" className="w-full" data-api-unique-id='payrolldetailview-rf37c8f2a149e621f-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='payrolldetailview-rf49a6fc14c28469e-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
          <Card className="border-border shadow-md overflow-hidden" data-api-unique-id='payrolldetailview-rb4ffa503513df32a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
            <CardHeader className="bg-muted/10 border-b border-border/50 py-5" data-api-unique-id='payrolldetailview-r1ea97251c61bdb04-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              <div className="flex items-center justify-between" data-api-unique-id='payrolldetailview-r8c9b98b8b64c816a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                <CardTitle className="text-lg font-display flex items-center gap-2" data-api-unique-id='payrolldetailview-r3501e46288bcaa45-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <History className="w-5 h-5 text-primary" data-api-unique-id='payrolldetailview-r10b04541cc2d4044-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' /> Salary Disbursement History
                </CardTitle>
                <span className="text-[10px] font-bold text-muted-foreground uppercase bg-background px-3 py-1 border border-border rounded-full" data-api-unique-id='payrolldetailview-r3f6c14ceb4252c58-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  {detail.salary_payments.length} Transaction(s) Found
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='payrolldetailview-rb62da421ba55e7f6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
              {detail.salary_payments.length === 0 ? <div className="p-20 flex flex-col items-center justify-center text-muted-foreground gap-4 bg-muted/5" data-api-unique-id='payrolldetailview-r051842b8e199c3e7-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-muted-foreground/20 flex items-center justify-center" data-api-unique-id='payrolldetailview-r8080c07bb54875b1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <Clock className="w-6 h-6 opacity-30" data-api-unique-id='payrolldetailview-re607a9f6d040a691-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' />
                  </div>
                  <p className="font-body italic text-sm" data-api-unique-id='payrolldetailview-r54196bda4a10aecf-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Waiting for initial disbursement record...</p>
                </div> : <div className="overflow-x-auto" data-api-unique-id='payrolldetailview-r9917c193ecdf6da2-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                  <Table data-api-unique-id='payrolldetailview-rdc6e90f011405bba-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                    <TableHeader className="bg-muted/50" data-api-unique-id='payrolldetailview-r8c250c6bbe29eed8-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='payrolldetailview-rfc52a8dd2e507382-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6" data-api-unique-id='payrolldetailview-r85ce6dcf24c50da4-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Trx Code</TableHead>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6" data-api-unique-id='payrolldetailview-r79546b8250f9ce95-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Execution Date</TableHead>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6 text-center" data-api-unique-id='payrolldetailview-r55b18f54229d49a7-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Channel</TableHead>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6" data-api-unique-id='payrolldetailview-r4eebbfbe308e6d7b-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Ref Identity</TableHead>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6 text-right" data-api-unique-id='payrolldetailview-r0e1d99e500319ee6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Amount (LC)</TableHead>
                        <TableHead className="py-4 font-black uppercase text-[9px] tracking-[0.2em] px-6" data-api-unique-id='payrolldetailview-r56708006e62a5c3a-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>Authorized By</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='payrolldetailview-r00c68639fec34b56-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView'>
                      {detail.salary_payments.map((payment, index) => <TableRow key={payment.salary_payment_id} className="border-border group hover:bg-primary/5 transition-colors" data-api-unique-id='payrolldetailview-rc80dc8725c436ab6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                          <TableCell className="font-mono text-[10px] font-bold px-6 py-5 text-primary" data-api-unique-id='payrolldetailview-ra9ac5e4df211a7f1-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1' data-api-bind-info={`detail.salary_payments-${index}-payment_code`} data-api-map-var-name='payment'>
                            {payment.payment_code}
                          </TableCell>
                          <TableCell className="px-6 text-sm font-medium" data-api-unique-id='payrolldetailview-r83ab53ab33774437-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            {new Date(payment.payment_date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                          </TableCell>
                          <TableCell className="px-6 text-center" data-api-unique-id='payrolldetailview-r8a33b5a195d43da6-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            <Badge variant="secondary" className="text-[9px] font-black uppercase px-2 py-0 border-primary/20 bg-primary/5 text-primary" data-api-unique-id='payrolldetailview-r3bba1ecc779a509c-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                              {PAY_METHOD_MAP[payment.payment_method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-muted-foreground font-mono text-[10px] italic" data-api-unique-id='payrolldetailview-r53802f89fb69f1d5-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            {payment.reference || 'N/A'}
                          </TableCell>
                          <TableCell className="px-6 text-right font-black text-foreground tabular-nums text-base" data-api-unique-id='payrolldetailview-rfb7aed86de9b7bf7-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            {payment.amount.toLocaleString()}
                          </TableCell>
                          <TableCell className="px-6 text-xs" data-api-unique-id='payrolldetailview-rf9a9ad4dd9ba62ea-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2.5" data-api-unique-id='payrolldetailview-r2f0ede3c6024b3fa-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                              <div className="w-7 h-7 rounded bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 border border-slate-200 group-hover:border-primary/30" data-api-unique-id='payrolldetailview-rde69df0541ad1df9-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>
                                {(payment.processed_by_name || 'A').charAt(0)}
                              </div>
                              <span className="font-semibold text-foreground/80" data-api-unique-id='payrolldetailview-r45620c6140249aea-s410195053' data-api-unique-page-name='src/backend/components/PayrollDetailView' data-api-in-loop='1'>{payment.processed_by_name || 'System Admin'}</span>
                            </div>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </div>}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>;
};
export default PayrollDetailView;