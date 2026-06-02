'use client';

import React from 'react';
import { ChevronRight, Edit3, History, Box, Activity, FileText, ShoppingCart, RotateCcw, AlertCircle, Database, ArrowRightLeft, Calendar, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import type { FinalProductDetailState, FinalProductDetailHandlers } from '@/backend/hooks/useFinalProductDetail';
interface Props {
  state: FinalProductDetailState;
  handlers: FinalProductDetailHandlers;
}

/**
 * FinalProductDetailView
 * Industrial ERP Style: Precision, data-density, and clear semantic hierarchy.
 */
export const FinalProductDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    productId,
    profileLoading,
    profile,
    activeTab,
    page,
    listLoading,
    movements,
    productionOrders,
    salesHistory,
    returnsHistory,
    totalPages,
    stockHealth,
    labels
  } = state;
  const {
    handleTabChange,
    handlePrevPage,
    handleNextPage,
    navigateToEdit,
    navigateToAuditLog,
    navigateToProductionDetail,
    formatDate
  } = handlers;

  // 1. Error State: Invalid ID
  if (!productId) {
    return <div className="flex items-center justify-center min-h-[600px] bg-background" data-api-unique-id='finalproductdetailview-r2fa6ae5850dc90c4-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <Alert variant="destructive" className="max-w-md shadow-md border-destructive/20" data-api-unique-id='finalproductdetailview-rb44fa54020c7cd44-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <AlertCircle className="h-4 w-4" data-api-unique-id='finalproductdetailview-r36e1975d3631b20f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
          <AlertTitle className="font-header font-bold uppercase tracking-tight" data-api-unique-id='finalproductdetailview-rbc23f546a15e73b3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>System Error</AlertTitle>
          <AlertDescription className="font-body opacity-90" data-api-unique-id='finalproductdetailview-r8dab4121903c1f84-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            Invalid product identifier provided. Please verify the link or return to the management console.
          </AlertDescription>
        </Alert>
      </div>;
  }

  // 2. Loading State
  if (profileLoading) {
    return <div className="min-h-screen bg-background space-y-8" data-api-unique-id='finalproductdetailview-rd3f451022bfef406-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <div className="w-full border-b border-border bg-muted/20" data-api-unique-id='finalproductdetailview-r9a0e570bf5ad42ec-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <div className="container mx-auto px-8 py-10" data-api-unique-id='finalproductdetailview-r8d0066168ef6ca1c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <Skeleton className="h-4 w-48 mb-6" data-api-unique-id='finalproductdetailview-r5780f39045c75288-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
            <div className="flex justify-between items-end" data-api-unique-id='finalproductdetailview-rf4cf6565339ea010-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <div className="space-y-3" data-api-unique-id='finalproductdetailview-r8ea696b189807ba9-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <Skeleton className="h-12 w-80" data-api-unique-id='finalproductdetailview-rf9a30c81c67497fc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <Skeleton className="h-5 w-40" data-api-unique-id='finalproductdetailview-r3427e7826a955bee-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              </div>
              <div className="flex gap-3" data-api-unique-id='finalproductdetailview-r506701c62f2c02d2-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <Skeleton className="h-10 w-32" data-api-unique-id='finalproductdetailview-r64291e9748901287-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <Skeleton className="h-10 w-32" data-api-unique-id='finalproductdetailview-r6d61a04f16933453-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='finalproductdetailview-rc6dc5e76e604cec0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" data-api-unique-id='finalproductdetailview-r2acb42c7cb57c99e-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <Skeleton className="h-48 w-full rounded-lg" data-api-unique-id='finalproductdetailview-r30ede678c24fa51f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
            <Skeleton className="h-48 w-full rounded-lg" data-api-unique-id='finalproductdetailview-r1b873aed9fe6efff-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
          </div>
          <Skeleton className="h-[500px] w-full rounded-lg" data-api-unique-id='finalproductdetailview-re9bf04ec708a8537-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
        </div>
      </div>;
  }

  // 3. Error State: Profile Not Found
  if (!profile) {
    return <div className="flex items-center justify-center min-h-[600px] bg-background" data-api-unique-id='finalproductdetailview-r49e7517d8dbaa8af-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <Alert className="max-w-md border-border bg-card shadow-sm" data-api-unique-id='finalproductdetailview-r859408230c14fa37-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <Database className="h-4 w-4 text-muted-foreground" data-api-unique-id='finalproductdetailview-r9d5c604eb32ec6fc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
          <AlertTitle className="font-header font-bold text-foreground uppercase" data-api-unique-id='finalproductdetailview-r6aa6242abd5f8da4-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Data Not Found</AlertTitle>
          <AlertDescription className="font-body text-muted-foreground" data-api-unique-id='finalproductdetailview-r99a04db870f2d844-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            The requested product profile could not be retrieved from the central database.
          </AlertDescription>
        </Alert>
      </div>;
  }
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='finalproductdetailview-rceb26e7a0505ae56-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
      {/* SECTION: PRODUCT IDENTITY */}
      <section data-controller-name="Product Identity Header" className="border-b border-border bg-muted/10" data-api-unique-id='finalproductdetailview-rf96141fe994c08f3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='finalproductdetailview-rccf1edf84ba9f8e9-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          {/* Breadcrumbs - Non-interactive as per constraint */}
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-6" data-api-unique-id='finalproductdetailview-r20af2d83f2b1c40d-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <span data-api-unique-id='finalproductdetailview-re44734e63d84bfe2-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Inventory</span>
            <ChevronRight className="h-3 w-3 stroke-[3px]" data-api-unique-id='finalproductdetailview-r1abcd666ca79af2f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
            <span data-api-unique-id='finalproductdetailview-r85ba78d5c94a76f6-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Final Products</span>
            <ChevronRight className="h-3 w-3 stroke-[3px]" data-api-unique-id='finalproductdetailview-rf4c6b34127dbfb0a-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
            <span className="text-primary" data-api-unique-id='finalproductdetailview-r3277d86100c787ac-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{profile.product_code}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8" data-api-unique-id='finalproductdetailview-r022294771a7785b2-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <div className="space-y-3" data-api-unique-id='finalproductdetailview-r6b8ed8f748533029-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <div className="flex items-center gap-4 flex-wrap" data-api-unique-id='finalproductdetailview-r88e078c2520a03b8-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <h1 className="text-4xl font-display font-extrabold tracking-tight text-foreground leading-tight line-clamp-2" data-api-unique-id='finalproductdetailview-rf5f1dac844f7ac59-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {profile.product_name}
                </h1>
                <Badge className={`px-3 py-1 text-[10px] font-black uppercase rounded-sm tracking-wider ${profile.product_status === 'ACTIVE' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'}`} data-api-unique-id='finalproductdetailview-ra01a2ca50b00173e-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {labels.STATUS[profile.product_status]}
                </Badge>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground font-mono" data-api-unique-id='finalproductdetailview-rd8e50d3eec1378e7-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <div className="flex items-center gap-2 bg-muted px-2 py-1 rounded border border-border" data-api-unique-id='finalproductdetailview-r4df89c94ebe86415-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <Box className="h-4 w-4 text-primary" data-api-unique-id='finalproductdetailview-rdc720e794c005e94-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                  <span className="font-bold text-foreground" data-api-unique-id='finalproductdetailview-r1133af1c53a7475f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{profile.product_code}</span>
                </div>
                <div className="flex items-center gap-2" data-api-unique-id='finalproductdetailview-r720f6f4240e10f24-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <Calendar className="h-4 w-4" data-api-unique-id='finalproductdetailview-r8f95b9f0be1ad406-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                  <span data-api-unique-id='finalproductdetailview-ra52e882a96c05447-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Last Updated: {formatDate(new Date().toISOString()).split(' ')[0]}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0" data-api-unique-id='finalproductdetailview-r5b8f18942dae1cb3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <Button onClick={navigateToAuditLog} variant="outline" className="h-10 px-6 font-bold uppercase text-xs tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors border-2" data-api-unique-id='finalproductdetailview-r4c1180f58d32dba4-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <History className="mr-2 h-4 w-4" data-api-unique-id='finalproductdetailview-rd6bce445f548ec3b-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                Audit Logs
              </Button>
              <Button onClick={navigateToEdit} className="h-10 px-6 font-bold uppercase text-xs tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm" data-api-unique-id='finalproductdetailview-rd3c7f32124a4b953-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <Edit3 className="mr-2 h-4 w-4" data-api-unique-id='finalproductdetailview-r88ddbbd8383732b7-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                Update Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PERFORMANCE DASHBOARD */}
      <section data-controller-name="Inventory Dashboard" className="bg-background" data-api-unique-id='finalproductdetailview-r3ddc7673e748102f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='finalproductdetailview-r2087cf8bebc71f58-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch" data-api-unique-id='finalproductdetailview-r6f48dcad98e22c8c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            {/* Master Data Card */}
            <Card className="rounded-lg border-border bg-card shadow-xs overflow-hidden flex flex-col" data-api-unique-id='finalproductdetailview-rf18e764a6bb90644-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <CardHeader className="py-4 px-6 border-b border-border bg-muted/20" data-api-unique-id='finalproductdetailview-r0d1fe1217cca72ff-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <CardTitle className="text-xs font-bold font-header flex items-center gap-2 text-muted-foreground uppercase tracking-widest" data-api-unique-id='finalproductdetailview-r821d9e1887586b7c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <FileText className="h-4 w-4 text-primary" data-api-unique-id='finalproductdetailview-r9e3d061e4efe8f14-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                  Operational Master Data
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 grid grid-cols-2 gap-x-8 gap-y-10 flex-grow" data-api-unique-id='finalproductdetailview-r124d2f97b68fcf3c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <DataField label="Classification" value={profile.product_category || 'General'} className="font-bold text-foreground" data-api-unique-id='finalproductdetailview-r7b278144e516feff-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <DataField label="Unit Valuation" value={`$${profile.product_unit_price.toLocaleString(undefined, {
                minimumFractionDigits: 2
              })}`} className="font-mono font-bold text-primary text-xl" data-api-unique-id='finalproductdetailview-r6859c21e1fd40127-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <DataField label="Valuation Method" value="Standard Cost (FIFO)" data-api-unique-id='finalproductdetailview-r31290e51fb96bbf5-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <DataField label="Asset Value" value={`$${profile.product_total_value.toLocaleString(undefined, {
                minimumFractionDigits: 2
              })}`} className="font-mono font-bold text-emerald-600 text-xl" data-api-unique-id='finalproductdetailview-r9ae564bf7e7e487d-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              </CardContent>
            </Card>

            {/* Stock Health Card */}
            <Card className="rounded-lg border-border bg-card shadow-xs overflow-hidden flex flex-col" data-api-unique-id='finalproductdetailview-r4e69ac2093973a98-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <CardHeader className="py-4 px-6 border-b border-border bg-muted/20" data-api-unique-id='finalproductdetailview-r3425d0ef4c1e021f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <CardTitle className="text-xs font-bold font-header flex items-center gap-2 text-muted-foreground uppercase tracking-widest" data-api-unique-id='finalproductdetailview-r1bdb85d7c1fb67d0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <Activity className="h-4 w-4 text-primary" data-api-unique-id='finalproductdetailview-rb184764b35d64800-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                  Inventory Health Indicator
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-10 flex-grow" data-api-unique-id='finalproductdetailview-rdc22049447084b8c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <div className="flex justify-between items-end" data-api-unique-id='finalproductdetailview-rded96f4d0cd8f243-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <div className="space-y-2" data-api-unique-id='finalproductdetailview-r38952aad8ccda7f5-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider" data-api-unique-id='finalproductdetailview-rdd7a5afd8a497c5b-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Current Net Quantity</p>
                    <div className="flex items-baseline gap-2" data-api-unique-id='finalproductdetailview-r964c75f7fb0d69d0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                      <span className="text-4xl font-mono font-black tracking-tighter text-foreground" data-api-unique-id='finalproductdetailview-rc54bfa932a6d4c7f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                        {profile.product_quantity.toLocaleString(undefined, {
                        minimumFractionDigits: 3
                      })}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='finalproductdetailview-r785996b2bedbdc54-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Units</span>
                    </div>
                  </div>
                  <Badge className={`px-4 py-2 text-[11px] font-black uppercase rounded-sm border-2 ${stockHealth.variant === 'destructive' ? 'border-destructive bg-destructive/5 text-destructive' : stockHealth.variant === 'secondary' ? 'border-amber-500 bg-amber-500/5 text-amber-600' : 'border-emerald-500 bg-emerald-500/5 text-emerald-600'}`} data-api-unique-id='finalproductdetailview-r06db13483cf121aa-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    {stockHealth.status}
                  </Badge>
                </div>

                <div className="space-y-4" data-api-unique-id='finalproductdetailview-r17ab46d7939cb5a2-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider" data-api-unique-id='finalproductdetailview-rfddc5f3a038f4a36-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    <span className="text-muted-foreground" data-api-unique-id='finalproductdetailview-r9083546eb07aa40b-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Threshold Coverage</span>
                    <span className="text-foreground" data-api-unique-id='finalproductdetailview-r9a94e9b6ec969f71-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>Critical Level: {profile.product_low_stock_threshold.toFixed(3)}</span>
                  </div>
                  <Progress value={Math.min(stockHealth.percentage, 100)} className={`h-4 bg-muted border border-border overflow-hidden rounded-sm [&>div]:${stockHealth.variant === 'destructive' ? 'bg-destructive' : stockHealth.variant === 'secondary' ? 'bg-amber-500' : 'bg-emerald-500'}`} data-api-unique-id='finalproductdetailview-r04188b30b1b4eb57-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: TRACEABILITY & LOGS */}
      <section data-controller-name="Operational Traceability" className="bg-background" data-api-unique-id='finalproductdetailview-r01e3e42f51a0d9a0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <div className="container mx-auto px-8 pb-16" data-api-unique-id='finalproductdetailview-r6933ba27054b3a84-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full" data-api-unique-id='finalproductdetailview-ra5c776d9fff12a08-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <TabsList className="w-full grid grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted border border-border rounded-lg gap-1" data-api-unique-id='finalproductdetailview-rb1442637cdd5cb67-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <TabTrigger icon={<ArrowRightLeft className="h-3.5 w-3.5" data-api-unique-id='finalproductdetailview-reecc9c732306f88b-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />} label="Movements" value="movements" data-api-unique-id='finalproductdetailview-r5ea84a0e12a00603-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              <TabTrigger icon={<PackageCheck className="h-3.5 w-3.5" data-api-unique-id='finalproductdetailview-r6fc57b54d58d919c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />} label="Production" value="production" data-api-unique-id='finalproductdetailview-r57fe49ab6108eb0f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              <TabTrigger icon={<ShoppingCart className="h-3.5 w-3.5" data-api-unique-id='finalproductdetailview-r1e8c01efcda2b1f5-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />} label="Sales History" value="sales" data-api-unique-id='finalproductdetailview-r4e2e28e6722e3615-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
              <TabTrigger icon={<RotateCcw className="h-3.5 w-3.5" data-api-unique-id='finalproductdetailview-raa10aa1bcfdb8f53-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />} label="Returns" value="returns" data-api-unique-id='finalproductdetailview-r681567a0207ead32-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
            </TabsList>

            <div className="mt-6 border border-border rounded-lg bg-card shadow-sm overflow-hidden" data-api-unique-id='finalproductdetailview-r7fc8a30169d4cd74-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <TabsContent value="movements" className="m-0" data-api-unique-id='finalproductdetailview-r7b8245269fd1a1c7-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <TableContainer columns={["Timestamp", "Transaction Type", "Change", "Balance", "Ref ID", "Remarks"]} loading={listLoading} isEmpty={movements.length === 0} data-api-unique-id='finalproductdetailview-ree9f49a0f24ac49d-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {movements.map((item, index) => <TableRow key={item.movement_id} className="hover:bg-muted/30 border-b border-border transition-colors" data-api-unique-id='finalproductdetailview-r170d2d3ee14111ab-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4" data-api-unique-id='finalproductdetailview-r27ccb3c91fb406f0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {formatDate(item.movement_date)}
                      </TableCell>
                      <TableCell data-api-unique-id='finalproductdetailview-r01486e314dba37aa-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        <Badge variant="outline" className="text-[10px] font-black uppercase tracking-tighter border-border bg-muted/50" data-api-unique-id='finalproductdetailview-r2341f91398ef7a97-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                          {labels.MOVEMENT_TYPE[item.movement_type]}
                        </Badge>
                      </TableCell>
                      <TableCell className={`font-mono text-right font-bold py-4 ${item.movement_quantity_change >= 0 ? 'text-emerald-600' : 'text-destructive'}`} data-api-unique-id='finalproductdetailview-r96e223baf3b440e5-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {item.movement_quantity_change > 0 ? '+' : ''}{item.movement_quantity_change.toFixed(3)}
                      </TableCell>
                      <TableCell className="font-mono text-right font-bold py-4 text-foreground" data-api-unique-id='finalproductdetailview-r309a79e9376ec89c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {item.movement_quantity_after.toFixed(3)}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4" data-api-unique-id='finalproductdetailview-ra85e04759f56e3ec-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {item.source_id || 'N/A'}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground py-4 max-w-[240px] truncate" title={item.movement_notes || ''} data-api-unique-id='finalproductdetailview-ra2e2647d2856b4ca-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {item.movement_notes || '—'}
                      </TableCell>
                    </TableRow>)}
                </TableContainer>
              </TabsContent>

              <TabsContent value="production" className="m-0" data-api-unique-id='finalproductdetailview-rd0535d94fe9319c8-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <TableContainer columns={["Batch ID", "Fulfillment Date", "Target", "Output", "Waste", "Stage Status"]} loading={listLoading} isEmpty={productionOrders.length === 0} data-api-unique-id='finalproductdetailview-r5a3a30f64f1829a9-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {productionOrders.map((item, index) => <TableRow key={item.production_order_id} className="hover:bg-muted/30 border-b border-border transition-colors" data-api-unique-id='finalproductdetailview-ra56cd3276053c8bd-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='finalproductdetailview-r9f738b8fa3b43fb3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        <Button variant="link" className="p-0 h-auto font-mono text-primary font-black hover:no-underline hover:text-primary/80" onClick={() => navigateToProductionDetail(item.production_order_id)} data-api-unique-id='finalproductdetailview-rfbfed56a67b8248b-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`productionOrders-${index}-production_code`} data-api-map-var-name='item'>
                          {item.production_code}
                        </Button>
                      </TableCell>
                      <TableCell className="font-mono text-xs py-4" data-api-unique-id='finalproductdetailview-r972970551cca4ab0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{formatDate(item.production_date).split(' ')[0]}</TableCell>
                      <TableCell className="font-mono text-right py-4" data-api-unique-id='finalproductdetailview-r050a526683d2ba30-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{item.planned_quantity.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-foreground py-4" data-api-unique-id='finalproductdetailview-rdd187e06c68b0938-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{item.produced_quantity.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right text-destructive font-bold py-4" data-api-unique-id='finalproductdetailview-rbbe7ae2b9a9781cf-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{item.waste_quantity.toFixed(3)}</TableCell>
                      <TableCell data-api-unique-id='finalproductdetailview-rc3f55e87c30391c6-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        <Badge variant="outline" className="border-border text-[10px] font-black uppercase bg-muted/30" data-api-unique-id='finalproductdetailview-r90b7f94d9d2d4734-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                          {labels.PRODUCTION_STATUS[item.production_status]}
                        </Badge>
                      </TableCell>
                    </TableRow>)}
                </TableContainer>
              </TabsContent>

              <TabsContent value="sales" className="m-0" data-api-unique-id='finalproductdetailview-rd8bab0e7396457a2-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <TableContainer columns={["Order Ref", "Entity", "Release Date", "Qty", "Unit Px", "Net Total", "Status"]} loading={listLoading} isEmpty={salesHistory.length === 0} data-api-unique-id='finalproductdetailview-rb2b566b9734bfd77-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {salesHistory.map((item, index) => <TableRow key={item.order_item_id} className="hover:bg-muted/30 border-b border-border transition-colors" data-api-unique-id='finalproductdetailview-r8be052f339e8efaf-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                      <TableCell className="font-mono font-black text-xs py-4" data-api-unique-id='finalproductdetailview-r58e0bbbab3cfab15-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`salesHistory-${index}-order_code`} data-api-map-var-name='item'>{item.order_code}</TableCell>
                      <TableCell className="text-sm font-bold text-foreground py-4" data-api-unique-id='finalproductdetailview-rdbcc139834c5ba4c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`salesHistory-${index}-customer_name`} data-api-map-var-name='item'>{item.customer_name}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4" data-api-unique-id='finalproductdetailview-r9709f3587a7b4858-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{formatDate(item.order_date).split(' ')[0]}</TableCell>
                      <TableCell className="font-mono text-right font-bold py-4" data-api-unique-id='finalproductdetailview-r1def6011bc17ca73-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{item.quantity_sold.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right py-4" data-api-unique-id='finalproductdetailview-r9e7146a251a45e5f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>${item.unit_price.toFixed(2)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-primary py-4" data-api-unique-id='finalproductdetailview-r9c565d9f3b40d00d-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>${item.line_total.toFixed(2)}</TableCell>
                      <TableCell data-api-unique-id='finalproductdetailview-rf2ecfad4f5346bf3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        <Badge className="bg-blue-600 text-white text-[10px] font-black uppercase rounded-sm" data-api-unique-id='finalproductdetailview-r94430957542059cc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                          {labels.ORDER_STATUS[item.order_status]}
                        </Badge>
                      </TableCell>
                    </TableRow>)}
                </TableContainer>
              </TabsContent>

              <TabsContent value="returns" className="m-0" data-api-unique-id='finalproductdetailview-r7f695ccd8cc580ca-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <TableContainer columns={["Return ID", "Date", "Nature", "Qty", "Asset Impact", "Status", "Justification"]} loading={listLoading} isEmpty={returnsHistory.length === 0} data-api-unique-id='finalproductdetailview-ra5668e84fe7f2dab-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  {returnsHistory.map((item, index) => <TableRow key={item.return_item_id} className="hover:bg-muted/30 border-b border-border transition-colors" data-api-unique-id='finalproductdetailview-r5cad155342e66afb-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                      <TableCell className="font-mono font-black text-xs py-4" data-api-unique-id='finalproductdetailview-r89819e65e1dd6873-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`returnsHistory-${index}-return_code`} data-api-map-var-name='item'>{item.return_code}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4" data-api-unique-id='finalproductdetailview-rbc3288596c21f70f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>{formatDate(item.return_date).split(' ')[0]}</TableCell>
                      <TableCell className="text-[10px] font-black text-muted-foreground uppercase py-4" data-api-unique-id='finalproductdetailview-rbbe60ddc509f5a73-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        {labels.RETURN_TYPE[item.return_type]}
                      </TableCell>
                      <TableCell className="font-mono text-right text-destructive font-black py-4" data-api-unique-id='finalproductdetailview-rddc3b132db1172e6-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>-{item.quantity_returned.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-foreground py-4" data-api-unique-id='finalproductdetailview-rf82027ebe29e25bf-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>${item.line_impact.toFixed(2)}</TableCell>
                      <TableCell data-api-unique-id='finalproductdetailview-rc0cec5c0859728b0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                        <Badge variant="outline" className="border-destructive/30 text-destructive bg-destructive/5 text-[10px] font-black uppercase" data-api-unique-id='finalproductdetailview-r8900898e8bf1828c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                          {labels.RETURN_STATUS[item.return_status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs italic text-muted-foreground max-w-[200px] truncate py-4" data-api-unique-id='finalproductdetailview-rae398f1e37cb20eb-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`returnsHistory-${index}-return_reason`} data-api-map-var-name='item'>
                        {item.return_reason}
                      </TableCell>
                    </TableRow>)}
                </TableContainer>
              </TabsContent>

              {/* PAGINATION CONTROL - RIGID FOOTER */}
              <div className="flex items-center justify-between px-8 py-6 bg-muted/30 border-t border-border" data-api-unique-id='finalproductdetailview-r9664aee76f051c97-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <div className="flex items-center gap-4" data-api-unique-id='finalproductdetailview-r2cc69b371a7f5bbc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='finalproductdetailview-r484685af01d4e6b4-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    Page <span className="text-foreground" data-api-unique-id='finalproductdetailview-raa94d8bb52cd36fc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{page}</span> of <span className="text-foreground" data-api-unique-id='finalproductdetailview-rf21078be02e6a0c0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{totalPages}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3" data-api-unique-id='finalproductdetailview-ra2e28ffb96de69cc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                  <Button variant="outline" size="sm" disabled={page <= 1 || listLoading} onClick={handlePrevPage} className="h-9 px-6 font-bold uppercase text-[10px] tracking-widest border-2 hover:bg-accent transition-colors" data-api-unique-id='finalproductdetailview-rf0ae2eac7e2dd0a3-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled={page >= totalPages || listLoading} onClick={handleNextPage} className="h-9 px-6 font-bold uppercase text-[10px] tracking-widest border-2 hover:bg-accent transition-colors" data-api-unique-id='finalproductdetailview-rc111063b0d957285-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </Tabs>
        </div>
      </section>
    </div>;
};

/**
 * Internal Utility: Data Field Component
 */
const DataField = ({
  label,
  value,
  className
}: {
  label: string;
  value: string;
  className?: string;
}) => <div className="space-y-1.5" data-api-unique-id='finalproductdetailview-r776bddbd19ac2af8-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider" data-api-unique-id='finalproductdetailview-r286da55acb1c72cd-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{label}</p>
    <p className={`text-sm font-semibold truncate ${className}`} data-api-unique-id='finalproductdetailview-r6b52ad7fec2e261c-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>{value}</p>
  </div>;

/**
 * Internal Utility: Tab Trigger Component
 */
const TabTrigger = ({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => {
  return <Tabs value={value} className="contents" data-api-unique-id='finalproductdetailview-rb199841c70959cf0-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
      <TabsTrigger value={value} className="flex items-center justify-center gap-2 py-3 data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md font-header text-[10px] font-black uppercase tracking-[0.1em] transition-all border border-transparent data-[state=active]:border-border" data-api-unique-id='finalproductdetailview-rb7ef3e03678fc938-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        {icon}
        {label}
      </TabsTrigger>
    </Tabs>;
};

/**
 * Internal Utility: Rigid Table Container
 */
const TableContainer = ({
  columns,
  children,
  loading,
  isEmpty
}: {
  columns: string[];
  children: React.ReactNode;
  loading: boolean;
  isEmpty: boolean;
}) => <div className="w-full overflow-x-auto" data-api-unique-id='finalproductdetailview-rb3c3fc124c814f86-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
    <Table data-api-unique-id='finalproductdetailview-r8298026cc0523774-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
      <TableHeader className="bg-muted/50 border-b-2 border-border" data-api-unique-id='finalproductdetailview-r3589cff10c93bcdf-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        <TableRow className="hover:bg-transparent border-none" data-api-unique-id='finalproductdetailview-rac4a403cf661808e-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
          {columns.map((col, index) => <TableHead key={index} className={`h-12 text-[10px] font-black uppercase tracking-widest text-muted-foreground ${col.match(/Qty|Price|Total|Impact|Balance|Output|Target|Change/i) ? 'text-right' : ''}`} data-api-unique-id='finalproductdetailview-r62c8edac699cf370-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' data-api-bind-info={`columns-${index}-$item`} data-api-map-var-name='col'>
              {col}
            </TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody data-api-unique-id='finalproductdetailview-r4a9d39e4e0106b2f-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
        {loading ? Array.from({
        length: 8
      }).map((_, index) => <TableRow key={index} className="border-b border-border/50" data-api-unique-id='finalproductdetailview-rb67f14f1475454bd-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
              <TableCell colSpan={columns.length} className="py-4" data-api-unique-id='finalproductdetailview-r9c741bc90724e218-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1'>
                <Skeleton className="h-4 w-full opacity-30" data-api-unique-id='finalproductdetailview-r856be444261657fd-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' data-api-in-loop='1' />
              </TableCell>
            </TableRow>) : isEmpty ? <TableRow data-api-unique-id='finalproductdetailview-r9f4bce5437b24dcc-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
            <TableCell colSpan={columns.length} className="h-64 text-center" data-api-unique-id='finalproductdetailview-r8c0db675dc6387ce-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
              <div className="flex flex-col items-center justify-center gap-3 opacity-40" data-api-unique-id='finalproductdetailview-r6233c33bee35b818-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>
                <Database className="h-10 w-10 stroke-1" data-api-unique-id='finalproductdetailview-r865317303a532d9d-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView' />
                <p className="text-sm font-bold uppercase tracking-widest" data-api-unique-id='finalproductdetailview-r9b8c7b1168dfccde-s2358733416' data-api-unique-page-name='src/backend/components/FinalProductDetailView'>No Operational Data Logged</p>
              </div>
            </TableCell>
          </TableRow> : children}
      </TableBody>
    </Table>
  </div>;