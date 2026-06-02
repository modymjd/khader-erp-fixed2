'use client';

import React from 'react';
import { 
  ChevronRight, 
  Edit3, 
  History, 
  Box, 
  Activity, 
  FileText, 
  ShoppingCart, 
  RotateCcw, 
  AlertCircle,
  Database,
  ArrowRightLeft,
  Calendar,
  PackageCheck
} from "lucide-react";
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
    return (
      <div className="flex items-center justify-center min-h-[600px] bg-background">
        <Alert variant="destructive" className="max-w-md shadow-md border-destructive/20">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className="font-header font-bold uppercase tracking-tight">System Error</AlertTitle>
          <AlertDescription className="font-body opacity-90">
            Invalid product identifier provided. Please verify the link or return to the management console.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // 2. Loading State
  if (profileLoading) {
    return (
      <div className="min-h-screen bg-background space-y-8">
        <div className="w-full border-b border-border bg-muted/20">
          <div className="container mx-auto px-8 py-10">
            <Skeleton className="h-4 w-48 mb-6" />
            <div className="flex justify-between items-end">
              <div className="space-y-3">
                <Skeleton className="h-12 w-80" />
                <Skeleton className="h-5 w-40" />
              </div>
              <div className="flex gap-3">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-8 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
          </div>
          <Skeleton className="h-[500px] w-full rounded-lg" />
        </div>
      </div>
    );
  }

  // 3. Error State: Profile Not Found
  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[600px] bg-background">
        <Alert className="max-w-md border-border bg-card shadow-sm">
          <Database className="h-4 w-4 text-muted-foreground" />
          <AlertTitle className="font-header font-bold text-foreground uppercase">Data Not Found</AlertTitle>
          <AlertDescription className="font-body text-muted-foreground">
            The requested product profile could not be retrieved from the central database.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* SECTION: PRODUCT IDENTITY */}
      <section data-controller-name="Product Identity Header" className="border-b border-border bg-muted/10">
        <div className="container mx-auto px-8 py-8">
          {/* Breadcrumbs - Non-interactive as per constraint */}
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-6">
            <span>Inventory</span>
            <ChevronRight className="h-3 w-3 stroke-[3px]" />
            <span>Final Products</span>
            <ChevronRight className="h-3 w-3 stroke-[3px]" />
            <span className="text-primary">{profile.product_code}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-4 flex-wrap">
                <h1 className="text-4xl font-display font-extrabold tracking-tight text-foreground leading-tight line-clamp-2">
                  {profile.product_name}
                </h1>
                <Badge className={`px-3 py-1 text-[10px] font-black uppercase rounded-sm tracking-wider ${
                  profile.product_status === 'ACTIVE' 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                }`}>
                  {labels.STATUS[profile.product_status]}
                </Badge>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground font-mono">
                <div className="flex items-center gap-2 bg-muted px-2 py-1 rounded border border-border">
                  <Box className="h-4 w-4 text-primary" />
                  <span className="font-bold text-foreground">{profile.product_code}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Last Updated: {formatDate(new Date().toISOString()).split(' ')[0]}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Button 
                onClick={navigateToAuditLog} 
                variant="outline" 
                className="h-10 px-6 font-bold uppercase text-xs tracking-widest hover:bg-accent hover:text-accent-foreground transition-colors border-2"
              >
                <History className="mr-2 h-4 w-4" />
                Audit Logs
              </Button>
              <Button 
                onClick={navigateToEdit} 
                className="h-10 px-6 font-bold uppercase text-xs tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
              >
                <Edit3 className="mr-2 h-4 w-4" />
                Update Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PERFORMANCE DASHBOARD */}
      <section data-controller-name="Inventory Dashboard" className="bg-background">
        <div className="container mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Master Data Card */}
            <Card className="rounded-lg border-border bg-card shadow-xs overflow-hidden flex flex-col">
              <CardHeader className="py-4 px-6 border-b border-border bg-muted/20">
                <CardTitle className="text-xs font-bold font-header flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                  <FileText className="h-4 w-4 text-primary" />
                  Operational Master Data
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 grid grid-cols-2 gap-x-8 gap-y-10 flex-grow">
                <DataField 
                  label="Classification" 
                  value={profile.product_category || 'General'} 
                  className="font-bold text-foreground"
                />
                <DataField 
                  label="Unit Valuation" 
                  value={`$${profile.product_unit_price.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
                  className="font-mono font-bold text-primary text-xl"
                />
                <DataField 
                  label="Valuation Method" 
                  value="Standard Cost (FIFO)" 
                />
                <DataField 
                  label="Asset Value" 
                  value={`$${profile.product_total_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
                  className="font-mono font-bold text-emerald-600 text-xl"
                />
              </CardContent>
            </Card>

            {/* Stock Health Card */}
            <Card className="rounded-lg border-border bg-card shadow-xs overflow-hidden flex flex-col">
              <CardHeader className="py-4 px-6 border-b border-border bg-muted/20">
                <CardTitle className="text-xs font-bold font-header flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                  <Activity className="h-4 w-4 text-primary" />
                  Inventory Health Indicator
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-10 flex-grow">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Current Net Quantity</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-mono font-black tracking-tighter text-foreground">
                        {profile.product_quantity.toLocaleString(undefined, { minimumFractionDigits: 3 })}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground uppercase">Units</span>
                    </div>
                  </div>
                  <Badge className={`px-4 py-2 text-[11px] font-black uppercase rounded-sm border-2 ${
                    stockHealth.variant === 'destructive' 
                      ? 'border-destructive bg-destructive/5 text-destructive' 
                      : stockHealth.variant === 'secondary' 
                        ? 'border-amber-500 bg-amber-500/5 text-amber-600' 
                        : 'border-emerald-500 bg-emerald-500/5 text-emerald-600'
                  }`}>
                    {stockHealth.status}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-muted-foreground">Threshold Coverage</span>
                    <span className="text-foreground">Critical Level: {profile.product_low_stock_threshold.toFixed(3)}</span>
                  </div>
                  <Progress 
                    value={Math.min(stockHealth.percentage, 100)} 
                    className={`h-4 bg-muted border border-border overflow-hidden rounded-sm [&>div]:${
                      stockHealth.variant === 'destructive' ? 'bg-destructive' : 
                      stockHealth.variant === 'secondary' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} 
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SECTION: TRACEABILITY & LOGS */}
      <section data-controller-name="Operational Traceability" className="bg-background">
        <div className="container mx-auto px-8 pb-16">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="w-full grid grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted border border-border rounded-lg gap-1">
              <TabTrigger icon={<ArrowRightLeft className="h-3.5 w-3.5" />} label="Movements" value="movements" />
              <TabTrigger icon={<PackageCheck className="h-3.5 w-3.5" />} label="Production" value="production" />
              <TabTrigger icon={<ShoppingCart className="h-3.5 w-3.5" />} label="Sales History" value="sales" />
              <TabTrigger icon={<RotateCcw className="h-3.5 w-3.5" />} label="Returns" value="returns" />
            </TabsList>

            <div className="mt-6 border border-border rounded-lg bg-card shadow-sm overflow-hidden">
              <TabsContent value="movements" className="m-0">
                <TableContainer 
                  columns={["Timestamp", "Transaction Type", "Change", "Balance", "Ref ID", "Remarks"]} 
                  loading={listLoading} 
                  isEmpty={movements.length === 0}
                >
                  {movements.map((item) => (
                    <TableRow key={item.movement_id} className="hover:bg-muted/30 border-b border-border transition-colors">
                      <TableCell className="font-mono text-xs text-muted-foreground py-4">
                        {formatDate(item.movement_date)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] font-black uppercase tracking-tighter border-border bg-muted/50">
                          {labels.MOVEMENT_TYPE[item.movement_type]}
                        </Badge>
                      </TableCell>
                      <TableCell className={`font-mono text-right font-bold py-4 ${item.movement_quantity_change >= 0 ? 'text-emerald-600' : 'text-destructive'}`}>
                        {item.movement_quantity_change > 0 ? '+' : ''}{item.movement_quantity_change.toFixed(3)}
                      </TableCell>
                      <TableCell className="font-mono text-right font-bold py-4 text-foreground">
                        {item.movement_quantity_after.toFixed(3)}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4">
                        {item.source_id || 'N/A'}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground py-4 max-w-[240px] truncate" title={item.movement_notes || ''}>
                        {item.movement_notes || '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableContainer>
              </TabsContent>

              <TabsContent value="production" className="m-0">
                <TableContainer 
                  columns={["Batch ID", "Fulfillment Date", "Target", "Output", "Waste", "Stage Status"]} 
                  loading={listLoading} 
                  isEmpty={productionOrders.length === 0}
                >
                  {productionOrders.map((item) => (
                    <TableRow key={item.production_order_id} className="hover:bg-muted/30 border-b border-border transition-colors">
                      <TableCell>
                        <Button 
                          variant="link" 
                          className="p-0 h-auto font-mono text-primary font-black hover:no-underline hover:text-primary/80" 
                          onClick={() => navigateToProductionDetail(item.production_order_id)}
                        >
                          {item.production_code}
                        </Button>
                      </TableCell>
                      <TableCell className="font-mono text-xs py-4">{formatDate(item.production_date).split(' ')[0]}</TableCell>
                      <TableCell className="font-mono text-right py-4">{item.planned_quantity.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-foreground py-4">{item.produced_quantity.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right text-destructive font-bold py-4">{item.waste_quantity.toFixed(3)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-border text-[10px] font-black uppercase bg-muted/30">
                          {labels.PRODUCTION_STATUS[item.production_status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableContainer>
              </TabsContent>

              <TabsContent value="sales" className="m-0">
                <TableContainer 
                  columns={["Order Ref", "Entity", "Release Date", "Qty", "Unit Px", "Net Total", "Status"]} 
                  loading={listLoading} 
                  isEmpty={salesHistory.length === 0}
                >
                  {salesHistory.map((item) => (
                    <TableRow key={item.order_item_id} className="hover:bg-muted/30 border-b border-border transition-colors">
                      <TableCell className="font-mono font-black text-xs py-4">{item.order_code}</TableCell>
                      <TableCell className="text-sm font-bold text-foreground py-4">{item.customer_name}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4">{formatDate(item.order_date).split(' ')[0]}</TableCell>
                      <TableCell className="font-mono text-right font-bold py-4">{item.quantity_sold.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right py-4">${item.unit_price.toFixed(2)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-primary py-4">${item.line_total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge className="bg-blue-600 text-white text-[10px] font-black uppercase rounded-sm">
                          {labels.ORDER_STATUS[item.order_status]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableContainer>
              </TabsContent>

              <TabsContent value="returns" className="m-0">
                <TableContainer 
                  columns={["Return ID", "Date", "Nature", "Qty", "Asset Impact", "Status", "Justification"]} 
                  loading={listLoading} 
                  isEmpty={returnsHistory.length === 0}
                >
                  {returnsHistory.map((item) => (
                    <TableRow key={item.return_item_id} className="hover:bg-muted/30 border-b border-border transition-colors">
                      <TableCell className="font-mono font-black text-xs py-4">{item.return_code}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground py-4">{formatDate(item.return_date).split(' ')[0]}</TableCell>
                      <TableCell className="text-[10px] font-black text-muted-foreground uppercase py-4">
                        {labels.RETURN_TYPE[item.return_type]}
                      </TableCell>
                      <TableCell className="font-mono text-right text-destructive font-black py-4">-{item.quantity_returned.toFixed(3)}</TableCell>
                      <TableCell className="font-mono text-right font-black text-foreground py-4">${item.line_impact.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-destructive/30 text-destructive bg-destructive/5 text-[10px] font-black uppercase">
                          {labels.RETURN_STATUS[item.return_status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs italic text-muted-foreground max-w-[200px] truncate py-4">
                        {item.return_reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableContainer>
              </TabsContent>

              {/* PAGINATION CONTROL - RIGID FOOTER */}
              <div className="flex items-center justify-between px-8 py-6 bg-muted/30 border-t border-border">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    Page <span className="text-foreground">{page}</span> of <span className="text-foreground">{totalPages}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={page <= 1 || listLoading} 
                    onClick={handlePrevPage} 
                    className="h-9 px-6 font-bold uppercase text-[10px] tracking-widest border-2 hover:bg-accent transition-colors"
                  >
                    Previous
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={page >= totalPages || listLoading} 
                    onClick={handleNextPage} 
                    className="h-9 px-6 font-bold uppercase text-[10px] tracking-widest border-2 hover:bg-accent transition-colors"
                  >
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

/**
 * Internal Utility: Data Field Component
 */
const DataField = ({ label, value, className }: { label: string; value: string; className?: string }) => (
  <div className="space-y-1.5">
    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{label}</p>
    <p className={`text-sm font-semibold truncate ${className}`}>{value}</p>
  </div>
);

/**
 * Internal Utility: Tab Trigger Component
 */
const TabTrigger = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => {
  return (
    <Tabs value={value} className="contents">
      <TabsTrigger 
        value={value} 
        className="flex items-center justify-center gap-2 py-3 data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-md font-header text-[10px] font-black uppercase tracking-[0.1em] transition-all border border-transparent data-[state=active]:border-border"
      >
        {icon}
        {label}
      </TabsTrigger>
    </Tabs>
  );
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
}) => (
  <div className="w-full overflow-x-auto">
    <Table>
      <TableHeader className="bg-muted/50 border-b-2 border-border">
        <TableRow className="hover:bg-transparent border-none">
          {columns.map((col, index) => (
            <TableHead 
              key={index} 
              className={`h-12 text-[10px] font-black uppercase tracking-widest text-muted-foreground ${
                col.match(/Qty|Price|Total|Impact|Balance|Output|Target|Change/i) ? 'text-right' : ''
              }`}
            >
              {col}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <TableRow key={i} className="border-b border-border/50">
              <TableCell colSpan={columns.length} className="py-4">
                <Skeleton className="h-4 w-full opacity-30" />
              </TableCell>
            </TableRow>
          ))
        ) : isEmpty ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-64 text-center">
              <div className="flex flex-col items-center justify-center gap-3 opacity-40">
                <Database className="h-10 w-10 stroke-1" />
                <p className="text-sm font-bold uppercase tracking-widest">No Operational Data Logged</p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          children
        )}
      </TableBody>
    </Table>
  </div>
);
