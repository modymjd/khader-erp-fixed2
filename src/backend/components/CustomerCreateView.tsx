'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ChevronRight, Save, X, Info, ShieldAlert, UserPlus, MapPin, FileText, Settings2, Wallet } from 'lucide-react';
import type { CustomerCreateState, CustomerCreateHandlers } from '@/backend/hooks/useCustomerCreate';
import type { CustomerStatus } from '@/backend/actions/CustomerCreate';
interface Props {
  state: CustomerCreateState;
  handlers: CustomerCreateHandlers;
}
export const CustomerCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    formFields,
    categories,
    isLoadingCategories,
    isSubmitting,
    STATUS_LABELS
  } = state;
  const {
    handleFieldChange,
    handleCancel,
    handleSubmit
  } = handlers;
  return <form onSubmit={handleSubmit} className="min-h-screen bg-background font-body text-foreground flex flex-col" data-api-unique-id='customercreateview-rc4ce6ed1cb1488fb-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
      {/* 1. Page Header & Action Bar */}
      <section data-controller-name="Customer Creation Toolbar" className="sticky top-0 z-50 w-full border-b bg-card shadow-sm" data-api-unique-id='customercreateview-rd9717db6b839c0ba-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='customercreateview-r1a72ad6c7f31b102-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between" data-api-unique-id='customercreateview-rf4cc39d82007905d-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
            <div className="space-y-1" data-api-unique-id='customercreateview-rc998c99f39da3fed-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
              <nav className="flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]" data-api-unique-id='customercreateview-r97803d1afed646e9-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <span data-api-unique-id='customercreateview-r20e5523ef54e91be-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>Customers</span>
                <ChevronRight className="mx-1.5 h-3 w-3" data-api-unique-id='customercreateview-r635009dceb37a018-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                <span className="text-primary" data-api-unique-id='customercreateview-r9a2f5e85b090c01e-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>Create New Record</span>
              </nav>
              <h1 className="font-header text-2xl font-bold tracking-tight text-foreground" data-api-unique-id='customercreateview-rf3acd29a2da1e162-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                Customer Registration
              </h1>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='customercreateview-r1d0a456068c8ffd8-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
              <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting} className="h-10 px-5 border-border bg-background hover:bg-muted hover:text-foreground transition-all" data-api-unique-id='customercreateview-ra32a8c3e7b6101ac-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <X className="mr-2 h-4 w-4" data-api-unique-id='customercreateview-ra8b8f80c68bbda6f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                Discard
              </Button>
              <Button type="submit" disabled={isSubmitting || isLoadingCategories} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-blue-700 shadow-md transition-all active:scale-[0.98]" data-api-unique-id='customercreateview-r41dd098532c60e39-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                {isSubmitting ? <span className="flex items-center gap-2" data-api-unique-id='customercreateview-r32d2179c1174af09-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" data-api-unique-id='customercreateview-r1e44afc41febe94a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Processing...
                  </span> : <span className="flex items-center gap-2" data-api-unique-id='customercreateview-rfe86a35c85c0c272-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Save className="h-4 w-4" data-api-unique-id='customercreateview-r79fbdefca3ddeb85-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Finalize & Save
                  </span>}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Form Matrix Section */}
      <section data-controller-name="Customer Profile Management" className="w-full flex-grow" data-api-unique-id='customercreateview-r6925a450e95e2407-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='customercreateview-rb9739b2542dc5c7d-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start" data-api-unique-id='customercreateview-r03fd06d1c5d8f4a2-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
            
            {/* Left Column: Core Identity & Logistics (8/12) */}
            <div className="lg:col-span-8 space-y-8" data-api-unique-id='customercreateview-r945fe28a7b742eae-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
              
              {/* Basic Identity Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='customercreateview-r7f714ffd261a46b1-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border bg-secondary/30" data-api-unique-id='customercreateview-r2cdce860c0174710-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <CardTitle className="font-header text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider" data-api-unique-id='customercreateview-re3633d461a2c1571-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <UserPlus className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-r7a66662513f84037-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Identity & Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='customercreateview-r966b7cd5899d5708-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" data-api-unique-id='customercreateview-rd884f05db13d809a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <div className="md:col-span-2 space-y-2" data-api-unique-id='customercreateview-r213d2ca0325ce3d5-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <Label htmlFor="customer-name" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-ree5217dd855b34f4-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        Legal Entity Name <span className="text-destructive" data-api-unique-id='customercreateview-r6b79323c8ee43beb-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>*</span>
                      </Label>
                      <Input id="customer-name" value={formFields.name} onChange={e => handleFieldChange('name', e.target.value)} placeholder="e.g., Global Logistics Corp or John Smith" disabled={isSubmitting} required className="h-10 bg-background border-input focus:ring-2 focus:ring-ring px-4" data-api-unique-id='customercreateview-r70513172cfb25b5f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    </div>

                    <div className="space-y-2" data-api-unique-id='customercreateview-r21d16c4624c9cfc9-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <Label htmlFor="customer-category" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r1e9e2e09f14210bd-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        Classification
                      </Label>
                      <Select value={formFields.category} onValueChange={value => handleFieldChange('category', value)} disabled={isLoadingCategories || isSubmitting} data-api-unique-id='customercreateview-r022958321b118175-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        <SelectTrigger id="customer-category" className="h-10 bg-background border-input px-4" data-api-unique-id='customercreateview-re6d604a01b56126b-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                          <SelectValue placeholder={isLoadingCategories ? 'Syncing...' : 'Select Category'} data-api-unique-id='customercreateview-ra85e233a791c6e95-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border rounded-md" data-api-unique-id='customercreateview-r21c3254451c30335-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                          {categories.length === 0 ? <SelectItem value="_empty" disabled className="rounded-none" data-api-unique-id='customercreateview-rabef7ebe9b343e83-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                              No categories defined
                            </SelectItem> : categories.map((cat, index) => <SelectItem key={cat} value={cat} className="rounded-none" data-api-unique-id='customercreateview-r255879993c7ebf96-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' data-api-in-loop='1' data-api-bind-info={`categories-${index}-$item`} data-api-map-var-name='cat'>
                                {cat}
                              </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2" data-api-unique-id='customercreateview-rb6f2de06c4c861ca-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <Label htmlFor="customer-phone" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r0c5768e1abc02141-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        Primary Contact Number
                      </Label>
                      <Input id="customer-phone" type="tel" value={formFields.phone} onChange={e => handleFieldChange('phone', e.target.value)} placeholder="+XX XXX XXX XXXX" disabled={isSubmitting} className="h-10 bg-background border-input px-4 font-mono text-sm" data-api-unique-id='customercreateview-r37d05de894f99af3-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    </div>

                    <div className="md:col-span-2 space-y-2" data-api-unique-id='customercreateview-r8a5d996db6ad7b5e-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <Label htmlFor="customer-email" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r2d9575702c071aea-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        Billing Email Address
                      </Label>
                      <Input id="customer-email" type="email" value={formFields.email} onChange={e => handleFieldChange('email', e.target.value)} placeholder="finance@organization.com" disabled={isSubmitting} className="h-10 bg-background border-input px-4" data-api-unique-id='customercreateview-r96e2080b026a49ca-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Geographic Data Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='customercreateview-r230399f49dfddac2-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border bg-secondary/30" data-api-unique-id='customercreateview-r3658915691ddb162-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <CardTitle className="font-header text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider" data-api-unique-id='customercreateview-r014bd0fdf739650c-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <MapPin className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-r3f9b5e3a3d125bb1-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Logistics & Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='customercreateview-r8d10ca6268ebab50-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <div className="space-y-2" data-api-unique-id='customercreateview-r6078f2c034003fa1-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Label htmlFor="customer-address" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-rd9d873ff8f747335-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      Physical Deployment / Billing Address
                    </Label>
                    <Textarea id="customer-address" value={formFields.address} onChange={e => handleFieldChange('address', e.target.value)} placeholder="Street No., Industrial Zone, City, Postal Code" disabled={isSubmitting} rows={3} className="bg-background border-input min-h-[100px] resize-none px-4 py-3 text-sm leading-relaxed" data-api-unique-id='customercreateview-ra8465157133ffd0e-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                  </div>
                </CardContent>
              </Card>

              {/* Operational Reference Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='customercreateview-rdf2129cc17693a21-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border bg-secondary/30" data-api-unique-id='customercreateview-rf6b02b441a1a7fa1-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <CardTitle className="font-header text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider" data-api-unique-id='customercreateview-r676dcf23ee0c2301-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <FileText className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-r7e1d7d064a44eb12-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Internal References
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='customercreateview-rd03102894774e75f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <div className="space-y-2" data-api-unique-id='customercreateview-r04ab40775ceffe4e-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Label htmlFor="customer-notes" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r1698b7a5af123a64-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      Staff Operational Notes
                    </Label>
                    <Textarea id="customer-notes" value={formFields.notes} onChange={e => handleFieldChange('notes', e.target.value)} placeholder="Special delivery instructions, credit rating history, or partner tier notes..." disabled={isSubmitting} rows={4} className="bg-background border-input min-h-[120px] resize-none px-4 py-3 text-sm leading-relaxed" data-api-unique-id='customercreateview-r9b96815ab514dea3-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Governance & Ledger (4/12) */}
            <div className="lg:col-span-4 space-y-8" data-api-unique-id='customercreateview-r49ce4c425d4a836d-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
              
              {/* Control Panel Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='customercreateview-rf53e2b391b5069ac-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border bg-secondary/30" data-api-unique-id='customercreateview-rc8be0e42b13464ed-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <CardTitle className="font-header text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider" data-api-unique-id='customercreateview-r23f00af9215b6c90-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Settings2 className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-r01d0798e535f1cae-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Governance
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='customercreateview-rc4c7c58496757a12-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <div className="space-y-2" data-api-unique-id='customercreateview-r169d04679c005659-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Label htmlFor="customer-status" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r4dac8242a5229c9f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      Account Operational Status
                    </Label>
                    <Select value={formFields.status} onValueChange={(value: CustomerStatus) => handleFieldChange('status', value)} disabled={isSubmitting} data-api-unique-id='customercreateview-r079cb6ba0ac7d85d-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <SelectTrigger id="customer-status" className="h-10 bg-background border-input px-4" data-api-unique-id='customercreateview-ra59e7415063e0c4a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        <SelectValue placeholder="Define state" data-api-unique-id='customercreateview-r163da704000f3b9f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border rounded-md" data-api-unique-id='customercreateview-r8903c4848074856a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        <SelectItem value="ACTIVE" className="rounded-none" data-api-unique-id='customercreateview-r5153f9df7dea8064-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>{STATUS_LABELS.ACTIVE}</SelectItem>
                        <SelectItem value="INACTIVE" className="rounded-none" data-api-unique-id='customercreateview-r99a4f1a8e93046f5-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>{STATUS_LABELS.INACTIVE}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Alert className="bg-secondary/50 border-none rounded-sm p-4" data-api-unique-id='customercreateview-reca00fbd6c2a85a8-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Info className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-re7d5606170fc641e-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    <AlertTitle className="text-[10px] font-bold uppercase text-primary tracking-widest mb-1.5" data-api-unique-id='customercreateview-r62566c533273b262-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>Lifecycle Policy</AlertTitle>
                    <AlertDescription className="text-[11px] text-muted-foreground leading-snug" data-api-unique-id='customercreateview-r92ba3710d193b876-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      INACTIVE records are restricted from new transactional workflows but retained for historical auditing and reporting compliance.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Financial Onboarding Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='customercreateview-re0af51b2c395b9d7-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                <CardHeader className="py-4 px-6 border-b border-border bg-secondary/30" data-api-unique-id='customercreateview-rf4d8c384a9cacabd-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <CardTitle className="font-header text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider" data-api-unique-id='customercreateview-r90a428f4a5fa5de4-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Wallet className="h-4 w-4 text-primary" data-api-unique-id='customercreateview-r6337a17db3fe73b7-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    Ledger Initiation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id='customercreateview-r866e59aa1dcd7141-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                  <Alert className="bg-accent/30 border-none rounded-sm p-4" data-api-unique-id='customercreateview-r9e6e332c32a1161f-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <ShieldAlert className="h-4 w-4 text-accent-foreground" data-api-unique-id='customercreateview-r9d132beee411099a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                    <AlertTitle className="text-[10px] font-bold uppercase text-accent-foreground tracking-widest mb-1.5" data-api-unique-id='customercreateview-r2af2fb3fc68efbb8-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>Balance Protocol</AlertTitle>
                    <AlertDescription className="text-[11px] text-muted-foreground leading-snug" data-api-unique-id='customercreateview-rff40eea1710f3883-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      Opening balances affect general ledger equity. Ensure figures align with certified migration documents.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2" data-api-unique-id='customercreateview-r8e0a74db781aa8ef-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                    <Label htmlFor="customer-balance" className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='customercreateview-r56ad1341764cded4-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      Opening Ledger Balance
                    </Label>
                    <div className="relative group" data-api-unique-id='customercreateview-rc5b73d9cba9a3820-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      <Input id="customer-balance" type="number" step="0.01" min="0" value={formFields.openingBalance} onChange={e => handleFieldChange('openingBalance', e.target.value)} placeholder="0.00" disabled={isSubmitting} className="h-12 bg-background border-input px-4 font-mono text-lg font-medium text-foreground focus:ring-primary" data-api-unique-id='customercreateview-r9dcf8dc0b6f97ef8-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView' />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground pointer-events-none uppercase" data-api-unique-id='customercreateview-r766cdba05e3e7d94-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                        USD
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic mt-2" data-api-unique-id='customercreateview-rbc4033b17463091a-s998774090' data-api-unique-page-name='src/backend/components/CustomerCreateView'>
                      * Initial credit or debit obligation established upon master record activation.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </form>;
};