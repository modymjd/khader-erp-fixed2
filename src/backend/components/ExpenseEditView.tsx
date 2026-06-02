'use client';

import React from 'react';
import { ChevronRight, AlertTriangle, History, Settings2, FileText, CreditCard, Tag, Calendar, ArrowLeft, Loader2, Save, Info } from 'lucide-react';
import type { ExpenseCategory, ExpenseSourceType, PaymentMethod } from '@/backend/actions/ExpenseEdit';
import type { ExpenseEditState, ExpenseEditHandlers } from '@/backend/hooks/useExpenseEdit';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

// ===== Enums Mappings =====
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const EXPENSE_SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment'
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
  state: ExpenseEditState;
  handlers: ExpenseEditHandlers;
}

/**
 * ExpenseEditView - Industrial Dark ERP Styled Expense Editor
 * Focuses on high density, precise alignment, and clear status communication.
 */
export const ExpenseEditView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    submitting,
    expense,
    formData,
    isSystemGenerated,
    isEditable
  } = state;
  const {
    handleFieldChange,
    handleCancel,
    handleSaveChanges
  } = handlers;

  // --- Loading State ---
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background space-y-4" data-api-unique-id='expenseeditview-r5cf2fc1fe40fc8aa-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
        <Loader2 className="h-10 w-10 text-primary animate-spin" data-api-unique-id='expenseeditview-r5ca303ca948ea810-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
        <p className="text-muted-foreground font-body text-sm animate-pulse" data-api-unique-id='expenseeditview-r177235099c75d9c0-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Initializing Financial Records...</p>
      </div>;
  }

  // --- Error State ---
  if (!expense || !formData) {
    return <div className="flex items-center justify-center min-h-screen w-full bg-background" data-api-unique-id='expenseeditview-r57d786fefaf0dcf8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
        <Alert variant="destructive" className="max-w-md" data-api-unique-id='expenseeditview-r8051c9d70306a861-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
          <AlertTriangle className="h-4 w-4" data-api-unique-id='expenseeditview-r22558b1aa593338c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
          <AlertTitle data-api-unique-id='expenseeditview-rb5a8e98b35c71036-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Resource Missing</AlertTitle>
          <AlertDescription data-api-unique-id='expenseeditview-rc101503981cfc2f9-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
            The requested expense record could not be found or has been moved.
          </AlertDescription>
        </Alert>
      </div>;
  }
  return <div className="min-h-screen bg-background text-foreground font-body antialiased" data-api-unique-id='expenseeditview-r9c943c9547c8c72e-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
      
      {/* 1. Header Section */}
      <header data-controller-name="Expense View Header" className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50" data-api-unique-id='expenseeditview-rd68e464b98cb6a42-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='expenseeditview-re84d22580d7ed8db-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='expenseeditview-r9b622ef20769d7ad-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
            <div className="space-y-2" data-api-unique-id='expenseeditview-rd466e560508894a2-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
              <Breadcrumb data-api-unique-id='expenseeditview-r0e16a93310c813db-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <BreadcrumbList data-api-unique-id='expenseeditview-rdee7b4209cd3bf77-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <BreadcrumbItem data-api-unique-id='expenseeditview-rb019f29993a61943-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <BreadcrumbLink className="text-muted-foreground transition-none cursor-default" data-api-unique-id='expenseeditview-rc7c211ada9f1cb1d-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Finance</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator data-api-unique-id='expenseeditview-r4c2d9b65a1d15d00-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                  <BreadcrumbItem data-api-unique-id='expenseeditview-r9e841ea60e887ec0-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <BreadcrumbLink className="text-muted-foreground transition-none cursor-default" data-api-unique-id='expenseeditview-rc3bd6c452550281b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Expenses</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator data-api-unique-id='expenseeditview-r28a8d5a99116856b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                  <BreadcrumbItem data-api-unique-id='expenseeditview-r55fa5f2f4b3efc9c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <BreadcrumbPage className="text-foreground font-medium" data-api-unique-id='expenseeditview-re77c209820846ed8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Edit Record</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              
              <div className="flex items-center gap-3" data-api-unique-id='expenseeditview-r440c79eea9e26d18-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <h1 className="text-2xl font-bold font-header tracking-tight text-foreground" data-api-unique-id='expenseeditview-r4eebd06346951c94-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  Expense Details
                </h1>
                <Badge variant="outline" className="font-mono text-[11px] bg-secondary/50 border-border px-2 py-0.5" data-api-unique-id='expenseeditview-r5d005dc049c84571-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  #{expense.expense_code}
                </Badge>
                <Badge variant={isSystemGenerated ? "secondary" : "outline"} className={`text-[10px] uppercase font-bold tracking-wider px-2 ${isSystemGenerated ? 'bg-accent text-accent-foreground border-transparent' : 'border-primary/30 text-primary'}`} data-api-unique-id='expenseeditview-r1214f8a4cf33aaa3-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  {EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0" data-api-unique-id='expenseeditview-r8921033530ca15bf-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
              <Button variant="outline" onClick={handleCancel} disabled={submitting} className="border-border hover:bg-secondary hover:text-secondary-foreground h-9 px-4 transition-colors font-medium text-xs uppercase tracking-wide" data-api-unique-id='expenseeditview-r2ca29903cdeba37c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <ArrowLeft className="mr-2 h-3.5 w-3.5" data-api-unique-id='expenseeditview-r935c8bed5fa99339-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                Cancel
              </Button>
              {isEditable && <Button onClick={handleSaveChanges} disabled={submitting || !formData.expense_description} className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-6 font-bold text-xs uppercase tracking-wide shadow-sm" data-api-unique-id='expenseeditview-r939a7bcd52920e45-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  {submitting ? <span className="flex items-center gap-2" data-api-unique-id='expenseeditview-re0874ec69f2651d4-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Loader2 className="h-3 w-3 animate-spin" data-api-unique-id='expenseeditview-r5a8b2159ecf33560-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                      Processing
                    </span> : <span className="flex items-center gap-2" data-api-unique-id='expenseeditview-r37551e1f4bb5a0f3-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Save className="h-3.5 w-3.5" data-api-unique-id='expenseeditview-r3edcfacdbee8261c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                      Commit Changes
                    </span>}
                </Button>}
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <main className="container mx-auto px-8 py-8" data-api-unique-id='expenseeditview-r44bafd14164c243a-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" data-api-unique-id='expenseeditview-rf48c6dc201ef6257-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
          
          {/* Left Column: Editable Data */}
          <div className="lg:col-span-8 space-y-6" data-api-unique-id='expenseeditview-r01fb7cea5c6db68b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
            
            {/* System Restriction Alert */}
            {isSystemGenerated && <section data-controller-name="Operational Constraints" data-api-unique-id='expenseeditview-r3bb9a8caa0b2554e-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <Alert variant="destructive" className="border-destructive/20 bg-destructive/5 text-destructive-foreground" data-api-unique-id='expenseeditview-rd4d5f7ce146f5341-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <AlertTriangle className="h-4 w-4" data-api-unique-id='expenseeditview-r8652a48241ae9af8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                  <AlertTitle className="font-header font-bold" data-api-unique-id='expenseeditview-r35f95a0e19f560a5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>System Generated Record</AlertTitle>
                  <AlertDescription className="text-xs mt-1 leading-relaxed" data-api-unique-id='expenseeditview-rc432a41ca784e942-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    This document is managed by the system ({EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}) and is currently locked for modification.
                    To adjust these values, please navigate to the originating source module.
                  </AlertDescription>
                </Alert>
              </section>}

            <form className="space-y-6" data-api-unique-id='expenseeditview-r623cfd12cf01ab71-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
              <fieldset disabled={!isEditable} className="contents" data-api-unique-id='expenseeditview-rb37c559cfbe38149-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                
                {/* 2.1 Classification Module */}
                <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='expenseeditview-rafb6085e508599c4-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <CardHeader className="bg-secondary/20 border-b border-border py-3 px-6" data-api-unique-id='expenseeditview-rf85afa461e186c5b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r82151069b3682863-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Tag className="h-4 w-4 text-primary" data-api-unique-id='expenseeditview-r7048dc7a9c15f24b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                      <CardTitle className="text-xs font-bold font-header uppercase tracking-widest text-muted-foreground" data-api-unique-id='expenseeditview-r73ad7a4d46299d74-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Classification Matrix</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='expenseeditview-rbfe9cec285f27747-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-r2bf989c87a9f0dc9-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-r2daf8c3350519e6e-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>General Category</Label>
                      <Select disabled={!isEditable} value={formData.expense_category} onValueChange={val => handleFieldChange('expense_category', val as ExpenseCategory)} data-api-unique-id='expenseeditview-rba1af850f51462e0-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                        <SelectTrigger className="h-10 bg-background border-border focus:ring-1 focus:ring-primary" data-api-unique-id='expenseeditview-r40d855c443fc8235-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                          <SelectValue placeholder="Select Category" data-api-unique-id='expenseeditview-r8a29806f06921633-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm border-border" data-api-unique-id='expenseeditview-r0691dcfbeceb2eb7-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                          {Object.entries(EXPENSE_CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-sm rounded-none" data-api-unique-id='expenseeditview-r1dd2869e8c89b121-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' data-api-in-loop='1'>{label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-rb285fa59676b0d11-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-r33884c29208452f8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Sub-Classification</Label>
                      <Input type="text" disabled={!isEditable} value={formData.expense_subCategory || ''} onChange={e => handleFieldChange('expense_subCategory', e.target.value)} placeholder="e.g. Logistics" className="h-10 bg-background border-border px-3 text-sm focus:ring-1 focus:ring-primary" data-api-unique-id='expenseeditview-rf5594a4d7108e55e-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    </div>
                  </CardContent>
                </Card>

                {/* 2.2 Financial Details Module */}
                <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='expenseeditview-rc29dfa4e7c167e6b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <CardHeader className="bg-secondary/20 border-b border-border py-3 px-6" data-api-unique-id='expenseeditview-r5c50b1a7cfd605ea-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r7e3d668c01076846-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <CreditCard className="h-4 w-4 text-primary" data-api-unique-id='expenseeditview-rba932d44581b4db8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                      <CardTitle className="text-xs font-bold font-header uppercase tracking-widest text-muted-foreground" data-api-unique-id='expenseeditview-r3d3511d5add186dc-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Financial Parameters</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8" data-api-unique-id='expenseeditview-r54a5d7be6cc78eb8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-r43d1e05fe321685c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-r75a27dbaa4bf7b39-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Transaction Amount</Label>
                      <Input type="number" step="0.01" min="0" disabled={!isEditable} value={formData.expense_amount} onChange={e => handleFieldChange('expense_amount', parseFloat(e.target.value) || 0)} className="h-10 bg-background border-border px-3 text-sm font-mono focus:ring-1 focus:ring-primary" data-api-unique-id='expenseeditview-r3a0fbe43e3471fb7-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-r7493378832980566-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-r372ee6db42c674e4-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Settlement Method</Label>
                      <Select disabled={!isEditable} value={formData.expense_paymentMethod || ''} onValueChange={val => handleFieldChange('expense_paymentMethod', val ? val as PaymentMethod : null)} data-api-unique-id='expenseeditview-r550a31903469ad46-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                        <SelectTrigger className="h-10 bg-background border-border focus:ring-1 focus:ring-primary" data-api-unique-id='expenseeditview-rd741eedf9fdc8f17-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                          <SelectValue placeholder="Select Method" data-api-unique-id='expenseeditview-r0b9ad61f0951c069-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm border-border" data-api-unique-id='expenseeditview-r4e8f6203596aa2b1-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                          {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-sm rounded-none" data-api-unique-id='expenseeditview-re67073d716b88b88-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' data-api-in-loop='1'>{label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-rec886dc862f5da25-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-r90157b6932b50b39-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Voucher Date</Label>
                      <Input type="date" disabled={!isEditable} value={formData.expense_date} onChange={e => handleFieldChange('expense_date', e.target.value)} className="h-10 bg-background border-border px-3 text-sm focus:ring-1 focus:ring-primary" data-api-unique-id='expenseeditview-ra105c44667709883-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    </div>
                  </CardContent>
                </Card>

                {/* 2.3 Documentation Module */}
                <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='expenseeditview-r7345a3a2516dff83-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <CardHeader className="bg-secondary/20 border-b border-border py-3 px-6" data-api-unique-id='expenseeditview-r4ee9e622ee4e6c89-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r87b6d81cd1e1610e-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <FileText className="h-4 w-4 text-primary" data-api-unique-id='expenseeditview-rf1b00adb749e78f6-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                      <CardTitle className="text-xs font-bold font-header uppercase tracking-widest text-muted-foreground" data-api-unique-id='expenseeditview-raa3668749b2595f6-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Documentation & Audit Notes</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-8" data-api-unique-id='expenseeditview-rf2453521a6d05907-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-rabf4e1929243a56a-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest flex items-center gap-1" data-api-unique-id='expenseeditview-re24b5269a0410a3c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                        Primary Description <span className="text-destructive" data-api-unique-id='expenseeditview-ra8bd7d6a4a341693-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>*</span>
                      </Label>
                      <Textarea disabled={!isEditable} value={formData.expense_description} onChange={e => handleFieldChange('expense_description', e.target.value)} placeholder="Mandatory descriptive analysis of the transaction..." required className="min-h-[120px] bg-background border-border px-3 py-2 text-sm focus:ring-1 focus:ring-primary resize-none leading-relaxed" data-api-unique-id='expenseeditview-r7b01ae0ee774832b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    </div>
                    <div className="space-y-2" data-api-unique-id='expenseeditview-r556b817573524d07-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='expenseeditview-rf484b8ab9dc4aaaf-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Confidential Internal Notes</Label>
                      <Textarea disabled={!isEditable} value={formData.expense_notes || ''} onChange={e => handleFieldChange('expense_notes', e.target.value)} placeholder="Internal audit trail and supplemental notes..." className="min-h-[80px] bg-background border-border px-3 py-2 text-sm focus:ring-1 focus:ring-primary resize-none leading-relaxed" data-api-unique-id='expenseeditview-rd42758f08fa06628-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    </div>
                  </CardContent>
                </Card>

              </fieldset>
            </form>
          </div>

          {/* Right Column: Audit & Metadata */}
          <div className="lg:col-span-4 space-y-6" data-api-unique-id='expenseeditview-r15b2c425007143a8-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
            
            {/* 3.1 Metadata Module */}
            <Card data-controller-name="System Metadata" className="border-border bg-card shadow-sm" data-api-unique-id='expenseeditview-r1513d419ef9f55e5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
              <CardHeader className="py-4 border-b border-border/50" data-api-unique-id='expenseeditview-r7163ae79eadaa7a5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r9e0ae8c32b5953fa-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <Settings2 className="h-4 w-4 text-muted-foreground" data-api-unique-id='expenseeditview-r654db0882c6e2bd0-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                  <CardTitle className="text-xs font-bold font-header uppercase tracking-widest text-muted-foreground" data-api-unique-id='expenseeditview-rdcaca219c78f3f1b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Entity Integrity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-5 space-y-5" data-api-unique-id='expenseeditview-r146d804db89c09b2-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-rb48f2a5afee47f36-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-rafe71c2d758c6c11-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Unique Identifier</span>
                  <span className="text-sm font-mono text-foreground font-semibold bg-secondary/30 px-2 py-1 border border-border/50 rounded-sm inline-block" data-api-unique-id='expenseeditview-rad3a83625c4f2f99-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    {expense.expense_code}
                  </span>
                </div>
                <Separator className="bg-border/30" data-api-unique-id='expenseeditview-rbd6798176898dbca-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-rcdf577fd285c647c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-r3769d5e6ed1fa325-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Origin Source</span>
                  <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r155f034bc7655be5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" data-api-unique-id='expenseeditview-r5f9d127b72cd219d-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    <span className="text-xs text-foreground font-medium" data-api-unique-id='expenseeditview-rb9ec03f2003a6566-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>{EXPENSE_SOURCE_TYPE_LABELS[expense.expense_sourceType]}</span>
                  </div>
                </div>
                
                {(expense.expense_purchaseId || expense.expense_salaryPaymentId) && <>
                    <Separator className="bg-border/30" data-api-unique-id='expenseeditview-r396b3253b0795646-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-r2209e16ea7fa6309-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                      <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-r2f067dd09158f38f-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Reference Link</span>
                      <span className="text-xs font-mono text-primary font-medium flex items-center gap-2 bg-primary/5 p-2 rounded-sm border border-primary/10" data-api-unique-id='expenseeditview-r01e648e3ce2239ce-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                        <Info className="h-3 w-3" data-api-unique-id='expenseeditview-r633fc0095cc1521a-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                        {expense.expense_purchaseId || expense.expense_salaryPaymentId}
                      </span>
                    </div>
                  </>}
              </CardContent>
            </Card>

            {/* 3.2 Audit History Module */}
            <Card data-controller-name="Compliance Audit" className="border-border bg-card shadow-sm" data-api-unique-id='expenseeditview-r32cbcfea8722b4a5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
              <CardHeader className="py-4 border-b border-border/50" data-api-unique-id='expenseeditview-r888328a75f84d149-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <div className="flex items-center gap-2" data-api-unique-id='expenseeditview-r886243cfa60b1ec9-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <History className="h-4 w-4 text-muted-foreground" data-api-unique-id='expenseeditview-rd2d33dee0db5ad66-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                  <CardTitle className="text-xs font-bold font-header uppercase tracking-widest text-muted-foreground" data-api-unique-id='expenseeditview-r171f45f1375ce254-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Compliance Log</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-5 space-y-5" data-api-unique-id='expenseeditview-r3a7c7da03537fae1-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-r1987278790884476-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-r790298af9fc0972b-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Authored By</span>
                  <span className="text-xs text-foreground font-semibold" data-api-unique-id='expenseeditview-r72d40e7cd9a94b09-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>{expense.created_by_name || 'System Principal'}</span>
                </div>
                <Separator className="bg-border/30" data-api-unique-id='expenseeditview-r8c4b849fd17df725-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-r16b22610330ef5b1-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-rdd3106a67b60c155-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>Entry Creation</span>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground" data-api-unique-id='expenseeditview-radae008e5f983c79-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <Calendar className="h-3 w-3" data-api-unique-id='expenseeditview-r61276c05771c0343-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    {new Date(expense.created_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                  </div>
                </div>
                <Separator className="bg-border/30" data-api-unique-id='expenseeditview-r2ae1afc5470619e5-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                <div className="flex flex-col gap-1" data-api-unique-id='expenseeditview-rba2f63cc6d4bc9be-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                  <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-tighter" data-api-unique-id='expenseeditview-rbf6d6b555117b9f0-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>State Persistence</span>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground" data-api-unique-id='expenseeditview-r78ad08423bd47f55-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
                    <History className="h-3 w-3" data-api-unique-id='expenseeditview-r0e771e1cd326e8c6-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView' />
                    {new Date(expense.updated_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>

      {/* 4. Mobile Interaction Bar */}
      <footer data-controller-name="Mobile Navigation" className="lg:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-md p-4 flex gap-3 z-50 shadow-2xl" data-api-unique-id='expenseeditview-r83e2f3edd932f159-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
        <Button variant="outline" onClick={handleCancel} disabled={submitting} className="flex-1 h-10 font-bold text-[10px] uppercase tracking-widest" data-api-unique-id='expenseeditview-r5a492af0a71c12de-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
          Cancel
        </Button>
        {isEditable && <Button onClick={handleSaveChanges} disabled={submitting || !formData.expense_description} className="flex-1 h-10 bg-primary text-primary-foreground font-bold text-[10px] uppercase tracking-widest" data-api-unique-id='expenseeditview-rba42f22fa4b1ff1c-s3870443240' data-api-unique-page-name='src/backend/components/ExpenseEditView'>
            {submitting ? 'Updating...' : 'Save Record'}
          </Button>}
      </footer>
    </div>;
};
export default ExpenseEditView;