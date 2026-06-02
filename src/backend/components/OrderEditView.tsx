'use client';

import React from 'react';
import { ChevronLeft, Save, X, Plus, Trash2, AlertCircle, Info, Calendar, User, CreditCard, FileText, CheckCircle2, ArrowRight, ReceiptText, BadgeCent } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import type { OrderEditState, OrderEditHandlers } from '@/backend/hooks/useOrderEdit';
interface Props {
  state: OrderEditState;
  handlers: OrderEditHandlers;
}
export const OrderEditView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    saving,
    orderData,
    customers,
    products,
    formState,
    isEditable,
    selectedCustomer,
    financialTotals,
    orderStatusLabels,
    paymentStatusLabels
  } = state;
  const {
    handleFormChange,
    handleItemChange,
    handleAddItem,
    handleRemoveItem,
    handleSave,
    handleCancel
  } = handlers;
  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-screen bg-background" data-api-unique-id='ordereditview-r872fe8bfed800b6d-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='ordereditview-rcf99795d9e74bd45-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='ordereditview-r8f9c505c0bcf188b-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
          <div className="absolute inset-0 flex items-center justify-center" data-api-unique-id='ordereditview-r115af6d1b4ebcd76-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" data-api-unique-id='ordereditview-r4fdfb8266d120c03-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
          </div>
        </div>
        <p className="mt-4 text-sm font-header font-semibold text-muted-foreground tracking-widest uppercase animate-pulse" data-api-unique-id='ordereditview-re13fbad516660a0e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          Synchronizing Order Data
        </p>
      </div>;
  }
  if (!orderData || !formState) {
    return <div className="container mx-auto px-8 py-12" data-api-unique-id='ordereditview-rcc149b5d15ef422c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
        <Alert variant="destructive" className="border-destructive/50 bg-destructive/5" data-api-unique-id='ordereditview-r31d0f9c6277283b2-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <AlertCircle className="h-5 w-5" data-api-unique-id='ordereditview-rcc518c25f6465e70-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
          <AlertTitle className="font-header font-bold" data-api-unique-id='ordereditview-r6ad5ec23fe39f1ad-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>System Error</AlertTitle>
          <AlertDescription className="font-body" data-api-unique-id='ordereditview-r71298f8599e80be1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            Critical failure: Order parameters could not be initialized. Please refresh or contact the technical administrator.
          </AlertDescription>
        </Alert>
      </div>;
  }
  return <div className="bg-background min-h-screen font-body text-foreground selection:bg-primary/10 selection:text-primary" data-api-unique-id='ordereditview-re589d98a630488af-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
      {/* 1. Industrial Header & Global Actions */}
      <section data-controller-name="Header Navigation" className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border shadow-sm" data-api-unique-id='ordereditview-r75505ace5c6f293e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
        <div className="container mx-auto px-8 py-3" data-api-unique-id='ordereditview-rbce701dbd1e34ad6-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <div className="flex flex-col gap-3" data-api-unique-id='ordereditview-r1708f1f4664b85dd-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            {/* Breadcrumb - No Hover per spec */}
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='ordereditview-r574f4fa5d5ab5596-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <span data-api-unique-id='ordereditview-rc4faaf8911bde993-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>OMS Central</span>
              <span className="text-border" data-api-unique-id='ordereditview-re5e9d9900d62acc4-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>/</span>
              <span data-api-unique-id='ordereditview-r3b391d9549c21579-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Order Archives</span>
              <span className="text-border" data-api-unique-id='ordereditview-r3b3867d0ee80c9a1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>/</span>
              <span className="text-primary" data-api-unique-id='ordereditview-r010fb4c33ef5b037-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Edit {orderData.order_code}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id='ordereditview-r2bd3c1aa0c340ed7-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <div className="flex items-center gap-5" data-api-unique-id='ordereditview-r8bddcc9192fdabc0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <Button variant="outline" size="icon" onClick={handleCancel} className="h-10 w-10 rounded-md border-border hover:bg-secondary hover:text-secondary-foreground transition-all" data-api-unique-id='ordereditview-red2bfce42c93788f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <ChevronLeft className="h-5 w-5" data-api-unique-id='ordereditview-r21a50d4b9533f7cb-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </Button>
                <div className="flex flex-col" data-api-unique-id='ordereditview-r9e67a5263a9c7c30-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='ordereditview-r7e174bcc9c9dc092-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <h1 className="text-xl font-header font-bold tracking-tight" data-api-unique-id='ordereditview-rfbe0cbf7d8101496-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      Edit Sales Order
                    </h1>
                    <code className="px-2 py-0.5 bg-muted text-primary rounded text-sm font-mono font-bold" data-api-unique-id='ordereditview-rdf0d22854cb1ee05-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {orderData.order_code}
                    </code>
                  </div>
                  <div className="flex gap-2 mt-1" data-api-unique-id='ordereditview-r3a05e749b5170521-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <Badge className="bg-primary text-primary-foreground hover:bg-primary rounded-sm px-1.5 py-0 text-[10px] font-bold uppercase tracking-wider" data-api-unique-id='ordereditview-racc2f862f8c87a27-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {orderStatusLabels[orderData.status]}
                    </Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground bg-transparent rounded-sm px-1.5 py-0 text-[10px] font-bold uppercase tracking-wider" data-api-unique-id='ordereditview-raa76484bb0738c56-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {paymentStatusLabels[orderData.payment_status]}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2" data-api-unique-id='ordereditview-ra7be494eb05ef923-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <Button variant="ghost" onClick={handleCancel} className="h-10 px-4 text-muted-foreground hover:bg-muted hover:text-foreground" data-api-unique-id='ordereditview-rd205d22da2de0ce6-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <X className="mr-2 h-4 w-4" data-api-unique-id='ordereditview-r639d979519998316-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                  Discard Changes
                </Button>
                <Button variant="default" onClick={handleSave} disabled={!isEditable || saving} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-sm" data-api-unique-id='ordereditview-r420513b7cbbcbbc7-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  {saving ? <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" data-api-unique-id='ordereditview-rf1086dfd1c2f8fb3-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' /> : <Save className="mr-2 h-4 w-4" data-api-unique-id='ordereditview-r30bd740f06ecc9f7-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />}
                  Execute Update
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. System Status Banner */}
      {!isEditable && <section data-controller-name="Access Notification" className="w-full bg-accent/20 border-b border-accent/30 py-2.5" data-api-unique-id='ordereditview-rcc60ea30a6b123e0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <div className="container mx-auto px-8" data-api-unique-id='ordereditview-ra8ba0e37a0d77d52-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <div className="flex items-center gap-3 text-accent-foreground" data-api-unique-id='ordereditview-r423bd85eea957396-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <AlertCircle className="h-4 w-4 shrink-0" data-api-unique-id='ordereditview-r10602dcbe3de01af-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
              <p className="text-xs font-semibold uppercase tracking-wide" data-api-unique-id='ordereditview-rf608b5596fb48230-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                Read-Only Restricted: Current status [{orderStatusLabels[orderData.status]}] prevents modification for fiscal compliance.
              </p>
            </div>
          </div>
        </section>}

      <main className="container mx-auto px-8 py-8 flex flex-col gap-6" data-api-unique-id='ordereditview-rff6ba469ee860a8f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
        
        {/* Module A: Context & Customer Data */}
        <section data-controller-name="Transactional Context" data-api-unique-id='ordereditview-rd6306e18e4af0a94-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <Card className="rounded-md border-border overflow-hidden shadow-xs" data-api-unique-id='ordereditview-ra309572fd5ee7473-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <CardHeader className="bg-muted/30 py-3 border-b border-border" data-api-unique-id='ordereditview-ra94cec4634fa07b0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2" data-api-unique-id='ordereditview-r2320c6340567077b-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <Info className="h-4 w-4 text-primary" data-api-unique-id='ordereditview-rb5078f50e5a0cb46-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                Transactional Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" data-api-unique-id='ordereditview-ra224c6dfebd35dc4-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6" data-api-unique-id='ordereditview-r5a98be71f1b34d18-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <div className="flex flex-col gap-2" data-api-unique-id='ordereditview-r6cef90f3e7a7e319-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id='ordereditview-rfa76e6c0a62894e5-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <User className="h-3 w-3" data-api-unique-id='ordereditview-r900c84c83bc0bac1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' /> Designated Customer
                  </label>
                  <Select value={formState.customer_id} onValueChange={val => handleFormChange('customer_id', val)} disabled={!isEditable} data-api-unique-id='ordereditview-re5ffeca24ee448ef-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <SelectTrigger className="h-10 px-3 bg-background border-input focus:ring-1 focus:ring-primary rounded-sm" data-api-unique-id='ordereditview-r63aea8f7c9e66e6f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      <SelectValue placeholder="Identify client..." data-api-unique-id='ordereditview-rf3141325a2743b77-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm border-border" data-api-unique-id='ordereditview-r195da9602b55c84f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {customers.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} className="text-sm rounded-sm" data-api-unique-id='ordereditview-rd051cb13225b7f72-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_code`} data-api-map-var-name='c'>
                          {c.customer_code} | {c.customer_name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-2" data-api-unique-id='ordereditview-r8a6f4c641225873e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id='ordereditview-r5942408fb29e76dd-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <Calendar className="h-3 w-3" data-api-unique-id='ordereditview-r85cf620e67610153-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' /> Booking Date
                  </label>
                  <Input type="date" value={formState.order_date} onChange={e => handleFormChange('order_date', e.target.value)} disabled={!isEditable} className="h-10 px-3 rounded-sm border-input" data-api-unique-id='ordereditview-ra0d9de94e4a3975c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </div>

                <div className="flex flex-col gap-2" data-api-unique-id='ordereditview-rb009195eb93788b6-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id='ordereditview-rb802552f64be20e6-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <Calendar className="h-3 w-3" data-api-unique-id='ordereditview-rc3070a245867487a-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' /> Fulfillment Target
                  </label>
                  <Input type="date" value={formState.delivery_date || ''} onChange={e => handleFormChange('delivery_date', e.target.value)} disabled={!isEditable} className="h-10 px-3 rounded-sm border-input" data-api-unique-id='ordereditview-rc1dce011e18dd321-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </div>

                <div className="flex flex-col gap-2" data-api-unique-id='ordereditview-r76a29ade46b9d0d1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id='ordereditview-r7ea1e0a8a7b0ca57-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <ReceiptText className="h-3 w-3" data-api-unique-id='ordereditview-r2682ea545ed4b9d0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' /> Fiscal Reference (INV#)
                  </label>
                  <Input type="text" placeholder="INV-XXXX-XXXX" value={formState.invoice_number || ''} onChange={e => handleFormChange('invoice_number', e.target.value)} disabled={!isEditable} className="h-10 px-3 rounded-sm border-input font-mono" data-api-unique-id='ordereditview-rd70dc588ecafb400-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </div>
              </div>

              {/* CRM Micro-Insight Panel */}
              <div className="mt-8 p-4 rounded bg-muted/20 border border-border/60 flex flex-wrap items-center justify-between gap-6" data-api-unique-id='ordereditview-r25b0054f41047a50-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <div className="flex items-center gap-6 divide-x divide-border" data-api-unique-id='ordereditview-r9ddca9285f30780a-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <div className="flex flex-col gap-0.5" data-api-unique-id='ordereditview-r9db4311b27e2b473-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='ordereditview-r3aa0693dae03afb3-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Current Balance</span>
                    <span className={`text-sm font-mono font-bold ${selectedCustomer && selectedCustomer.remaining_balance > 0 ? 'text-destructive' : 'text-primary'}`} data-api-unique-id='ordereditview-r507fdc490c21a3b9-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {selectedCustomer?.remaining_balance?.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    }) ?? '0.00'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 pl-6" data-api-unique-id='ordereditview-r7b6fae265460f0bc-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter" data-api-unique-id='ordereditview-rba8d321135cd3c47-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Segment</span>
                    <Badge variant="secondary" className="w-fit h-5 text-[10px] font-bold bg-secondary text-secondary-foreground rounded-full" data-api-unique-id='ordereditview-r90511c656d6ac3ba-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {selectedCustomer?.category ?? 'GENERAL'}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-semibold" data-api-unique-id='ordereditview-rc5246c9219e571b9-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <CheckCircle2 className="h-3 w-3 text-primary" data-api-unique-id='ordereditview-rf8ea7d01ba8c5f3e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                  Account Linked Successfully
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Line Item Matrix */}
        <section data-controller-name="Inventory Allocation Matrix" data-api-unique-id='ordereditview-rf49ee12f82646db4-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          <Card className="rounded-md border-border shadow-xs" data-api-unique-id='ordereditview-ra79306320138dd87-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <CardHeader className="py-4 px-6 border-b border-border flex flex-row items-center justify-between bg-muted/5" data-api-unique-id='ordereditview-rd1fc11d4ed2ddf98-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <div className="flex items-center gap-2" data-api-unique-id='ordereditview-rcc6a0f9e426b3687-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <BadgeCent className="h-5 w-5 text-primary" data-api-unique-id='ordereditview-r1e9e466939bc2043-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-foreground" data-api-unique-id='ordereditview-rc907bb4a0427d086-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  SKU Line Items
                </CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={handleAddItem} disabled={!isEditable} className="h-8 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-bold" data-api-unique-id='ordereditview-r568409926fd13c16-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <Plus className="mr-1.5 h-3 w-3" data-api-unique-id='ordereditview-r3f56f994560aeafa-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                Append SKU
              </Button>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='ordereditview-r0e133d984a402021-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <div className="overflow-x-auto" data-api-unique-id='ordereditview-reab906d1afd53f10-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <Table data-api-unique-id='ordereditview-rd3fefe563d3b47c8-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <TableHeader className="bg-muted/50 border-b border-border" data-api-unique-id='ordereditview-rec603c7ba79fb0c8-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <TableRow className="hover:bg-transparent border-none" data-api-unique-id='ordereditview-r972c97036337c6ad-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      <TableHead className="w-[35%] py-3 text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-r947dc33c3a4817e1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Product Specification</TableHead>
                      <TableHead className="text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-rb251ebc6ed133b60-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Onhand</TableHead>
                      <TableHead className="w-[110px] text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-r0dc116205e503a88-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Qty</TableHead>
                      <TableHead className="w-[140px] text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-rae6b3350d9fa7b6c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Unit Rate</TableHead>
                      <TableHead className="w-[120px] text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-rc290e0c913a6539c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Discount</TableHead>
                      <TableHead className="w-[120px] text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-re511d9b3864c74fb-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Tax</TableHead>
                      <TableHead className="text-right text-[11px] font-bold uppercase text-muted-foreground" data-api-unique-id='ordereditview-r0db58dbe3b86c544-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Net Value</TableHead>
                      <TableHead className="w-[80px] text-center" data-api-unique-id='ordereditview-r4a46f5e13fbd6a05-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='ordereditview-rc670509ab302ee51-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    {formState.items.map((item, index) => {
                    const selectedProduct = products.find(p => p.product_id === item.product_id);
                    const lineTotal = item.quantity * item.unit_price - item.discount_amount + item.tax_amount;
                    return <TableRow key={index} className="border-border hover:bg-muted/10 group transition-colors" data-api-unique-id='ordereditview-r15c694dc9f8c8f54-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                          <TableCell className="py-4" data-api-unique-id='ordereditview-rfad6375e1f80d6c0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Select value={item.product_id} onValueChange={val => handleItemChange(index, 'product_id', val)} disabled={!isEditable} data-api-unique-id='ordereditview-r192a794cc187592f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                              <SelectTrigger className="h-9 px-3 bg-background rounded-sm text-sm border-border group-hover:border-primary/50 transition-colors" data-api-unique-id='ordereditview-r4016df5cde4e3aee-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                                <SelectValue placeholder="Locate product SKU..." data-api-unique-id='ordereditview-r65b5fc5b6a175d21-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                              </SelectTrigger>
                              <SelectContent className="rounded-sm" data-api-unique-id='ordereditview-raf486d1dedd38269-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                                {products.map((p, index1) => <SelectItem key={p.product_id} value={p.product_id} className="text-xs" data-api-unique-id='ordereditview-ra31229599bddb8a3-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' data-api-bind-info={`formState.items-${index}-products-${index1}-product_name`} data-api-map-var-name='p'>
                                    <span className="font-mono font-bold text-primary mr-2" data-api-unique-id='ordereditview-r4bf4a73f9637e23a-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' data-api-bind-info={`formState.items-${index}-products-${index1}-product_code`} data-api-map-var-name='p'>[{p.product_code}]</span>
                                    {p.product_name}
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-right py-4 font-mono text-xs text-muted-foreground" data-api-unique-id='ordereditview-rcc5c7379dadaaaab-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            {selectedProduct ? selectedProduct.stock_quantity.toLocaleString() : '---'}
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='ordereditview-rb9f11be285705724-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Input type="number" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} disabled={!isEditable} className="h-9 px-3 text-right font-mono bg-background border-border" data-api-unique-id='ordereditview-r85bb0173db9b406e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='ordereditview-r86154685b7e848ca-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Input type="number" value={item.unit_price} onChange={e => handleItemChange(index, 'unit_price', e.target.value)} disabled={!isEditable} className="h-9 px-3 text-right font-mono bg-background border-border" data-api-unique-id='ordereditview-r28395b0caacb654d-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='ordereditview-r12a505a7630a3d01-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Input type="number" value={item.discount_amount} onChange={e => handleItemChange(index, 'discount_amount', e.target.value)} disabled={!isEditable} className="h-9 px-3 text-right font-mono bg-background border-border text-destructive" data-api-unique-id='ordereditview-rfd54a6710e54bc64-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='ordereditview-r7b522309e437381e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Input type="number" value={item.tax_amount} onChange={e => handleItemChange(index, 'tax_amount', e.target.value)} disabled={!isEditable} className="h-9 px-3 text-right font-mono bg-background border-border text-primary" data-api-unique-id='ordereditview-r867f1872bf123716-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="text-right py-4 px-4" data-api-unique-id='ordereditview-r089b1c0a9b4506a1-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <span className="text-sm font-mono font-bold" data-api-unique-id='ordereditview-r79efbc80c2a55e41-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                              {lineTotal.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}
                            </span>
                          </TableCell>
                          <TableCell className="text-center py-4" data-api-unique-id='ordereditview-rd33cd929ecff256e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)} disabled={!isEditable} className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-sm" data-api-unique-id='ordereditview-rf6a8a89658455c65-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1'>
                              <Trash2 className="h-4 w-4" data-api-unique-id='ordereditview-r75ea92de92076116-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>;
                  })}
                    {formState.items.length === 0 && <TableRow data-api-unique-id='ordereditview-r41dfb1a5a6aa1753-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                        <TableCell colSpan={8} className="h-32 text-center text-muted-foreground font-header italic bg-muted/5 border-none" data-api-unique-id='ordereditview-rdb7fc9548e3efba8-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                          <div className="flex flex-col items-center gap-2" data-api-unique-id='ordereditview-ra5e3df95a9260c97-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                            <CreditCard className="h-8 w-8 opacity-20" data-api-unique-id='ordereditview-r2c22e3f56521fa67-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                            <p className="text-sm" data-api-unique-id='ordereditview-rb85db0d2fe60d467-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Grid empty. Initialize transaction by appending SKU line items.</p>
                          </div>
                        </TableCell>
                      </TableRow>}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module C: Documentation & Fiscal Settlement */}
        <section data-controller-name="Financial & Documentation" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12" data-api-unique-id='ordereditview-ra5f8d3c43775691d-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
          
          {/* Documentation Block */}
          <div className="lg:col-span-8 flex flex-col gap-6" data-api-unique-id='ordereditview-r42da1fca02c92bd8-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <Card className="rounded-md border-border shadow-xs h-full" data-api-unique-id='ordereditview-rc90ccf7ba301f347-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <CardHeader className="py-4 bg-muted/5 border-b border-border" data-api-unique-id='ordereditview-rfcbe695da9667c4f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2" data-api-unique-id='ordereditview-rfa6097b2595fc732-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <FileText className="h-4 w-4" data-api-unique-id='ordereditview-rc44056a10abfbeeb-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                  Execution Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='ordereditview-r0b0d438523ed572d-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <div className="space-y-2" data-api-unique-id='ordereditview-r5215bd35a153c7f8-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='ordereditview-r13a248e69a72869a-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>External Order Notes</label>
                  <Textarea placeholder="Provide delivery specifics or contract terms for customer view..." value={formState.notes || ''} onChange={e => handleFormChange('notes', e.target.value)} disabled={!isEditable} className="min-h-[140px] rounded-sm bg-background border-input resize-none text-sm" data-api-unique-id='ordereditview-r949b9c7b847f0d37-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </div>
                <div className="space-y-2" data-api-unique-id='ordereditview-r1d15f3faf64b5742-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id='ordereditview-r5e1729b1e5f4cb13-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    Internal System Memo
                    <Badge variant="outline" className="h-4 px-1 text-[9px] font-bold uppercase border-muted text-muted-foreground bg-muted/30" data-api-unique-id='ordereditview-r01e90771d36d7477-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Privileged</Badge>
                  </label>
                  <Textarea placeholder="Confidential operational notes for internal staff only..." value={formState.internal_memo || ''} onChange={e => handleFormChange('internal_memo', e.target.value)} disabled={!isEditable} className="min-h-[140px] rounded-sm bg-muted/10 border-input resize-none text-sm font-mono text-muted-foreground" data-api-unique-id='ordereditview-re088839c64d85f62-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fiscal Summary Card */}
          <div className="lg:col-span-4" data-api-unique-id='ordereditview-r2f6171fe68ee06c0-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
            <Card className="rounded-md border-primary/30 shadow-md bg-card overflow-hidden h-full" data-api-unique-id='ordereditview-r69b3d8c20824e842-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
              <CardHeader className="py-4 bg-primary/5 border-b border-primary/10" data-api-unique-id='ordereditview-r3b360da0410d3a9a-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2" data-api-unique-id='ordereditview-r75dae56bf08926b9-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  Fiscal Settlement
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex flex-col h-[calc(100%-60px)]" data-api-unique-id='ordereditview-re477255acbc21212-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                <div className="space-y-4 flex-1" data-api-unique-id='ordereditview-rdfdd1e06a96e5412-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <div className="flex justify-between items-center" data-api-unique-id='ordereditview-r8f2f2c88e745e12f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id='ordereditview-r9b3111d0a2fd0a4d-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Base Subtotal</span>
                    <span className="font-mono text-sm font-bold" data-api-unique-id='ordereditview-r818e4b8c154ab4db-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>{financialTotals.subtotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}</span>
                  </div>
                  <div className="flex justify-between items-center" data-api-unique-id='ordereditview-r9597695d4d95f60e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id='ordereditview-r5c21c04ad1da12f5-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Aggregate Discount</span>
                    <span className="font-mono text-sm font-bold text-destructive" data-api-unique-id='ordereditview-r500365bba69c9d0f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>-{financialTotals.discount.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}</span>
                  </div>
                  <div className="flex justify-between items-center" data-api-unique-id='ordereditview-r0be31226e74b326e-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id='ordereditview-rb64719449c225610-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>VAT / Tax Total</span>
                    <span className="font-mono text-sm font-bold text-primary" data-api-unique-id='ordereditview-rfbad7ac602b0137c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>{financialTotals.tax.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}</span>
                  </div>
                  
                  <Separator className="bg-border/60" data-api-unique-id='ordereditview-r129ebc238e025a24-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                  
                  <div className="flex justify-between items-end py-2" data-api-unique-id='ordereditview-rd12179cfae4119f5-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <span className="font-header font-extrabold text-sm uppercase tracking-tight" data-api-unique-id='ordereditview-r699b5446f25adfcf-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Net Payable Amount</span>
                    <span className="text-2xl font-mono font-black text-foreground" data-api-unique-id='ordereditview-r32414d3c0186c432-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      {financialTotals.grandTotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-border/60" data-api-unique-id='ordereditview-r9920930280dd2660-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    <div className="flex justify-between items-center" data-api-unique-id='ordereditview-rcaed8ba4c4e78743-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      <span className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id='ordereditview-r69d91f286b447388-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Settled Amount</span>
                      <span className="font-mono text-sm font-bold text-primary/80" data-api-unique-id='ordereditview-r616940f5c1a6c139-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>{financialTotals.paid.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 px-4 rounded-sm bg-destructive/5 border border-destructive/10" data-api-unique-id='ordereditview-r5b1bd05520d345a3-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                      <span className="text-xs font-bold text-destructive uppercase tracking-wide" data-api-unique-id='ordereditview-r2501cf597b307923-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>Arrears Balance</span>
                      <span className="font-mono text-lg font-black text-destructive" data-api-unique-id='ordereditview-re5fad9ea02b492ab-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                        {financialTotals.remaining.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8" data-api-unique-id='ordereditview-rc90784554f4725e4-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                  <Button variant="default" className="w-full h-12 text-sm font-black uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md group" onClick={handleSave} disabled={!isEditable || saving} data-api-unique-id='ordereditview-rdd6292323ed4bee2-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    {saving ? 'Processing Signal...' : 'Authorize Transaction'}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" data-api-unique-id='ordereditview-r10310abddd83f66f-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView' />
                  </Button>
                  <p className="text-[9px] text-center text-muted-foreground/60 mt-4 uppercase font-bold tracking-widest" data-api-unique-id='ordereditview-r291c8873e8ad3f0c-s3261441862' data-api-unique-page-name='src/backend/components/OrderEditView'>
                    System Timestamp: {new Date().toLocaleTimeString()} UTC
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>;
};