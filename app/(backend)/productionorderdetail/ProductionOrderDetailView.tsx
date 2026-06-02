'use client';

import React from 'react';
import type { InventoryItemType } from '@/backend/actions/ProductionOrderDetail';
import type { ProductionOrderDetailState, ProductionOrderDetailHandlers } from '@/backend/hooks/useProductionOrderDetail';
import { 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  PlusCircle, 
  History, 
  Users, 
  ClipboardList, 
  AlertTriangle, 
  ArrowRightLeft, 
  Calendar, 
  User, 
  ExternalLink,
  Settings2,
  Package,
  Activity,
  ArrowUpRight,
  UserCheck
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"; // Note: standard dialog used as base
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

// Standard Shadcn Dialog alias for consistency
const BaseDialog = ({ open, onOpenChange, children }: { open: boolean, onOpenChange: (open: boolean) => void, children: React.ReactNode }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>{children}</Dialog>
);

interface Props {
  state: ProductionOrderDetailState;
  handlers: ProductionOrderDetailHandlers;
}

export const ProductionOrderDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    data,
    isCompleteDialogOpen,
    isSubmittingComplete,
    completeForm,
    isWasteDialogOpen,
    isSubmittingWaste,
    loadingWasteOptions,
    wasteOptions,
    wasteForm,
    isCancelDialogOpen,
    isCancelling,
    isStarting,
    movementFilter,
    filteredMovements,
    progressPercentage,
    badgeVariant,
    STATUS_LABELS,
    ITEM_TYPE_LABELS
  } = state;

  const {
    goToEdit,
    goToFinalProduct,
    goToRawMaterial,
    goToDamagedList,
    goToMovementLogFull,
    handleStartProduction,
    handleCancelProduction,
    handleCompleteFormChange,
    openCompleteDialog,
    submitCompleteProduction,
    handleWasteFormChange,
    openWasteDialog,
    submitWaste,
    setIsCancelDialogOpen,
    setIsCompleteDialogOpen,
    setIsWasteDialogOpen,
    setMovementFilter,
    reload
  } = handlers;

  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute h-full w-full animate-spin rounded-full border-4 border-primary/20 border-t-primary"></div>
          <Activity className="h-8 w-8 text-primary animate-pulse" />
        </div>
        <p className="mt-4 text-sm font-header font-bold uppercase tracking-widest text-muted-foreground">Synchronizing ERP Data</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto px-8 py-12">
        <Alert variant="destructive" className="border-destructive/50">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Order Synchronization Failed</AlertTitle>
          <AlertDescription className="mt-2 flex flex-col gap-4">
            <p>The production record could not be retrieved. This may be due to insufficient permissions or a network interruption.</p>
            <Button onClick={reload} variant="outline" className="w-fit">Retry Connection</Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 font-body text-foreground">
      {/* --- Section: Global Header --- */}
      <section className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md" data-controller-name="Operational Control Header">
        <div className="container mx-auto px-8 py-5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
            <span>Operations</span>
            <ChevronRight className="h-3 w-3" />
            <span>Manufacturing</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary">{data.production_code}</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-4">
                <h1 className="text-3xl font-header font-bold tracking-tight text-slate-900">{data.production_code}</h1>
                <Badge variant={badgeVariant} className="px-3 py-1 text-[11px] font-black uppercase tracking-tight ring-1 ring-inset shadow-sm">
                  {STATUS_LABELS[data.status]}
                </Badge>
              </div>
              <button 
                onClick={goToFinalProduct}
                className="group flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <Package className="h-4 w-4" />
                <span>SKU: {data.product_name}</span>
                <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && (
                <Button variant="outline" size="sm" onClick={goToEdit} className="h-10 font-bold border-slate-200 hover:bg-slate-50">
                  <Edit3 className="mr-2 h-4 w-4" /> Modify Plan
                </Button>
              )}
              
              {data.status === 'PLANNED' && (
                <Button size="sm" onClick={handleStartProduction} disabled={isStarting} className="h-10 font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm">
                  <Play className="mr-2 h-4 w-4 fill-current" /> 
                  {isStarting ? "Processing..." : "Release to Production"}
                </Button>
              )}
              
              {data.status === 'IN_PROGRESS' && (
                <Button size="sm" onClick={openCompleteDialog} className="h-10 font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm">
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Finalize Output
                </Button>
              )}
              
              {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && (
                <Button variant="destructive" size="sm" onClick={() => setIsCancelDialogOpen(true)} className="h-10 font-bold shadow-sm">
                  <XCircle className="mr-2 h-4 w-4" /> Void Order
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- Section: KPI Dashboard --- */}
      <section className="w-full bg-white border-b" data-controller-name="Production KPI Scorecard">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Planned Target</p>
                    <p className="mt-2 text-3xl font-header font-bold">{data.planned_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1">Units Allocated</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Actual Yield</p>
                    <p className="mt-2 text-3xl font-header font-bold text-emerald-600">{data.produced_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1">Confirmed Good Stock</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Total Waste</p>
                    <p className="mt-2 text-3xl font-header font-bold text-rose-600">{data.waste_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1">Defective / Loss</p>
                  </div>
                  <div className="rounded-lg bg-rose-50 p-3 text-rose-600">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Completion Progress</p>
                  <span className="text-sm font-black text-primary">{progressPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3 bg-slate-100" />
                <p className="mt-4 text-xs font-medium text-muted-foreground">Operational Efficiency Ratio</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* --- Section: Main Content Grid --- */}
      <section className="container mx-auto px-8 py-10" data-controller-name="Operational Logistics Matrix">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Workspace (Col 8) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Table: Raw Materials */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded text-blue-700">
                      <Settings2 className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-header font-bold">Material Consumption Ledger</CardTitle>
                      <CardDescription className="text-xs">Real-time resource allocation and inventory variance</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">SKU Code</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Item Description</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider">Planned</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider">Consumed</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider">Variance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.materials.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No linked material resources found.</TableCell></TableRow>
                    ) : (
                      data.materials.map((mat) => (
                        <TableRow key={mat.material_id} className="group hover:bg-slate-50/50">
                          <TableCell className="px-6 font-mono text-xs font-bold text-slate-500">{mat.material_code}</TableCell>
                          <TableCell className="px-6">
                            <button onClick={() => goToRawMaterial(mat.material_id)} className="flex items-center gap-1.5 font-bold text-slate-900 hover:text-primary transition-colors">
                              {mat.material_name}
                              <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" />
                            </button>
                          </TableCell>
                          <TableCell className="text-right px-6 text-sm font-medium">{mat.planned_quantity}</TableCell>
                          <TableCell className="text-right px-6 text-sm font-bold text-slate-900">{mat.consumed_quantity}</TableCell>
                          <TableCell className={cn("text-right px-6 text-sm font-black", mat.variance < 0 ? 'text-rose-600' : 'text-emerald-600')}>
                            {mat.variance > 0 ? `+${mat.variance}` : mat.variance}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Table: Waste Records */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 py-4 flex flex-row items-center justify-between space-y-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-100 rounded text-rose-700">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-header font-bold">Defect & Loss Log</CardTitle>
                    <CardDescription className="text-xs">Accountability tracking for process non-conformities</CardDescription>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={openWasteDialog} className="h-8 px-3 font-bold border-rose-200 hover:bg-rose-50 text-rose-700">
                  <PlusCircle className="mr-2 h-3.5 w-3.5" /> Log Waste
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Log Ref</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Item Details</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider">Qty</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Reason</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Responsible</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.waste_records.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No waste events logged for this session.</TableCell></TableRow>
                    ) : (
                      data.waste_records.map((waste) => (
                        <TableRow key={waste.damage_id} className="hover:bg-slate-50/50">
                          <TableCell className="px-6 font-mono text-xs text-slate-500">#{waste.damage_code}</TableCell>
                          <TableCell className="px-6 text-sm font-bold text-slate-800 line-clamp-1">{waste.item_details}</TableCell>
                          <TableCell className="text-right px-6 text-sm font-black text-rose-600">{waste.quantity_lost}</TableCell>
                          <TableCell className="px-6 text-xs text-muted-foreground italic max-w-[140px] truncate">{waste.reason}</TableCell>
                          <TableCell className="px-6">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6 border border-slate-200">
                                <AvatarFallback className="text-[10px] font-bold bg-slate-100 text-slate-600">
                                  {waste.responsible_employee_name?.substring(0, 2).toUpperCase() || 'NA'}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs font-bold text-slate-700">{waste.responsible_employee_name || 'N/A'}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Table: Inventory Movements */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 py-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-200 rounded text-slate-700">
                      <History className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-header font-bold">Stock Movement Audit</CardTitle>
                      <CardDescription className="text-xs">Immutable trail of physical stock transformations</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200">
                    {['ALL', 'PRODUCTION_CONSUMPTION', 'PRODUCTION_OUTPUT'].map((type) => (
                      <Button
                        key={type}
                        variant={movementFilter === type ? 'secondary' : 'ghost'}
                        size="sm"
                        onClick={() => setMovementFilter(type as any)}
                        className={cn(
                          "h-7 px-3 text-[9px] font-black uppercase tracking-tight transition-all",
                          movementFilter === type ? "bg-white shadow-sm text-primary" : "text-muted-foreground"
                        )}
                      >
                        {type === 'ALL' ? 'Total' : type === 'PRODUCTION_CONSUMPTION' ? 'Inbound' : 'Outbound'}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Timestamp</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Transaction</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider">Reference</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider">Δ Qty</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMovements.length === 0 ? (
                      <TableRow><TableCell colSpan={4} className="h-32 text-center text-muted-foreground italic">No filtered transactions recorded.</TableCell></TableRow>
                    ) : (
                      filteredMovements.map((mov) => (
                        <TableRow key={mov.movement_id} className="hover:bg-slate-50/50">
                          <TableCell className="px-6 text-[11px] font-medium text-slate-500">
                            {new Date(mov.timestamp).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </TableCell>
                          <TableCell className="px-6">
                            <Badge variant="outline" className="text-[9px] font-black bg-white px-2 py-0">
                              {mov.movement_type.split('_').pop()}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-sm font-medium text-slate-700">{mov.item_details}</TableCell>
                          <TableCell className={cn("text-right px-6 font-mono font-bold text-sm", Number(mov.quantity_change) < 0 ? 'text-rose-600' : 'text-emerald-600')}>
                            {mov.quantity_change > 0 ? `+${mov.quantity_change}` : mov.quantity_change}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
                <div className="flex justify-center border-t border-slate-100 bg-slate-50/30 p-3">
                  <Button variant="link" size="sm" onClick={() => goToMovementLogFull()} className="text-[11px] font-bold text-slate-500 hover:text-primary uppercase tracking-wider">
                    Analyze Full Audit History <ArrowRightLeft className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats (Col 4) */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Meta: Lifecycle */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 py-4">
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900">
                  <Calendar className="h-4 w-4 text-primary" /> Lifecycle Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Commissioned</span>
                  <span className="font-black text-slate-900">{new Date(data.production_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Closed Out</span>
                  <span className="font-black text-slate-900">
                    {data.actual_completion_date ? new Date(data.actual_completion_date).toLocaleDateString() : <Badge variant="secondary" className="text-[9px] py-0 px-1.5 font-black">ACTIVE</Badge>}
                  </span>
                </div>
                <Separator className="bg-slate-100" />
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Operator</span>
                  <div className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-black text-slate-900">{data.created_by_name || 'System Process'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Meta: Assigned Personnel */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 py-4">
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900">
                  <UserCheck className="h-4 w-4 text-primary" /> Deployment Crew
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {data.crew.length === 0 ? (
                  <div className="p-8 text-center text-xs text-muted-foreground italic font-medium">No labor resources deployed.</div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {data.crew.map((member) => (
                      <div key={member.employee_id} className="flex items-center gap-4 p-4 transition-colors hover:bg-slate-50/50">
                        <Avatar className="h-9 w-9 border-2 border-white shadow-sm ring-1 ring-slate-100">
                          <AvatarFallback className="bg-blue-600 text-white font-black text-[11px] uppercase">
                            {member.employee_name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-slate-900 truncate leading-tight">{member.employee_name}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-slate-400">ID: {member.employee_code}</span>
                            <Badge variant="secondary" className="h-4 px-1.5 text-[8px] font-black uppercase tracking-tight bg-slate-100 border-none">
                              {member.position}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Meta: Admin Remarks */}
            <Card className="border-slate-200 shadow-sm bg-blue-50/20">
              <CardHeader className="border-b bg-slate-50/50 py-4">
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900">
                  <ClipboardList className="h-4 w-4 text-primary" /> Logistical Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-inner">
                  <p className="text-xs leading-relaxed font-medium text-slate-600">
                    {data.notes || 'No operational exceptions or administrative notes recorded for this run.'}
                  </p>
                </div>
              </CardContent>
            </Card>

          </aside>
        </div>
      </section>

      {/* --- Dialogs Framework --- */}

      {/* Dialog: Complete Production */}
      <BaseDialog open={isCompleteDialogOpen} onOpenChange={setIsCompleteDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden">
          <DialogHeader className="p-6 bg-slate-50 border-b">
            <DialogTitle className="text-lg font-black uppercase tracking-tight">Final Batch Validation</DialogTitle>
            <DialogDescription className="text-xs font-medium">Quantify total output and reconcile material delta.</DialogDescription>
          </DialogHeader>
          <div className="p-6 space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Released Quantity (Good Stock)</label>
              <Input 
                type="number" 
                className="h-11 border-slate-200 focus:ring-primary font-bold text-base" 
                value={completeForm.produced_quantity} 
                onChange={e => handleCompleteFormChange('produced_quantity', e.target.value)} 
                disabled={isSubmittingComplete} 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Scrapped Quantity (Loss)</label>
              <Input 
                type="number" 
                className="h-11 border-slate-200 focus:ring-primary font-bold text-base text-rose-600" 
                value={completeForm.waste_quantity} 
                onChange={e => handleCompleteFormChange('waste_quantity', e.target.value)} 
                disabled={isSubmittingComplete} 
              />
            </div>

            {Number(completeForm.waste_quantity) > 0 && (
              <div className="pt-4 space-y-4 border-t border-slate-100">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600">Non-Conformity Reason</label>
                  <Input 
                    placeholder="Brief description of failure" 
                    className="h-10 border-slate-200 text-sm" 
                    value={completeForm.waste_reason} 
                    onChange={e => handleCompleteFormChange('waste_reason', e.target.value)} 
                    disabled={isSubmittingComplete} 
                  />
                </div>
                {wasteOptions && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Responsible Authority</label>
                    <Select value={completeForm.responsible_employee_id} onValueChange={val => handleCompleteFormChange('responsible_employee_id', val)} disabled={isSubmittingComplete}>
                      <SelectTrigger className="h-10 bg-white border-slate-200 text-xs font-bold">
                        <SelectValue placeholder="Select Staff" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none" className="text-xs font-bold">System Default</SelectItem>
                        {wasteOptions.employees.map((emp) => <SelectItem key={emp.id} value={emp.id} className="text-xs font-bold">{emp.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            )}
          </div>
          <DialogFooter className="p-6 bg-slate-50 border-t gap-3">
            <Button variant="ghost" onClick={() => setIsCompleteDialogOpen(false)} disabled={isSubmittingComplete} className="font-bold">Cancel</Button>
            <Button onClick={submitCompleteProduction} disabled={isSubmittingComplete} className="bg-primary px-8 font-black uppercase tracking-widest text-[10px]">
              {isSubmittingComplete ? 'Finalizing...' : 'Close Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>

      {/* Dialog: Log Waste */}
      <BaseDialog open={isWasteDialogOpen} onOpenChange={setIsWasteDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden h-full max-h-[85vh] flex flex-col">
          <DialogHeader className="p-6 bg-slate-50 border-b shrink-0">
            <DialogTitle className="text-lg font-black uppercase tracking-tight">Manual Waste Entry</DialogTitle>
            <DialogDescription className="text-xs font-medium">Log intermediate material loss during the active phase.</DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {loadingWasteOptions ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <Activity className="h-8 w-8 text-primary animate-spin" />
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Syncing Inventories...</span>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Inventory Classification</label>
                  <Select value={wasteForm.item_type} onValueChange={val => handleWasteFormChange('item_type', val as InventoryItemType)} disabled={isSubmittingWaste}>
                    <SelectTrigger className="h-11 border-slate-200 text-sm font-bold">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="RAW_MATERIAL" className="text-xs font-bold">{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                      <SelectItem value="FINAL_PRODUCT" className="text-xs font-bold">{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {wasteForm.item_type && wasteOptions && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Resource Identity</label>
                    <Select value={wasteForm.item_id} onValueChange={val => handleWasteFormChange('item_id', val)} disabled={isSubmittingWaste}>
                      <SelectTrigger className="h-11 border-slate-200 text-sm font-bold">
                        <SelectValue placeholder="Select SKU" />
                      </SelectTrigger>
                      <SelectContent>
                        {wasteForm.item_type === 'RAW_MATERIAL' && wasteOptions.raw_materials.map((rm) => <SelectItem key={rm.id} value={rm.id} className="text-xs font-bold">{rm.name}</SelectItem>)}
                        {wasteForm.item_type === 'FINAL_PRODUCT' && <SelectItem value={wasteOptions.final_product.id} className="text-xs font-bold">{wasteOptions.final_product.name}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Quantity Lost</label>
                  <Input type="number" className="h-11 border-slate-200 text-base font-black text-rose-600" value={wasteForm.quantity_lost} onChange={e => handleWasteFormChange('quantity_lost', e.target.value)} disabled={isSubmittingWaste} />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Incident Reason</label>
                  <Input placeholder="Detail of loss event" className="h-11 border-slate-200 text-sm font-medium" value={wasteForm.reason} onChange={e => handleWasteFormChange('reason', e.target.value)} disabled={isSubmittingWaste} />
                </div>

                {wasteOptions && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Supervisor / Lead</label>
                    <Select value={wasteForm.responsible_employee_id} onValueChange={val => handleWasteFormChange('responsible_employee_id', val)} disabled={isSubmittingWaste}>
                      <SelectTrigger className="h-11 border-slate-200 text-sm font-bold">
                        <SelectValue placeholder="Select Agent" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none" className="text-xs font-bold">Unknown / Unassigned</SelectItem>
                        {wasteOptions.employees.map((emp) => <SelectItem key={emp.id} value={emp.id} className="text-xs font-bold">{emp.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </>
            )}
          </div>
          <DialogFooter className="p-6 bg-slate-50 border-t shrink-0">
            <Button variant="ghost" onClick={() => setIsWasteDialogOpen(false)} disabled={isSubmittingWaste} className="font-bold">Abort</Button>
            <Button onClick={submitWaste} disabled={isSubmittingWaste} className="bg-rose-600 hover:bg-rose-700 text-white font-black uppercase tracking-widest text-[10px] px-8">
              {isSubmittingWaste ? 'Writing...' : 'Commit Log Entry'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>

      {/* Dialog: Confirm Cancellation */}
      <BaseDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
        <DialogContent className="sm:max-w-sm bg-white p-0 overflow-hidden">
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-2">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <DialogTitle className="text-xl font-black uppercase tracking-tight text-slate-900">Abort Order Execution?</DialogTitle>
            <DialogDescription className="text-sm font-medium leading-relaxed px-2">
              Are you certain you wish to terminate <span className="font-black text-slate-900">{data.production_code}</span>? This action will void all allocations and is irreversible within the ledger.
            </DialogDescription>
          </div>
          <DialogFooter className="p-4 bg-slate-50 border-t flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} className="w-full sm:w-auto font-bold order-2 sm:order-1">Keep Active</Button>
            <Button variant="destructive" onClick={handleCancelProduction} disabled={isCancelling} className="w-full sm:w-auto font-black uppercase tracking-widest text-[10px] order-1 sm:order-2">
              {isCancelling ? 'Voiding...' : 'Yes, Void Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>
    </div>
  );
};
