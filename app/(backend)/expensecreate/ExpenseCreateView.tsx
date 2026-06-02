'use client'

import React from 'react'
import { 
  ChevronRight, 
  Info, 
  AlertCircle, 
  ArrowLeft, 
  Save, 
  RefreshCcw 
} from 'lucide-react'
import type {
  ExpenseCategory,
  PaymentMethod
} from '@/backend/actions/ExpenseCreate'
import type { ExpenseCreateState, ExpenseCreateHandlers } from '@/backend/hooks/useExpenseCreate'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

// ===== Enum Mappings =====
const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
}

interface Props {
  state: ExpenseCreateState
  handlers: ExpenseCreateHandlers
}

export const ExpenseCreateView = ({ state, handlers }: Props) => {
  const { form, subCategories, isSubmitting } = state
  const { handleFormFieldChange, handleReset, handleSubmit } = handlers

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Module */}
      <section data-controller-name="Header Navigation" className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
            <span>Financials</span>
            <ChevronRight className="h-4 w-4" />
            <span>Expenses</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">Create Record</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="font-display text-2xl font-bold tracking-tight">Record Manual Expense</h1>
            <Button variant="secondary" className="w-fit" onClick={() => window.history.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Expense List
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Workspace Matrix */}
      <section data-controller-name="Expense Creation Workspace" className="container mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column A: Primary Data Entry Panel (The Form) */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/30 border-b border-border pb-4">
                  <CardTitle className="text-lg font-header">Transaction Details</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Classify and record your operational expenditures.
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-6 space-y-8">
                  {/* Section 1: Classification */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Category</Label>
                      <Select
                        disabled={isSubmitting}
                        value={form.expense_category}
                        onValueChange={(val) => handleFormFieldChange('expense_category', val as ExpenseCategory)}
                      >
                        <SelectTrigger className="h-10 px-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md border-border bg-popover">
                          {(Object.keys(CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
                            <SelectItem key={cat} value={cat} className="rounded-md">
                              {CATEGORY_LABELS[cat]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Sub-Category</Label>
                      <Input
                        disabled={isSubmitting}
                        list="sub-categories-list"
                        placeholder="Select or type new..."
                        className="h-10 px-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md"
                        value={form.expense_subCategory || ''}
                        onChange={(e) => handleFormFieldChange('expense_subCategory', e.target.value)}
                      />
                      <datalist id="sub-categories-list">
                        {subCategories.map((sub, index) => (
                          <option key={index} value={sub} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  {/* Section 2: Financial Data */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Amount</Label>
                      <div className="relative group">
                        <Input
                          disabled={isSubmitting}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          className="h-10 px-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          value={form.expense_amount || ''}
                          onChange={(e) => handleFormFieldChange('expense_amount', parseFloat(e.target.value) || 0)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Payment Method</Label>
                      <Select
                        disabled={isSubmitting}
                        value={form.expense_paymentMethod || ''}
                        onValueChange={(val) => handleFormFieldChange('expense_paymentMethod', val as PaymentMethod)}
                      >
                        <SelectTrigger className="h-10 px-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md border-border bg-popover">
                          {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => (
                            <SelectItem key={method} value={method} className="rounded-md">
                              {PAYMENT_METHOD_LABELS[method]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  {/* Section 3: Chronology & Documentation */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Expense Date</Label>
                      <Input
                        disabled={isSubmitting}
                        type="date"
                        className="h-10 px-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md w-full md:w-[240px]"
                        value={form.expense_expenseDate}
                        onChange={(e) => handleFormFieldChange('expense_expenseDate', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Description (Public)</Label>
                        <Textarea
                          disabled={isSubmitting}
                          placeholder="Public or vendor description"
                          className="min-h-[120px] p-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md resize-none"
                          value={form.expense_description}
                          onChange={(e) => handleFormFieldChange('expense_description', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Internal Notes (Audit)</Label>
                        <Textarea
                          disabled={isSubmitting}
                          placeholder="Internal audit or operational notes"
                          className="min-h-[120px] p-3 bg-background border-input focus:ring-2 focus:ring-primary rounded-md resize-none"
                          value={form.expense_notes || ''}
                          onChange={(e) => handleFormFieldChange('expense_notes', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Section 4: Command Footer */}
                <CardHeader className="bg-muted/30 border-t border-border p-6">
                  <div className="flex items-center justify-end gap-3">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="h-10 px-6 rounded-md border-border hover:bg-secondary hover:text-secondary-foreground transition-colors"
                      onClick={handleReset} 
                      disabled={isSubmitting}
                    >
                      <RefreshCcw className="mr-2 h-4 w-4" />
                      Reset Form
                    </Button>
                    <Button 
                      type="submit" 
                      className="h-10 px-8 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all active:scale-[0.98]"
                      disabled={isSubmitting}
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Commit Record
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </form>
          </div>

          {/* Column B: Contextual Intelligence Panel (The Guide) */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-border bg-card shadow-xs">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-info" />
                  <CardTitle className="text-lg font-header">Classification Guide</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-info mr-2" />
                    EXTERNAL Rule
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-3.5 border-l border-border">
                    Use for manual operational costs such as rent, electricity, transportation, and advertising.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-warning mr-2" />
                    System-Generated Rule
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-3.5 border-l border-border">
                    RAW_MATERIAL and PAYROLL expenses are typically automated via Purchase and Salary modules. Manual entries bypass standard workflow linkages.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Alert className="border-warning/50 bg-warning/5 text-warning-foreground rounded-lg p-4">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertTitle className="text-sm font-bold font-header ml-2">Workflow Impact Alert</AlertTitle>
              <AlertDescription className="text-sm mt-2 leading-relaxed opacity-90">
                Saving a manual expense will instantly recalculate live profit metrics and update expense analytics across the platform. Ensure amounts and dates are accurate.
              </AlertDescription>
            </Alert>

            <div className="rounded-lg border border-border p-6 bg-muted/20">
              <h5 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Financial Status</h5>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Currency</span>
                  <span className="font-medium">USD / Local</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Audit Log</span>
                  <span className="text-success text-xs font-medium px-2 py-0.5 bg-success/10 rounded-full">ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
