'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MaterialPurchaseDetail } from '@/backend/route-params';
import type { SupplierDetailState, SupplierDetailHandlers } from '@/backend/hooks/useSupplierDetail';
import { toast } from "sonner";
import { ChevronRight, Mail, Phone, MapPin, CreditCard, Calendar, Clock, TrendingUp, Package, RotateCcw, ShieldCheck, Edit2, PlusCircle, Download, AlertCircle, Building2, ExternalLink, History } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
interface Props {
  state: SupplierDetailState;
  handlers: SupplierDetailHandlers;
}
export const SupplierDetailView = ({
  state,
  handlers
}: Props) => {
  const router = useRouter();
  if (!state.supplierId) {
    return <div className="flex h-[60vh] items-center justify-center bg-background" data-api-unique-id='supplierdetailview-rb4f0e6960116d9be-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="text-center space-y-4" data-api-unique-id='supplierdetailview-r122c5b7e90c4cdb3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <AlertCircle className="mx-auto h-12 w-12 text-destructive" data-api-unique-id='supplierdetailview-r2aa000ca578ad1b4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
          <p className="text-muted-foreground font-body" data-api-unique-id='supplierdetailview-r21c27761bff2f27d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Missing Supplier ID. Please navigate from the Supplier List.</p>
        </div>
      </div>;
  }
  if (state.loadingDetail) {
    return <div className="flex h-screen items-center justify-center bg-background" data-api-unique-id='supplierdetailview-r78b8b943878f683a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="space-y-4 text-center" data-api-unique-id='supplierdetailview-reaf0353ee1854309-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" data-api-unique-id='supplierdetailview-r411f8c68b2356f4c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
          <p className="text-muted-foreground font-body font-medium tracking-tight" data-api-unique-id='supplierdetailview-rf5319ac54bff4420-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Loading supplier dossier...</p>
        </div>
      </div>;
  }
  if (!state.detail) {
    return <div className="flex h-[60vh] items-center justify-center bg-background" data-api-unique-id='supplierdetailview-r295395cd1c03cb3a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <p className="text-muted-foreground font-body" data-api-unique-id='supplierdetailview-r5a40676c0a597fc1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Supplier data record not found.</p>
      </div>;
  }
  const {
    detail
  } = state;
  return <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/20" data-api-unique-id='supplierdetailview-ra9825fb482dd632f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
      {/* 1. Industrial Header Module */}
      <section className="border-b border-border bg-card" data-controller-name="Supplier Command Header" data-api-unique-id='supplierdetailview-rdef583b013b86af3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='supplierdetailview-r26fca67ea73c7422-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='supplierdetailview-r2abcbb03af56839f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <div className="space-y-1.5" data-api-unique-id='supplierdetailview-rd6de35d94506ee00-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <nav className="flex items-center space-x-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]" data-api-unique-id='supplierdetailview-reb1f507882543c81-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <span data-api-unique-id='supplierdetailview-re7419b7ef5282c32-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>ERP Root</span>
                <ChevronRight className="h-3 w-3" data-api-unique-id='supplierdetailview-re49ffe12657474c6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                <span data-api-unique-id='supplierdetailview-r729339fb0a614764-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Logistics</span>
                <ChevronRight className="h-3 w-3" data-api-unique-id='supplierdetailview-r6deb13019d536873-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                <span className="text-primary" data-api-unique-id='supplierdetailview-re7f41b68e2f6404a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Supplier Profile</span>
              </nav>
              <div className="flex items-center gap-3" data-api-unique-id='supplierdetailview-r7544447189702895-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="bg-primary p-2 rounded-sm text-primary-foreground" data-api-unique-id='supplierdetailview-r6128a31b3263fdbd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <Building2 className="h-6 w-6" data-api-unique-id='supplierdetailview-ra8899a1ca2a06665-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                </div>
                <h1 className="text-2xl font-bold font-display tracking-tight text-foreground" data-api-unique-id='supplierdetailview-r74e3192fc9357fc9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.supplier_name}
                </h1>
                <Badge variant={detail.system_status === 'ACTIVE' ? 'default' : 'secondary'} className={`rounded-sm px-2 py-0.5 text-[10px] font-bold ${detail.system_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id='supplierdetailview-rd399939d8843b553-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {state.STATUS_LABELS[detail.system_status]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-2 font-mono" data-api-unique-id='supplierdetailview-r87d2c0fa99b6b15a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                REF_CODE: <span className="text-foreground font-bold" data-api-unique-id='supplierdetailview-r9378c59def494944-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{detail.supplier_code}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" data-api-unique-id='supplierdetailview-rcce334c5d132cb15-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <Button onClick={handlers.handleEditClick} variant="outline" className="h-9 gap-2 border-border hover:bg-muted font-bold text-xs" data-api-unique-id='supplierdetailview-r9f63f1deda9120dd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <Edit2 className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-rcd32750277b57ebb-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                MODIFY RECORDS
              </Button>
              <Button onClick={() => toast("Routing to PO Creation...")} variant="outline" className="h-9 gap-2 border-border hover:bg-muted font-bold text-xs" data-api-unique-id='supplierdetailview-rd31a3111082c27fa-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <PlusCircle className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-ree83e9228dd008e3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                NEW ORDER
              </Button>
              <Separator orientation="vertical" className="h-6 mx-1 hidden sm:block" data-api-unique-id='supplierdetailview-r4dc4d8c439081100-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
              <Button onClick={handlers.openPaymentModal} variant="default" className="h-9 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs shadow-sm" data-api-unique-id='supplierdetailview-r1622f2e5a278d14d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <CreditCard className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-r84b6c624bd703f56-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                RECORD PAYMENT
              </Button>
              <Button onClick={handlers.handleExportStatement} variant="secondary" className="h-9 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold text-xs" data-api-unique-id='supplierdetailview-rfd4edcc2209cd755-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <Download className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-r64e80efa2bbb9241-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                EXTRACT STATEMENT
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Analytical Metrics Ribbon */}
      <section data-controller-name="Operational KPI Dashboard" data-api-unique-id='supplierdetailview-r968a47743e3a9c29-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='supplierdetailview-r73b609676ed357a9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-api-unique-id='supplierdetailview-rf13222c567075d4c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <Card className="bg-card border-border shadow-xs flex flex-col justify-between" data-api-unique-id='supplierdetailview-r3c0fa3107dddbb0a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="p-4 pb-0" data-api-unique-id='supplierdetailview-r7466662635cc7478-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r19c3fd67d5727d99-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <History className="h-3 w-3" data-api-unique-id='supplierdetailview-r72567ea052d617f7-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Outstanding Balance
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-2" data-api-unique-id='supplierdetailview-r559c7cef1fc53e13-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="text-2xl font-bold font-display text-destructive tabular-nums" data-api-unique-id='supplierdetailview-r91bf7fbed30a7ec6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.outstanding_balance.toLocaleString(undefined, {
                  minimumFractionDigits: 2
                })}
                </div>
                <div className="mt-1 text-[10px] font-bold text-destructive/80 uppercase" data-api-unique-id='supplierdetailview-rce4c26c26a36b1f8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>LIA_OVERDUE</div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs flex flex-col justify-between" data-api-unique-id='supplierdetailview-rdaf9380f51fd5efa-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="p-4 pb-0" data-api-unique-id='supplierdetailview-r6fd38073347bd420-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r35e799d646eb9ebe-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <ShieldCheck className="h-3 w-3" data-api-unique-id='supplierdetailview-r24f8163bac6efe1b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Delivery SLA
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-2" data-api-unique-id='supplierdetailview-rdabcd84e47fdb462-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="text-2xl font-bold font-display text-primary tabular-nums" data-api-unique-id='supplierdetailview-r57f69f50c1e9841f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.delivery_reliability.toFixed(1)}%
                </div>
                <div className="mt-1 text-[10px] font-bold text-primary/80 uppercase" data-api-unique-id='supplierdetailview-r9a4b4f8851b69516-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>FULFILLMENT_ACC</div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs flex flex-col justify-between" data-api-unique-id='supplierdetailview-r68fec6f710488779-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="p-4 pb-0" data-api-unique-id='supplierdetailview-rd15bec4651e8b4d3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r2df7bc31533e777d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <Clock className="h-3 w-3" data-api-unique-id='supplierdetailview-rc12e5eb008d4cd55-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Lead Cycles
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-2" data-api-unique-id='supplierdetailview-r7dbe37ab73e07a90-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="text-2xl font-bold font-display tabular-nums" data-api-unique-id='supplierdetailview-r71ddf11d1ac1f3e5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.average_lead_time_days} <span className="text-xs font-medium text-muted-foreground uppercase" data-api-unique-id='supplierdetailview-r27a41858b56b378c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Days</span>
                </div>
                <div className="mt-1 text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='supplierdetailview-r09c43f1a6fa19205-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>AVG_LATENCY</div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs flex flex-col justify-between" data-api-unique-id='supplierdetailview-rd052f8a1474eaff9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="p-4 pb-0" data-api-unique-id='supplierdetailview-r148bbf59e43ef549-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r907631bdcc9a4996-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <RotateCcw className="h-3 w-3" data-api-unique-id='supplierdetailview-r0485e6b7a4d67315-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Return Incidence
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-2" data-api-unique-id='supplierdetailview-rd8f210ae058f6999-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="text-2xl font-bold font-display text-amber-600 tabular-nums" data-api-unique-id='supplierdetailview-r3a270aa019f742cf-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.return_rate.toFixed(2)}%
                </div>
                <div className="mt-1 text-[10px] font-bold text-amber-600/80 uppercase" data-api-unique-id='supplierdetailview-r5aac7eb4d388e685-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>QC_REJECTION_RATE</div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs flex flex-col justify-between" data-api-unique-id='supplierdetailview-ra2684469474d66cc-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="p-4 pb-0" data-api-unique-id='supplierdetailview-r1bbc388dcbb88bf6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r7a5cdddd59549515-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <Package className="h-3 w-3" data-api-unique-id='supplierdetailview-r85da4ea7eb87c682-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Cumulative Vol
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-2" data-api-unique-id='supplierdetailview-rfa899e55eb9c609a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="text-2xl font-bold font-display text-foreground tabular-nums" data-api-unique-id='supplierdetailview-r0e0b4b5e646d5b13-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.total_purchase_volume.toLocaleString()}
                </div>
                <div className="mt-1 text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='supplierdetailview-r57bc809c163d14e7-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>LIFETIME_QTY</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Core Information Grid */}
      <section data-controller-name="Supplier Profile Matrix" data-api-unique-id='supplierdetailview-r9afecd3015518db6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='supplierdetailview-r841c97e22c558736-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch" data-api-unique-id='supplierdetailview-r1d766808082e389a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            {/* Identity & Contact */}
            <Card className="bg-card border-border flex flex-col" data-api-unique-id='supplierdetailview-re3b6324b289aaec4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="border-b border-border/50 py-3 bg-muted/20" data-api-unique-id='supplierdetailview-r0771b6c56292d7f8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground flex items-center gap-2" data-api-unique-id='supplierdetailview-r12903ab8da9b1df4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <Phone className="h-3 w-3" data-api-unique-id='supplierdetailview-r685f34d1f5018745-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Contact & Logistics
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-5 flex-1" data-api-unique-id='supplierdetailview-r8c001e2783da8b3d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="space-y-4" data-api-unique-id='supplierdetailview-ra108719ebfab5c79-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="flex items-start gap-4" data-api-unique-id='supplierdetailview-r1fb5a08f281c43f3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div className="p-2 bg-secondary rounded-sm text-secondary-foreground" data-api-unique-id='supplierdetailview-r01c13ced1b04ccb1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <Phone className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-ra77daf837d38ef76-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                    </div>
                    <div data-api-unique-id='supplierdetailview-rd5cea8afb372e84b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5" data-api-unique-id='supplierdetailview-ree225f7ae621b236-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Primary Contact</p>
                      <p className="text-sm font-semibold tabular-nums" data-api-unique-id='supplierdetailview-r6efe2b9ffd4f2649-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{detail.phone || '--'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4" data-api-unique-id='supplierdetailview-r49208aa4b5d63303-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div className="p-2 bg-secondary rounded-sm text-secondary-foreground" data-api-unique-id='supplierdetailview-rdf690df8d3b4fd14-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <Mail className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-r97982fee4e2b07ac-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                    </div>
                    <div data-api-unique-id='supplierdetailview-r9d0e908b3d4c4c6f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5" data-api-unique-id='supplierdetailview-rd64bdc593238fc01-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Email Dispatch</p>
                      <p className="text-sm font-semibold truncate max-w-[200px]" data-api-unique-id='supplierdetailview-ra282f48da560abc7-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{detail.email || '--'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4" data-api-unique-id='supplierdetailview-r79b5185db68ba3e5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div className="p-2 bg-secondary rounded-sm text-secondary-foreground" data-api-unique-id='supplierdetailview-r74fc23ff19c758f6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <MapPin className="h-3.5 w-3.5" data-api-unique-id='supplierdetailview-r6f4b580d1d0622b9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                    </div>
                    <div data-api-unique-id='supplierdetailview-r76ddd20e489a5943-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5" data-api-unique-id='supplierdetailview-r9c48c5252672bef1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Physical Facility</p>
                      <p className="text-sm font-semibold leading-tight line-clamp-2" data-api-unique-id='supplierdetailview-r0576124e348e9823-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{detail.address || '--'}</p>
                    </div>
                  </div>
                </div>
                <Separator className="bg-border/50" data-api-unique-id='supplierdetailview-r97bbfa28bcf6b4d8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                <div className="space-y-2" data-api-unique-id='supplierdetailview-r70fe7ddf0074a08d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='supplierdetailview-r9ead97ca938b1680-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Operational Remarks</p>
                  <p className="text-xs text-muted-foreground leading-relaxed italic line-clamp-3" data-api-unique-id='supplierdetailview-r0cda8ee2bdfe3353-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {detail.notes || 'No administrative remarks recorded for this entity.'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contractual Data */}
            <Card className="bg-card border-border flex flex-col" data-api-unique-id='supplierdetailview-rfc3b47eba72262ef-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="border-b border-border/50 py-3 bg-muted/20" data-api-unique-id='supplierdetailview-rb30bf894f5149bb2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground flex items-center gap-2" data-api-unique-id='supplierdetailview-r73cea2bda36450a3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <CreditCard className="h-3 w-3" data-api-unique-id='supplierdetailview-rc5104e24cc087a85-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Commercial Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-5 flex-1" data-api-unique-id='supplierdetailview-r974e390c5c7537ec-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="space-y-5" data-api-unique-id='supplierdetailview-r5f87b075d02500fa-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="flex items-center justify-between" data-api-unique-id='supplierdetailview-read376c5e9d4515f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div data-api-unique-id='supplierdetailview-rf3a393e2a291e3ae-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='supplierdetailview-r58a135e8336226a0-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Settlement Method</p>
                      <p className="text-sm font-bold text-primary mt-1" data-api-unique-id='supplierdetailview-r295a26ddca5268d3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{detail.payment_terms || 'STANDARD_TERMS'}</p>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-mono font-bold px-2 py-0 border-primary/20 text-primary" data-api-unique-id='supplierdetailview-r22821b9af4187e7e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>SECURED</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4" data-api-unique-id='supplierdetailview-r8a6125ab2064b3ca-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div className="space-y-1" data-api-unique-id='supplierdetailview-rd00f5e38b6d8cbab-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1" data-api-unique-id='supplierdetailview-r3bf08b4bb2646076-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                        <Calendar className="h-3 w-3" data-api-unique-id='supplierdetailview-rfcbf6a99550a05da-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Registered
                      </p>
                      <p className="text-sm font-semibold tabular-nums" data-api-unique-id='supplierdetailview-r47c81b32ebc4588a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{new Date(detail.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-1 text-right" data-api-unique-id='supplierdetailview-r4dd6d3f2700a0e7b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1 justify-end" data-api-unique-id='supplierdetailview-r1b00f92470cfc984-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                        <Clock className="h-3 w-3" data-api-unique-id='supplierdetailview-r18ee1f4690f87c53-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Last Modified
                      </p>
                      <p className="text-sm font-semibold tabular-nums" data-api-unique-id='supplierdetailview-rf652fbeb4b3ba9e3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{new Date(detail.updated_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
                <Separator className="bg-border/50" data-api-unique-id='supplierdetailview-red966095215132bc-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                <div className="bg-muted/30 p-4 rounded-sm border border-border/40" data-api-unique-id='supplierdetailview-r2a0bde9a63074cfe-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="flex items-center gap-2 mb-2" data-api-unique-id='supplierdetailview-r101287ac83625fb4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <TrendingUp className="h-3 w-3 text-primary" data-api-unique-id='supplierdetailview-rc18476dd350e13a7-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='supplierdetailview-rb54b6635cb6fed30-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Volume Health</span>
                  </div>
                  <div className="flex items-end gap-2" data-api-unique-id='supplierdetailview-rf7af99a65af1decd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <div className="flex-1 bg-border/40 h-1.5 rounded-full overflow-hidden" data-api-unique-id='supplierdetailview-rc5c3ec4a197a3347-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <div className="bg-primary h-full w-[75%]" data-api-unique-id='supplierdetailview-rb57275cfb2b584db-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                    </div>
                    <span className="text-[10px] font-bold tabular-nums" data-api-unique-id='supplierdetailview-rb17e13f50373b182-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>75%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Inventory Coverage */}
            <Card className="bg-card border-border flex flex-col" data-api-unique-id='supplierdetailview-r3808b8b595a6ef8b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <CardHeader className="border-b border-border/50 py-3 bg-muted/20" data-api-unique-id='supplierdetailview-r7c7659c57daf60ec-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground flex items-center gap-2" data-api-unique-id='supplierdetailview-rf8fff921a1ec5bea-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <Package className="h-3 w-3" data-api-unique-id='supplierdetailview-r96b353263319270f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> Material Catalog
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 flex flex-col flex-1" data-api-unique-id='supplierdetailview-r11e2126fb67748ad-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <div className="mb-4" data-api-unique-id='supplierdetailview-r5e1624a0f2c682be-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase mb-2" data-api-unique-id='supplierdetailview-r358ebae97ec3986b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Approved Classifications</p>
                  <div className="flex flex-wrap gap-1.5" data-api-unique-id='supplierdetailview-rd69d8ca312d9677b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {detail.material_categories.length > 0 ? detail.material_categories.map((cat, index) => <Badge key={cat} variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 border-none rounded-sm px-1.5 py-0 text-[9px] font-bold uppercase" data-api-unique-id='supplierdetailview-r458e3f01cc77c424-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1' data-api-bind-info={`detail.material_categories-${index}-$item`} data-api-map-var-name='cat'>
                          {cat}
                        </Badge>) : <span className="text-[10px] text-muted-foreground italic" data-api-unique-id='supplierdetailview-r8e99f8ca475ffe78-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>UNCATEGORIZED</span>}
                  </div>
                </div>
                <Separator className="bg-border/50 mb-4" data-api-unique-id='supplierdetailview-rd95145972498a425-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                <div className="flex-1 overflow-y-auto max-h-[160px] space-y-2.5 pr-1 custom-scrollbar" data-api-unique-id='supplierdetailview-ref5650fae6583185-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  {detail.raw_materials.length > 0 ? detail.raw_materials.map((rm, index) => <div key={rm.material_id} className="flex items-center justify-between border-b border-border/20 pb-2 last:border-0 last:pb-0 group" data-api-unique-id='supplierdetailview-r708314b569f515b4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                        <div className="max-w-[140px]" data-api-unique-id='supplierdetailview-r5413f8b5434fd809-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                          <p className="text-xs font-bold leading-none truncate group-hover:text-primary transition-colors" data-api-unique-id='supplierdetailview-r64c90555181a8b79-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-material_name`} data-api-map-var-name='rm'>{rm.material_name}</p>
                          <p className="text-[9px] text-muted-foreground mt-1 font-mono uppercase tracking-tighter" data-api-unique-id='supplierdetailview-ref5517f1d4dd52a2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-material_code`} data-api-map-var-name='rm'>SKU: {rm.material_code}</p>
                        </div>
                        <div className="text-right" data-api-unique-id='supplierdetailview-r85dedbc56e0f4d69-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                          <p className={`text-xs font-bold tabular-nums ${rm.current_quantity <= rm.low_stock_threshold ? 'text-destructive animate-pulse' : 'text-foreground'}`} data-api-unique-id='supplierdetailview-r78e8c2d0611a5c2b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1' data-api-bind-info={`detail.raw_materials-${index}-current_quantity`} data-api-map-var-name='rm'>
                            {rm.current_quantity} {rm.measurement_unit}
                          </p>
                          <div className={`text-[9px] font-bold uppercase px-1 rounded-sm mt-0.5 inline-block ${rm.current_quantity <= rm.low_stock_threshold ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'}`} data-api-unique-id='supplierdetailview-re3840e08b868ee28-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            {rm.current_quantity <= rm.low_stock_threshold ? 'LOW_STOCK' : 'STABLE'}
                          </div>
                        </div>
                      </div>) : <div className="text-center py-6" data-api-unique-id='supplierdetailview-r87ff6d9c09edb2bc-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <Package className="h-8 w-8 text-muted/30 mx-auto mb-2" data-api-unique-id='supplierdetailview-rb88f7773003e49ef-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                      <p className="text-[10px] text-muted-foreground font-bold uppercase" data-api-unique-id='supplierdetailview-re77514089b861135-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>NO MATERIALS LINKED</p>
                    </div>}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Data Ledger / Tables */}
      <section data-controller-name="Transactional Ledger" data-api-unique-id='supplierdetailview-r6ffa146b1b2f6465-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <div className="container mx-auto px-8" data-api-unique-id='supplierdetailview-rc96d6df8dba1c238-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <Tabs defaultValue="purchases" className="w-full" data-api-unique-id='supplierdetailview-r2016e69ebb693478-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <div className="flex items-center justify-between border-b border-border" data-api-unique-id='supplierdetailview-rea9fa354acd56cad-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <TabsList className="h-12 bg-transparent gap-8 rounded-none p-0" data-api-unique-id='supplierdetailview-rb0e0db6c5777c00d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <TabsTrigger value="purchases" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground data-[state=active]:text-primary transition-all" data-api-unique-id='supplierdetailview-r757f1f7cbbef4845-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  Purchase Ledger
                </TabsTrigger>
                <TabsTrigger value="payments" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground data-[state=active]:text-primary transition-all" data-api-unique-id='supplierdetailview-rfb051f381e3c403c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  Payment Audit
                </TabsTrigger>
                <TabsTrigger value="returns" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground data-[state=active]:text-primary transition-all" data-api-unique-id='supplierdetailview-r0c325e984758385f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  Defective Returns
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="purchases" className="mt-4 border-none p-0 animate-in fade-in-50 duration-300" data-api-unique-id='supplierdetailview-r4e33fa4a4c44093f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <div className="bg-card border border-border rounded-sm overflow-hidden shadow-sm" data-api-unique-id='supplierdetailview-r9f9643c3aa8617cf-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <Table data-api-unique-id='supplierdetailview-r1f0e9df651fa08d1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <TableHeader className="bg-muted/40" data-api-unique-id='supplierdetailview-rebf419f98c80d3d0-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <TableRow className="hover:bg-transparent" data-api-unique-id='supplierdetailview-r50b3b9d3f884e4c6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10" data-api-unique-id='supplierdetailview-rbe45793e38b7df2d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Entry Date</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10" data-api-unique-id='supplierdetailview-r9c921c6d3b831fa5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Purchase UID</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10 text-right" data-api-unique-id='supplierdetailview-r3c4b463223e04609-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Gross Value</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10 text-right" data-api-unique-id='supplierdetailview-r64f8ad601d7df44d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Paid / Residual</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10 text-center" data-api-unique-id='supplierdetailview-r86ee02fda0061f7a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Settlement</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-muted-foreground h-10 text-right" data-api-unique-id='supplierdetailview-r09c9924f1a172ac4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Dossier</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='supplierdetailview-r14f9cecad94598ea-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {state.loadingPurchases ? <TableRow data-api-unique-id='supplierdetailview-r6e23e3513e19a863-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase" data-api-unique-id='supplierdetailview-rf4558fb799c3b4e5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Syncing records...</TableCell></TableRow> : state.purchases.length === 0 ? <TableRow data-api-unique-id='supplierdetailview-rd7949b614dd7c60a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase italic" data-api-unique-id='supplierdetailview-r94be702946d7a009-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>No transactional history found</TableCell></TableRow> : state.purchases.map((p, index) => <TableRow key={p.purchase_id} className="hover:bg-muted/30 transition-colors border-b border-border/40" data-api-unique-id='supplierdetailview-r975bf84e57fd4d8d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                          <TableCell className="text-xs font-semibold tabular-nums" data-api-unique-id='supplierdetailview-r792e6ff10fad2659-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{new Date(p.purchase_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-xs font-mono font-bold text-primary" data-api-unique-id='supplierdetailview-re0eb993d46b0944e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.purchase_code}</TableCell>
                          <TableCell className="text-xs font-bold text-right tabular-nums" data-api-unique-id='supplierdetailview-r68c148bd13d8ee5f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.total_amount.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}</TableCell>
                          <TableCell className="text-right py-2" data-api-unique-id='supplierdetailview-rcd3c91cac94dc34b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <div className="text-xs font-bold text-emerald-600 tabular-nums" data-api-unique-id='supplierdetailview-r7830f9628dee3495-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.paid_amount.toFixed(2)}</div>
                            <div className="text-[9px] font-bold text-destructive tabular-nums border-t border-destructive/10 mt-0.5 pt-0.5" data-api-unique-id='supplierdetailview-rd5ba0aef0679f1fe-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.remaining_amount.toFixed(2)}</div>
                          </TableCell>
                          <TableCell className="text-center" data-api-unique-id='supplierdetailview-r8a8048504478a4ce-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <Badge variant={p.payment_status === 'FULLY_PAID' ? 'default' : p.payment_status === 'UNPAID' ? 'destructive' : 'outline'} className="text-[9px] font-bold px-1.5 py-0 uppercase" data-api-unique-id='supplierdetailview-r9b58402d6a021936-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                              {state.PURCHASE_PAYMENT_STATUS_LABELS[p.payment_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right" data-api-unique-id='supplierdetailview-r0a2edfddb3d8ac8d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
                        purchaseId: p.purchase_id
                      })} data-api-unique-id='supplierdetailview-r2d369730aadbb911-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                              <ExternalLink className="h-3 w-3 mr-1" data-api-unique-id='supplierdetailview-r670472b5db47ea50-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1' /> View
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-3 border-t border-border bg-muted/20" data-api-unique-id='supplierdetailview-r09c7d3feae7e4b50-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='supplierdetailview-r292f13ae50e2f2b0-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    RECORDS_TOTAL: <span className="text-foreground" data-api-unique-id='supplierdetailview-rfa25911d5e45e03d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{state.purchasesTotal}</span>
                  </div>
                  <div className="flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r01ebdb244282ff24-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase rounded-sm border-border" disabled={state.purchasesPage <= 1} onClick={() => handlers.loadPurchases(state.purchasesPage - 1)} data-api-unique-id='supplierdetailview-redb5fd867b73f508-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      PREV
                    </Button>
                    <div className="px-3 h-7 flex items-center bg-background border border-border text-[10px] font-bold tabular-nums rounded-sm" data-api-unique-id='supplierdetailview-r06b06400a16332b0-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      {state.purchasesPage}
                    </div>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase rounded-sm border-border" disabled={state.purchasesPage * state.PAGE_SIZE >= state.purchasesTotal} onClick={() => handlers.loadPurchases(state.purchasesPage + 1)} data-api-unique-id='supplierdetailview-r168d4f521b908477-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      NEXT
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="payments" className="mt-4 border-none p-0 animate-in fade-in-50 duration-300" data-api-unique-id='supplierdetailview-r4042ce39a21ee46d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <div className="bg-card border border-border rounded-sm overflow-hidden shadow-sm" data-api-unique-id='supplierdetailview-r9812e3d4e98bdad2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <Table data-api-unique-id='supplierdetailview-r440e858831d1faff-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <TableHeader className="bg-muted/40" data-api-unique-id='supplierdetailview-r7914e63ba8eb96e3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <TableRow className="hover:bg-transparent" data-api-unique-id='supplierdetailview-rb667650ea60c67e8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-rd8c0238307e85bad-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Entry Date</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-r018a61f221840ab3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Transaction ID</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-r200d8bc9a6c8b614-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Method</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-rb02edd56ea5192c4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Verification Ref</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10 text-right" data-api-unique-id='supplierdetailview-r9c6d0dbd91b47f3a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Value (Debit)</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10 text-right" data-api-unique-id='supplierdetailview-rfc799b617b48554f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Allocation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='supplierdetailview-rfb41ff4455f416dd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {state.loadingPayments ? <TableRow data-api-unique-id='supplierdetailview-r57c5e6591d30629f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase" data-api-unique-id='supplierdetailview-rd974e6d8a509df71-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Fetching records...</TableCell></TableRow> : state.payments.length === 0 ? <TableRow data-api-unique-id='supplierdetailview-r4ef1a03a7a1f9884-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase italic" data-api-unique-id='supplierdetailview-r11c65e4ca96f7d4f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>No payments logged</TableCell></TableRow> : state.payments.map((p, index) => <TableRow key={p.payment_id} className="hover:bg-muted/30 border-b border-border/40 transition-colors" data-api-unique-id='supplierdetailview-r0bd08fdb12f5eff9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                          <TableCell className="text-xs font-semibold tabular-nums" data-api-unique-id='supplierdetailview-r78d80ed5cd46be35-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{new Date(p.payment_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-xs font-mono font-bold" data-api-unique-id='supplierdetailview-r6a3ea9621a510d42-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.payment_code}</TableCell>
                          <TableCell data-api-unique-id='supplierdetailview-r23f1425a38bdb8b3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <Badge variant="outline" className="text-[9px] uppercase font-bold px-1.5 py-0 border-border bg-background" data-api-unique-id='supplierdetailview-r93408bc8fdb99a5c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                              {state.PAYMENT_METHOD_LABELS[p.payment_method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs font-mono text-muted-foreground" data-api-unique-id='supplierdetailview-r02a64d25fd9ee2a8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.reference || '--'}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-emerald-600 tabular-nums" data-api-unique-id='supplierdetailview-r58fcc99031cd3169-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            {p.payment_amount.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                          </TableCell>
                          <TableCell className="text-xs font-mono font-bold text-primary text-right" data-api-unique-id='supplierdetailview-r6038caad3283d2b5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{p.linked_purchase_code || 'GEN_ACCOUNT'}</TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-3 border-t border-border bg-muted/20" data-api-unique-id='supplierdetailview-ra5d636248b7e3164-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='supplierdetailview-rae30daf7393aab40-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    RECORDS_TOTAL: <span className="text-foreground" data-api-unique-id='supplierdetailview-r388d8c6d722a4aa3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{state.paymentsTotal}</span>
                  </div>
                  <div className="flex items-center gap-1.5" data-api-unique-id='supplierdetailview-rc4cb3deaf064482d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase border-border" disabled={state.paymentsPage <= 1} onClick={() => handlers.loadPayments(state.paymentsPage - 1)} data-api-unique-id='supplierdetailview-r8f119c75a5f56845-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      PREV
                    </Button>
                    <div className="px-3 h-7 flex items-center bg-background border border-border text-[10px] font-bold tabular-nums rounded-sm" data-api-unique-id='supplierdetailview-rbbff0ed9701bf07a-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      {state.paymentsPage}
                    </div>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase border-border" disabled={state.paymentsPage * state.PAGE_SIZE >= state.paymentsTotal} onClick={() => handlers.loadPayments(state.paymentsPage + 1)} data-api-unique-id='supplierdetailview-r0ee7e5aeeb8261d9-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      NEXT
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="returns" className="mt-4 border-none p-0 animate-in fade-in-50 duration-300" data-api-unique-id='supplierdetailview-rff72f843e35e7f34-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
               {/* Same structure for Returns Table as above, keeping the Industrial UI consistent */}
               <div className="bg-card border border-border rounded-sm overflow-hidden shadow-sm" data-api-unique-id='supplierdetailview-ra2ffaff5ab6bdaf5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <Table data-api-unique-id='supplierdetailview-r8063954f687a7a0f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <TableHeader className="bg-muted/40" data-api-unique-id='supplierdetailview-ra5f4a6aa7d173cd6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <TableRow className="hover:bg-transparent" data-api-unique-id='supplierdetailview-r8990caf94509ddba-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-r0c8ff0e921bfa353-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Incidence Date</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-rdf5b00eff4a65c0d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Return ID</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-r7ac7c58c32f1310d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Resolution</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10" data-api-unique-id='supplierdetailview-r93593fe267b482ca-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Category</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10 text-right" data-api-unique-id='supplierdetailview-r571b03b4c9b77f86-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Credit Impact</TableHead>
                      <TableHead className="text-[10px] uppercase font-bold h-10 text-right" data-api-unique-id='supplierdetailview-r0fa6fd013d178faf-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Audit</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='supplierdetailview-rcb435f4be2ae8553-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {state.loadingReturns ? <TableRow data-api-unique-id='supplierdetailview-re6b4371af741b6f3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase" data-api-unique-id='supplierdetailview-r1dd974216636e623-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Loading dossiers...</TableCell></TableRow> : state.returns.length === 0 ? <TableRow data-api-unique-id='supplierdetailview-r41ab275830f5f0df-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'><TableCell colSpan={6} className="h-32 text-center text-muted-foreground text-xs font-bold uppercase italic" data-api-unique-id='supplierdetailview-r0c21533ac48e06fd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>No return events logged</TableCell></TableRow> : state.returns.map((r, index) => <TableRow key={r.return_id} className="hover:bg-muted/30 border-b border-border/40 transition-colors" data-api-unique-id='supplierdetailview-ra8ce300786d62783-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                          <TableCell className="text-xs font-semibold tabular-nums" data-api-unique-id='supplierdetailview-rfeb296b503e87fa1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{new Date(r.return_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-xs font-mono font-bold" data-api-unique-id='supplierdetailview-re8fa8b8fec1d2fd2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{r.return_code}</TableCell>
                          <TableCell data-api-unique-id='supplierdetailview-rd13ac60943dfe45f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <Badge variant={r.return_status === 'PROCESSED' ? 'default' : r.return_status === 'CANCELLED' ? 'destructive' : 'outline'} className="text-[9px] px-1.5 py-0 font-bold uppercase" data-api-unique-id='supplierdetailview-r00332ab3b7f1792f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                              {state.RETURN_STATUS_LABELS[r.return_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs font-medium uppercase tracking-tighter" data-api-unique-id='supplierdetailview-r431ead0ea3ae3f91-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>{r.reason_category}</TableCell>
                          <TableCell className="text-xs font-bold text-right text-destructive tabular-nums" data-api-unique-id='supplierdetailview-r3dcaca996dc3316d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            {r.financial_impact.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}
                          </TableCell>
                          <TableCell className="text-right" data-api-unique-id='supplierdetailview-raafab7d591e98fd2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => toast("Routing to details view...")} data-api-unique-id='supplierdetailview-r5c693cb9c2d8c88e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                              Inspect
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-3 border-t border-border bg-muted/20" data-api-unique-id='supplierdetailview-rfdd2cbe1a5d2d8df-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='supplierdetailview-r76172d521556817d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    EVENTS_TOTAL: <span className="text-foreground" data-api-unique-id='supplierdetailview-rbd59c1b37f523a61-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>{state.returnsTotal}</span>
                  </div>
                  <div className="flex items-center gap-1.5" data-api-unique-id='supplierdetailview-r57a2f9f1db53bb3d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase border-border" disabled={state.returnsPage <= 1} onClick={() => handlers.loadReturns(state.returnsPage - 1)} data-api-unique-id='supplierdetailview-rc4bc967da5705fbd-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      PREV
                    </Button>
                    <div className="px-3 h-7 flex items-center bg-background border border-border text-[10px] font-bold tabular-nums rounded-sm" data-api-unique-id='supplierdetailview-re66963df98b7da8d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      {state.returnsPage}
                    </div>
                    <Button variant="outline" size="sm" className="h-7 px-3 text-[10px] font-bold uppercase border-border" disabled={state.returnsPage * state.PAGE_SIZE >= state.returnsTotal} onClick={() => handlers.loadReturns(state.returnsPage + 1)} data-api-unique-id='supplierdetailview-r4acf9aff42db056d-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                      NEXT
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Payment Interface Dialog */}
      <Dialog open={state.isPaymentModalOpen} onOpenChange={handlers.setIsPaymentModalOpen} data-api-unique-id='supplierdetailview-r7a51efebc536ca1e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
        <DialogContent className="max-w-md bg-card border-border p-0 overflow-hidden font-body shadow-2xl" data-api-unique-id='supplierdetailview-rd015f14cc0a2abe8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
          <DialogHeader className="p-6 bg-muted/30 border-b border-border" data-api-unique-id='supplierdetailview-r50641c4ed438f6a2-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <div className="flex items-center gap-3" data-api-unique-id='supplierdetailview-rdd113b275e469ec4-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <div className="bg-primary p-1.5 rounded-sm" data-api-unique-id='supplierdetailview-rb2dd8a34c129cea3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <CreditCard className="h-5 w-5 text-primary-foreground" data-api-unique-id='supplierdetailview-r0586d0fda7b7f485-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
              </div>
              <DialogTitle className="text-lg font-bold font-display uppercase tracking-tight" data-api-unique-id='supplierdetailview-r5bcebddfdd3aa375-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Record Supplier Payment</DialogTitle>
            </div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1" data-api-unique-id='supplierdetailview-r0890b8f5c380c61e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Transaction Authorization Panel</p>
          </DialogHeader>
          
          <div className="p-6 space-y-5" data-api-unique-id='supplierdetailview-rb413b4eaae5e6ee7-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <div className="grid grid-cols-2 gap-4" data-api-unique-id='supplierdetailview-re1921a9b1715c4d8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <div className="space-y-1.5" data-api-unique-id='supplierdetailview-raf69eabfe6355222-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-r1f1a5b05e115ee0e-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Debit Amount</label>
                <Input type="number" min="0.01" step="0.01" disabled={state.submittingPayment} value={state.paymentForm.amount} onChange={e => handlers.handlePaymentFormChange('amount', e.target.value)} placeholder="0.00" className="h-9 bg-background border-border font-bold tabular-nums focus-visible:ring-primary" data-api-unique-id='supplierdetailview-r960afe77dded1a7f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
              </div>
              <div className="space-y-1.5" data-api-unique-id='supplierdetailview-r2bf6051f67dd5999-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-r85cc0e3ee6f0bdeb-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Payment Protocol</label>
                <Select disabled={state.submittingPayment} value={state.paymentForm.payment_method} onValueChange={v => handlers.handlePaymentFormChange('payment_method', v as any)} data-api-unique-id='supplierdetailview-rf119d808086ab952-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <SelectTrigger className="h-9 bg-background border-border text-xs font-bold uppercase" data-api-unique-id='supplierdetailview-r88ae71717c1d3d7b-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    <SelectValue placeholder="Protocol" data-api-unique-id='supplierdetailview-re2ec3b1705e677c6-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border" data-api-unique-id='supplierdetailview-r72fa55e6369eb1cf-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                    {Object.entries(state.PAYMENT_METHOD_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-[10px] font-bold uppercase rounded-none focus:bg-primary focus:text-primary-foreground" data-api-unique-id='supplierdetailview-r368b22669211d2f1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4" data-api-unique-id='supplierdetailview-r294b748700502849-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <div className="space-y-1.5" data-api-unique-id='supplierdetailview-r22a2f5f78d663945-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-rdba758c20b01bf02-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Value Date</label>
                <Input type="date" disabled={state.submittingPayment} value={state.paymentForm.payment_date} onChange={e => handlers.handlePaymentFormChange('payment_date', e.target.value)} className="h-9 bg-background border-border text-xs font-bold tabular-nums" data-api-unique-id='supplierdetailview-ra5aaf2fc354eaaf1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
              </div>
              <div className="space-y-1.5" data-api-unique-id='supplierdetailview-radb98f906985ed20-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-r44c16ce3b42beac8-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Verification ID</label>
                <Input type="text" disabled={state.submittingPayment} value={state.paymentForm.reference} onChange={e => handlers.handlePaymentFormChange('reference', e.target.value)} placeholder="TXN_REF" className="h-9 bg-background border-border text-xs font-mono font-bold" data-api-unique-id='supplierdetailview-r3503a89fabfa46d1-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
              </div>
            </div>

            <div className="space-y-1.5" data-api-unique-id='supplierdetailview-ra51cc941667562e3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-r2d2c9c05ecabee98-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Purchase Allocation</label>
              <Select disabled={state.submittingPayment} value={state.paymentForm.purchase_id} onValueChange={v => handlers.handlePaymentFormChange('purchase_id', v)} data-api-unique-id='supplierdetailview-rd0ebd7f1c64f4a6c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                <SelectTrigger className="h-9 bg-background border-border text-xs font-bold" data-api-unique-id='supplierdetailview-r4ed880754db307d5-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <SelectValue placeholder="General Entity Account" data-api-unique-id='supplierdetailview-r64cdf2e14e8c809f-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
                </SelectTrigger>
                <SelectContent className="rounded-none border-border" data-api-unique-id='supplierdetailview-r010da2e770bb2c06-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
                  <SelectItem value="" className="text-[10px] font-bold uppercase rounded-none" data-api-unique-id='supplierdetailview-rdc00186bac0322f3-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>GENERAL ACCOUNT_CREDIT</SelectItem>
                  {state.unpaidPurchases.map((p, index) => <SelectItem key={p.purchase_id} value={p.purchase_id} className="text-[10px] font-mono font-bold rounded-none" data-api-unique-id='supplierdetailview-r11cedbceba4b9b19-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' data-api-in-loop='1'>
                      {p.purchase_code} (BAL: {p.remaining_amount.toFixed(2)})
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5" data-api-unique-id='supplierdetailview-rfcfac96b5f575bd0-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              <label className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider" data-api-unique-id='supplierdetailview-r43b176fc17e1ad60-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>Internal Audit Notes</label>
              <Textarea disabled={state.submittingPayment} value={state.paymentForm.notes} onChange={e => handlers.handlePaymentFormChange('notes', e.target.value)} placeholder="Log transaction specific details..." className="bg-background border-border resize-none h-20 text-xs font-medium placeholder:italic focus-visible:ring-primary" data-api-unique-id='supplierdetailview-rc5fb9b0e56241302-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' />
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/30 border-t border-border flex gap-3 sm:gap-3" data-api-unique-id='supplierdetailview-r8dbe0404738cef6c-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
            <Button variant="outline" className="h-10 px-6 font-bold text-xs uppercase border-border hover:bg-muted" onClick={() => handlers.setIsPaymentModalOpen(false)} data-api-unique-id='supplierdetailview-reb37ac1ebf49a911-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              ABORT
            </Button>
            <Button variant="default" className="h-10 px-8 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest flex-1 sm:flex-none" onClick={handlers.submitPayment} disabled={state.submittingPayment} data-api-unique-id='supplierdetailview-rf77fc4824edadb20-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView'>
              {state.submittingPayment ? <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" data-api-unique-id='supplierdetailview-r507b7839fbd16d67-s3762877249' data-api-unique-page-name='src/backend/components/SupplierDetailView' /> AUTHORIZING...
                </> : 'COMMIT_PAYMENT'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};
export default SupplierDetailView;