'use client'

import React from 'react'
import { 
  FileText, 
  Printer, 
  CheckCircle2, 
  User, 
  Calendar, 
  CreditCard, 
  Clock, 
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Calculator,
  History,
  ChevronRight
} from 'lucide-react'
import type { PaymentMethod } from '@/backend/actions/PayrollDetail'
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent 
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Label } from '@/components/ui/label'
import EditableImg from '@/@base/EditableImg'
import type { PayrollDetailState, PayrollDetailHandlers } from '@/backend/hooks/usePayrollDetail'

interface Props {
  state: PayrollDetailState
  handlers: PayrollDetailHandlers
}

export const PayrollDetailView = ({ state, handlers }: Props) => {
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
  } = state

  const {
    setPayDialogOpen,
    handlePayFormChange,
    handleOpenPayDialog,
    handlePaySubmit,
    handleExport,
    handleViewEmployee
  } = handlers

  if (!payrollId) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-destructive">
        Error: Payroll ID is missing in the URL
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground font-body">Loading payroll details...</p>
      </div>
    )
  }

  if (!detail) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-muted-foreground">
        No data found or access denied.
      </div>
    )
  }

  const isPaid = detail.payment_status === 'PAID'

  return (
    <div className="bg-background min-h-screen font-body text-foreground">
      {/* 1. Page Header Module */}
      <section data-controller-name="Payroll Detail Header" className="border-b border-border bg-card/50">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <nav className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2">
                <span>Payroll</span>
                <ChevronRight className="w-3 h-3" />
                <span>Details</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-foreground">{detail.period_year}-{detail.period_month}</span>
              </nav>
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-display font-bold text-foreground">
                  {detail.employee_name}
                </h1>
                <Badge 
                  variant={isPaid ? "default" : "secondary"}
                  className={`px-3 py-1 font-semibold ${isPaid ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'}`}
                >
                  {PAY_STATUS_MAP[detail.payment_status]}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                Payroll Period: {detail.period_year} Month {detail.period_month} | Generated {new Date(detail.created_at).toLocaleDateString()}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={handleExport} className="h-10 px-4">
                <Printer className="w-4 h-4 mr-2" />
                Export to PDF
              </Button>
              
              {!isPaid && (
                <Dialog open={payDialogOpen} onOpenChange={setPayDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={handleOpenPayDialog} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Mark as Paid
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md bg-card border-border">
                    <DialogHeader>
                      <DialogTitle className="font-display text-xl">Process Payroll Payment</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label>Payment Method</Label>
                        <Select 
                          value={payForm.payment_method} 
                          onValueChange={(val) => handlePayFormChange('payment_method', val as PaymentMethod)}
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select method" />
                          </SelectTrigger>
                          <SelectContent className="rounded-md">
                            {Object.entries(PAY_METHOD_MAP).map(([key, label]) => (
                              <SelectItem key={key} value={key} className="rounded-md">{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Payment Date</Label>
                        <Input 
                          type="date" 
                          className="h-10 px-3"
                          value={payForm.payment_date} 
                          onChange={(e) => handlePayFormChange('payment_date', e.target.value)} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Payment Reference</Label>
                        <Input 
                          className="h-10 px-3"
                          value={payForm.reference} 
                          onChange={(e) => handlePayFormChange('reference', e.target.value)} 
                          placeholder="e.g. Txn-123456" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Notes (Optional)</Label>
                        <Textarea 
                          className="resize-none"
                          value={payForm.notes} 
                          onChange={(e) => handlePayFormChange('notes', e.target.value)} 
                          placeholder="Internal remarks regarding this payment" 
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setPayDialogOpen(false)} disabled={submittingPay}>Cancel</Button>
                      <Button onClick={handlePaySubmit} disabled={submittingPay} className="bg-success text-success-foreground hover:bg-success/90">
                        {submittingPay ? "Processing..." : "Confirm Payment"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Context & Identity Matrix */}
      <section data-controller-name="Identity Matrix" className="bg-background">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="flex flex-col">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-tighter">
                  <User className="w-4 h-4" /> Employee Context
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex-1 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-border bg-muted flex-shrink-0">
                    <EditableImg 
                      propKey="employee_avatar" 
                      keywords={detail.employee_avatar} 
                      description={detail.employee_name}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{detail.employee_name}</h3>
                    <p className="text-sm text-primary font-medium">#{detail.employee_code}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-y-2 text-sm pt-2">
                  <span className="text-muted-foreground">Department:</span>
                  <span className="text-right font-medium">{detail.employee_department}</span>
                  <span className="text-muted-foreground">Position:</span>
                  <span className="text-right font-medium">{detail.employee_position}</span>
                </div>
                <Button variant="link" onClick={handleViewEmployee} className="p-0 h-auto text-primary hover:text-primary/80 flex items-center gap-1 text-sm mt-2">
                  View Employee Profile <ArrowRight className="w-3 h-3" />
                </Button>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-tighter">
                  <Calendar className="w-4 h-4" /> Payroll Period
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex-1 space-y-4">
                <div className="flex flex-col items-center justify-center p-4 bg-muted/30 rounded-lg border border-border/50">
                  <span className="text-3xl font-bold font-display tracking-tight">{detail.period_year} - {detail.period_month}</span>
                  <span className="text-xs text-muted-foreground uppercase mt-1">Target Billing Cycle</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between border-b border-border/30 pb-2">
                    <span className="text-muted-foreground">Created On:</span>
                    <span className="font-medium">{new Date(detail.created_at).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Issued By:</span>
                    <span className="font-medium">{detail.generated_by_name || 'Automated System'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-tighter">
                  <CreditCard className="w-4 h-4" /> Payment Metadata
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex-1 space-y-4">
                <div className={`p-4 rounded-lg border flex items-center justify-between ${isPaid ? 'bg-success/10 border-success/20' : 'bg-warning/10 border-warning/20'}`}>
                  <span className="font-semibold">{PAY_STATUS_MAP[detail.payment_status]}</span>
                  {isPaid ? <CheckCircle2 className="w-5 h-5 text-success" /> : <Clock className="w-5 h-5 text-warning" />}
                </div>
                {isPaid && detail.payment_date && (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between border-b border-border/30 pb-2">
                      <span className="text-muted-foreground">Settlement Date:</span>
                      <span className="font-medium text-success">{new Date(detail.payment_date).toLocaleDateString()}</span>
                    </div>
                    {detail.salary_payments.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ref Number:</span>
                        <span className="font-mono text-xs">{detail.salary_payments[0].reference || 'N/A'}</span>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Attendance & Timesheet Snapshot */}
      <section data-controller-name="Attendance Snapshot" className="bg-card/30">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border">
            <CardHeader className="bg-muted/30 pb-4">
              <CardTitle className="text-lg font-display flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Attendance Basis for Calculation
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: "Working Hours", value: detail.calculation_snapshot?.workingHours ?? '0', unit: "hrs" },
                  { label: "Present Days", value: attendanceSummary?.presentDays ?? '0', unit: "days" },
                  { label: "Absence Days", value: detail.absence_days, unit: "days", sub: `System: ${attendanceSummary?.absenceDays ?? 0}` },
                  { label: "Late Hours", value: detail.late_hours, unit: "hrs" },
                  { label: "Early Leave", value: attendanceSummary?.earlyLeaveDays ?? '0', unit: "days" },
                ].map((item, i) => (
                  <div key={i} className="bg-muted/20 p-4 rounded-md border border-border/40 text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-2xl font-bold font-display">{item.value}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 uppercase">{item.unit}</p>
                    {item.sub && <p className="text-[10px] text-info italic mt-1">{item.sub}</p>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. Financial Breakdown & Formulas */}
      <section data-controller-name="Financial Ledger" className="bg-background">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-border">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-lg font-display flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" /> Ledger Details (Earnings & Deductions)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-success font-semibold border-b border-success/20 pb-2">
                      <TrendingUp className="w-4 h-4" /> <span>Earnings</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Base Salary</span>
                        <span className="font-mono">{detail.base_salary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Allowances</span>
                        <span className="font-mono text-info">+{detail.allowances.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-border/30 font-bold text-lg">
                        <span>Gross Earnings</span>
                        <span className="font-mono text-success">{grossEarnings.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-destructive font-semibold border-b border-destructive/20 pb-2">
                      <TrendingDown className="w-4 h-4" /> <span>Deductions</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Absence Deductions</span>
                          <span className="font-mono text-destructive">-{detail.absence_deductions.toLocaleString()}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground/60 font-mono leading-tight">
                          Formula: {detail.calculation_snapshot?.formula?.absence || 'System Default'}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Late Deductions</span>
                          <span className="font-mono text-destructive">-{detail.late_deductions.toLocaleString()}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground/60 font-mono leading-tight">
                          Formula: {detail.calculation_snapshot?.formula?.late || 'System Default'}
                        </p>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-border/30 font-bold text-lg">
                        <span>Total Deductions</span>
                        <span className="font-mono text-destructive">{totalDeductions.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20 shadow-xs">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-primary uppercase tracking-wider">Final Settlement</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Net Salary Payable</span>
                    <span className="text-4xl font-bold font-display text-primary tracking-tighter">
                      {detail.final_salary.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-3 bg-card rounded border border-border/50 text-xs text-muted-foreground font-mono">
                    <div className="flex justify-between mb-1">
                      <span>Gross</span>
                      <span className="text-success">+{grossEarnings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Deductions</span>
                      <span className="text-destructive">-{totalDeductions.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-border/30 pt-2 flex justify-between font-bold text-foreground">
                      <span>Final</span>
                      <span>{detail.final_salary.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {isPaid && detail.linked_expenses.length > 0 && (
                <Card className="border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">System Audit Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {detail.linked_expenses.map((exp) => (
                      <div key={exp.expense_code} className="p-3 bg-muted/20 rounded-md border border-border/40 text-xs flex flex-col gap-1">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Code:</span>
                          <span className="font-bold text-info">{exp.expense_code}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Category:</span>
                          <span>{exp.expense_category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Source:</span>
                          <span>{exp.expense_source_type}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Linked Transactions */}
      <section data-controller-name="Payment History" className="bg-muted/10">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border overflow-hidden">
            <CardHeader className="bg-card pb-4">
              <CardTitle className="text-lg font-display flex items-center gap-2">
                <History className="w-5 h-5 text-primary" /> Salary Payment Records
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {detail.salary_payments.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground italic bg-card/50">
                  No payment records found for this period.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="border-border/50 hover:bg-transparent">
                        <TableHead className="py-4 font-bold uppercase text-[10px] tracking-widest px-6">Payment Code</TableHead>
                        <TableHead className="font-bold uppercase text-[10px] tracking-widest px-6">Payment Date</TableHead>
                        <TableHead className="font-bold uppercase text-[10px] tracking-widest px-6 text-center">Method</TableHead>
                        <TableHead className="font-bold uppercase text-[10px] tracking-widest px-6">Reference</TableHead>
                        <TableHead className="font-bold uppercase text-[10px] tracking-widest px-6 text-right">Amount</TableHead>
                        <TableHead className="font-bold uppercase text-[10px] tracking-widest px-6">Processed By</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {detail.salary_payments.map((payment) => (
                        <TableRow key={payment.salary_payment_id} className="border-border/50 hover:bg-muted/20">
                          <TableCell className="font-mono text-xs px-6 py-4">{payment.payment_code}</TableCell>
                          <TableCell className="px-6">{new Date(payment.payment_date).toLocaleDateString()}</TableCell>
                          <TableCell className="px-6 text-center">
                            <Badge variant="outline" className="text-[10px] uppercase font-bold border-info/30 text-info">
                              {PAY_METHOD_MAP[payment.payment_method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-muted-foreground font-mono text-xs italic">{payment.reference || '-'}</TableCell>
                          <TableCell className="px-6 text-right font-bold text-primary">{payment.amount.toLocaleString()}</TableCell>
                          <TableCell className="px-6 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                                {(payment.processed_by_name || 'S').charAt(0)}
                              </div>
                              {payment.processed_by_name || 'System'}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default PayrollDetailView
