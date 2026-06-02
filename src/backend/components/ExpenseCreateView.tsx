'use client';

import React from 'react';
import { ChevronRight, Info, AlertCircle, ArrowLeft, Save, RefreshCcw, FileText, CreditCard, Calendar } from 'lucide-react';
import type { ExpenseCategory, PaymentMethod } from '@/backend/actions/ExpenseCreate';
import type { ExpenseCreateState, ExpenseCreateHandlers } from '@/backend/hooks/useExpenseCreate';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

// ===== Enum Mappings =====
const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
interface Props {
  state: ExpenseCreateState;
  handlers: ExpenseCreateHandlers;
}
export const ExpenseCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    form,
    subCategories,
    isSubmitting
  } = state;
  const {
    handleFormFieldChange,
    handleReset,
    handleSubmit
  } = handlers;
  return <div className="min-h-screen bg-background font-body text-foreground pb-12" data-api-unique-id='expensecreateview-ra106cd4958201796-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
      {/* 1. Page Header Section */}
      <section data-controller-name="Header Navigation" className="w-full border-b border-border bg-card shadow-xs sticky top-0 z-50" data-api-unique-id='expensecreateview-reb4d6b83fa843a3c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='expensecreateview-r9d1a268084356773-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3 tracking-wide" data-api-unique-id='expensecreateview-rdee8bbe7b20009a7-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
            <span className="uppercase" data-api-unique-id='expensecreateview-r446d5a2a0c162ce8-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Financials</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='expensecreateview-rc387614b862e9e4b-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
            <span className="uppercase" data-api-unique-id='expensecreateview-rb867a8d73cb9da10-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Expenses</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='expensecreateview-rcda6547bece0a2fc-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
            <span className="text-primary uppercase" data-api-unique-id='expensecreateview-r6705ba82bc58f197-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Create Record</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='expensecreateview-r9ff3f5646850ebd5-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
            <div className="space-y-1" data-api-unique-id='expensecreateview-r64a99374817c755d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground flex items-center gap-3" data-api-unique-id='expensecreateview-rabd10f21c5acfe91-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                <FileText className="h-6 w-6 text-primary" data-api-unique-id='expensecreateview-r168be0ed3b369d13-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                Record Manual Expense
              </h1>
              <p className="text-sm text-muted-foreground" data-api-unique-id='expensecreateview-r23903cd9e85174c4-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Log new operational expenditures into the ledger</p>
            </div>
            <Button variant="outline" className="w-fit h-9 text-xs font-bold uppercase tracking-wider hover:bg-secondary hover:text-secondary-foreground" onClick={() => window.history.back()} data-api-unique-id='expensecreateview-r6c8c519bf9e2b0c1-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <ArrowLeft className="mr-2 h-4 w-4" data-api-unique-id='expensecreateview-r6eafd88f721899e9-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
              Return to List
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Workspace */}
      <section data-controller-name="Expense Creation Workspace" className="container mx-auto px-8 py-8" data-api-unique-id='expensecreateview-rb8092e53eeac2cfb-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='expensecreateview-r6ff1ab369e25b797-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
          
          {/* Column A: Primary Data Entry Panel */}
          <div className="lg:col-span-8" data-api-unique-id='expensecreateview-r2628c619b495fce0-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
            <form onSubmit={handleSubmit} className="space-y-6" data-api-unique-id='expensecreateview-r6745734f85e6d690-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <Card className="border-border shadow-sm rounded-lg overflow-hidden flex flex-col" data-api-unique-id='expensecreateview-rd68d0a69756df28c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                <CardHeader className="bg-muted/30 border-b border-border py-5 px-6" data-api-unique-id='expensecreateview-rd3dec62de7990a5c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <div className="flex items-center gap-2 mb-1" data-api-unique-id='expensecreateview-rf9ee26d1d0ce366d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-tighter" data-api-unique-id='expensecreateview-rf3619396257bb5ef-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      Transaction Form
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-header font-bold text-foreground" data-api-unique-id='expensecreateview-re3129efe19ba40ae-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Transaction Details</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground" data-api-unique-id='expensecreateview-r9f2ce98e3f20120d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    Ensure all financial classifications match accounting standards.
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-8 space-y-10 flex-grow" data-api-unique-id='expensecreateview-rccf9761b307a717d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  {/* Row 1: Classification */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='expensecreateview-r9064d199d9de5212-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="space-y-2.5" data-api-unique-id='expensecreateview-r85a8ece2aecd53ba-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-r8631a123af651982-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Expense Category</Label>
                      <Select disabled={isSubmitting} value={form.expense_category} onValueChange={val => handleFormFieldChange('expense_category', val as ExpenseCategory)} data-api-unique-id='expensecreateview-rb479efb63f9e9977-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <SelectTrigger className="h-10 px-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md transition-all" data-api-unique-id='expensecreateview-r6b6f82db3c045589-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                          <SelectValue placeholder="Select category" data-api-unique-id='expensecreateview-rf87feefd3f72742a-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-md border-border bg-popover shadow-md" data-api-unique-id='expensecreateview-redda7fd01a0816ab-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                          {(Object.keys(CATEGORY_LABELS) as ExpenseCategory[]).map((cat, index) => <SelectItem key={cat} value={cat} className="rounded-sm cursor-pointer focus:bg-accent focus:text-accent-foreground" data-api-unique-id='expensecreateview-ra93de94372c02fe7-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' data-api-in-loop='1'>
                              {CATEGORY_LABELS[cat]}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2.5" data-api-unique-id='expensecreateview-r782444b79e0f747a-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-r3979a61706e782f4-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Sub-Category</Label>
                      <Input disabled={isSubmitting} list="sub-categories-list" placeholder="Type or select sub-category" className="h-10 px-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md" value={form.expense_subCategory || ''} onChange={e => handleFormFieldChange('expense_subCategory', e.target.value)} data-api-unique-id='expensecreateview-r6992cfe522340a59-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                      <datalist id="sub-categories-list" data-api-unique-id='expensecreateview-r4cce5cd6984d605f-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        {subCategories.map((sub, index) => <option key={index} value={sub} data-api-unique-id='expensecreateview-r18c345553a7eaae6-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' data-api-in-loop='1' />)}
                      </datalist>
                    </div>
                  </div>

                  <Separator className="bg-border/60" data-api-unique-id='expensecreateview-rcbcc57148b32b280-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />

                  {/* Row 2: Financial Data */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='expensecreateview-rbbacb2c3386acf45-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="space-y-2.5" data-api-unique-id='expensecreateview-rdd19c54c324b8013-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2" data-api-unique-id='expensecreateview-r466ced13064e8d24-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        Amount <span className="text-destructive font-bold" data-api-unique-id='expensecreateview-r0a824231c4194260-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>*</span>
                      </Label>
                      <div className="relative" data-api-unique-id='expensecreateview-r2747b529305f68f8-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <Input disabled={isSubmitting} type="number" step="0.01" min="0" placeholder="0.00" className="h-10 px-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md font-mono [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" value={form.expense_amount || ''} onChange={e => handleFormFieldChange('expense_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='expensecreateview-rcd05beddbc8dca4d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                      </div>
                    </div>

                    <div className="space-y-2.5" data-api-unique-id='expensecreateview-racbbcb471b2cdf02-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-r48eb442d3a7824bf-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Payment Method</Label>
                      <Select disabled={isSubmitting} value={form.expense_paymentMethod || ''} onValueChange={val => handleFormFieldChange('expense_paymentMethod', val as PaymentMethod)} data-api-unique-id='expensecreateview-rf78c9f39c023cb98-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <SelectTrigger className="h-10 px-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md" data-api-unique-id='expensecreateview-r77d31f7b93906de9-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                          <SelectValue placeholder="Select method" data-api-unique-id='expensecreateview-rbdb260c3505c7e00-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-md border-border bg-popover shadow-md" data-api-unique-id='expensecreateview-r19caa3b0447ee6b1-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                          {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} className="rounded-sm cursor-pointer focus:bg-accent focus:text-accent-foreground" data-api-unique-id='expensecreateview-r24724721797336f5-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' data-api-in-loop='1'>
                              {PAYMENT_METHOD_LABELS[method]}
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator className="bg-border/60" data-api-unique-id='expensecreateview-rc902d7ad4b44bb6b-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />

                  {/* Row 3: Date & Notes */}
                  <div className="space-y-8" data-api-unique-id='expensecreateview-r04d20cab6e98ab0c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="space-y-2.5" data-api-unique-id='expensecreateview-r44d36e176b97a6db-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-ref59fa07fdbe6197-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Expense Date</Label>
                      <div className="relative w-full md:w-[280px]" data-api-unique-id='expensecreateview-r47efd7427964bb1e-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <Input disabled={isSubmitting} type="date" className="h-10 px-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md w-full" value={form.expense_expenseDate} onChange={e => handleFormFieldChange('expense_expenseDate', e.target.value)} data-api-unique-id='expensecreateview-racfc02fa642db0f9-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='expensecreateview-r821e458c0eaa72b5-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                      <div className="space-y-2.5" data-api-unique-id='expensecreateview-r761ee611521938d1-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-r443d634a522bb44f-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Public Description</Label>
                        <Textarea disabled={isSubmitting} placeholder="Vendor details or service description..." className="min-h-[120px] p-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md resize-none text-sm" value={form.expense_description} onChange={e => handleFormFieldChange('expense_description', e.target.value)} data-api-unique-id='expensecreateview-rec048b62a120338b-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                      </div>
                      <div className="space-y-2.5" data-api-unique-id='expensecreateview-re0119e9ab0687d94-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                        <Label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='expensecreateview-re65a48925aca90e1-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Internal Audit Notes</Label>
                        <Textarea disabled={isSubmitting} placeholder="Confidential notes for internal review..." className="min-h-[120px] p-4 bg-background border-input focus:ring-1 focus:ring-primary rounded-md resize-none text-sm" value={form.expense_notes || ''} onChange={e => handleFormFieldChange('expense_notes', e.target.value)} data-api-unique-id='expensecreateview-r810eb433f9c28ddb-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                      </div>
                    </div>
                  </div>
                </CardContent>

                <div className="bg-muted/10 border-t border-border p-6 flex items-center justify-between gap-4" data-api-unique-id='expensecreateview-r51a58587953aebf8-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <Button type="button" variant="outline" className="h-11 px-6 font-bold uppercase tracking-wider border-border hover:bg-destructive hover:text-destructive-foreground transition-all rounded-md" onClick={handleReset} disabled={isSubmitting} data-api-unique-id='expensecreateview-r517e2ccd0ac1cb1d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <RefreshCcw className="mr-2 h-4 w-4" data-api-unique-id='expensecreateview-r091257940a16f629-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                    Reset Data
                  </Button>
                  <Button type="submit" className="h-11 px-10 font-bold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-all active:scale-[0.98] rounded-md" disabled={isSubmitting} data-api-unique-id='expensecreateview-r5f1f3ad9b6c3953c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <Save className="mr-3 h-5 w-5" data-api-unique-id='expensecreateview-r707c08337b249cc0-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                    Commit Transaction
                  </Button>
                </div>
              </Card>
            </form>
          </div>

          {/* Column B: Contextual Intelligence */}
          <div className="lg:col-span-4 space-y-6" data-api-unique-id='expensecreateview-rbd7aa8aa2c481b47-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
            <Card className="border-border bg-card shadow-sm rounded-lg overflow-hidden" data-api-unique-id='expensecreateview-r33c265d0dd1c6a5f-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <CardHeader className="pb-4 bg-accent/30 border-b border-border" data-api-unique-id='expensecreateview-rbf4130c2aed9f430-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                <div className="flex items-center gap-2" data-api-unique-id='expensecreateview-r3ef06c17f2afe0f6-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <Info className="h-5 w-5 text-accent-foreground" data-api-unique-id='expensecreateview-r2f88aae9c595bc63-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                  <CardTitle className="text-md font-header font-bold text-accent-foreground" data-api-unique-id='expensecreateview-rab743381d6d8dd91-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Classification Policy</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6" data-api-unique-id='expensecreateview-r65cfcf60c8bbb9dd-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                <div className="group" data-api-unique-id='expensecreateview-rffbfedc3b1a55f8a-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <h4 className="text-xs font-bold text-foreground flex items-center uppercase tracking-wider mb-2" data-api-unique-id='expensecreateview-rcaeccfa841f3f543-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" data-api-unique-id='expensecreateview-re5c4daa4c85e8c64-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                    External Operations
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-3.5 border-l-2 border-primary/20 group-hover:border-primary transition-colors" data-api-unique-id='expensecreateview-rd66483ce7d19b2de-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    Standard operational costs including rent, utility bills, logistics, and marketing spend.
                  </p>
                </div>
                
                <div className="group" data-api-unique-id='expensecreateview-re731430407bc7b79-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <h4 className="text-xs font-bold text-foreground flex items-center uppercase tracking-wider mb-2" data-api-unique-id='expensecreateview-r8c91617aea9e8e2c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2" data-api-unique-id='expensecreateview-r5f2eb54a5e4ff4d2-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                    System Bypass
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-3.5 border-l-2 border-amber-500/20 group-hover:border-amber-500 transition-colors" data-api-unique-id='expensecreateview-r2c25dc580d0e6ad2-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <span className="font-bold text-foreground" data-api-unique-id='expensecreateview-rcd4a532ff53d2f97-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Note:</span> RAW_MATERIAL and PAYROLL are usually automated. Manual entries bypass purchase-order linkage.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Alert className="border-amber-500/30 bg-amber-50/50 text-amber-900 rounded-lg p-5" data-api-unique-id='expensecreateview-r7a9fee1b85314eec-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <AlertCircle className="h-5 w-5 text-amber-600" data-api-unique-id='expensecreateview-rfb8ce2a050755df7-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
              <AlertTitle className="text-sm font-bold font-header flex items-center gap-2 mb-2" data-api-unique-id='expensecreateview-r8bc45de45387c404-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                Impact Assessment
              </AlertTitle>
              <AlertDescription className="text-xs leading-relaxed opacity-90 font-medium" data-api-unique-id='expensecreateview-r354ace0693899c39-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                Committing this record will immediately impact live P&L reporting and general ledger balance. Errors may require manual journal reversals.
              </AlertDescription>
            </Alert>

            <div className="rounded-lg border border-border p-6 bg-card shadow-sm space-y-5" data-api-unique-id='expensecreateview-r70d5571503418075-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground border-b border-border pb-3" data-api-unique-id='expensecreateview-rf28283478387fdc1-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Ledger Environment</h5>
              <div className="space-y-3.5" data-api-unique-id='expensecreateview-r58ad0eb2eb5336c0-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                <div className="flex justify-between items-center text-xs" data-api-unique-id='expensecreateview-r947acc8ed6c3ae5b-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <span className="text-muted-foreground font-medium flex items-center gap-2" data-api-unique-id='expensecreateview-r2bc9f94c53e47228-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <CreditCard className="h-3.5 w-3.5" data-api-unique-id='expensecreateview-r08b5e375534749ee-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' /> Currency
                  </span>
                  <span className="font-bold text-foreground" data-api-unique-id='expensecreateview-rc5b17223cd4370b6-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>USD / AED</span>
                </div>
                <div className="flex justify-between items-center text-xs" data-api-unique-id='expensecreateview-r71b4db96a9045355-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <span className="text-muted-foreground font-medium flex items-center gap-2" data-api-unique-id='expensecreateview-rc3a2501aad230a33-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <Calendar className="h-3.5 w-3.5" data-api-unique-id='expensecreateview-r0d9a28268b11413d-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' /> Fiscal Period
                  </span>
                  <Badge variant="outline" className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200 uppercase font-bold px-1.5 py-0" data-api-unique-id='expensecreateview-r6c2df2e3d475aa0c-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>OPEN</Badge>
                </div>
                <div className="pt-2" data-api-unique-id='expensecreateview-r2906eff0a2819ca5-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                  <div className="h-1 w-full bg-secondary rounded-full overflow-hidden" data-api-unique-id='expensecreateview-r82f4969d253e249b-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>
                    <div className="h-full bg-primary w-full" data-api-unique-id='expensecreateview-r702fb1742805a53e-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView' />
                  </div>
                  <p className="text-[9px] text-muted-foreground mt-2 text-right uppercase font-bold tracking-tighter" data-api-unique-id='expensecreateview-r88e64d1550ef251e-s359546103' data-api-unique-page-name='src/backend/components/ExpenseCreateView'>Real-time audit sync enabled</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};