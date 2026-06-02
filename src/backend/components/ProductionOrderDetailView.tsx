'use client';

import React from 'react';
import type { InventoryItemType } from '@/backend/actions/ProductionOrderDetail';
import type { ProductionOrderDetailState, ProductionOrderDetailHandlers } from '@/backend/hooks/useProductionOrderDetail';
import { ChevronRight, Play, CheckCircle2, XCircle, Edit3, PlusCircle, History, Users, ClipboardList, AlertTriangle, ArrowRightLeft, Calendar, User, ExternalLink, Settings2, Package, Activity, ArrowUpRight, UserCheck } from 'lucide-react';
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
const BaseDialog = ({
  open,
  onOpenChange,
  children
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) => <Dialog open={open} onOpenChange={onOpenChange} data-api-unique-id='productionorderdetailview-r3517668d689affb7-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{children}</Dialog>;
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
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background" data-api-unique-id='productionorderdetailview-r8841aacca0c46fca-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <div className="relative flex h-20 w-20 items-center justify-center" data-api-unique-id='productionorderdetailview-r8a33d01feb310198-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <div className="absolute h-full w-full animate-spin rounded-full border-4 border-primary/20 border-t-primary" data-api-unique-id='productionorderdetailview-rc75877a25e56c6f8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'></div>
          <Activity className="h-8 w-8 text-primary animate-pulse" data-api-unique-id='productionorderdetailview-r4204884ec8701be9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
        </div>
        <p className="mt-4 text-sm font-header font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rf79e1979fe95c246-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Synchronizing ERP Data</p>
      </div>;
  }
  if (!data) {
    return <div className="container mx-auto px-8 py-12" data-api-unique-id='productionorderdetailview-ree3d2e82498b0252-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <Alert variant="destructive" className="border-destructive/50" data-api-unique-id='productionorderdetailview-re35120d0d82929d0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <AlertTriangle className="h-4 w-4" data-api-unique-id='productionorderdetailview-r292ba98c523a4862-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
          <AlertTitle data-api-unique-id='productionorderdetailview-rc8732ee03df7b218-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Order Synchronization Failed</AlertTitle>
          <AlertDescription className="mt-2 flex flex-col gap-4" data-api-unique-id='productionorderdetailview-rc1c5eb12cf432c5b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <p data-api-unique-id='productionorderdetailview-re66d2a852979b4af-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>The production record could not be retrieved. This may be due to insufficient permissions or a network interruption.</p>
            <Button onClick={reload} variant="outline" className="w-fit" data-api-unique-id='productionorderdetailview-r416898a2d4e3583b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Retry Connection</Button>
          </AlertDescription>
        </Alert>
      </div>;
  }
  /* Extracted array: _items */
  const _items = ['ALL', 'PRODUCTION_CONSUMPTION', 'PRODUCTION_OUTPUT'];
  return <div className="min-h-screen bg-slate-50/50 font-body text-foreground" data-api-unique-id='productionorderdetailview-rdc260d91b45e8183-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
      {/* --- Section: Global Header --- */}
      <section className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md" data-controller-name="Operational Control Header" data-api-unique-id='productionorderdetailview-ra7aee5b327fed394-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='productionorderdetailview-rbcb24f0f4daa1520-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4" data-api-unique-id='productionorderdetailview-r2efeec2123df2eb3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <span data-api-unique-id='productionorderdetailview-r1b2a731bf91a35c6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Operations</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='productionorderdetailview-r3e9a6dd570276333-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
            <span data-api-unique-id='productionorderdetailview-r8fdb267f6fef6deb-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Manufacturing</span>
            <ChevronRight className="h-3 w-3" data-api-unique-id='productionorderdetailview-r69e44021292842f8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
            <span className="text-primary" data-api-unique-id='productionorderdetailview-rb76dc219cc38b8d2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.production_code}</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='productionorderdetailview-r30bd8d91a16a0a03-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <div className="flex flex-col gap-1" data-api-unique-id='productionorderdetailview-r326f283f10b3a655-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <div className="flex items-center gap-4" data-api-unique-id='productionorderdetailview-r21e4de2eac54ea3d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <h1 className="text-3xl font-header font-bold tracking-tight text-slate-900" data-api-unique-id='productionorderdetailview-rfe0bac594c79ce98-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.production_code}</h1>
                <Badge variant={badgeVariant} className="px-3 py-1 text-[11px] font-black uppercase tracking-tight ring-1 ring-inset shadow-sm" data-api-unique-id='productionorderdetailview-re1406b9b4d00aed3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  {STATUS_LABELS[data.status]}
                </Badge>
              </div>
              <button onClick={goToFinalProduct} className="group flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary" data-api-unique-id='productionorderdetailview-r929ae915fc33f316-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <Package className="h-4 w-4" data-api-unique-id='productionorderdetailview-r805ef1f31a034e9d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                <span data-api-unique-id='productionorderdetailview-r4ec60d1cbc17e75b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>SKU: {data.product_name}</span>
                <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" data-api-unique-id='productionorderdetailview-r15df4089f546bce0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='productionorderdetailview-rb37c2740e0e0f8b5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && <Button variant="outline" size="sm" onClick={goToEdit} className="h-10 font-bold border-slate-200 hover:bg-slate-50" data-api-unique-id='productionorderdetailview-r4d3724bda3582e22-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <Edit3 className="mr-2 h-4 w-4" data-api-unique-id='productionorderdetailview-r8afc1faea4787e88-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Modify Plan
                </Button>}
              
              {data.status === 'PLANNED' && <Button size="sm" onClick={handleStartProduction} disabled={isStarting} className="h-10 font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" data-api-unique-id='productionorderdetailview-rc83273573621fd41-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <Play className="mr-2 h-4 w-4 fill-current" data-api-unique-id='productionorderdetailview-ra7dd8523964cad48-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> 
                  {isStarting ? "Processing..." : "Release to Production"}
                </Button>}
              
              {data.status === 'IN_PROGRESS' && <Button size="sm" onClick={openCompleteDialog} className="h-10 font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm" data-api-unique-id='productionorderdetailview-rc55544f21f2e8556-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <CheckCircle2 className="mr-2 h-4 w-4" data-api-unique-id='productionorderdetailview-r5aeb79670ec6e81c-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Finalize Output
                </Button>}
              
              {(data.status === 'PLANNED' || data.status === 'IN_PROGRESS') && <Button variant="destructive" size="sm" onClick={() => setIsCancelDialogOpen(true)} className="h-10 font-bold shadow-sm" data-api-unique-id='productionorderdetailview-r4850ac788f82452a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <XCircle className="mr-2 h-4 w-4" data-api-unique-id='productionorderdetailview-r5b4044ea82e97cad-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Void Order
                </Button>}
            </div>
          </div>
        </div>
      </section>

      {/* --- Section: KPI Dashboard --- */}
      <section className="w-full bg-white border-b" data-controller-name="Production KPI Scorecard" data-api-unique-id='productionorderdetailview-r7932d2961984dbf3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='productionorderdetailview-r2a11cab14fb38e23-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='productionorderdetailview-rd407e79e4b468541-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm" data-api-unique-id='productionorderdetailview-r2fbb60c160c09d56-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardContent className="p-6" data-api-unique-id='productionorderdetailview-re6d5adf7772d9bc9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-start justify-between" data-api-unique-id='productionorderdetailview-r07cce12eb2be3f0e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div data-api-unique-id='productionorderdetailview-r4ff6f67710a10050-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-r2f2605170a554c81-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Planned Target</p>
                    <p className="mt-2 text-3xl font-header font-bold" data-api-unique-id='productionorderdetailview-r402691f1212b1d3e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.planned_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1" data-api-unique-id='productionorderdetailview-r85bf746d1012cc50-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Units Allocated</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600" data-api-unique-id='productionorderdetailview-rdc0f5ce2427fb8b0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <ClipboardList className="h-6 w-6" data-api-unique-id='productionorderdetailview-r75dcfb33a5c0ef05-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm" data-api-unique-id='productionorderdetailview-r675dd35e5eb340f6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardContent className="p-6" data-api-unique-id='productionorderdetailview-ra4304bd2b6e40248-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-start justify-between" data-api-unique-id='productionorderdetailview-r429b032be1712ec3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div data-api-unique-id='productionorderdetailview-r20e7b76e9e066ad3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rca77324becc6736f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Actual Yield</p>
                    <p className="mt-2 text-3xl font-header font-bold text-emerald-600" data-api-unique-id='productionorderdetailview-rb2871dd6cec9a63a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.produced_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1" data-api-unique-id='productionorderdetailview-r00eabfb4a1325c3c-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Confirmed Good Stock</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600" data-api-unique-id='productionorderdetailview-rbaeac145886688c6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <CheckCircle2 className="h-6 w-6" data-api-unique-id='productionorderdetailview-ra3ba6d08b96effb0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm" data-api-unique-id='productionorderdetailview-rf8fed7d6a4b50f55-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardContent className="p-6" data-api-unique-id='productionorderdetailview-r26be41f9d3fb5a1e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-start justify-between" data-api-unique-id='productionorderdetailview-r281a5e574dc46253-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div data-api-unique-id='productionorderdetailview-ra3f552cf99dadca4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-r3d1ee8ea3e1c33d5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Total Waste</p>
                    <p className="mt-2 text-3xl font-header font-bold text-rose-600" data-api-unique-id='productionorderdetailview-r62b30333873c4593-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.waste_quantity}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1" data-api-unique-id='productionorderdetailview-r597705443dac2fd5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Defective / Loss</p>
                  </div>
                  <div className="rounded-lg bg-rose-50 p-3 text-rose-600" data-api-unique-id='productionorderdetailview-r4f76b93574cbce5f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <AlertTriangle className="h-6 w-6" data-api-unique-id='productionorderdetailview-r20545ee3e28ccb5d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-slate-200/60 shadow-sm" data-api-unique-id='productionorderdetailview-rd4daf295bbc5cc4d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardContent className="p-6" data-api-unique-id='productionorderdetailview-rd2ca8b027dbb26ea-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="mb-4 flex items-center justify-between" data-api-unique-id='productionorderdetailview-rb133d5dd895cc74b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-r2959099b8e96fe54-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Completion Progress</p>
                  <span className="text-sm font-black text-primary" data-api-unique-id='productionorderdetailview-rd0f65be6b409962f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{progressPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3 bg-slate-100" data-api-unique-id='productionorderdetailview-r7c455c87b1f31e0a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                <p className="mt-4 text-xs font-medium text-muted-foreground" data-api-unique-id='productionorderdetailview-rd226bbcfbb310e83-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Operational Efficiency Ratio</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* --- Section: Main Content Grid --- */}
      <section className="container mx-auto px-8 py-10" data-controller-name="Operational Logistics Matrix" data-api-unique-id='productionorderdetailview-r1ed9eadd7e2328c4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10" data-api-unique-id='productionorderdetailview-r578cf9d5ff660c95-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          
          {/* Main Workspace (Col 8) */}
          <div className="lg:col-span-8 space-y-10" data-api-unique-id='productionorderdetailview-r8686710b4b2d40f7-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            
            {/* Table: Raw Materials */}
            <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='productionorderdetailview-r5cbcd66ad2673d9b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4" data-api-unique-id='productionorderdetailview-rfe1529f6cb50146b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-center justify-between" data-api-unique-id='productionorderdetailview-r206565ab019857e4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionorderdetailview-r2e004c7982fdc2f0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <div className="p-2 bg-blue-100 rounded text-blue-700" data-api-unique-id='productionorderdetailview-red42c80ae4a0c1af-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <Settings2 className="h-4 w-4" data-api-unique-id='productionorderdetailview-rf7c601760d64b617-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                    </div>
                    <div data-api-unique-id='productionorderdetailview-r7f247039418cb7a4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <CardTitle className="text-base font-header font-bold" data-api-unique-id='productionorderdetailview-r01d25974434d2563-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Material Consumption Ledger</CardTitle>
                      <CardDescription className="text-xs" data-api-unique-id='productionorderdetailview-rfe0455498f5d4094-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Real-time resource allocation and inventory variance</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='productionorderdetailview-r4626a5aa388138b1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <Table data-api-unique-id='productionorderdetailview-rc9ec47fd56a50da5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <TableHeader className="bg-slate-50/80" data-api-unique-id='productionorderdetailview-ra81b81238c3395bf-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <TableRow className="hover:bg-transparent border-b" data-api-unique-id='productionorderdetailview-rc4171e9e01aa441a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r19e6501c1ececcee-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>SKU Code</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-rc8b3bde50d6c86ba-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Item Description</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r144d9dcd54380387-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Planned</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r5cb0063043844124-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Consumed</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r48b7275ac5276dae-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Variance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='productionorderdetailview-r40e87e69dd8d4010-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {data.materials.length === 0 ? <TableRow data-api-unique-id='productionorderdetailview-r72ff3f7b03b89607-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic" data-api-unique-id='productionorderdetailview-r236b7a819ae91475-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>No linked material resources found.</TableCell></TableRow> : data.materials.map((mat, index) => <TableRow key={mat.material_id} className="group hover:bg-slate-50/50" data-api-unique-id='productionorderdetailview-r1d0e22a36dd28318-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                          <TableCell className="px-6 font-mono text-xs font-bold text-slate-500" data-api-unique-id='productionorderdetailview-raee539887b1fab6b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-material_code`} data-api-map-var-name='mat'>{mat.material_code}</TableCell>
                          <TableCell className="px-6" data-api-unique-id='productionorderdetailview-r9a54d1ba5e56458d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            <button onClick={() => goToRawMaterial(mat.material_id)} className="flex items-center gap-1.5 font-bold text-slate-900 hover:text-primary transition-colors" data-api-unique-id='productionorderdetailview-r736cb19c6bbd2ae3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-material_name`} data-api-map-var-name='mat'>
                              {mat.material_name}
                              <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" data-api-unique-id='productionorderdetailview-r074bf20c4a819a5c-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' />
                            </button>
                          </TableCell>
                          <TableCell className="text-right px-6 text-sm font-medium" data-api-unique-id='productionorderdetailview-re9a24207b5e8f1ab-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-planned_quantity`} data-api-map-var-name='mat'>{mat.planned_quantity}</TableCell>
                          <TableCell className="text-right px-6 text-sm font-bold text-slate-900" data-api-unique-id='productionorderdetailview-re9aa2e7ab10090f8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.materials-${index}-consumed_quantity`} data-api-map-var-name='mat'>{mat.consumed_quantity}</TableCell>
                          <TableCell className={cn("text-right px-6 text-sm font-black", mat.variance < 0 ? 'text-rose-600' : 'text-emerald-600')} data-api-unique-id='productionorderdetailview-r773c96a6789c0397-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            {mat.variance > 0 ? `+${mat.variance}` : mat.variance}
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Table: Waste Records */}
            <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='productionorderdetailview-re225058a80bc0e69-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4 flex flex-row items-center justify-between space-y-0" data-api-unique-id='productionorderdetailview-r4be0d32df39e0b05-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-center gap-3" data-api-unique-id='productionorderdetailview-r7d66fde88f21b073-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div className="p-2 bg-rose-100 rounded text-rose-700" data-api-unique-id='productionorderdetailview-r60562fe38988b061-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <AlertTriangle className="h-4 w-4" data-api-unique-id='productionorderdetailview-ree0bfa9a1d874cdf-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                  </div>
                  <div data-api-unique-id='productionorderdetailview-r782023d1f174ce05-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <CardTitle className="text-base font-header font-bold" data-api-unique-id='productionorderdetailview-rc53f5736cc14b3cb-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Defect & Loss Log</CardTitle>
                    <CardDescription className="text-xs" data-api-unique-id='productionorderdetailview-r32ae97062b76bea3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Accountability tracking for process non-conformities</CardDescription>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={openWasteDialog} className="h-8 px-3 font-bold border-rose-200 hover:bg-rose-50 text-rose-700" data-api-unique-id='productionorderdetailview-rcc2d86baab9f1010-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <PlusCircle className="mr-2 h-3.5 w-3.5" data-api-unique-id='productionorderdetailview-r97e3dc7040a2ecd3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Log Waste
                </Button>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='productionorderdetailview-r5afd3a888108d05b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <Table data-api-unique-id='productionorderdetailview-r2f63bbfe7b1fc048-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <TableHeader className="bg-slate-50/80" data-api-unique-id='productionorderdetailview-r9c68adae027379be-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <TableRow className="hover:bg-transparent border-b" data-api-unique-id='productionorderdetailview-r5d4a12ddf86950d6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r3bb2a69e417c8386-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Log Ref</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r2b799a5d9f5adab1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Item Details</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r117ebf5ef81edcf2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Qty</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-rafb82fe39a3bcc80-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Reason</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r6ccbf7edc13e0cb9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Responsible</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='productionorderdetailview-re6bed2de4e24c9f1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {data.waste_records.length === 0 ? <TableRow data-api-unique-id='productionorderdetailview-r66dd112fb9bf8781-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'><TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic" data-api-unique-id='productionorderdetailview-r10afce3f833d44a2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>No waste events logged for this session.</TableCell></TableRow> : data.waste_records.map((waste, index) => <TableRow key={waste.damage_id} className="hover:bg-slate-50/50" data-api-unique-id='productionorderdetailview-ra94493c185b97c71-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                          <TableCell className="px-6 font-mono text-xs text-slate-500" data-api-unique-id='productionorderdetailview-r060fcbc2a56246ac-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-damage_code`} data-api-map-var-name='waste'>#{waste.damage_code}</TableCell>
                          <TableCell className="px-6 text-sm font-bold text-slate-800 line-clamp-1" data-api-unique-id='productionorderdetailview-rdae4b000cd0d2933-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-item_details`} data-api-map-var-name='waste'>{waste.item_details}</TableCell>
                          <TableCell className="text-right px-6 text-sm font-black text-rose-600" data-api-unique-id='productionorderdetailview-r7056e67153432856-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-quantity_lost`} data-api-map-var-name='waste'>{waste.quantity_lost}</TableCell>
                          <TableCell className="px-6 text-xs text-muted-foreground italic max-w-[140px] truncate" data-api-unique-id='productionorderdetailview-r8811e5b0541cabe2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.waste_records-${index}-reason`} data-api-map-var-name='waste'>{waste.reason}</TableCell>
                          <TableCell className="px-6" data-api-unique-id='productionorderdetailview-rdb33535c344bfce0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2" data-api-unique-id='productionorderdetailview-rbc23275ba23730a2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                              <Avatar className="h-6 w-6 border border-slate-200" data-api-unique-id='productionorderdetailview-r962f1fbbf1fb0220-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                                <AvatarFallback className="text-[10px] font-bold bg-slate-100 text-slate-600" data-api-unique-id='productionorderdetailview-r618f0a9d67469580-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                                  {waste.responsible_employee_name?.substring(0, 2).toUpperCase() || 'NA'}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs font-bold text-slate-700" data-api-unique-id='productionorderdetailview-r187f6b65bd8bf9f3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>{waste.responsible_employee_name || 'N/A'}</span>
                            </div>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Table: Inventory Movements */}
            <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='productionorderdetailview-r26dd182e43193d2a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4" data-api-unique-id='productionorderdetailview-r47690fd6815084b6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='productionorderdetailview-r5c9dba0cadbf5062-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionorderdetailview-rb4d913a5855e5586-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <div className="p-2 bg-slate-200 rounded text-slate-700" data-api-unique-id='productionorderdetailview-r67b4baf22ef2afde-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <History className="h-4 w-4" data-api-unique-id='productionorderdetailview-r8c0d2eef8afec1e2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                    </div>
                    <div data-api-unique-id='productionorderdetailview-r89a5084c0f2aea72-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <CardTitle className="text-base font-header font-bold" data-api-unique-id='productionorderdetailview-rc9f9851650faa2bd-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Stock Movement Audit</CardTitle>
                      <CardDescription className="text-xs" data-api-unique-id='productionorderdetailview-r6c1327c66790c23a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Immutable trail of physical stock transformations</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200" data-api-unique-id='productionorderdetailview-r69aff1f54192f433-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {_items.map((type, index) => <Button key={type} variant={movementFilter === type ? 'secondary' : 'ghost'} size="sm" onClick={() => setMovementFilter(type as any)} className={cn("h-7 px-3 text-[9px] font-black uppercase tracking-tight transition-all", movementFilter === type ? "bg-white shadow-sm text-primary" : "text-muted-foreground")} data-api-unique-id='productionorderdetailview-r4451172eddcb969f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                        {type === 'ALL' ? 'Total' : type === 'PRODUCTION_CONSUMPTION' ? 'Inbound' : 'Outbound'}
                      </Button>)}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='productionorderdetailview-r8e2fe68ba8490bf6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <Table data-api-unique-id='productionorderdetailview-re7f5fa403c03d2fc-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <TableHeader className="bg-slate-50/80" data-api-unique-id='productionorderdetailview-r6f87c7d94d695f1b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <TableRow className="hover:bg-transparent border-b" data-api-unique-id='productionorderdetailview-r4586eb7d8bcb1285-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r59b4a1e4da5bcefd-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Timestamp</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r4d0451310db16ab8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Transaction</TableHead>
                      <TableHead className="h-10 px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r64595c9951850087-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Reference</TableHead>
                      <TableHead className="h-10 text-right px-6 text-[10px] font-black uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r110cf89132a803e4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Δ Qty</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='productionorderdetailview-r0c982a171d6d8313-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {filteredMovements.length === 0 ? <TableRow data-api-unique-id='productionorderdetailview-r85c866b04db198c1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'><TableCell colSpan={4} className="h-32 text-center text-muted-foreground italic" data-api-unique-id='productionorderdetailview-r385c90182221a539-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>No filtered transactions recorded.</TableCell></TableRow> : filteredMovements.map((mov, index) => <TableRow key={mov.movement_id} className="hover:bg-slate-50/50" data-api-unique-id='productionorderdetailview-rb5116fa2dd81e4e6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                          <TableCell className="px-6 text-[11px] font-medium text-slate-500" data-api-unique-id='productionorderdetailview-re93adf163ef48e54-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            {new Date(mov.timestamp).toLocaleTimeString('en-US', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                          </TableCell>
                          <TableCell className="px-6" data-api-unique-id='productionorderdetailview-ref5f7fc78d8e35fb-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            <Badge variant="outline" className="text-[9px] font-black bg-white px-2 py-0" data-api-unique-id='productionorderdetailview-r1284e31ccf71f505-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                              {mov.movement_type.split('_').pop()}
                            </Badge>
                          </TableCell>
                          <TableCell className="px-6 text-sm font-medium text-slate-700" data-api-unique-id='productionorderdetailview-rd54a8527c725905d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`filteredMovements-${index}-item_details`} data-api-map-var-name='mov'>{mov.item_details}</TableCell>
                          <TableCell className={cn("text-right px-6 font-mono font-bold text-sm", Number(mov.quantity_change) < 0 ? 'text-rose-600' : 'text-emerald-600')} data-api-unique-id='productionorderdetailview-r6723664ef9fdd452-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            {mov.quantity_change > 0 ? `+${mov.quantity_change}` : mov.quantity_change}
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
                <div className="flex justify-center border-t border-slate-100 bg-slate-50/30 p-3" data-api-unique-id='productionorderdetailview-rf05412a9d087445d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <Button variant="link" size="sm" onClick={() => goToMovementLogFull()} className="text-[11px] font-bold text-slate-500 hover:text-primary uppercase tracking-wider" data-api-unique-id='productionorderdetailview-r93887f2c649bab9b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    Analyze Full Audit History <ArrowRightLeft className="ml-2 h-3.5 w-3.5" data-api-unique-id='productionorderdetailview-r370e7a4d0d462b46-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats (Col 4) */}
          <aside className="lg:col-span-4 space-y-8" data-api-unique-id='productionorderdetailview-r66ba977de0759196-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            
            {/* Meta: Lifecycle */}
            <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='productionorderdetailview-rf6be4e4061dbbbee-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4" data-api-unique-id='productionorderdetailview-r57d757792bd445ce-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900" data-api-unique-id='productionorderdetailview-raa7dabadb9915036-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <Calendar className="h-4 w-4 text-primary" data-api-unique-id='productionorderdetailview-rec851c1b5dd7aaa5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Lifecycle Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5" data-api-unique-id='productionorderdetailview-r85b5b23663ef351d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="flex items-center justify-between text-sm" data-api-unique-id='productionorderdetailview-r0d200340b162d236-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider" data-api-unique-id='productionorderdetailview-r180beeb6c6673a53-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Commissioned</span>
                  <span className="font-black text-slate-900" data-api-unique-id='productionorderdetailview-r68aaedc269717678-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{new Date(data.production_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm" data-api-unique-id='productionorderdetailview-rec5289d90221ee1f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider" data-api-unique-id='productionorderdetailview-r6b69e3f2926fe80b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Closed Out</span>
                  <span className="font-black text-slate-900" data-api-unique-id='productionorderdetailview-rc4a4f741761732e4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {data.actual_completion_date ? new Date(data.actual_completion_date).toLocaleDateString() : <Badge variant="secondary" className="text-[9px] py-0 px-1.5 font-black" data-api-unique-id='productionorderdetailview-rd08ae921a9fb8098-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>ACTIVE</Badge>}
                  </span>
                </div>
                <Separator className="bg-slate-100" data-api-unique-id='productionorderdetailview-r9466215cc5b0a972-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                <div className="flex items-center justify-between text-sm" data-api-unique-id='productionorderdetailview-r2227b842c0807453-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider" data-api-unique-id='productionorderdetailview-r62c25e54c728ced1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Operator</span>
                  <div className="flex items-center gap-2" data-api-unique-id='productionorderdetailview-rc1a45f73cc1ef183-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <User className="h-3.5 w-3.5 text-muted-foreground" data-api-unique-id='productionorderdetailview-rcd4322568a8c3816-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                    <span className="font-black text-slate-900" data-api-unique-id='productionorderdetailview-r87b980f150b9c347-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.created_by_name || 'System Process'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Meta: Assigned Personnel */}
            <Card className="border-slate-200 shadow-sm overflow-hidden" data-api-unique-id='productionorderdetailview-r91878d15513b7788-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4" data-api-unique-id='productionorderdetailview-ra74cc8089d5997e3-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900" data-api-unique-id='productionorderdetailview-rbde9b4b90def53b2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <UserCheck className="h-4 w-4 text-primary" data-api-unique-id='productionorderdetailview-r4e415e47fe9d1867-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Deployment Crew
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0" data-api-unique-id='productionorderdetailview-r6f8bef8cfc2f55a6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                {data.crew.length === 0 ? <div className="p-8 text-center text-xs text-muted-foreground italic font-medium" data-api-unique-id='productionorderdetailview-r260f693adb5354d8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>No labor resources deployed.</div> : <div className="divide-y divide-slate-100" data-api-unique-id='productionorderdetailview-rb73a2cac0e70ac58-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    {data.crew.map((member, index) => <div key={member.employee_id} className="flex items-center gap-4 p-4 transition-colors hover:bg-slate-50/50" data-api-unique-id='productionorderdetailview-rc2192992915edf0e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                        <Avatar className="h-9 w-9 border-2 border-white shadow-sm ring-1 ring-slate-100" data-api-unique-id='productionorderdetailview-r94c1335af790a085-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                          <AvatarFallback className="bg-blue-600 text-white font-black text-[11px] uppercase" data-api-unique-id='productionorderdetailview-r027a4d059c11f378-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            {member.employee_name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0" data-api-unique-id='productionorderdetailview-r1a5e92512501a2c0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                          <p className="text-sm font-black text-slate-900 truncate leading-tight" data-api-unique-id='productionorderdetailview-r97d5f7620f7931b5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.crew-${index}-employee_name`} data-api-map-var-name='member'>{member.employee_name}</p>
                          <div className="mt-1 flex items-center gap-2" data-api-unique-id='productionorderdetailview-r47a6a2163859e99a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1'>
                            <span className="text-[10px] font-mono font-bold text-slate-400" data-api-unique-id='productionorderdetailview-r9fc8b1f76287730b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.crew-${index}-employee_code`} data-api-map-var-name='member'>ID: {member.employee_code}</span>
                            <Badge variant="secondary" className="h-4 px-1.5 text-[8px] font-black uppercase tracking-tight bg-slate-100 border-none" data-api-unique-id='productionorderdetailview-rce62d008c2d2b462-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`data.crew-${index}-position`} data-api-map-var-name='member'>
                              {member.position}
                            </Badge>
                          </div>
                        </div>
                      </div>)}
                  </div>}
              </CardContent>
            </Card>

            {/* Meta: Admin Remarks */}
            <Card className="border-slate-200 shadow-sm bg-blue-50/20" data-api-unique-id='productionorderdetailview-r54daceeec6d0f1b6-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <CardHeader className="border-b bg-slate-50/50 py-4" data-api-unique-id='productionorderdetailview-r007fa9f4a82f498b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <CardTitle className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-900" data-api-unique-id='productionorderdetailview-rb52d0d6970fdd37a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <ClipboardList className="h-4 w-4 text-primary" data-api-unique-id='productionorderdetailview-r772ec73714531ed0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' /> Logistical Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5" data-api-unique-id='productionorderdetailview-r45f147d883a0a54f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-inner" data-api-unique-id='productionorderdetailview-r23fba36f2f778e06-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <p className="text-xs leading-relaxed font-medium text-slate-600" data-api-unique-id='productionorderdetailview-r79b3ea6d031d7bbb-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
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
      <BaseDialog open={isCompleteDialogOpen} onOpenChange={setIsCompleteDialogOpen} data-api-unique-id='productionorderdetailview-r1562881bc8c0d59d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden" data-api-unique-id='productionorderdetailview-r8110ff155d2fa5b8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <DialogHeader className="p-6 bg-slate-50 border-b" data-api-unique-id='productionorderdetailview-r211c19743e20b589-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <DialogTitle className="text-lg font-black uppercase tracking-tight" data-api-unique-id='productionorderdetailview-ree628fe517b05137-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Final Batch Validation</DialogTitle>
            <DialogDescription className="text-xs font-medium" data-api-unique-id='productionorderdetailview-r6f224db714db3b40-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Quantify total output and reconcile material delta.</DialogDescription>
          </DialogHeader>
          <div className="p-6 space-y-5" data-api-unique-id='productionorderdetailview-re82bfb2a140f8ae2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <div className="space-y-2" data-api-unique-id='productionorderdetailview-r47a28ac13c4054b4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-ra993fa38e4ffe1c9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Released Quantity (Good Stock)</label>
              <Input type="number" className="h-11 border-slate-200 focus:ring-primary font-bold text-base" value={completeForm.produced_quantity} onChange={e => handleCompleteFormChange('produced_quantity', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-r8a94d49da39be0d9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
            </div>
            
            <div className="space-y-2" data-api-unique-id='productionorderdetailview-r5d964fc2511a0874-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rfdea110bf5bb2cff-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Scrapped Quantity (Loss)</label>
              <Input type="number" className="h-11 border-slate-200 focus:ring-primary font-bold text-base text-rose-600" value={completeForm.waste_quantity} onChange={e => handleCompleteFormChange('waste_quantity', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-r91d5559c59998f0b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
            </div>

            {Number(completeForm.waste_quantity) > 0 && <div className="pt-4 space-y-4 border-t border-slate-100" data-api-unique-id='productionorderdetailview-r40d2803539d7ed6b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <div className="space-y-2" data-api-unique-id='productionorderdetailview-r7269f357aeec8761-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <label className="text-[10px] font-black uppercase tracking-widest text-rose-600" data-api-unique-id='productionorderdetailview-r1a24b9647dc181b2-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Non-Conformity Reason</label>
                  <Input placeholder="Brief description of failure" className="h-10 border-slate-200 text-sm" value={completeForm.waste_reason} onChange={e => handleCompleteFormChange('waste_reason', e.target.value)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-rc915538e8bf68fc8-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                </div>
                {wasteOptions && <div className="space-y-2" data-api-unique-id='productionorderdetailview-ra2114d2f2ea36497-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rab7458c211459a2f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Responsible Authority</label>
                    <Select value={completeForm.responsible_employee_id} onValueChange={val => handleCompleteFormChange('responsible_employee_id', val)} disabled={isSubmittingComplete} data-api-unique-id='productionorderdetailview-r5c7e7b044b30fc64-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <SelectTrigger className="h-10 bg-white border-slate-200 text-xs font-bold" data-api-unique-id='productionorderdetailview-r003ae6b39a0e18ff-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        <SelectValue placeholder="Select Staff" data-api-unique-id='productionorderdetailview-r60d5c8e9bcc0cf99-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='productionorderdetailview-r70e8e3e3b3b7fb9e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        <SelectItem value="none" className="text-xs font-bold" data-api-unique-id='productionorderdetailview-r5197820a3043acad-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>System Default</SelectItem>
                        {wasteOptions.employees.map((emp, index) => <SelectItem key={emp.id} value={emp.id} className="text-xs font-bold" data-api-unique-id='productionorderdetailview-r0146943eb9567704-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`wasteOptions.employees-${index}-name`} data-api-map-var-name='emp'>{emp.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>}
              </div>}
          </div>
          <DialogFooter className="p-6 bg-slate-50 border-t gap-3" data-api-unique-id='productionorderdetailview-ra0198d6275aa31fa-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <Button variant="ghost" onClick={() => setIsCompleteDialogOpen(false)} disabled={isSubmittingComplete} className="font-bold" data-api-unique-id='productionorderdetailview-r24b7c8494217d86f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Cancel</Button>
            <Button onClick={submitCompleteProduction} disabled={isSubmittingComplete} className="bg-primary px-8 font-black uppercase tracking-widest text-[10px]" data-api-unique-id='productionorderdetailview-rf52e746abdc04181-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              {isSubmittingComplete ? 'Finalizing...' : 'Close Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>

      {/* Dialog: Log Waste */}
      <BaseDialog open={isWasteDialogOpen} onOpenChange={setIsWasteDialogOpen} data-api-unique-id='productionorderdetailview-rf5ade1685c86774c-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden h-full max-h-[85vh] flex flex-col" data-api-unique-id='productionorderdetailview-r32d4b044c27e542d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <DialogHeader className="p-6 bg-slate-50 border-b shrink-0" data-api-unique-id='productionorderdetailview-r829a49e5d38da444-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <DialogTitle className="text-lg font-black uppercase tracking-tight" data-api-unique-id='productionorderdetailview-rd92fb55a38b90512-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Manual Waste Entry</DialogTitle>
            <DialogDescription className="text-xs font-medium" data-api-unique-id='productionorderdetailview-re4e86eda66d09f2a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Log intermediate material loss during the active phase.</DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto p-6 space-y-6" data-api-unique-id='productionorderdetailview-r6e63672bc58459b9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            {loadingWasteOptions ? <div className="flex flex-col items-center justify-center py-12 gap-3" data-api-unique-id='productionorderdetailview-ra9bbf0eea1d29963-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                <Activity className="h-8 w-8 text-primary animate-spin" data-api-unique-id='productionorderdetailview-r0dac1886a8d1769b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='productionorderdetailview-rc43925031467535a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Syncing Inventories...</span>
              </div> : <>
                <div className="space-y-2" data-api-unique-id='productionorderdetailview-rb1e82d6fe8730ae1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rde8e1c0810c5d03f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Inventory Classification</label>
                  <Select value={wasteForm.item_type} onValueChange={val => handleWasteFormChange('item_type', val as InventoryItemType)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-r19c9b81e44f26bc5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <SelectTrigger className="h-11 border-slate-200 text-sm font-bold" data-api-unique-id='productionorderdetailview-r1d18b4baf45ec959-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <SelectValue placeholder="Select Type" data-api-unique-id='productionorderdetailview-rfe5c4f48e8fa0bd1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='productionorderdetailview-r78c2f6bf3f33143d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <SelectItem value="RAW_MATERIAL" className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rb5b92fcfc9e006be-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                      <SelectItem value="FINAL_PRODUCT" className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rac73e648de2831c7-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {wasteForm.item_type && wasteOptions && <div className="space-y-2" data-api-unique-id='productionorderdetailview-r7b71af897644490f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-r3b1322cc2d742601-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Resource Identity</label>
                    <Select value={wasteForm.item_id} onValueChange={val => handleWasteFormChange('item_id', val)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-r605e0cace8d9e936-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <SelectTrigger className="h-11 border-slate-200 text-sm font-bold" data-api-unique-id='productionorderdetailview-r3e5bcbcb2170037b-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        <SelectValue placeholder="Select SKU" data-api-unique-id='productionorderdetailview-r74d2180748ef0786-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='productionorderdetailview-rca67079400e68d27-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        {wasteForm.item_type === 'RAW_MATERIAL' && wasteOptions.raw_materials.map((rm, index) => <SelectItem key={rm.id} value={rm.id} className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rbb6f4c7d32d8ba2d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`wasteOptions.raw_materials-${index}-name`} data-api-map-var-name='rm'>{rm.name}</SelectItem>)}
                        {wasteForm.item_type === 'FINAL_PRODUCT' && <SelectItem value={wasteOptions.final_product.id} className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rc73172d2ed78b289-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{wasteOptions.final_product.name}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>}

                <div className="space-y-2" data-api-unique-id='productionorderdetailview-r5b0bf9679552bfc4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-rbdb781d80f03ebc5-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Quantity Lost</label>
                  <Input type="number" className="h-11 border-slate-200 text-base font-black text-rose-600" value={wasteForm.quantity_lost} onChange={e => handleWasteFormChange('quantity_lost', e.target.value)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-rcaf64c3f90142311-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                </div>

                <div className="space-y-2" data-api-unique-id='productionorderdetailview-rd356803cdf3195f7-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-ra71cb527f27d008e-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Incident Reason</label>
                  <Input placeholder="Detail of loss event" className="h-11 border-slate-200 text-sm font-medium" value={wasteForm.reason} onChange={e => handleWasteFormChange('reason', e.target.value)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-r38e47f5c7fb585df-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                </div>

                {wasteOptions && <div className="space-y-2" data-api-unique-id='productionorderdetailview-r788434fbb8c66350-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionorderdetailview-r09a754bb5f5b890d-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Supervisor / Lead</label>
                    <Select value={wasteForm.responsible_employee_id} onValueChange={val => handleWasteFormChange('responsible_employee_id', val)} disabled={isSubmittingWaste} data-api-unique-id='productionorderdetailview-r04f3e862a762c134-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                      <SelectTrigger className="h-11 border-slate-200 text-sm font-bold" data-api-unique-id='productionorderdetailview-r8d5cc36bd08e8de9-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        <SelectValue placeholder="Select Agent" data-api-unique-id='productionorderdetailview-rdeaba507b6771778-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='productionorderdetailview-refafb577883a0a73-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
                        <SelectItem value="none" className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rb69ea528e90494e0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Unknown / Unassigned</SelectItem>
                        {wasteOptions.employees.map((emp, index) => <SelectItem key={emp.id} value={emp.id} className="text-xs font-bold" data-api-unique-id='productionorderdetailview-rc24284673ece0992-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' data-api-in-loop='1' data-api-bind-info={`wasteOptions.employees-${index}-name`} data-api-map-var-name='emp'>{emp.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>}
              </>}
          </div>
          <DialogFooter className="p-6 bg-slate-50 border-t shrink-0" data-api-unique-id='productionorderdetailview-r325e2de47a5cbad4-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <Button variant="ghost" onClick={() => setIsWasteDialogOpen(false)} disabled={isSubmittingWaste} className="font-bold" data-api-unique-id='productionorderdetailview-rc612fc1da31550c1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Abort</Button>
            <Button onClick={submitWaste} disabled={isSubmittingWaste} className="bg-rose-600 hover:bg-rose-700 text-white font-black uppercase tracking-widest text-[10px] px-8" data-api-unique-id='productionorderdetailview-r97f0502e690a0794-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              {isSubmittingWaste ? 'Writing...' : 'Commit Log Entry'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>

      {/* Dialog: Confirm Cancellation */}
      <BaseDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id='productionorderdetailview-rd17f94728f519387-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
        <DialogContent className="sm:max-w-sm bg-white p-0 overflow-hidden" data-api-unique-id='productionorderdetailview-r5d9f80ac5f1d4ec1-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
          <div className="p-8 text-center space-y-4" data-api-unique-id='productionorderdetailview-r0db611876d7a97fa-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-2" data-api-unique-id='productionorderdetailview-r1aa7e13092a72228-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              <AlertTriangle className="h-8 w-8" data-api-unique-id='productionorderdetailview-rf13609ea9b1329b0-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView' />
            </div>
            <DialogTitle className="text-xl font-black uppercase tracking-tight text-slate-900" data-api-unique-id='productionorderdetailview-r8036017d818cdecb-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Abort Order Execution?</DialogTitle>
            <DialogDescription className="text-sm font-medium leading-relaxed px-2" data-api-unique-id='productionorderdetailview-r927693c030a3770f-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              Are you certain you wish to terminate <span className="font-black text-slate-900" data-api-unique-id='productionorderdetailview-r5ed81cc5752be283-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>{data.production_code}</span>? This action will void all allocations and is irreversible within the ledger.
            </DialogDescription>
          </div>
          <DialogFooter className="p-4 bg-slate-50 border-t flex-col sm:flex-row gap-2" data-api-unique-id='productionorderdetailview-re793395ae8d51832-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
            <Button variant="outline" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} className="w-full sm:w-auto font-bold order-2 sm:order-1" data-api-unique-id='productionorderdetailview-ra57db8b384072278-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>Keep Active</Button>
            <Button variant="destructive" onClick={handleCancelProduction} disabled={isCancelling} className="w-full sm:w-auto font-black uppercase tracking-widest text-[10px] order-1 sm:order-2" data-api-unique-id='productionorderdetailview-rd735a6f938eab20a-s4207960579' data-api-unique-page-name='src/backend/components/ProductionOrderDetailView'>
              {isCancelling ? 'Voiding...' : 'Yes, Void Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </BaseDialog>
    </div>;
};