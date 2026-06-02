'use client';

import React from 'react';
import { Printer, Wallet, ChevronRight, History, Package, User, Info, FileText, Activity, ArrowUpRight, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import type { PaymentMethod } from '@/backend/actions/MaterialPurchaseDetail';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { type MaterialPurchaseDetailState, type MaterialPurchaseDetailHandlers, PAYMENT_STATUS_LABELS, PAYMENT_METHOD_LABELS, SUPPLIER_STATUS_LABELS } from '@/backend/hooks/useMaterialPurchaseDetail';
interface Props {
  state: MaterialPurchaseDetailState;
  handlers: MaterialPurchaseDetailHandlers;
}

/**
 * MaterialPurchaseDetailView
 * Optimized for Industrial Dark ERP Design (Slate & Blue)
 */
export const MaterialPurchaseDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    submitting,
    data,
    isPaymentModalOpen,
    paymentForm
  } = state;
  if (loading) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-4" data-api-unique-id='materialpurchasedetailview-re93bf70ae5386be6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" data-api-unique-id='materialpurchasedetailview-r42fa15ede8183749-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
        <span className="font-header text-sm font-semibold tracking-widest text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-rbaea533e60710ff8-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>System Synchronizing...</span>
      </div>;
  }
  if (!data) {
    return <div className="flex h-screen w-full items-center justify-center bg-background" data-api-unique-id='materialpurchasedetailview-re10001be69a7e6de-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <div className="text-center space-y-4" data-api-unique-id='materialpurchasedetailview-r03c9a5ca07891560-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
          <div className="bg-destructive/10 p-4 rounded-full inline-block" data-api-unique-id='materialpurchasedetailview-rbda12616e4c47d64-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            <ShieldCheck className="h-12 w-12 text-destructive" data-api-unique-id='materialpurchasedetailview-r908e1297f7fbf6ac-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
          </div>
          <h2 className="font-header text-3xl font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-r66794c0d1c60ff95-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Entry Not Found</h2>
          <p className="font-body text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rf43dcd245e934c79-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>The specified material purchase protocol is inaccessible or decommissioned.</p>
        </div>
      </div>;
  }
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'FULLY_PAID':
        return <Badge className="bg-primary text-primary-foreground border-transparent" data-api-unique-id='materialpurchasedetailview-r507e3d91721e36a4-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'> {PAYMENT_STATUS_LABELS[status]} </Badge>;
      case 'PARTIALLY_PAID':
        return <Badge className="bg-accent text-accent-foreground border-transparent" data-api-unique-id='materialpurchasedetailview-rf5aae8f7a8f50d0e-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'> {PAYMENT_STATUS_LABELS[status]} </Badge>;
      default:
        return <Badge variant="destructive" data-api-unique-id='materialpurchasedetailview-r8425e50ba41d2356-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'> {PAYMENT_STATUS_LABELS[status]} </Badge>;
    }
  };
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/20" data-api-unique-id='materialpurchasedetailview-r36735951a80fc862-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
      {/* 1. Industrial Command Header */}
      <section data-controller-name="Material Purchase Control Header" className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md" data-api-unique-id='materialpurchasedetailview-rb38ffd5bbe3bc76e-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='materialpurchasedetailview-rf6d91c4658fdc025-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='materialpurchasedetailview-rf24ca8b28410a373-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            <div className="space-y-1.5" data-api-unique-id='materialpurchasedetailview-r6822866b3c6c3319-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground" data-api-unique-id='materialpurchasedetailview-ra0ec438ca74e0196-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='materialpurchasedetailview-r6a9de299110827f9-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Inventory</span>
                <ChevronRight className="h-3 w-3 opacity-50" data-api-unique-id='materialpurchasedetailview-rc374e4db44e20670-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                <span className="hover:text-primary transition-colors cursor-default" data-api-unique-id='materialpurchasedetailview-rbed380e0bafdbe8e-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Procurement</span>
                <ChevronRight className="h-3 w-3 opacity-50" data-api-unique-id='materialpurchasedetailview-ra4f1a93240dae2ef-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                <span className="text-foreground" data-api-unique-id='materialpurchasedetailview-r7b98a4049b1f33fa-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Logistics Detail</span>
              </nav>
              <div className="flex items-center gap-4" data-api-unique-id='materialpurchasedetailview-rb29a91521a5948a0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <h1 className="font-header text-2xl font-extrabold tracking-tight md:text-3xl" data-api-unique-id='materialpurchasedetailview-rf7602e3447c69b41-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  {data.purchase_code}
                </h1>
                {getStatusBadge(data.payment_status)}
              </div>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='materialpurchasedetailview-rb0ec2446fbff4f77-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <Button variant="outline" size="sm" className="h-10 px-5 border-border hover:bg-muted hover:text-foreground font-semibold" onClick={handlers.handlePrint} data-api-unique-id='materialpurchasedetailview-r2e651d8504c79797-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Printer className="mr-2 h-4 w-4" data-api-unique-id='materialpurchasedetailview-r1c16f69ff31c3a5f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                Export Ledger
              </Button>
              <Button size="sm" disabled={data.payment_status === 'FULLY_PAID'} onClick={() => handlers.setIsPaymentModalOpen(true)} className="h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-semibold" data-api-unique-id='materialpurchasedetailview-rc51f80d0ebf3d852-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Wallet className="mr-2 h-4 w-4" data-api-unique-id='materialpurchasedetailview-r7f6eec770594120f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                Settle Balance
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fiscal Velocity Metrics */}
      <section data-controller-name="Purchase Financial Summary" className="w-full bg-muted/30 border-b border-border" data-api-unique-id='materialpurchasedetailview-r213c252054238667-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='materialpurchasedetailview-r8f848482dbb597b4-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='materialpurchasedetailview-rac3dbdd837c76bcd-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            {[{
            label: 'Aggregate Value',
            value: data.total_amount,
            icon: Package,
            color: 'text-foreground'
          }, {
            label: 'Settled Capital',
            value: data.paid_amount,
            icon: ShieldCheck,
            color: 'text-primary'
          }, {
            label: 'Outstanding Debt',
            value: data.remaining_amount,
            icon: Clock,
            color: data.remaining_amount > 0 ? 'text-destructive' : 'text-foreground'
          }, {
            label: 'Vendor Liability',
            value: data.supplier.outstanding_balance,
            icon: User,
            color: 'text-muted-foreground'
          }].map((stat, index) => <Card key={index} className="border-border shadow-xs hover:border-primary/50 transition-colors" data-api-unique-id='materialpurchasedetailview-r6f665e9d87b24ff2-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                <CardContent className="p-6" data-api-unique-id='materialpurchasedetailview-r73e30371f500c0ec-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                  <div className="flex items-center justify-between mb-2" data-api-unique-id='materialpurchasedetailview-rfc60e60dec446d68-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r84fdcdbae4d82e99-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='stat'>{stat.label}</p>
                    <stat.icon className={`h-4 w-4 ${stat.color} opacity-70`} data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='stat' data-api-unique-id='materialpurchasedetailview-r4eeca2b1e1cf30a0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' />
                  </div>
                  <p className={`font-header text-2xl font-bold tracking-tighter ${stat.color}`} data-api-unique-id='materialpurchasedetailview-r6f84ae10fd5a56f9-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                    {stat.value.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}
                  </p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* 3. Operational Grid */}
      <section data-controller-name="Procurement Audit Grid" className="w-full" data-api-unique-id='materialpurchasedetailview-r64621cfa8a6a1661-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='materialpurchasedetailview-r9403689ce216dfbb-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id='materialpurchasedetailview-rd079cd2cad8a9ae6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-8" data-api-unique-id='materialpurchasedetailview-rae6d22ed13038ef0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              {/* Material Inventory Table */}
              <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='materialpurchasedetailview-ra11bd55f85c6e5ff-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <CardHeader className="flex flex-row items-center justify-between bg-muted/10 border-b border-border px-6 py-4" data-api-unique-id='materialpurchasedetailview-rf401f2e75d1b670f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="flex items-center gap-3" data-api-unique-id='materialpurchasedetailview-r19b5210346ce4b5a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <div className="bg-primary/10 p-2 rounded" data-api-unique-id='materialpurchasedetailview-r8cc699c4d7fea63f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <Package className="h-4 w-4 text-primary" data-api-unique-id='materialpurchasedetailview-r9e465bcd96e71df2-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                    </div>
                    <CardTitle className="font-header text-lg font-bold" data-api-unique-id='materialpurchasedetailview-r5d88e0eabedd3787-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Line Item Manifest</CardTitle>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px] font-medium tracking-tighter uppercase" data-api-unique-id='materialpurchasedetailview-r5ecee2d117fba8d6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    Records: {data.items.length}
                  </Badge>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='materialpurchasedetailview-r9ff97b35a4a5406a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <Table data-api-unique-id='materialpurchasedetailview-r475a603ef88155f6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <TableHeader className="bg-muted/30" data-api-unique-id='materialpurchasedetailview-rc901a092102f7c8f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <TableRow className="border-b border-border" data-api-unique-id='materialpurchasedetailview-r0264d67ff8397e5b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rc76c396fe347c999-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>SKU / Code</TableHead>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r8daede8e677520fe-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Resource Description</TableHead>
                        <TableHead className="text-right px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rcc250a30fc1c1d57-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Unit Prc</TableHead>
                        <TableHead className="text-right px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r43cce71ac9425415-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Quantity</TableHead>
                        <TableHead className="text-right px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r8af3a512fc07d450-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Net Value</TableHead>
                        <TableHead className="text-center px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rf061b9450b3d2d6c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='materialpurchasedetailview-r92482f19ab3f240c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      {data.items.length === 0 ? <TableRow data-api-unique-id='materialpurchasedetailview-r6e04cd6bb13de0f0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                          <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic font-body" data-api-unique-id='materialpurchasedetailview-raa3919ff24cae9e5-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>No resource data available</TableCell>
                        </TableRow> : data.items.map((item, index) => <TableRow key={item.item_id} className="border-b border-border/50 hover:bg-muted/20 transition-colors group" data-api-unique-id='materialpurchasedetailview-rd20105378a47f06b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                          <TableCell className="px-6 py-4 font-mono text-[11px] font-semibold text-primary/80" data-api-unique-id='materialpurchasedetailview-r66601ae46c5127b1-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-material_code`} data-api-map-var-name='item'>{item.material_code}</TableCell>
                          <TableCell className="px-6 py-4" data-api-unique-id='materialpurchasedetailview-r2d4949a9941a706c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            <div className="flex flex-col max-w-[200px]" data-api-unique-id='materialpurchasedetailview-rbc06aadcccab1867-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                              <span className="text-sm font-bold truncate text-foreground" data-api-unique-id='materialpurchasedetailview-r3a3f399ee5e5c359-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-material_name`} data-api-map-var-name='item'>{item.material_name}</span>
                              <span className="text-[10px] font-bold uppercase text-muted-foreground/70" data-api-unique-id='materialpurchasedetailview-r9d1b6c6a28f0e446-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' data-api-bind-info={`data.items-${index}-measurement_unit`} data-api-map-var-name='item'>{item.measurement_unit}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right px-6 py-4 font-mono text-sm" data-api-unique-id='materialpurchasedetailview-r20250f6fd7f0f089-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                          <TableCell className="text-right px-6 py-4 font-mono text-sm font-semibold" data-api-unique-id='materialpurchasedetailview-r3966da825399f14d-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>{item.quantity.toFixed(3)}</TableCell>
                          <TableCell className="text-right px-6 py-4 font-mono text-sm font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-rbe858c32728370d7-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            {item.line_total.toLocaleString('en-US', {
                          minimumFractionDigits: 2
                        })}
                          </TableCell>
                          <TableCell className="text-center px-6 py-4" data-api-unique-id='materialpurchasedetailview-r959edec893d0eeaf-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 hover:bg-primary hover:text-primary-foreground transition-all" onClick={() => handlers.handleNavigateToStockAudit(item.raw_material_id)} data-api-unique-id='materialpurchasedetailview-r8bf1ec599a68fa5a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                              <Activity className="h-4 w-4" data-api-unique-id='materialpurchasedetailview-r6213050e08821710-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Disbursement History */}
              <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='materialpurchasedetailview-rdeac287f3ff12b53-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <CardHeader className="flex flex-row items-center gap-3 bg-muted/10 border-b border-border px-6 py-4" data-api-unique-id='materialpurchasedetailview-ra5d9e2cb1cfa96d4-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="bg-accent/20 p-2 rounded" data-api-unique-id='materialpurchasedetailview-r5d14ac388d98bcf7-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <History className="h-4 w-4 text-accent-foreground" data-api-unique-id='materialpurchasedetailview-ra497a64c69b3d3ce-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                  </div>
                  <CardTitle className="font-header text-lg font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-ra73b30ed12251759-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Disbursement Ledger</CardTitle>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='materialpurchasedetailview-r8ab4d8e53a844371-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <Table data-api-unique-id='materialpurchasedetailview-rb298b3dee0d39c3c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <TableHeader className="bg-muted/30" data-api-unique-id='materialpurchasedetailview-rf7f0820f909b97aa-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <TableRow className="border-b border-border" data-api-unique-id='materialpurchasedetailview-r54a7f55b14daae4a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rbaa665fb45a7b514-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Reference</TableHead>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rd785dcb07cf23e88-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Timestamp</TableHead>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r0bdded95d4e07f77-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Mechanism</TableHead>
                        <TableHead className="text-right px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rbd1b55a6ca6abfb1-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Allocation</TableHead>
                        <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r72999dc09df0b618-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Issuer</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='materialpurchasedetailview-r07a2fce93c1504a6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      {data.payments.length === 0 ? <TableRow data-api-unique-id='materialpurchasedetailview-r517069c04a1ccd20-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                          <TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic" data-api-unique-id='materialpurchasedetailview-r87e2840e0eb2c791-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>No allocation logs found.</TableCell>
                        </TableRow> : data.payments.map((payment, index) => <TableRow key={payment.payment_id} className="border-b border-border/50 hover:bg-muted/20 transition-colors" data-api-unique-id='materialpurchasedetailview-r418331b20ae9f877-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                          <TableCell className="px-6 py-4" data-api-unique-id='materialpurchasedetailview-rb99df10ec3b706b3-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            <div className="flex flex-col" data-api-unique-id='materialpurchasedetailview-rb9d9ae4dfcbb7d45-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                              <span className="font-mono text-xs font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-r82e787f68e714315-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1' data-api-bind-info={`data.payments-${index}-payment_code`} data-api-map-var-name='payment'>{payment.payment_code}</span>
                              <span className="text-[10px] font-medium text-muted-foreground" data-api-unique-id='materialpurchasedetailview-ra005bd75a6a5ca69-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>{payment.reference || 'N/A'}</span>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-xs font-medium" data-api-unique-id='materialpurchasedetailview-rcc725cc3c3adf0f8-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>{new Date(payment.payment_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}</TableCell>
                          <TableCell className="px-6 py-4" data-api-unique-id='materialpurchasedetailview-r0bcaf7387875c287-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            <Badge variant="outline" className="text-[9px] uppercase font-bold tracking-tighter bg-muted/50 border-border" data-api-unique-id='materialpurchasedetailview-r5f0b9ad5866fa91b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                              {PAYMENT_METHOD_LABELS[payment.payment_method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right px-6 py-4 font-mono font-bold text-primary" data-api-unique-id='materialpurchasedetailview-r60f817c16467064a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                            {payment.amount.toLocaleString('en-US', {
                          minimumFractionDigits: 2
                        })}
                          </TableCell>
                          <TableCell className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-re3c189b2fae053b1-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>{payment.created_by_name || 'System'}</TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Contextual Metadata */}
            <div className="lg:col-span-4 space-y-6" data-api-unique-id='materialpurchasedetailview-rabd99ef3ab9a22b7-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              {/* Vendor Information */}
              <Card className="border-border shadow-sm" data-api-unique-id='materialpurchasedetailview-r51fc5616975ad709-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <CardHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4" data-api-unique-id='materialpurchasedetailview-r1dc4b92f833a3308-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="flex items-center gap-2" data-api-unique-id='materialpurchasedetailview-r1eef1655e17d773f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <User className="h-4 w-4 text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r207f5a9f72c782e6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                    <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r2346387fae5c23d2-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Vendor Profile</CardTitle>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-primary text-[10px] font-bold uppercase hover:bg-primary/5" onClick={() => handlers.handleNavigateToSupplierProfile(data.supplier.supplier_id)} data-api-unique-id='materialpurchasedetailview-ra17c2d122a11412b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    Registry <ArrowUpRight className="ml-1 h-3 w-3" data-api-unique-id='materialpurchasedetailview-rd179291bf73e67b5-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                  </Button>
                </CardHeader>
                <CardContent className="p-6 space-y-4" data-api-unique-id='materialpurchasedetailview-r05f33916ce459347-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="space-y-3.5" data-api-unique-id='materialpurchasedetailview-r125c47e9fcc286ef-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <div className="flex justify-between items-start" data-api-unique-id='materialpurchasedetailview-r9c7c09e31525459d-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-r7a7a7054d15d0bde-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Identity</span>
                      <span className="text-sm font-extrabold text-foreground text-right" data-api-unique-id='materialpurchasedetailview-r7131883a26855d55-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{data.supplier.supplier_name}</span>
                    </div>
                    <div className="flex justify-between items-center" data-api-unique-id='materialpurchasedetailview-rc73f9dadb62d9733-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-r1e9a2afac29bc8ab-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>System ID</span>
                      <span className="text-[11px] font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border" data-api-unique-id='materialpurchasedetailview-r1258bee57c43b630-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{data.supplier.supplier_code}</span>
                    </div>
                    <div className="flex justify-between items-center" data-api-unique-id='materialpurchasedetailview-r2ee770740cb33571-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-ra63b2dc732f440b0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Compliance</span>
                      <Badge className={data.supplier.supplier_status === 'ACTIVE' ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20' : 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20'} data-api-unique-id='materialpurchasedetailview-raf72212da603ceda-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                        {SUPPLIER_STATUS_LABELS[data.supplier.supplier_status]}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Lifecycle Analytics */}
              <Card className="border-border shadow-sm" data-api-unique-id='materialpurchasedetailview-r3fd8ce097c0ca55d-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <CardHeader className="flex flex-row items-center gap-2 border-b border-border px-6 py-4" data-api-unique-id='materialpurchasedetailview-r9d8628dfff34d896-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <Clock className="h-4 w-4 text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r5e0115b0b0dd9489-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                  <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r0cff8f9b2cdb3c4e-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Process Timeline</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4" data-api-unique-id='materialpurchasedetailview-r42aed40457078963-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="grid grid-cols-2 gap-4" data-api-unique-id='materialpurchasedetailview-rc561ccb23afa9e68-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <div className="space-y-1" data-api-unique-id='materialpurchasedetailview-r148e5c2811144d23-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='materialpurchasedetailview-r0683230c7d2daa9d-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Purchase Date</p>
                      <p className="text-xs font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-rcfed31bbe5ef3b8f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{new Date(data.purchase_date).toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-1" data-api-unique-id='materialpurchasedetailview-r35851c4f26697ba4-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='materialpurchasedetailview-rfd0c85dc1191fa67-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Created By</p>
                      <p className="text-xs font-bold text-foreground" data-api-unique-id='materialpurchasedetailview-r7b0eb65cca9562d1-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{data.created_by_name || 'Root'}</p>
                    </div>
                  </div>
                  <Separator className="bg-border/50" data-api-unique-id='materialpurchasedetailview-rb60fcc2b2b460afb-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                  <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-r73bd64d6825b92ea-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <div className="flex justify-between items-center" data-api-unique-id='materialpurchasedetailview-r9dd52421a78ef6c7-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-re4061bc6bfcd968b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Entry Registered</span>
                      <span className="text-[10px] font-medium text-foreground/80" data-api-unique-id='materialpurchasedetailview-rc2ee8ea56c8c5860-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{new Date(data.created_at).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center" data-api-unique-id='materialpurchasedetailview-r9d2aef8e52b73aee-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase" data-api-unique-id='materialpurchasedetailview-rdf41c4de76286c4f-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Last Transaction</span>
                      <span className="text-[10px] font-medium text-foreground/80" data-api-unique-id='materialpurchasedetailview-rf67cd1514f6f4e45-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>{new Date(data.updated_at).toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Administrative Notes */}
              <Card className="border-border shadow-sm" data-api-unique-id='materialpurchasedetailview-rd56b7d4b586f05c2-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <CardHeader className="flex flex-row items-center gap-2 border-b border-border px-6 py-4" data-api-unique-id='materialpurchasedetailview-r6a8d947f98a0fe61-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <FileText className="h-4 w-4 text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rd2259d7e8f010a05-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                  <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rb28a5a7dee25245b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Procurement Remarks</CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id='materialpurchasedetailview-r463b501dae86ba93-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <div className="bg-muted/40 p-4 rounded-md border border-border border-dashed" data-api-unique-id='materialpurchasedetailview-r682b8995009c8fd0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                    <p className="text-xs leading-relaxed text-muted-foreground italic font-medium" data-api-unique-id='materialpurchasedetailview-r6b16bef280ce05af-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                      {data.notes || 'No administrative annotations recorded for this acquisition sequence.'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button variant="outline" className="w-full justify-between h-11 border-border bg-card text-[10px] font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all group" onClick={handlers.handleNavigateToGlobalAudit} data-api-unique-id='materialpurchasedetailview-r5866cb988f953b68-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <span className="flex items-center gap-2" data-api-unique-id='materialpurchasedetailview-rff06b3154e6c76dc-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <Activity className="h-4 w-4" data-api-unique-id='materialpurchasedetailview-r3486094eb7768e54-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' /> Global Audit Chain
                </span>
                <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id='materialpurchasedetailview-r2208f0406d1b3290-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Register Payment Modal */}
      <Dialog open={isPaymentModalOpen} onOpenChange={handlers.setIsPaymentModalOpen} data-api-unique-id='materialpurchasedetailview-rf9a5aa714c2b619e-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
        <DialogContent className="max-w-md bg-card border-border sm:rounded-lg overflow-auto max-h-[90vh] p-0 shadow-2xl" data-api-unique-id='materialpurchasedetailview-raa4582a5531d3a34-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
          <DialogHeader className="p-6 border-b border-border bg-muted/20" data-api-unique-id='materialpurchasedetailview-r94131b379a602452-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            <DialogTitle className="font-header text-lg font-bold flex items-center gap-3" data-api-unique-id='materialpurchasedetailview-rcb22f3467bf69358-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <div className="bg-primary p-2 rounded-sm" data-api-unique-id='materialpurchasedetailview-r3882ba310195423c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Wallet className="h-4 w-4 text-primary-foreground" data-api-unique-id='materialpurchasedetailview-r040dc42a1aafd8a0-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
              </div>
              Capital Disbursement
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 space-y-6" data-api-unique-id='materialpurchasedetailview-r25f9ea67459c7bc3-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-r412c8d63a5249408-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <div className="flex justify-between items-center" data-api-unique-id='materialpurchasedetailview-r90286d1482fb6714-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r69fe3f2b63aa890c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Allocation Amount</Label>
                <Badge variant="outline" className="text-[9px] font-bold border-primary/20 text-primary" data-api-unique-id='materialpurchasedetailview-r4560cbd4eb24a022-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  Available: {data.remaining_amount.toFixed(2)}
                </Badge>
              </div>
              <Input type="number" className="bg-muted/30 border-input font-mono text-sm focus:ring-1 focus:ring-primary h-11 px-4" value={paymentForm.amount} onChange={e => handlers.handleFormChange('amount', parseFloat(e.target.value) || 0)} placeholder="0.00" max={data.remaining_amount} data-api-unique-id='materialpurchasedetailview-ra118cc9aba803a46-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
            </div>

            <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-r5b7972d287aaf500-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rfc8f15353c3c89fd-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Settlement Channel</Label>
              <Select value={paymentForm.paymentMethod} onValueChange={val => handlers.handleFormChange('paymentMethod', val as PaymentMethod)} data-api-unique-id='materialpurchasedetailview-rf37abab5db77f603-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <SelectTrigger className="bg-muted/30 border-input h-11 px-4 text-sm font-semibold" data-api-unique-id='materialpurchasedetailview-rb8bba51865588e4c-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  <SelectValue placeholder="Identify Channel" data-api-unique-id='materialpurchasedetailview-rc2d33f47471768ae-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='materialpurchasedetailview-rc23958814138da52-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                  {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} className="text-sm font-medium focus:bg-primary focus:text-primary-foreground" data-api-unique-id='materialpurchasedetailview-rf3952faa60220e1a-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' data-api-in-loop='1'>
                      {PAYMENT_METHOD_LABELS[method]}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4" data-api-unique-id='materialpurchasedetailview-r40e9301e7179fa30-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-r798846e74779a215-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r472aed6ae0043b46-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Registry Date</Label>
                <Input type="date" className="bg-muted/30 border-input h-11 px-4 text-xs font-semibold" value={paymentForm.paymentDate} onChange={e => handlers.handleFormChange('paymentDate', e.target.value)} data-api-unique-id='materialpurchasedetailview-r4fa29d2e681da4ff-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
              </div>
              <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-rb15510e34f3c9b82-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-r44fe01af03dca571-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>TXN Reference</Label>
                <Input className="bg-muted/30 border-input h-11 px-4 text-xs font-semibold" value={paymentForm.reference} onChange={e => handlers.handleFormChange('reference', e.target.value)} placeholder="X-REF-ID" data-api-unique-id='materialpurchasedetailview-r3892956e81709b22-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
              </div>
            </div>

            <div className="space-y-2.5" data-api-unique-id='materialpurchasedetailview-r380bba1a716233f9-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='materialpurchasedetailview-rd4f64d2cb7f73371-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>Transaction Logs</Label>
              <Textarea className="bg-muted/30 border-input min-h-[100px] px-4 py-3 text-sm font-medium" value={paymentForm.notes} onChange={e => handlers.handleFormChange('notes', e.target.value)} placeholder="Disbursement context..." data-api-unique-id='materialpurchasedetailview-r384d53e384edbeca-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView' />
            </div>
          </div>

          <DialogFooter className="p-6 border-t border-border bg-muted/10 gap-3" data-api-unique-id='materialpurchasedetailview-r1ed1ab886a4feb04-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
            <Button variant="outline" className="flex-1 h-11 font-bold uppercase text-[10px] tracking-widest" onClick={() => handlers.setIsPaymentModalOpen(false)} data-api-unique-id='materialpurchasedetailview-r049e65b497d623f6-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              Abort
            </Button>
            <Button className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase text-[10px] tracking-widest shadow-md" onClick={handlers.handleRegisterPayment} disabled={submitting || paymentForm.amount <= 0 || paymentForm.amount > data.remaining_amount} data-api-unique-id='materialpurchasedetailview-r1f988bca7d435f1b-s1470795947' data-api-unique-page-name='src/backend/components/MaterialPurchaseDetailView'>
              {submitting ? 'Synchronizing...' : 'Authorize Settle'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};