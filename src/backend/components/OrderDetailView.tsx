'use client';

import React from 'react';
import { ChevronRight, Printer, FileText, Edit3, ArrowRightCircle, XCircle, Plus, ExternalLink, User, Clock, Wallet, Calendar, Package, ArrowLeftRight, Info, CheckCircle2, ShieldCheck, History } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { OrderDetailState, OrderDetailHandlers } from '@/backend/hooks/useOrderDetail';
interface Props {
  state: OrderDetailState;
  handlers: OrderDetailHandlers;
}
export const OrderDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    orderData,
    loading,
    error,
    isInvoiceDialogOpen,
    statusConfirmDialog,
    nextLinearStatus,
    canCancel,
    totalQuantity,
    ORDER_STATUS_MAP,
    ORDER_PAYMENT_STATUS_MAP,
    PAYMENT_METHOD_MAP,
    RETURN_TYPE_MAP,
    RETURN_STATUS_MAP,
    STATUS_SEQUENCE
  } = state;
  if (loading) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-4" data-api-unique-id='orderdetailview-r116f82b76823598c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        <div className="relative flex items-center justify-center" data-api-unique-id='orderdetailview-rb68108f253e015ce-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" data-api-unique-id='orderdetailview-r8ab61e1f80ad73c8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
          <div className="absolute h-6 w-6 rounded-full bg-primary/10 animate-pulse" data-api-unique-id='orderdetailview-r167c9ac2b729eafe-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground" data-api-unique-id='orderdetailview-r30b87732e8f784f4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Initializing System Data...</p>
      </div>;
  }
  if (error || !orderData) {
    return <div className="flex h-screen w-full items-center justify-center bg-background px-4" data-api-unique-id='orderdetailview-ra24f6d9c080754e6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        <Card className="w-full max-w-md border-destructive/20 bg-destructive/5 shadow-2xl" data-api-unique-id='orderdetailview-r32c095e7699ac95e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <CardContent className="flex flex-col items-center pt-8 pb-8 text-center" data-api-unique-id='orderdetailview-r86c7f04cf7aefc0d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <div className="mb-4 rounded-full bg-destructive/10 p-3" data-api-unique-id='orderdetailview-r8d34fbd8126ceab2-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <XCircle className="h-8 w-8 text-destructive" data-api-unique-id='orderdetailview-r5246271c07a9c19a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
            </div>
            <h3 className="mb-2 text-lg font-bold text-foreground" data-api-unique-id='orderdetailview-r6a68c9678ba3bc99-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Operational Fault Detected</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed" data-api-unique-id='orderdetailview-r8e25398788401395-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              {error || 'The requested order record could not be retrieved from the primary database.'}
            </p>
            <Button variant="outline" className="w-full border-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={() => window.location.reload()} data-api-unique-id='orderdetailview-r29fb791a425d1c78-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              Retry Connection
            </Button>
          </CardContent>
        </Card>
      </div>;
  }
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED':
      case 'DELIVERED':
      case 'READY':
        return 'bg-emerald-500 text-white';
      case 'PENDING':
        return 'bg-amber-500 text-white';
      case 'DRAFT':
      case 'IN_PRODUCTION':
        return 'bg-blue-500 text-white';
      case 'CANCELLED':
      case 'RETURNED':
        return 'bg-rose-500 text-white';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };
  return <div className="min-h-screen bg-[#f8fafc] font-body text-foreground" data-api-unique-id='orderdetailview-re9ce3d9e9a05ea34-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
      
      {/* 1. Global Command Bar */}
      <section data-controller-name="Global Command Bar" className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md" data-api-unique-id='orderdetailview-rd409bc78d1bcb4c5-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        <div className="container mx-auto px-8 py-3 flex items-center justify-between" data-api-unique-id='orderdetailview-rcf8fcc6ad9d140c6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <div className="flex flex-col gap-0.5" data-api-unique-id='orderdetailview-rf509e2e972b25b57-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <nav className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='orderdetailview-r006a00aa6ca796d9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='orderdetailview-ra077b87717788bdb-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>System</span>
              <ChevronRight className="h-3 w-3 opacity-50" data-api-unique-id='orderdetailview-r88b41244318a7c46-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='orderdetailview-rb3ddae65dca5abd3-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Orders</span>
              <ChevronRight className="h-3 w-3 opacity-50" data-api-unique-id='orderdetailview-r278f4962c88dd769-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              <span className="text-primary font-black" data-api-unique-id='orderdetailview-r8c7c383e0aae499a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Detail Record</span>
            </nav>
            <div className="flex items-center gap-3 mt-0.5" data-api-unique-id='orderdetailview-rc917f65561dde48a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <h1 className="font-header text-xl font-black tracking-tight text-slate-900" data-api-unique-id='orderdetailview-r15e7231cfaffcb6c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.orderCode}</h1>
              <div className="flex items-center gap-1.5" data-api-unique-id='orderdetailview-rb9eeaad62b6ac10f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <Badge className={cn("rounded-sm px-2 py-0 text-[10px] font-bold h-5 shadow-sm border-none", getStatusVariant(orderData.status))} data-api-unique-id='orderdetailview-rabfaa484a0fc3176-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  {ORDER_STATUS_MAP[orderData.status]}
                </Badge>
                <Badge variant="outline" className="rounded-sm px-2 py-0 text-[10px] font-bold h-5 border-slate-200 bg-slate-50 text-slate-600" data-api-unique-id='orderdetailview-rc93f2d301c624070-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  {ORDER_PAYMENT_STATUS_MAP[orderData.paymentStatus]}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2" data-api-unique-id='orderdetailview-r1ac4b2e2ae0f1e0a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <Button variant="outline" size="sm" className="h-9 px-4 border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900" disabled={!['DRAFT', 'PENDING'].includes(orderData.status)} onClick={handlers.handleEditOrder} data-api-unique-id='orderdetailview-rbc040275e1080be9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <Edit3 className="mr-2 h-3.5 w-3.5" data-api-unique-id='orderdetailview-r2676e12b93711f9c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              Modify
            </Button>
            <Button variant="outline" size="sm" className="h-9 px-4 border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900" onClick={handlers.handlePrint} data-api-unique-id='orderdetailview-r8896eebdef612b18-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <Printer className="mr-2 h-3.5 w-3.5" data-api-unique-id='orderdetailview-r3d745025a5c9809b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              Export
            </Button>
            <Button variant="default" size="sm" className="h-9 px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10" onClick={handlers.handlePreviewInvoice} data-api-unique-id='orderdetailview-rd5ff2648ee3141d7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <FileText className="mr-2 h-3.5 w-3.5" data-api-unique-id='orderdetailview-rcec43cb23631ab13-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              {orderData.invoiceSnapshot ? "Preview Invoice" : "Generate Invoice"}
            </Button>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-8 py-6 space-y-6" data-api-unique-id='orderdetailview-rcf78ba0ccbb36f51-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        
        {/* 2. Tactical Summary Section */}
        <section data-controller-name="Tactical Summary" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" data-api-unique-id='orderdetailview-r5b18c8cedf7f824f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <Card className="lg:col-span-5 bg-white border-slate-200 shadow-sm overflow-hidden flex flex-col" data-api-unique-id='orderdetailview-re3e7eb1fb34aefe6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <CardHeader className="bg-slate-50/50 border-b px-6 py-3" data-api-unique-id='orderdetailview-rc48814aac4706f70-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2" data-api-unique-id='orderdetailview-ra24dd913ec85f240-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <User className="h-3.5 w-3.5 text-primary" data-api-unique-id='orderdetailview-r3a5463135b0090c1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                Entity Identification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col justify-center" data-api-unique-id='orderdetailview-r0766c5269c0fae29-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <div className="grid grid-cols-2 gap-y-6 gap-x-8" data-api-unique-id='orderdetailview-reff9c84959fe4c00-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="space-y-1" data-api-unique-id='orderdetailview-r3aec3bac800dceb0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider" data-api-unique-id='orderdetailview-ra144610d6ec77a87-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Account Name</p>
                  <p className="text-sm font-black text-slate-900 truncate line-clamp-1" data-api-unique-id='orderdetailview-r87679b130536d729-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.customer.name}</p>
                  <p className="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded w-fit" data-api-unique-id='orderdetailview-r11f61f07226a883c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.customer.customerCode}</p>
                </div>
                <div className="space-y-1 text-right" data-api-unique-id='orderdetailview-r754794fa34a9d51e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider" data-api-unique-id='orderdetailview-r0b148090ffd27a62-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Operational Status</p>
                  <Badge variant="outline" className="text-[9px] font-black uppercase border-primary/20 bg-primary/5 text-primary" data-api-unique-id='orderdetailview-rc12e70ad7f7d17e8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    {orderData.customer.status}
                  </Badge>
                </div>
                <div className="col-span-2" data-api-unique-id='orderdetailview-rb645bd5632af4d72-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Separator className="bg-slate-100" data-api-unique-id='orderdetailview-r3a57fcdb7ed323d4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                </div>
                <div className="space-y-1" data-api-unique-id='orderdetailview-r23cdb12487c07124-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider" data-api-unique-id='orderdetailview-rad242757c3ce1363-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Chronology</p>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700" data-api-unique-id='orderdetailview-rf9456945e74fae04-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <Calendar className="h-3.5 w-3.5 text-slate-400" data-api-unique-id='orderdetailview-r0705ab7aa39c7d9d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <span data-api-unique-id='orderdetailview-r1ffc48d9f98993e0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Incepted: {orderData.orderDate.split('T')[0]}</span>
                  </div>
                </div>
                <div className="space-y-1 text-right" data-api-unique-id='orderdetailview-r7344029eb628bb39-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider" data-api-unique-id='orderdetailview-r46ddf4c21bfd518a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Target Fulfilment</p>
                  <div className="flex items-center justify-end gap-2 text-xs font-black text-blue-600" data-api-unique-id='orderdetailview-r0cba35a4b4fffe2e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <Clock className="h-3.5 w-3.5" data-api-unique-id='orderdetailview-r16d76680b1a137ad-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <span data-api-unique-id='orderdetailview-r7e0af0ad1bfd3f85-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.deliveryDate ? orderData.deliveryDate.split('T')[0] : 'SCHEDULE PENDING'}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7 bg-white border-slate-200 shadow-sm overflow-hidden flex flex-col" data-api-unique-id='orderdetailview-r7fa62bc327fbcc52-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <CardHeader className="bg-slate-50/50 border-b px-6 py-3" data-api-unique-id='orderdetailview-r7728d6f8831a173c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2" data-api-unique-id='orderdetailview-ra6908b2bc6edb4f0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <ShieldCheck className="h-3.5 w-3.5 text-primary" data-api-unique-id='orderdetailview-r360c18dd12924730-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                Workflow Engine Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col" data-api-unique-id='orderdetailview-r9f043b388069c2b7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <div className="flex-1 flex flex-wrap items-center gap-2 mb-8 content-center" data-api-unique-id='orderdetailview-r5d7e3300809265a4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                {STATUS_SEQUENCE.map((statusStep, index) => {
                const isCurrent = statusStep === orderData.status;
                const isPast = STATUS_SEQUENCE.indexOf(orderData.status) > index;
                return <React.Fragment key={statusStep}>
                      <div className={cn("px-3 py-1.5 rounded text-[9px] font-black uppercase tracking-tight border transition-all duration-300", isCurrent ? "bg-primary border-primary text-white ring-4 ring-primary/10 scale-105" : isPast ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-slate-50 border-slate-100 text-slate-400")} data-api-unique-id='orderdetailview-r1099d33c120ae90f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                        {ORDER_STATUS_MAP[statusStep]}
                      </div>
                      {index < STATUS_SEQUENCE.length - 1 && <ChevronRight className="h-3 w-3 text-slate-300 shrink-0" data-api-unique-id='orderdetailview-r2206caef55d2ea91-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' />}
                    </React.Fragment>;
              })}
                {['CANCELLED', 'RETURNED'].includes(orderData.status) && <>
                    <ChevronRight className="h-3 w-3 text-slate-300 shrink-0" data-api-unique-id='orderdetailview-r93408a451d658ee9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <div className="px-3 py-1.5 rounded text-[9px] font-black uppercase bg-rose-500 border-rose-500 text-white animate-pulse" data-api-unique-id='orderdetailview-rd3b8a5657ef08e1c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      {ORDER_STATUS_MAP[orderData.status]}
                    </div>
                  </>}
              </div>

              <div className="flex items-center gap-3 justify-end pt-4 border-t border-slate-50" data-api-unique-id='orderdetailview-r4f54e5ac2cf14dbb-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                {canCancel && <Button variant="ghost" className="h-10 text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold text-xs" onClick={() => handlers.setStatusConfirmDialog({
                open: true,
                nextStatus: 'CANCELLED'
              })} data-api-unique-id='orderdetailview-r2e9192113bd526bb-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <XCircle className="mr-2 h-4 w-4" data-api-unique-id='orderdetailview-r9f24e44b23a4f9a7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    Terminate Transaction
                  </Button>}
                {nextLinearStatus && <Button className="h-10 bg-emerald-600 text-white hover:bg-emerald-700 px-6 shadow-lg shadow-emerald-100 font-black text-xs uppercase tracking-wider" onClick={() => handlers.setStatusConfirmDialog({
                open: true,
                nextStatus: nextLinearStatus
              })} data-api-unique-id='orderdetailview-r21987823551fd4d1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    Advance to {ORDER_STATUS_MAP[nextLinearStatus]}
                    <ArrowRightCircle className="ml-2 h-4 w-4" data-api-unique-id='orderdetailview-rf0ed094bba916a14-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  </Button>}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Operational Matrix Section */}
        <section data-controller-name="Operational Matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" data-api-unique-id='orderdetailview-r3f1c0e6b34f1be26-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          
          <div className="lg:col-span-8 space-y-6" data-api-unique-id='orderdetailview-rfaeafc78aad34494-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <Card className="bg-white border-slate-200 shadow-sm" data-api-unique-id='orderdetailview-rd5752783b8d278a4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardHeader className="px-6 py-4 border-b flex flex-row items-center justify-between" data-api-unique-id='orderdetailview-r91285d709198367a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <CardTitle className="text-sm font-black uppercase tracking-wider text-slate-700 flex items-center gap-2" data-api-unique-id='orderdetailview-r6d36c054f0ee0378-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Package className="h-4 w-4 text-primary" data-api-unique-id='orderdetailview-r75b5162b42926319-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  Bill of Materials (BOM)
                </CardTitle>
                <div className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono font-bold text-slate-500" data-api-unique-id='orderdetailview-r493f7181f1f03661-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  L_ITEMS: {orderData.items.length.toString().padStart(2, '0')}
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='orderdetailview-r389bec7761799cec-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="overflow-x-auto" data-api-unique-id='orderdetailview-r87a78eaaa9c17f1e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Table data-api-unique-id='orderdetailview-r149d685632d548d6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <TableHeader className="bg-slate-50/50" data-api-unique-id='orderdetailview-ra651e2f51c884b82-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <TableRow className="border-b-slate-200" data-api-unique-id='orderdetailview-r4c15279662d080d0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        <TableHead className="w-[120px] text-[10px] font-black uppercase text-slate-400 py-3 pl-6" data-api-unique-id='orderdetailview-rd664c7b18677e506-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Catalog ID</TableHead>
                        <TableHead className="text-[10px] font-black uppercase text-slate-400" data-api-unique-id='orderdetailview-r51114e9f249eb18d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Specification</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase text-slate-400" data-api-unique-id='orderdetailview-r61bbbc4261e48acd-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Unit Price</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase text-slate-400" data-api-unique-id='orderdetailview-rd4c9c35f3b51d25a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Qty</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase text-slate-400 pr-6" data-api-unique-id='orderdetailview-rb84d47d5f831de75-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Line Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='orderdetailview-r5e918b8417c2cff5-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      {orderData.items.length === 0 ? <TableRow data-api-unique-id='orderdetailview-r160336e03fa3486e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                          <TableCell colSpan={5} className="h-32 text-center text-xs text-slate-400 italic" data-api-unique-id='orderdetailview-ra4233e87065a44b9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                            Empty itemized record set.
                          </TableCell>
                        </TableRow> : orderData.items.map((item, index) => <TableRow key={item.id} className="group hover:bg-slate-50/50 border-b-slate-100 transition-colors" data-api-unique-id='orderdetailview-r458a0d51bcdc1d5a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                            <TableCell className="font-mono text-[11px] font-bold text-slate-500 pl-6" data-api-unique-id='orderdetailview-rb8d2a138f83f23b8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.items-${index}-productCode`} data-api-map-var-name='item'>{item.productCode}</TableCell>
                            <TableCell className="max-w-[240px]" data-api-unique-id='orderdetailview-r414043d851e90c1a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              <div className="text-xs font-bold text-slate-900 truncate line-clamp-1" data-api-unique-id='orderdetailview-r737dafd677a5251f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.items-${index}-productName`} data-api-map-var-name='item'>{item.productName}</div>
                              <div className="text-[9px] text-slate-400 flex gap-2" data-api-unique-id='orderdetailview-r5834a2cc80eb9f94-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                                <span data-api-unique-id='orderdetailview-r31d1658071d0c2d9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>Tax: ${item.taxAmount.toFixed(2)}</span>
                                <span data-api-unique-id='orderdetailview-r85f127c459f3e390-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>Disc: -${item.discountAmount.toFixed(2)}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right font-mono text-[11px] text-slate-600" data-api-unique-id='orderdetailview-rb305141585116424-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              ${item.unitPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                            <TableCell className="text-right font-mono text-[11px] font-black text-primary" data-api-unique-id='orderdetailview-ree8d3b82ee31f648-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              {item.quantity.toLocaleString(undefined, {
                          minimumFractionDigits: 3
                        })}
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs font-black text-slate-900 pr-6" data-api-unique-id='orderdetailview-r56bd4cbdfa34d9a0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              ${item.lineTotal.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                            </TableCell>
                          </TableRow>)}
                    </TableBody>
                    {orderData.items.length > 0 && <TableFooter className="bg-slate-50/30 border-t-2 border-slate-100" data-api-unique-id='orderdetailview-rccf7c3047f300887-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        <TableRow data-api-unique-id='orderdetailview-ra8e17705b7d68384-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                          <TableCell colSpan={3} className="pl-6 text-[10px] font-black uppercase text-slate-400" data-api-unique-id='orderdetailview-r07d5b5a7f4235050-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Cumulative Payload</TableCell>
                          <TableCell className="text-right font-mono font-black text-primary text-xs" data-api-unique-id='orderdetailview-rcaa0da0c215e4557-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                            {totalQuantity.toLocaleString(undefined, {
                          minimumFractionDigits: 3
                        })}
                          </TableCell>
                          <TableCell className="pr-6 text-right font-mono font-black text-slate-900 text-xs" data-api-unique-id='orderdetailview-r27e1551bad1a1f91-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                            ${orderData.totalAmount.toLocaleString(undefined, {
                          minimumFractionDigits: 2
                        })}
                          </TableCell>
                        </TableRow>
                      </TableFooter>}
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='orderdetailview-rf477541bdad39a80-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <Tabs defaultValue="payments" className="w-full" data-api-unique-id='orderdetailview-rbcf0576e2d1f464b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <TabsList className="w-full justify-start h-12 bg-slate-50/50 rounded-none border-b border-slate-200 px-6 gap-6" data-api-unique-id='orderdetailview-reb600fed1f25ff59-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <TabsTrigger value="payments" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 text-[10px] font-black uppercase tracking-widest px-0" data-api-unique-id='orderdetailview-r929fd0e6e9357110-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    Payment Ledger
                  </TabsTrigger>
                  <TabsTrigger value="returns" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 text-[10px] font-black uppercase tracking-widest px-0" data-api-unique-id='orderdetailview-rcfc50db7a43ca238-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    Logistics Returns
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="payments" className="m-0" data-api-unique-id='orderdetailview-r3024ffe4895aca84-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="px-6 py-4 flex justify-between items-center bg-slate-50/20 border-b border-slate-100" data-api-unique-id='orderdetailview-rbe771d3f7d6c9b03-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span className="text-[10px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-r536d5844a0331a1d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Transaction History</span>
                    <Button size="sm" variant="outline" className="h-8 border-primary/20 bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all text-[10px] font-black" disabled={orderData.remainingAmount <= 0} onClick={handlers.handleRegisterPayment} data-api-unique-id='orderdetailview-r334fa759d5c9123d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <Plus className="mr-1.5 h-3 w-3" data-api-unique-id='orderdetailview-r1ae1730ed2b55e7f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                      Register Movement
                    </Button>
                  </div>
                  <div className="overflow-x-auto" data-api-unique-id='orderdetailview-r94ff03a662786892-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <Table data-api-unique-id='orderdetailview-r1fdd065528c9b563-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <TableHeader className="bg-slate-50/30" data-api-unique-id='orderdetailview-r0b77dda45a89cc0b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        <TableRow data-api-unique-id='orderdetailview-r97996c26beeaa13d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                          <TableHead className="pl-6 text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-r76b7f027fe31ed2f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Ref ID</TableHead>
                          <TableHead className="text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-rf0281333f409dd51-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Timestamp</TableHead>
                          <TableHead className="text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-r1aa87df952459520-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Instrument</TableHead>
                          <TableHead className="text-right text-[9px] font-black uppercase pr-6" data-api-unique-id='orderdetailview-r8808a9e7da9b4df4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Quantum</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='orderdetailview-r16df35ff5fe621ca-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        {orderData.payments.length === 0 ? <TableRow data-api-unique-id='orderdetailview-re128c669d7b5d880-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'><TableCell colSpan={4} className="h-16 text-center text-[11px] text-slate-400" data-api-unique-id='orderdetailview-r1e27bd346c243276-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>No capital movements recorded.</TableCell></TableRow> : orderData.payments.map((p, index) => <TableRow key={p.id} className="text-[11px] border-b-slate-50" data-api-unique-id='orderdetailview-r9768b7d440c12a17-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              <TableCell className="pl-6 font-mono font-bold text-slate-500" data-api-unique-id='orderdetailview-rbc46d99ddb18ba5c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.payments-${index}-paymentCode`} data-api-map-var-name='p'>{p.paymentCode}</TableCell>
                              <TableCell data-api-unique-id='orderdetailview-ref365e27afff5485-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>{p.paymentDate.split('T')[0]}</TableCell>
                              <TableCell data-api-unique-id='orderdetailview-rec01f6f56d81471a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                                <Badge variant="outline" className="text-[8px] font-black border-slate-200 bg-slate-50" data-api-unique-id='orderdetailview-r760ffd63bc05b281-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                                  {PAYMENT_METHOD_MAP[p.paymentMethod]}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right font-mono font-black text-emerald-600 pr-6" data-api-unique-id='orderdetailview-re72d06b580a2c6c0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>${p.allocatedAmount.toFixed(2)}</TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="returns" className="m-0" data-api-unique-id='orderdetailview-r8900886f0cfcabf0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="px-6 py-4 flex justify-between items-center bg-slate-50/20 border-b border-slate-100" data-api-unique-id='orderdetailview-r48ce7a2bff4f513a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span className="text-[10px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-r882a0a5907ca1cb1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Return Authorizations</span>
                    <Button size="sm" variant="outline" className="h-8 border-slate-200 text-slate-600 hover:bg-slate-50 text-[10px] font-black" disabled={!['DELIVERED', 'COMPLETED', 'RETURNED'].includes(orderData.status)} onClick={handlers.handleInitiateReturn} data-api-unique-id='orderdetailview-r41365e8d1fd5533b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <ArrowLeftRight className="mr-1.5 h-3 w-3" data-api-unique-id='orderdetailview-r7c4f30e09022d0a4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                      Request RMA
                    </Button>
                  </div>
                  <div className="overflow-x-auto" data-api-unique-id='orderdetailview-r97e407bdd1417bf4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <Table data-api-unique-id='orderdetailview-rbea02cfd2c0ddd3e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <TableHeader className="bg-slate-50/30" data-api-unique-id='orderdetailview-re72b56839657bd8f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        <TableRow data-api-unique-id='orderdetailview-r53e268c2690001ae-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                          <TableHead className="pl-6 text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-r871be6957b62b8c8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>RMA #</TableHead>
                          <TableHead className="text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-rf9b6588a423bec64-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Type</TableHead>
                          <TableHead className="text-right text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-rc46611e17196861a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Impact</TableHead>
                          <TableHead className="text-right text-[9px] font-black uppercase pr-6" data-api-unique-id='orderdetailview-r067ae6238239a582-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='orderdetailview-r114d205eb9b752bf-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        {orderData.returns.length === 0 ? <TableRow data-api-unique-id='orderdetailview-r801b4e10ca6c7cdd-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'><TableCell colSpan={4} className="h-16 text-center text-[11px] text-slate-400" data-api-unique-id='orderdetailview-r4785da6b98df6b9f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>No return activity detected.</TableCell></TableRow> : orderData.returns.map((r, index) => <TableRow key={r.id} className="text-[11px] border-b-slate-50 group" data-api-unique-id='orderdetailview-r1ebabf8796e9e8b0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                              <TableCell className="pl-6 font-mono font-bold text-slate-500" data-api-unique-id='orderdetailview-re85e3f54f6e81c36-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.returns-${index}-returnCode`} data-api-map-var-name='r'>{r.returnCode}</TableCell>
                              <TableCell data-api-unique-id='orderdetailview-r75aae8bd8001d5ea-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>{RETURN_TYPE_MAP[r.type]}</TableCell>
                              <TableCell className="text-right font-mono font-black text-rose-600" data-api-unique-id='orderdetailview-r09f59fdefd9d0e3c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>-${r.financialImpact.toFixed(2)}</TableCell>
                              <TableCell className="text-right pr-6" data-api-unique-id='orderdetailview-r1b40c61c37532107-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                                <Badge className={cn("text-[8px] font-black", r.status === 'PROCESSED' ? 'bg-emerald-500' : 'bg-slate-400')} data-api-unique-id='orderdetailview-r984266ae3d186122-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                                  {RETURN_STATUS_MAP[r.status]}
                                </Badge>
                              </TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6" data-api-unique-id='orderdetailview-r646156794d851338-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <Card className="bg-white border-slate-200 shadow-lg border-t-4 border-t-primary overflow-hidden" data-api-unique-id='orderdetailview-rc234bf3b0dc2dee8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardHeader className="px-6 py-4 bg-slate-50/50 border-b" data-api-unique-id='orderdetailview-r2c29a9c7edeb8922-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <CardTitle className="text-[11px] font-black uppercase tracking-widest text-slate-700 flex items-center gap-2" data-api-unique-id='orderdetailview-rac8e0678bc9e9755-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Wallet className="h-4 w-4 text-primary" data-api-unique-id='orderdetailview-r323b86318f50d982-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  Settlement Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5" data-api-unique-id='orderdetailview-r01752d7cc46f0c13-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="space-y-3" data-api-unique-id='orderdetailview-r14e4f0327e979d99-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="flex justify-between text-[11px] font-bold text-slate-400" data-api-unique-id='orderdetailview-rc2cbf71bc764f39c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span data-api-unique-id='orderdetailview-r94f5c7cfeb6ba122-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>NET SUB-TOTAL</span>
                    <span className="font-mono text-slate-700" data-api-unique-id='orderdetailview-r2dde281e2dfb6587-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.subtotalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-rose-500" data-api-unique-id='orderdetailview-rba8155b81f69fb3e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span data-api-unique-id='orderdetailview-rc9fdd032836805a6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>AGGREGATE DISCOUNT</span>
                    <span className="font-mono" data-api-unique-id='orderdetailview-r9b45130698e2648d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>-${orderData.discountAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-400" data-api-unique-id='orderdetailview-r3765bae2cb13579c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span data-api-unique-id='orderdetailview-r6d347ca45678f18e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>APPLIED TAXATION</span>
                    <span className="font-mono text-slate-700" data-api-unique-id='orderdetailview-rc5fb677acd7e618f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.taxAmount.toFixed(2)}</span>
                  </div>
                  <Separator className="bg-slate-100" data-api-unique-id='orderdetailview-r9e16cae3fce8dbab-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  <div className="flex justify-between items-end pt-1" data-api-unique-id='orderdetailview-r5b36561c04ac73c9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span className="text-[10px] font-black uppercase text-slate-900" data-api-unique-id='orderdetailview-rcfca8961b228d9fc-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Total Liability</span>
                    <span className="text-2xl font-black font-header text-slate-900 leading-none" data-api-unique-id='orderdetailview-r2e72b04873a22d83-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      ${orderData.totalAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 space-y-3" data-api-unique-id='orderdetailview-reb0b9d9d824fa005-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-tighter" data-api-unique-id='orderdetailview-r3f766cd4bd6a634e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span data-api-unique-id='orderdetailview-r3312004042112b07-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Liquidated Amount</span>
                    <span className="text-emerald-600 font-mono text-xs" data-api-unique-id='orderdetailview-r0edd5ab5cf6e738d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.paidAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center" data-api-unique-id='orderdetailview-rde5f37a8c70c8e21-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <span className="text-[11px] font-black text-slate-900 uppercase" data-api-unique-id='orderdetailview-r25fffa500336d3b1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Net Balance</span>
                    <span className={cn("text-xl font-mono font-black", orderData.remainingAmount > 0 ? "text-amber-500" : "text-emerald-600")} data-api-unique-id='orderdetailview-r86c15175354d16d3-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      ${orderData.remainingAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </span>
                  </div>
                  {orderData.remainingAmount > 0 && <Button className="w-full h-11 bg-primary text-white hover:bg-primary/90 font-black text-[10px] uppercase tracking-[0.15em] shadow-xl shadow-primary/20 mt-2" onClick={handlers.handleRegisterPayment} data-api-unique-id='orderdetailview-r3637122c20c1f567-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      Settle Balance
                    </Button>}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-slate-200 shadow-sm" data-api-unique-id='orderdetailview-rc2f093794a50e90f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardHeader className="px-6 py-3 bg-slate-50/50 border-b" data-api-unique-id='orderdetailview-r7bfa23ff20ba7284-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <CardTitle className="text-[10px] font-black uppercase text-slate-500 flex items-center gap-2" data-api-unique-id='orderdetailview-r4992c0657ff601de-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Info className="h-3.5 w-3.5 text-blue-400" data-api-unique-id='orderdetailview-rdad20b1590a656dd-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  Internal Documentation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5" data-api-unique-id='orderdetailview-r8e5b0c8bab4079b8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <p className="text-[11px] leading-relaxed text-slate-500 italic" data-api-unique-id='orderdetailview-r2522f987ee301424-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  {orderData.notes || 'No operational annotations provided for this sequence.'}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-100/50 border-slate-200 shadow-sm border-dashed" data-api-unique-id='orderdetailview-r0241372ac759aa07-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <CardContent className="p-5 space-y-4" data-api-unique-id='orderdetailview-r2cebb8472e8ff09a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="flex items-center gap-3" data-api-unique-id='orderdetailview-rc4bbaee07ff3b4c6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm" data-api-unique-id='orderdetailview-r9f86e6a8b62a3ee4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <User className="h-4 w-4 text-slate-400" data-api-unique-id='orderdetailview-r69f312fb211b4329-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                  </div>
                  <div data-api-unique-id='orderdetailview-r356e71bb2283bc28-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <p className="text-[9px] font-black text-slate-400 uppercase" data-api-unique-id='orderdetailview-r63ddf97806b65bf1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>System Originator</p>
                    <p className="text-[11px] font-bold text-slate-700" data-api-unique-id='orderdetailview-r56dae9c03b554197-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.audit.createdByName || 'Core Engine'}</p>
                  </div>
                </div>
                <div className="space-y-1.5 pt-1 border-t border-slate-200" data-api-unique-id='orderdetailview-rf4ef5def8de6bf9f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-r256129a75615007f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <History className="h-3 w-3" data-api-unique-id='orderdetailview-r443f0835943699b8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <span data-api-unique-id='orderdetailview-r956606e836672627-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Incept: {new Date(orderData.audit.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-r3475ae8eb8e51631-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <Clock className="h-3 w-3" data-api-unique-id='orderdetailview-r5773172cbad93dac-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <span data-api-unique-id='orderdetailview-r2d8c3f5c2ce5858c-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Revised: {new Date(orderData.audit.updatedAt).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Dialog: Status Confirmation */}
      <Dialog open={statusConfirmDialog.open} onOpenChange={open => !open && handlers.setStatusConfirmDialog({
      open: false,
      nextStatus: null
    })} data-api-unique-id='orderdetailview-r488efa7c2fe7a697-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        <DialogContent className="max-w-md border-slate-200 bg-white shadow-2xl p-0 overflow-hidden" data-api-unique-id='orderdetailview-r7152990cf60a6e03-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <div className="p-6 bg-slate-50 border-b" data-api-unique-id='orderdetailview-rc141bfed2f8d1e4b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <DialogTitle className="flex items-center gap-3 text-slate-900 font-black text-base uppercase tracking-tight" data-api-unique-id='orderdetailview-r2a8da287377df941-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <ShieldCheck className="h-6 w-6 text-primary" data-api-unique-id='orderdetailview-rb97626072abc6a6a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              State Authorization
            </DialogTitle>
            <DialogDescription className="mt-2 text-xs font-semibold text-slate-500 leading-relaxed" data-api-unique-id='orderdetailview-r375671f6317342b8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              System request to transition record <span className="text-slate-900 font-black" data-api-unique-id='orderdetailview-r319601b4ef45c6d8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.orderCode}</span> to terminal/active state:
              <Badge className="ml-2 bg-primary text-white font-black text-[10px]" data-api-unique-id='orderdetailview-r24bb559c0bbb1d7b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                {statusConfirmDialog.nextStatus ? ORDER_STATUS_MAP[statusConfirmDialog.nextStatus] : ''}
              </Badge>
            </DialogDescription>
          </div>
          <div className="px-6 py-4" data-api-unique-id='orderdetailview-r799e7fb912f46809-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <div className="rounded-md bg-amber-50 border border-amber-100 p-3 flex gap-3" data-api-unique-id='orderdetailview-r252c179390ea6074-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <Info className="h-4 w-4 text-amber-500 shrink-0" data-api-unique-id='orderdetailview-r74e9de772c4796ff-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              <p className="text-[10px] text-amber-700 font-bold leading-normal" data-api-unique-id='orderdetailview-r6a3c0c9bd0262404-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                Transitioning to this state may trigger automatic notifications and inventory lock-downs. This action is permanently logged.
              </p>
            </div>
          </div>
          <DialogFooter className="px-6 py-4 bg-slate-50 border-t flex gap-2" data-api-unique-id='orderdetailview-r6c4ce2179ca71962-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <Button variant="outline" className="h-10 text-[10px] font-black uppercase border-slate-200 bg-white" onClick={() => handlers.setStatusConfirmDialog({
            open: false,
            nextStatus: null
          })} data-api-unique-id='orderdetailview-rf7ef555d5a5152e9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              Abort
            </Button>
            <Button variant="default" className="h-10 text-[10px] font-black uppercase bg-primary hover:bg-primary/90 px-6" onClick={handlers.handleAdvanceStatus} data-api-unique-id='orderdetailview-r7608bbf5187af4be-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              Confirm Transition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: Invoice Preview */}
      <Dialog open={isInvoiceDialogOpen} onOpenChange={handlers.setIsInvoiceDialogOpen} data-api-unique-id='orderdetailview-r2b0d8b2b423435f1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
        <DialogContent className="max-w-4xl h-[85vh] p-0 flex flex-col bg-white border-slate-200 shadow-2xl overflow-hidden" data-api-unique-id='orderdetailview-rf740ada68c207133-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
          <DialogHeader className="p-6 bg-slate-900 text-white shrink-0" data-api-unique-id='orderdetailview-r82b93ee465b7f198-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <div className="flex items-center justify-between" data-api-unique-id='orderdetailview-r301b9ae237016db7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <div className="flex items-center gap-3" data-api-unique-id='orderdetailview-r5a1c2ed82ea3f0ff-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <FileText className="h-6 w-6 text-blue-400" data-api-unique-id='orderdetailview-r9fd9f2bd0bf0b0d3-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                <DialogTitle className="text-lg font-black uppercase tracking-[0.15em]" data-api-unique-id='orderdetailview-r82d35f8043447efc-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Commercial Invoice</DialogTitle>
              </div>
              <Badge variant="outline" className="border-slate-700 text-slate-400 font-mono text-[10px] px-3" data-api-unique-id='orderdetailview-rdb114c303b3d0915-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.orderCode}</Badge>
            </div>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto p-12 bg-white" data-api-unique-id='orderdetailview-ra677b4321adba315-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            {orderData.invoiceSnapshot ? <div className="space-y-12 max-w-3xl mx-auto" data-api-unique-id='orderdetailview-r71fa4d583da1bd3b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="grid grid-cols-2 gap-12 border-b border-slate-100 pb-12" data-api-unique-id='orderdetailview-r773747cbafe3cca6-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="space-y-4" data-api-unique-id='orderdetailview-ref09c6e049eec348-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-primary" data-api-unique-id='orderdetailview-r9dab805ad92d211e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Billing Destination</h3>
                    <div className="space-y-1" data-api-unique-id='orderdetailview-red9b74843ff5ad9f-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <p className="text-xl font-black text-slate-900" data-api-unique-id='orderdetailview-r5a039a1b3877f9af-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.invoiceSnapshot.customer.name}</p>
                      {orderData.invoiceSnapshot.customer.phone && <p className="text-xs text-slate-500 font-bold" data-api-unique-id='orderdetailview-raa422b54747db3a9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>T: {orderData.invoiceSnapshot.customer.phone}</p>}
                      {orderData.invoiceSnapshot.customer.address && <p className="text-xs text-slate-400 leading-relaxed font-semibold whitespace-pre-line" data-api-unique-id='orderdetailview-r307babc996accc43-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.invoiceSnapshot.customer.address}</p>}
                    </div>
                  </div>
                  <div className="text-right space-y-4" data-api-unique-id='orderdetailview-rb6b28eeaee399673-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400" data-api-unique-id='orderdetailview-r87121f7e91ad558b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Issuer Metadata</h3>
                    <div className="space-y-1" data-api-unique-id='orderdetailview-r65250cbdc77731be-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <p className="text-sm font-black text-slate-900 uppercase" data-api-unique-id='orderdetailview-r93a8cdb5bc0d9239-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Industrial Logistics Hub</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter" data-api-unique-id='orderdetailview-rd4f6ab33387d32f1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Generated: {new Date().toLocaleDateString()}</p>
                      <p className="text-[10px] font-mono text-primary font-bold" data-api-unique-id='orderdetailview-r34f5c7b3e0e7174e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>INV-ID: {orderData.invoiceNumber || 'AUTO_GEN'}</p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-100 rounded shadow-sm overflow-hidden" data-api-unique-id='orderdetailview-r29750b370689199b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Table data-api-unique-id='orderdetailview-r1026ce178c50167d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <TableHeader className="bg-slate-50/50" data-api-unique-id='orderdetailview-r525ba482d2d0fb2d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <TableRow className="border-b-slate-100" data-api-unique-id='orderdetailview-r957f8bf1e71fcf42-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                        <TableHead className="text-[9px] font-black uppercase py-4 pl-6" data-api-unique-id='orderdetailview-ree503557c71e24aa-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Service / Product</TableHead>
                        <TableHead className="text-right text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-r573d438e62482568-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Quantity</TableHead>
                        <TableHead className="text-right text-[9px] font-black uppercase" data-api-unique-id='orderdetailview-r9b32968ab599254b-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Rate</TableHead>
                        <TableHead className="text-right text-[9px] font-black uppercase pr-6" data-api-unique-id='orderdetailview-r3fedc93d0999baa3-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='orderdetailview-re0e54596ed96fc23-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      {orderData.invoiceSnapshot.items.map((it, index) => <TableRow key={index} className="border-b-slate-50" data-api-unique-id='orderdetailview-rba8a575786be81e4-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>
                          <TableCell className="text-xs font-black text-slate-800 py-4 pl-6" data-api-unique-id='orderdetailview-r43da99d0bd467ac7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.invoiceSnapshot.items-${index}-productName`} data-api-map-var-name='it'>{it.productName}</TableCell>
                          <TableCell className="text-right font-mono text-[11px] text-slate-500" data-api-unique-id='orderdetailview-r8528b276cc3f755d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1' data-api-bind-info={`orderData.invoiceSnapshot.items-${index}-quantity`} data-api-map-var-name='it'>{it.quantity}</TableCell>
                          <TableCell className="text-right font-mono text-[11px] text-slate-500" data-api-unique-id='orderdetailview-r8e4e7709d5af1d39-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>${it.unitPrice.toFixed(2)}</TableCell>
                          <TableCell className="text-right font-mono text-xs font-black text-slate-900 pr-6" data-api-unique-id='orderdetailview-r4b3b7df2d415bef7-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' data-api-in-loop='1'>${it.lineTotal.toFixed(2)}</TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-end pt-6" data-api-unique-id='orderdetailview-r50dc94860871bc73-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <div className="w-72 space-y-3 bg-slate-50/50 p-6 rounded-lg border border-slate-100" data-api-unique-id='orderdetailview-ra14c5d39fadcf4a2-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-r4dbdf731a81f53db-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <span data-api-unique-id='orderdetailview-rdb37fe26414dbd0d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Subtotal</span>
                      <span className="text-slate-700" data-api-unique-id='orderdetailview-r8d593e68a4702405-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.invoiceSnapshot.totals.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-rose-500 uppercase" data-api-unique-id='orderdetailview-r223bc878b56bd6b8-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <span data-api-unique-id='orderdetailview-rfd859da189912588-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Adjustment</span>
                      <span data-api-unique-id='orderdetailview-rb06b3b56d9f13bb1-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>-${orderData.invoiceSnapshot.totals.discount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase" data-api-unique-id='orderdetailview-rdcb3f525faffb589-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <span data-api-unique-id='orderdetailview-r39240b5cd5f25558-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Value Tax</span>
                      <span className="text-slate-700" data-api-unique-id='orderdetailview-rab59fbfeec33b80d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.invoiceSnapshot.totals.tax.toFixed(2)}</span>
                    </div>
                    <Separator className="bg-slate-200" data-api-unique-id='orderdetailview-ra8608c8ae09e60af-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                    <div className="flex justify-between items-end" data-api-unique-id='orderdetailview-r665aa4a46d5271a9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                      <span className="text-[11px] font-black uppercase text-slate-900" data-api-unique-id='orderdetailview-r5bc4ba7b88e5dd25-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Grand Total</span>
                      <span className="text-xl font-black text-primary leading-none" data-api-unique-id='orderdetailview-rce123e1c3426dd08-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>${orderData.invoiceSnapshot.totals.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {orderData.invoiceSnapshot.notes && <div className="p-6 bg-blue-50/50 border-l-4 border-blue-400 rounded-r shadow-sm" data-api-unique-id='orderdetailview-r697ee6dc46c793cd-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                    <h4 className="text-[9px] font-black uppercase text-blue-600 mb-2" data-api-unique-id='orderdetailview-r51b903b357c53d5e-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Notice & Declarations</h4>
                    <p className="text-[11px] font-semibold text-blue-800 italic leading-relaxed" data-api-unique-id='orderdetailview-r544eff269be629a0-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>{orderData.invoiceSnapshot.notes}</p>
                  </div>}
              </div> : <div className="flex flex-col items-center justify-center py-24 text-center" data-api-unique-id='orderdetailview-r34b835721c03d4a9-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                <div className="mb-4 rounded-full bg-slate-50 p-4 border-2 border-dashed border-slate-200" data-api-unique-id='orderdetailview-r985e79cef8ab830a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
                  <Info className="h-8 w-8 text-slate-300" data-api-unique-id='orderdetailview-rc3b01db004f1f353-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
                </div>
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest" data-api-unique-id='orderdetailview-r54c32da2ab8c7195-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>Snapshot Corrupted or Invalid</p>
              </div>}
          </div>
          
          <DialogFooter className="p-6 bg-slate-50 border-t shrink-0 flex gap-3" data-api-unique-id='orderdetailview-r86c097a07a3c117d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
            <Button variant="ghost" className="h-11 px-8 text-[10px] font-black uppercase text-slate-500" onClick={() => handlers.setIsInvoiceDialogOpen(false)} data-api-unique-id='orderdetailview-r8171cd28f280d084-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              Discard Preview
            </Button>
            <Button variant="outline" className="h-11 px-8 text-[10px] font-black uppercase border-primary text-primary hover:bg-primary/5" onClick={handlers.handlePrint} data-api-unique-id='orderdetailview-re2b9562d58d07b9a-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              <Printer className="mr-2 h-4 w-4" data-api-unique-id='orderdetailview-rae2b11cedd21820d-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView' />
              Direct Print
            </Button>
            <Button className="h-11 px-10 text-[10px] font-black uppercase bg-slate-900 text-white hover:bg-black shadow-xl" data-api-unique-id='orderdetailview-r632261882b852612-s1746345527' data-api-unique-page-name='src/backend/components/OrderDetailView'>
              Authorize & Finalize
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};