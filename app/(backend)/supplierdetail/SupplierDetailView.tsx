'use client'

import React from 'react';
import { useRouter } from 'next/navigation';
import { MaterialPurchaseDetail } from '@/backend/route-params';
import type { SupplierDetailState, SupplierDetailHandlers } from '@/backend/hooks/useSupplierDetail';
import { toast } from "sonner";
import { 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  CreditCard, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Package, 
  RotateCcw, 
  ShieldCheck,
  Edit2,
  PlusCircle,
  Download,
  AlertCircle
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";

interface Props {
  state: SupplierDetailState;
  handlers: SupplierDetailHandlers;
}

export const SupplierDetailView = ({ state, handlers }: Props) => {
  const router = useRouter();

  if (!state.supplierId) {
    return (
      <div className="flex h-[60vh] items-center justify-center bg-background p-8">
        <div className="text-center space-y-4">
          <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
          <p className="text-muted-foreground font-body">Missing Supplier ID. Please navigate from the Supplier List.</p>
        </div>
      </div>
    );
  }

  if (state.loadingDetail) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="space-y-4 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-muted-foreground font-body">Loading supplier details...</p>
        </div>
      </div>
    );
  }

  if (!state.detail) {
    return (
      <div className="flex h-[60vh] items-center justify-center bg-background">
        <p className="text-muted-foreground font-body">Supplier not found or unable to load.</p>
      </div>
    );
  }

  const { detail } = state;

  return (
    <div className="min-h-screen bg-background text-foreground font-body pb-12">
      {/* 1. Page Header Module */}
      <section className="border-b border-border bg-card/30" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <nav className="flex items-center space-x-2 text-xs text-muted-foreground uppercase tracking-wider mb-2">
                <span>System Root</span>
                <ChevronRight className="h-3 w-3" />
                <span>Supplier Management</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">Supplier Profile</span>
              </nav>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">
                  {detail.supplier_name}
                </h1>
                <Badge variant={detail.system_status === 'ACTIVE' ? 'default' : 'secondary'} className="rounded-sm">
                  {state.STATUS_LABELS[detail.system_status]}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="font-mono bg-muted px-1.5 py-0.5 rounded text-xs uppercase">ID: {detail.supplier_code}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button onClick={handlers.handleEditClick} variant="outline" className="h-9 gap-2">
                <Edit2 className="h-4 w-4" />
                Edit Details
              </Button>
              <Button onClick={() => toast("Create Purchase Order functionality requires module routing")} variant="outline" className="h-9 gap-2">
                <PlusCircle className="h-4 w-4" />
                Create PO
              </Button>
              <Button onClick={handlers.openPaymentModal} variant="default" className="h-9 gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <CreditCard className="h-4 w-4" />
                Record Payment
              </Button>
              <Button onClick={handlers.handleExportStatement} variant="secondary" className="h-9 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                <Download className="h-4 w-4" />
                Export Statement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Ribbon */}
      <section data-controller-name="Performance Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 pb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Outstanding Balance</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="text-2xl font-bold font-display text-destructive">{detail.outstanding_balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                <div className="mt-1 flex items-center text-[10px] text-muted-foreground">
                  <TrendingUp className="mr-1 h-3 w-3 text-destructive" />
                  UNPAID LIABILITIES
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 pb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Delivery Reliability</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="text-2xl font-bold font-display text-success">{detail.delivery_reliability.toFixed(1)}%</div>
                <div className="mt-1 flex items-center text-[10px] text-muted-foreground">
                  <ShieldCheck className="mr-1 h-3 w-3 text-success" />
                  TIMELY FULFILLMENT
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 pb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Avg. Lead Time</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="text-2xl font-bold font-display">{detail.average_lead_time_days} <span className="text-sm font-normal text-muted-foreground">Days</span></div>
                <div className="mt-1 flex items-center text-[10px] text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  ORDER TO DELIVERY
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 pb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Return Rate</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="text-2xl font-bold font-display text-warning">{detail.return_rate.toFixed(2)}%</div>
                <div className="mt-1 flex items-center text-[10px] text-muted-foreground">
                  <RotateCcw className="mr-1 h-3 w-3 text-warning" />
                  MATERIAL QUALITY
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 pb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-tight">Total Volume</p>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="text-2xl font-bold font-display text-info">{detail.total_purchase_volume.toLocaleString(undefined, { minimumFractionDigits: 0 })}</div>
                <div className="mt-1 flex items-center text-[10px] text-muted-foreground">
                  <Package className="mr-1 h-3 w-3 text-info" />
                  LIFETIME PURCHASE
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Core Profile & Commercial Data Grid */}
      <section data-controller-name="Core Profile Grid">
        <div className="container mx-auto px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Identity & Contact Info */}
            <Card className="bg-card border-border h-full">
              <CardHeader className="border-b border-border/50 py-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Identity & Contact Info</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Phone Number</p>
                      <p className="text-sm font-medium">{detail.phone || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Email Address</p>
                      <p className="text-sm font-medium break-all">{detail.email || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Physical Address</p>
                      <p className="text-sm font-medium leading-relaxed">{detail.address || 'N/A'}</p>
                    </div>
                  </div>
                </div>
                <Separator className="bg-border/50" />
                <div className="space-y-2">
                  <p className="text-[10px] text-muted-foreground uppercase">Operational Remarks</p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 italic">
                    {detail.notes || 'No remarks recorded.'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Commercial Terms */}
            <Card className="bg-card border-border h-full">
              <CardHeader className="border-b border-border/50 py-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Commercial & Contractual</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CreditCard className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Payment Terms</p>
                      <p className="text-sm font-semibold text-info">{detail.payment_terms || 'Standard'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Account Created</p>
                      <p className="text-sm font-medium">{new Date(detail.created_at).toLocaleDateString()}</p>
                      <p className="text-[10px] text-muted-foreground">{new Date(detail.created_at).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase">Last Profile Update</p>
                      <p className="text-sm font-medium">{new Date(detail.updated_at).toLocaleDateString()}</p>
                      <p className="text-[10px] text-muted-foreground">{new Date(detail.updated_at).toLocaleTimeString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Material Summary */}
            <Card className="bg-card border-border h-full">
              <CardHeader className="border-b border-border/50 py-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Material Coverage</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase mb-3">Approved Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {detail.material_categories.length > 0 ? (
                      detail.material_categories.map(cat => (
                        <Badge key={cat} variant="secondary" className="bg-muted text-muted-foreground hover:bg-muted border-none rounded-sm px-2 py-0.5 text-[10px]">
                          {cat}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">No categories tagged</span>
                    )}
                  </div>
                </div>
                <Separator className="bg-border/50" />
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase mb-3">Materials Catalog</p>
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                    {detail.raw_materials.length > 0 ? (
                      detail.raw_materials.map(rm => (
                        <div key={rm.material_id} className="flex items-center justify-between border-b border-border/30 pb-2 last:border-0 last:pb-0">
                          <div>
                            <p className="text-sm font-medium leading-none">{rm.material_name}</p>
                            <p className="text-[10px] text-muted-foreground mt-1 font-mono uppercase">{rm.material_code}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm font-bold ${rm.current_quantity <= rm.low_stock_threshold ? 'text-destructive' : 'text-foreground'}`}>
                              {rm.current_quantity} {rm.measurement_unit}
                            </p>
                            <p className="text-[10px] text-muted-foreground">Stock Level</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No raw materials linked.</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Transactional Data Matrices */}
      <section data-controller-name="Transactional History">
        <div className="container mx-auto px-8">
          <Tabs defaultValue="purchases" className="w-full">
            <div className="flex items-center justify-between border-b border-border mb-4">
              <TabsList className="h-10 bg-transparent gap-6 rounded-none p-0">
                <TabsTrigger 
                  value="purchases" 
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-10 px-0 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground"
                >
                  Purchase History
                </TabsTrigger>
                <TabsTrigger 
                  value="payments" 
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-10 px-0 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground"
                >
                  Payment Records
                </TabsTrigger>
                <TabsTrigger 
                  value="returns" 
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-10 px-0 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground"
                >
                  Return Documents
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Purchase History Tab */}
            <TabsContent value="purchases" className="m-0 border-none p-0">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-xs uppercase font-semibold">Date</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Purchase Code</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Value</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Paid / Balance</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-center">Status</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.loadingPurchases ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">Loading purchases...</TableCell></TableRow>
                    ) : state.purchases.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No purchase records found.</TableCell></TableRow>
                    ) : (
                      state.purchases.map(p => (
                        <TableRow key={p.purchase_id} className="border-border hover:bg-accent/30">
                          <TableCell className="text-sm">{new Date(p.purchase_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm font-mono font-medium">{p.purchase_code}</TableCell>
                          <TableCell className="text-sm font-bold text-right">{p.total_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                          <TableCell className="text-right">
                            <div className="text-sm font-medium text-success">{p.paid_amount.toFixed(2)}</div>
                            <div className="text-[10px] text-destructive">{p.remaining_amount.toFixed(2)}</div>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant={p.payment_status === 'FULLY_PAID' ? 'default' : p.payment_status === 'UNPAID' ? 'destructive' : 'outline'} className="text-[10px] px-1.5 py-0">
                              {state.PURCHASE_PAYMENT_STATUS_LABELS[p.payment_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-8 text-xs text-primary hover:text-primary-foreground hover:bg-primary"
                              onClick={() => MaterialPurchaseDetail.navigateToWithPurchaseId(router, { purchaseId: p.purchase_id })}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-4 border-t border-border bg-muted/20">
                  <div className="text-xs text-muted-foreground">
                    Total: <span className="font-semibold text-foreground">{state.purchasesTotal}</span> records
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.purchasesPage <= 1} 
                      onClick={() => handlers.loadPurchases(state.purchasesPage - 1)}
                    >
                      Prev
                    </Button>
                    <span className="text-xs font-medium px-3">Page {state.purchasesPage}</span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.purchasesPage * state.PAGE_SIZE >= state.purchasesTotal} 
                      onClick={() => handlers.loadPurchases(state.purchasesPage + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Payment Records Tab */}
            <TabsContent value="payments" className="m-0 border-none p-0">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-xs uppercase font-semibold">Date</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Payment Code</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Method</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Ref ID</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Amount</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Linked PO</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.loadingPayments ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">Loading payments...</TableCell></TableRow>
                    ) : state.payments.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No payment records found.</TableCell></TableRow>
                    ) : (
                      state.payments.map(p => (
                        <TableRow key={p.payment_id} className="border-border hover:bg-accent/30">
                          <TableCell className="text-sm">{new Date(p.payment_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm font-mono font-medium">{p.payment_code}</TableCell>
                          <TableCell className="text-sm">
                            <Badge variant="outline" className="text-[10px] uppercase">{state.PAYMENT_METHOD_LABELS[p.payment_method]}</Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{p.reference || '-'}</TableCell>
                          <TableCell className="text-sm font-bold text-right text-success">{p.payment_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                          <TableCell className="text-sm font-mono text-primary">{p.linked_purchase_code || '-'}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-4 border-t border-border bg-muted/20">
                  <div className="text-xs text-muted-foreground">
                    Total: <span className="font-semibold text-foreground">{state.paymentsTotal}</span> records
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.paymentsPage <= 1} 
                      onClick={() => handlers.loadPayments(state.paymentsPage - 1)}
                    >
                      Prev
                    </Button>
                    <span className="text-xs font-medium px-3">Page {state.paymentsPage}</span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.paymentsPage * state.PAGE_SIZE >= state.paymentsTotal} 
                      onClick={() => handlers.loadPayments(state.paymentsPage + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Return Documents Tab */}
            <TabsContent value="returns" className="m-0 border-none p-0">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-xs uppercase font-semibold">Date</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Return Code</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Status</TableHead>
                      <TableHead className="text-xs uppercase font-semibold">Reason Category</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Financial Impact</TableHead>
                      <TableHead className="text-xs uppercase font-semibold text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.loadingReturns ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">Loading returns...</TableCell></TableRow>
                    ) : state.returns.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No return documents found.</TableCell></TableRow>
                    ) : (
                      state.returns.map(r => (
                        <TableRow key={r.return_id} className="border-border hover:bg-accent/30">
                          <TableCell className="text-sm">{new Date(r.return_date).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm font-mono font-medium">{r.return_code}</TableCell>
                          <TableCell>
                            <Badge variant={r.return_status === 'PROCESSED' ? 'default' : r.return_status === 'CANCELLED' ? 'destructive' : 'outline'} className="text-[10px] px-1.5 py-0">
                              {state.RETURN_STATUS_LABELS[r.return_status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{r.reason_category}</TableCell>
                          <TableCell className="text-sm font-bold text-right text-destructive">{r.financial_impact.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-8 text-xs text-primary hover:text-primary-foreground hover:bg-primary"
                              onClick={() => toast("Return details view routing required")}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between p-4 border-t border-border bg-muted/20">
                  <div className="text-xs text-muted-foreground">
                    Total: <span className="font-semibold text-foreground">{state.returnsTotal}</span> records
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.returnsPage <= 1} 
                      onClick={() => handlers.loadReturns(state.returnsPage - 1)}
                    >
                      Prev
                    </Button>
                    <span className="text-xs font-medium px-3">Page {state.returnsPage}</span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-20 text-xs"
                      disabled={state.returnsPage * state.PAGE_SIZE >= state.returnsTotal} 
                      onClick={() => handlers.loadReturns(state.returnsPage + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Record Payment Dialog */}
      <Dialog open={state.isPaymentModalOpen} onOpenChange={handlers.setIsPaymentModalOpen}>
        <DialogContent className="max-w-md bg-card border-border overflow-auto h-auto max-h-[90vh] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-xl font-display font-bold">Record Supplier Payment</DialogTitle>
          </DialogHeader>
          
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Payment Amount</label>
                <Input 
                  type="number" 
                  min="0.01" 
                  step="0.01" 
                  disabled={state.submittingPayment}
                  value={state.paymentForm.amount} 
                  onChange={(e) => handlers.handlePaymentFormChange('amount', e.target.value)} 
                  placeholder="0.00"
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Payment Method</label>
                <Select disabled={state.submittingPayment} value={state.paymentForm.payment_method} onValueChange={(v) => handlers.handlePaymentFormChange('payment_method', v as any)}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue placeholder="Select Method" />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm">
                    {Object.entries(state.PAYMENT_METHOD_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="text-sm rounded-sm">{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Payment Date</label>
                <Input 
                  type="date" 
                  disabled={state.submittingPayment}
                  value={state.paymentForm.payment_date} 
                  onChange={(e) => handlers.handlePaymentFormChange('payment_date', e.target.value)} 
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-muted-foreground">Reference ID</label>
                <Input 
                  type="text" 
                  disabled={state.submittingPayment}
                  value={state.paymentForm.reference} 
                  onChange={(e) => handlers.handlePaymentFormChange('reference', e.target.value)} 
                  placeholder="Ref / Cheque No"
                  className="bg-background border-border"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-muted-foreground">Allocate to Purchase (Optional)</label>
              <Select disabled={state.submittingPayment} value={state.paymentForm.purchase_id} onValueChange={(v) => handlers.handlePaymentFormChange('purchase_id', v)}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue placeholder="General Account Payment" />
                </SelectTrigger>
                <SelectContent className="rounded-sm">
                  <SelectItem value="" className="rounded-sm">-- General Account --</SelectItem>
                  {state.unpaidPurchases.map(p => (
                    <SelectItem key={p.purchase_id} value={p.purchase_id} className="rounded-sm">
                      {p.purchase_code} (Bal: {p.remaining_amount.toFixed(2)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-muted-foreground">Notes</label>
              <Textarea 
                disabled={state.submittingPayment}
                value={state.paymentForm.notes} 
                onChange={(e) => handlers.handlePaymentFormChange('notes', e.target.value)} 
                placeholder="Add audit notes here..."
                className="bg-background border-border resize-none h-24"
              />
            </div>
          </div>

          <DialogFooter className="p-6 pt-0 border-t border-border mt-4 flex gap-2">
            <Button variant="outline" className="h-10 px-6" onClick={() => handlers.setIsPaymentModalOpen(false)}>Cancel</Button>
            <Button 
              variant="default" 
              className="h-10 px-8 bg-primary text-primary-foreground" 
              onClick={handlers.submitPayment} 
              disabled={state.submittingPayment}
            >
              {state.submittingPayment ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
