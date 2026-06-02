'use client'

import React from 'react'
import { 
  ChevronRight, 
  AlertTriangle, 
  History, 
  Settings2, 
  FileText, 
  CreditCard, 
  Tag, 
  Calendar,
  ArrowLeft
} from 'lucide-react'
import type {
  ExpenseCategory,
  ExpenseSourceType,
  PaymentMethod
} from '@/backend/actions/ExpenseEdit'
import type { ExpenseEditState, ExpenseEditHandlers } from '@/backend/hooks/useExpenseEdit'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// ===== Enums Mappings =====
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External',
}

const EXPENSE_SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment',
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
}

interface Props {
  state: ExpenseEditState
  handlers: ExpenseEditHandlers
}

export const ExpenseEditView = ({ state, handlers }: Props) => {
  const {
    loading,
    submitting,
    expense,
    formData,
    isSystemGenerated,
    isEditable
  } = state

  const {
    handleFieldChange,
    handleCancel,
    handleSaveChanges
  } = handlers

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-body text-sm">Loading expense details...</p>
        </div>
      </div>
    )
  }

  if (!expense || !formData) {
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full bg-background">
        <p className="text-destructive font-header text-lg">Expense not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-body">
      
      {/* Header Section */}
      <header data-controller-name="Page Header" className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-muted-foreground transition-none">Finance</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-muted-foreground transition-none">Expenses</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-foreground transition-none">Edit Expense</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold font-header tracking-tight">
                  Edit Expense
                </h1>
                <Badge variant="outline" className="font-mono text-primary border-primary/20 bg-primary/5 px-2 py-0.5 text-xs">
                  {expense.expense_code}
                </Badge>
                <Badge 
                  variant={isSystemGenerated ? "secondary" : "outline"} 
                  className="font-medium text-[10px] uppercase tracking-wider"
                >
                  {EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={submitting}
                className="hover:bg-accent hover:text-accent-foreground border-border h-10 px-6 transition-all"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              {isEditable && (
                <Button
                  onClick={handleSaveChanges}
                  disabled={submitting || !formData.expense_description}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-semibold shadow-sm transition-all"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <div className="h-3 w-3 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </span>
                  ) : 'Save Changes'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-8 space-y-8">
        
        {/* System Alert Area */}
        {isSystemGenerated && (
          <section data-controller-name="System Alert">
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive-foreground">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <AlertTitle className="font-header font-bold ml-2">System Generated Record</AlertTitle>
              <AlertDescription className="ml-2 mt-1 opacity-90">
                This expense is system-generated ({EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}) and read-only. 
                To modify this record, please navigate to the source document in the corresponding module.
              </AlertDescription>
            </Alert>
          </section>
        )}

        {/* Form Grid */}
        <section data-controller-name="Expense Form Grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form Fields */}
          <div className="lg:col-span-8 space-y-6">
            <fieldset disabled={!isEditable} className="contents">
              
              {/* Classification Module */}
              <Card className="border-border bg-card shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary" />
                    <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Classification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Expense Category</Label>
                    <Select
                      disabled={!isEditable}
                      value={formData.expense_category}
                      onValueChange={(val) => handleFieldChange('expense_category', val as ExpenseCategory)}
                    >
                      <SelectTrigger className="h-11 bg-background border-border focus:ring-2 focus:ring-primary/20 transition-all">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border">
                        {Object.entries(EXPENSE_CATEGORY_LABELS).map(([key, label]) => (
                          <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Sub-Category</Label>
                    <Input
                      type="text"
                      disabled={!isEditable}
                      value={formData.expense_subCategory || ''}
                      onChange={(e) => handleFieldChange('expense_subCategory', e.target.value)}
                      placeholder="e.g. Office Supplies"
                      className="h-11 bg-background border-border px-4 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Transaction Details Module */}
              <Card className="border-border bg-card shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-primary" />
                    <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Transaction Details</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Amount</Label>
                    <div className="relative">
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        disabled={!isEditable}
                        value={formData.expense_amount}
                        onChange={(e) => handleFieldChange('expense_amount', parseFloat(e.target.value) || 0)}
                        className="h-11 bg-background border-border px-4 focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Payment Method</Label>
                    <Select
                      disabled={!isEditable}
                      value={formData.expense_paymentMethod || ''}
                      onValueChange={(val) => handleFieldChange('expense_paymentMethod', val ? (val as PaymentMethod) : null)}
                    >
                      <SelectTrigger className="h-11 bg-background border-border focus:ring-2 focus:ring-primary/20 transition-all">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border">
                        {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                          <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Expense Date</Label>
                    <div className="relative">
                      <Input
                        type="date"
                        disabled={!isEditable}
                        value={formData.expense_date}
                        onChange={(e) => handleFieldChange('expense_date', e.target.value)}
                        className="h-11 bg-background border-border px-4 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Documentation Module */}
              <Card className="border-border bg-card shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Description & Notes</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Description <span className="text-destructive">*</span></Label>
                    <Textarea
                      disabled={!isEditable}
                      value={formData.expense_description}
                      onChange={(e) => handleFieldChange('expense_description', e.target.value)}
                      placeholder="Provide a detailed description of the expense..."
                      required
                      className="min-h-[100px] bg-background border-border px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground/80 tracking-wide">Internal Notes</Label>
                    <Textarea
                      disabled={!isEditable}
                      value={formData.expense_notes || ''}
                      onChange={(e) => handleFieldChange('expense_notes', e.target.value)}
                      placeholder="Private notes for accounting audit..."
                      className="min-h-[80px] bg-background border-border px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>
                </CardContent>
              </Card>

            </fieldset>
          </div>

          {/* Right Column: Metadata & Audit */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* System Properties Module */}
            <Card className="border-border bg-muted/20 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Settings2 className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-xs font-header uppercase tracking-wider text-muted-foreground/80">System Properties</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Expense Code</span>
                  <span className="text-sm font-mono text-foreground font-semibold tracking-tight">{expense.expense_code}</span>
                </div>
                <Separator className="bg-border/50" />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Source Type</span>
                  <span className="text-sm text-foreground font-medium">{EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}</span>
                </div>
                
                {(expense.expense_purchaseId || expense.expense_salaryPaymentId) && (
                  <>
                    <Separator className="bg-border/50" />
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Linked Source ID</span>
                      <span className="text-sm font-mono text-primary font-medium flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5" />
                        {expense.expense_purchaseId || expense.expense_salaryPaymentId}
                      </span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Audit Trail Module */}
            <Card className="border-border bg-muted/20 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-xs font-header uppercase tracking-wider text-muted-foreground/80">Audit History</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Created By</span>
                  <span className="text-sm text-foreground font-medium">{expense.created_by_name || 'System'}</span>
                </div>
                <Separator className="bg-border/50" />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Created At</span>
                  <div className="flex items-center gap-2 text-sm text-foreground/80">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    {new Date(expense.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>
                <Separator className="bg-border/50" />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase">Last Updated</span>
                  <div className="flex items-center gap-2 text-sm text-foreground/80">
                    <History className="h-3.5 w-3.5 text-muted-foreground" />
                    {new Date(expense.updated_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

      </main>

      {/* Sticky Bottom Actions (Optional for Mobile) */}
      <footer data-controller-name="Mobile Actions" className="lg:hidden border-t border-border bg-card p-4 flex gap-3">
        <Button
          variant="outline"
          onClick={handleCancel}
          disabled={submitting}
          className="flex-1"
        >
          Cancel
        </Button>
        {isEditable && (
          <Button
            onClick={handleSaveChanges}
            disabled={submitting || !formData.expense_description}
            className="flex-1 bg-primary text-primary-foreground"
          >
            Save
          </Button>
        )}
      </footer>
    </div>
  )
}
