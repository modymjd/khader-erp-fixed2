'use client';

import React from 'react';
import { ArrowLeft, Printer, CheckCircle2, XCircle, FileText, User, Calendar, Link as LinkIcon, Info, Package, CircleDollarSign, AlertTriangle, History, Clock, ChevronRight, ShieldCheck } from 'lucide-react';
import type { ReturnDetailState, ReturnDetailHandlers } from '@/backend/hooks/useReturnDetail';
import type { ReturnType, ReturnStatus, InventoryItemType } from '@/backend/actions/ReturnDetail';

// UI Components
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

// ===== Enum Mappings =====
const RETURN_TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return'
};
const RETURN_STATUS_CONFIG: Record<ReturnStatus, {
  label: string;
  className: string;
}> = {
  DRAFT: {
    label: 'Draft',
    className: 'bg-secondary text-secondary-foreground'
  },
  PROCESSED: {
    label: 'Processed',
    className: 'bg-primary text-primary-foreground'
  },
  CANCELLED: {
    label: 'Cancelled',
    className: 'bg-destructive text-destructive-foreground'
  }
};
const INVENTORY_ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};
interface Props {
  state: ReturnDetailState;
  handlers: ReturnDetailHandlers;
}
export const ReturnDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    isLoading,
    data,
    isProcessDialogOpen,
    isProcessing,
    isCancelDialogOpen,
    isCancelling,
    totalQuantity,
    isDraft
  } = state;
  const {
    handleProcess,
    handleCancel,
    handleSourceNavigation,
    handleMovementLogNavigation,
    setIsProcessDialogOpen,
    setIsCancelDialogOpen,
    navigateToBack,
    handlePrint
  } = handlers;
  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen bg-background" data-api-unique-id='returndetailview-rf80572ab342f55c1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        <div className="flex flex-col items-center gap-4" data-api-unique-id='returndetailview-r96cb575ef19f250e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id='returndetailview-reaaddfa665416106-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
          <p className="font-header text-sm font-medium text-muted-foreground tracking-tight animate-pulse" data-api-unique-id='returndetailview-r2ff5d7b3a6b2e05c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            Retrieving Return Records...
          </p>
        </div>
      </div>;
  }
  if (!data) {
    return <div className="flex items-center justify-center min-h-screen bg-background p-8" data-api-unique-id='returndetailview-r0b5bd93d6d5c924f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        <Card className="max-w-md w-full border-dashed shadow-none" data-api-unique-id='returndetailview-r2c52680f630fa297-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <CardContent className="pt-12 pb-12 flex flex-col items-center text-center" data-api-unique-id='returndetailview-rfb5d4f7dd41a031c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <div className="p-4 bg-destructive/10 rounded-full mb-6" data-api-unique-id='returndetailview-r1511a3f1190bccc0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <AlertTriangle className="w-8 h-8 text-destructive" data-api-unique-id='returndetailview-r2a7ef6663bce6b2c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
            </div>
            <h3 className="font-header text-lg font-bold mb-2" data-api-unique-id='returndetailview-r5796f44fcf93f05d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Document Not Found</h3>
            <p className="text-sm text-muted-foreground mb-8" data-api-unique-id='returndetailview-r8dde94291821661d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              The return record you are looking for does not exist or has been archived.
            </p>
            <Button onClick={navigateToBack} variant="outline" className="gap-2 h-10 px-6" data-api-unique-id='returndetailview-rd4039793eb003e4a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <ArrowLeft className="w-4 h-4" data-api-unique-id='returndetailview-rf76f3c54dedcd375-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Return to Ledger
            </Button>
          </CardContent>
        </Card>
      </div>;
  }
  const status = RETURN_STATUS_CONFIG[data.status];
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/10" data-api-unique-id='returndetailview-r56a72e587885f675-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
      {/* 1. Header Section */}
      <section className="w-full border-b border-border bg-card sticky top-0 z-30" data-controller-name="Return Header Section" data-api-unique-id='returndetailview-r7ad68c805dacd7e5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        <div className="container mx-auto px-8 py-5" data-api-unique-id='returndetailview-r284e9e870744f690-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <div className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-4" data-api-unique-id='returndetailview-raae75e1f73f2b579-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <span className="cursor-default" data-api-unique-id='returndetailview-r15a486be2166f29b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Operations</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='returndetailview-rc63e5e6a4cc9d0d0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
            <span className="cursor-default" data-api-unique-id='returndetailview-rd52e41acba07c8fe-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Returns</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id='returndetailview-r473ba67611a4ccca-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
            <span className="text-primary/80" data-api-unique-id='returndetailview-rfa450294bbf782c0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Details</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='returndetailview-rd7a3c8bb398fba42-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <div className="flex items-center gap-5" data-api-unique-id='returndetailview-r72bd817118d01037-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="h-14 w-14 bg-secondary flex items-center justify-center rounded-lg border border-border shadow-xs" data-api-unique-id='returndetailview-r53aff31d37f93b58-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <FileText className="w-7 h-7 text-primary/80" data-api-unique-id='returndetailview-r4665fdb6bcbcf037-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
              </div>
              <div data-api-unique-id='returndetailview-r8b6b701b1882afd2-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <div className="flex items-center gap-3 mb-1.5" data-api-unique-id='returndetailview-rca130e17f9e71359-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <h1 className="font-header text-2xl font-bold tracking-tight text-foreground/90" data-api-unique-id='returndetailview-r49da1c0fca2bc805-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {data.return_code}
                  </h1>
                  <Badge className={`${status.className} border-none font-bold px-2.5 py-0.5 text-[10px] uppercase tracking-wider rounded-sm`} data-api-unique-id='returndetailview-r06d1381ff6fe1bf5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {status.label}
                  </Badge>
                </div>
                <div className="flex items-center gap-4" data-api-unique-id='returndetailview-rf9467dff55affa88-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium" data-api-unique-id='returndetailview-r57013075cf3385c3-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <Calendar className="w-3.5 h-3.5" data-api-unique-id='returndetailview-r1dbe2762217aaf95-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> 
                    Created {new Date(data.created_at).toLocaleDateString(undefined, {
                    dateStyle: 'medium'
                  })}
                  </span>
                  <Separator orientation="vertical" className="h-3 bg-border" data-api-unique-id='returndetailview-r563ad02a266edbe7-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium" data-api-unique-id='returndetailview-rc39de076b61f3704-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <Clock className="w-3.5 h-3.5" data-api-unique-id='returndetailview-rb56095d7df04cc0d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> 
                    Last Update {new Date(data.updated_at).toLocaleTimeString(undefined, {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3" data-api-unique-id='returndetailview-rd167cdcb466b34e9-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <Button variant="outline" size="sm" onClick={handlePrint} className="h-9 px-4 gap-2 font-bold text-xs uppercase tracking-tight border-border hover:bg-accent hover:text-accent-foreground" data-api-unique-id='returndetailview-r7fb510cd84260c1d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <Printer className="w-4 h-4" data-api-unique-id='returndetailview-rb6ed535fed39c5b7-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Export Report
              </Button>
              {isDraft && <div className="flex items-center gap-2" data-api-unique-id='returndetailview-ra23a7a465001ac2a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <Button variant="outline" size="sm" className="h-9 px-4 gap-2 font-bold text-xs uppercase tracking-tight text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all" disabled={isCancelling} onClick={() => setIsCancelDialogOpen(true)} data-api-unique-id='returndetailview-r504adaba6f975dac-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <XCircle className="w-4 h-4" data-api-unique-id='returndetailview-rfad342b46e59e395-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Void Draft
                  </Button>
                  <Button variant="default" size="sm" className="h-9 px-4 gap-2 font-bold text-xs uppercase tracking-tight bg-primary hover:bg-primary hover:text-primary-foreground shadow-sm" disabled={isProcessing} onClick={() => setIsProcessDialogOpen(true)} data-api-unique-id='returndetailview-r85d32e5330a7ad78-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <CheckCircle2 className="w-4 h-4" data-api-unique-id='returndetailview-rbfa290a04175e906-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Commit Document
                  </Button>
                </div>}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-8" data-api-unique-id='returndetailview-r02ed91b7eb32b4cf-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        {/* 2. Core Summary Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch" data-controller-name="Document Summary Data" data-api-unique-id='returndetailview-rf8530fc3b20c79a0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <Card className="border-border bg-card shadow-xs flex flex-col" data-api-unique-id='returndetailview-r31471251a30d5630-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <CardHeader className="bg-muted/30 border-b border-border py-3 px-6" data-api-unique-id='returndetailview-rb3cba94997f0baed-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <CardTitle className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest text-muted-foreground" data-api-unique-id='returndetailview-r5f7d5531467bff18-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <Info className="w-3.5 h-3.5 text-primary" data-api-unique-id='returndetailview-r3a3873ca7c1ebd3e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Registry Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 gap-8 flex-grow" data-api-unique-id='returndetailview-re03ab641afa1a7d1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="space-y-1.5" data-api-unique-id='returndetailview-r20bc867a50b14d66-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-rf4e9e15db3dd2bf5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Return Category</label>
                <p className="text-sm font-bold text-foreground line-clamp-2" data-api-unique-id='returndetailview-ra53da7ee3ebb0b36-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>{RETURN_TYPE_LABELS[data.type]}</p>
              </div>
              <div className="space-y-1.5" data-api-unique-id='returndetailview-rf4e0393139614255-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-rdf2f52b4d16da487-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Execution Date</label>
                <p className="text-sm font-bold text-foreground line-clamp-2" data-api-unique-id='returndetailview-r1322869656e32ef6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>{new Date(data.return_date).toLocaleDateString()}</p>
              </div>
              <div className="space-y-1.5" data-api-unique-id='returndetailview-r023387e34ace00ef-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-ra8e690f44628aadb-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Entity / Participant</label>
                <p className="text-sm font-bold text-primary truncate" data-api-unique-id='returndetailview-r26e3ecd0f14aa5bb-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  {data.type === 'CUSTOMER_RETURN' && data.customer_name ? data.customer_name : ''}
                  {data.type === 'SUPPLIER_RETURN' && data.supplier_name ? data.supplier_name : ''}
                  {data.type === 'INTERNAL_RETURN' && 'Internal Factory Operation'}
                </p>
              </div>
              <div className="space-y-1.5" data-api-unique-id='returndetailview-r052bce2f8187d86e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-rc40fbf43a397a4d6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Reference Trace</label>
                {data.order_code || data.purchase_code ? <button onClick={handleSourceNavigation} className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4 decoration-primary/40 transition-all" data-api-unique-id='returndetailview-ra3fe285ab6d15451-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <LinkIcon className="w-3 h-3" data-api-unique-id='returndetailview-r1c79a29c6e3bebf6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> {data.order_code || data.purchase_code}
                  </button> : <p className="text-sm font-bold text-muted-foreground/50 italic" data-api-unique-id='returndetailview-re4916ca01fb51aab-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>None Provided</p>}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-xs flex flex-col" data-api-unique-id='returndetailview-rd5a1b44697d97b0b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <CardHeader className="bg-muted/30 border-b border-border py-3 px-6" data-api-unique-id='returndetailview-r080810d4a9363f1d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <CardTitle className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest text-muted-foreground" data-api-unique-id='returndetailview-r8d1eb7d0a26f38ac-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <CircleDollarSign className="w-3.5 h-3.5 text-primary" data-api-unique-id='returndetailview-r7e4b24aa1afafc1b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Financial Valuations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex-grow flex flex-col justify-between" data-api-unique-id='returndetailview-raa14f736e7cef841-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="bg-accent rounded-md p-4 flex justify-between items-center border border-border" data-api-unique-id='returndetailview-r7115779d2fd59f5e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <div data-api-unique-id='returndetailview-rd09e3d325a14ab07-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <p className="text-[10px] uppercase font-bold text-accent-foreground/70 tracking-widest mb-1" data-api-unique-id='returndetailview-r4ca554574765a32c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Financial Impact</p>
                  <p className="text-3xl font-header font-bold text-accent-foreground" data-api-unique-id='returndetailview-r37f83dded2440f22-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {data.financial_impact.toLocaleString(undefined, {
                    minimumFractionDigits: 2
                  })}
                  </p>
                </div>
                <div className="text-right" data-api-unique-id='returndetailview-ra06580b829401a8d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <Badge variant="outline" className="text-[10px] border-accent-foreground/20 text-accent-foreground font-bold bg-white/50" data-api-unique-id='returndetailview-rf9676afe8bba25e8-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    BASE_UNIT
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8 mt-6" data-api-unique-id='returndetailview-red9fcad262e12427-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <div className="space-y-1.5" data-api-unique-id='returndetailview-re6d5890c142c49cb-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-r2e8f121f40b3a120-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Primary Reason</label>
                  <p className="text-sm font-bold text-foreground line-clamp-2" title={data.reason} data-api-unique-id='returndetailview-r64fdbac0cd8dfa08-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {data.reason}
                  </p>
                </div>
                <div className="space-y-1.5" data-api-unique-id='returndetailview-r0d7f3d92054cabc2-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-widest" data-api-unique-id='returndetailview-rd3ce2a05f91afe68-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Authorized By</label>
                  <div className="flex items-center gap-2" data-api-unique-id='returndetailview-rfdaed911ed5ced10-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center" data-api-unique-id='returndetailview-rbaedaac3547d521e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                      <User className="w-3 h-3 text-primary" data-api-unique-id='returndetailview-rd4067a7973dbe6fa-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                    </div>
                    <p className="text-sm font-bold text-foreground truncate" data-api-unique-id='returndetailview-rd2c95b9fd867b022-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                      {data.created_by_name || 'System Identity'}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Itemized Return Matrix */}
        <section data-controller-name="Line Item Matrix" data-api-unique-id='returndetailview-rdef5d40b6a53bb5f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id='returndetailview-r447f936b3f8a30a9-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <CardHeader className="py-3 px-6 border-b border-border flex flex-row items-center justify-between bg-muted/10" data-api-unique-id='returndetailview-r8fe1b432468c3f54-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <CardTitle className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest text-muted-foreground" data-api-unique-id='returndetailview-r5091eb7de2c73b51-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <Package className="w-3.5 h-3.5 text-primary" data-api-unique-id='returndetailview-raf7bde896a0e94d1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Itemized Breakdown
              </CardTitle>
              <span className="text-[10px] font-bold bg-secondary px-2 py-0.5 rounded border border-border text-secondary-foreground uppercase" data-api-unique-id='returndetailview-r81503e2b75b0388b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                {data.items.length} Entries
              </span>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='returndetailview-r1ad1587d26c089e5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <Table data-api-unique-id='returndetailview-ra3d1f196f8c4bddd-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <TableHeader className="bg-muted/30" data-api-unique-id='returndetailview-r1108bbd6093046a9-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id='returndetailview-r63086dea60751987-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <TableHead className="w-[140px] font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-rac4ce1c7cac31157-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>SKU / Code</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-r3c9eedcd6f960944-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Product Name</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-r345c086da3e0b5fc-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Type</TableHead>
                    <TableHead className="text-right font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-r1461f7e6e4e59635-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Qty</TableHead>
                    <TableHead className="text-right font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-r6c12da6941cf22f2-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Rate</TableHead>
                    <TableHead className="text-right font-bold text-[10px] uppercase tracking-wider h-10" data-api-unique-id='returndetailview-rc9d3e543495cec1b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Total Impact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='returndetailview-r04092b43d0c267bd-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  {data.items.length === 0 ? <TableRow data-api-unique-id='returndetailview-r3d0ac198d50404a6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                      <TableCell colSpan={6} className="h-32 text-center text-muted-foreground/50 text-xs italic font-medium" data-api-unique-id='returndetailview-ref6d49e9e5697167-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                        No associated line items found for this return voucher.
                      </TableCell>
                    </TableRow> : data.items.map((item, index) => <TableRow key={item.id} className="border-b border-border/40 hover:bg-muted/20 transition-colors" data-api-unique-id='returndetailview-r2c87b87a64e4234a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                        <TableCell className="font-header font-bold text-xs text-foreground/80" data-api-unique-id='returndetailview-rd56150cac3752300-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>{item.item_code || '---'}</TableCell>
                        <TableCell data-api-unique-id='returndetailview-rf8943f070eb42b4b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                          <p className="text-sm font-bold text-foreground line-clamp-1" data-api-unique-id='returndetailview-r96fb051b5d72661f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>{item.item_name || 'Unnamed Item'}</p>
                          <p className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5" data-api-unique-id='returndetailview-r40f7736fcdd5dcdc-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>Ref: {item.source_line_id || 'N/A'}</p>
                        </TableCell>
                        <TableCell data-api-unique-id='returndetailview-rd5d0684e8143ea1f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                          <Badge variant="outline" className="text-[9px] font-bold px-1.5 py-0 border-border bg-white text-muted-foreground uppercase h-4" data-api-unique-id='returndetailview-r654e6068bbcbce98-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                            {INVENTORY_ITEM_TYPE_LABELS[item.item_type]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-header font-bold text-xs" data-api-unique-id='returndetailview-r4648f2ab2711c46e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                          {item.quantity.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right font-header font-medium text-xs text-muted-foreground" data-api-unique-id='returndetailview-r853f5c74ed9f99f9-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                          {item.unit_price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right font-header font-bold text-sm text-primary" data-api-unique-id='returndetailview-r4139923bc9e0da81-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' data-api-in-loop='1'>
                          {item.line_impact.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                        </TableCell>
                      </TableRow>)}
                </TableBody>
                <TableFooter className="bg-muted/30 border-t border-border" data-api-unique-id='returndetailview-r16943b36ef55b5a6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <TableRow className="hover:bg-transparent" data-api-unique-id='returndetailview-r3dae3da448bc26da-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    <TableCell colSpan={3} className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground p-4" data-api-unique-id='returndetailview-rb168f8d3057e9425-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Aggregation Totals</TableCell>
                    <TableCell className="text-right font-header font-bold text-sm p-4" data-api-unique-id='returndetailview-rce3c6faffc7e7843-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                      {totalQuantity.toFixed(2)}
                    </TableCell>
                    <TableCell data-api-unique-id='returndetailview-r29e82aa4815e4a32-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                    <TableCell className="text-right font-header font-bold text-base text-primary p-4" data-api-unique-id='returndetailview-r3bfbdd9eef523987-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                      {data.financial_impact.toLocaleString(undefined, {
                      minimumFractionDigits: 2
                    })}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* 4. Impact Analysis & Documentation Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch" data-controller-name="Impact Analysis & Remarks" data-api-unique-id='returndetailview-rdc61217172956afd-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <Card className="border-border bg-card shadow-xs flex flex-col" data-api-unique-id='returndetailview-r2eebaf85c23633d8-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <CardHeader className="bg-muted/30 border-b border-border py-3 px-6" data-api-unique-id='returndetailview-r7c294f345d8cebaa-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <CardTitle className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest text-muted-foreground" data-api-unique-id='returndetailview-r7fa6bde6113e1f5d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <History className="w-3.5 h-3.5 text-primary" data-api-unique-id='returndetailview-r9a7257de378dfd82-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Logic & System Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6 flex-grow" data-api-unique-id='returndetailview-r25dd4b8019d44c58-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="space-y-3" data-api-unique-id='returndetailview-r8cf97fe08631a281-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <div className="flex items-center gap-2" data-api-unique-id='returndetailview-rac7ad0b6d66301f8-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" data-api-unique-id='returndetailview-rc3c593caca7cfe88-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-foreground" data-api-unique-id='returndetailview-rf836fd474839cd4e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Inventory Strategy</h4>
                </div>
                <div className="p-3.5 rounded border border-border bg-muted/10" data-api-unique-id='returndetailview-r76b0aba9462a5194-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium" data-api-unique-id='returndetailview-r75e12bd8ef22b7c7-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {data.type === 'CUSTOMER_RETURN' && 'Inbound Stocking: Final product availability will increment across selected warehouse locations.'}
                    {data.type === 'SUPPLIER_RETURN' && 'Outbound Rejection: Raw material assets will be deducted from active production inventory.'}
                    {data.type === 'INTERNAL_RETURN' && 'Internal Relocation: Goods will be quarantined and transferred to disposal or repair zones.'}
                  </p>
                </div>
                <Button variant="link" className="px-0 h-auto text-[11px] text-primary font-bold hover:no-underline hover:text-primary/70 flex items-center gap-1" onClick={handleMovementLogNavigation} data-api-unique-id='returndetailview-rb268f2084f88c4f1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  Inspect Movement Logs <ChevronRight className="w-3 h-3" data-api-unique-id='returndetailview-r1b4006704c1c5378-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                </Button>
              </div>

              <div className="space-y-3 pt-2" data-api-unique-id='returndetailview-r88ca2b1e1419e4ab-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <div className="flex items-center gap-2" data-api-unique-id='returndetailview-r7a65df745a14efce-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" data-api-unique-id='returndetailview-r3bbbbd6a93d5cac0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-foreground" data-api-unique-id='returndetailview-r632bf576d36c06ea-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Accounting Recognition</h4>
                </div>
                <div className="p-3.5 rounded border border-border bg-muted/10" data-api-unique-id='returndetailview-rc551c2bdbae6fcce-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium" data-api-unique-id='returndetailview-rcddbf05d8c4f7622-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                    {data.type === 'CUSTOMER_RETURN' && 'Credit Issuance: Revenue reversal recorded and Customer Accounts Receivable adjusted.'}
                    {data.type === 'SUPPLIER_RETURN' && 'Debit Memo: Supplier Accounts Payable reduced with corresponding cost of goods adjustments.'}
                    {data.type === 'INTERNAL_RETURN' && 'Operational Loss: Asset write-down or maintenance expense recognized in the General Ledger.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-xs flex flex-col" data-api-unique-id='returndetailview-rf7500f4442bf9435-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <CardHeader className="bg-muted/30 border-b border-border py-3 px-6" data-api-unique-id='returndetailview-re3874e1502b6db6f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <CardTitle className="text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest text-muted-foreground" data-api-unique-id='returndetailview-r468c4e8b24aa6267-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <FileText className="w-3.5 h-3.5 text-primary" data-api-unique-id='returndetailview-r0d886be3c32c5a48-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Narrative & Justification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6 flex-grow flex flex-col" data-api-unique-id='returndetailview-rc03c98ffa4b98997-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="space-y-3" data-api-unique-id='returndetailview-r35eb78c2885a6386-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80" data-api-unique-id='returndetailview-ra21536a49d3e9e5a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Contextual Reason</h4>
                <div className="text-sm font-bold leading-relaxed bg-accent/30 p-4 rounded-md border border-accent/20 flex-grow min-h-[100px]" data-api-unique-id='returndetailview-r6e46f85f68162ff8-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  {data.reason || 'No detailed reason provided for this entry.'}
                </div>
              </div>
              <div className="space-y-3 pt-4 border-t border-border mt-auto" data-api-unique-id='returndetailview-r585815df1ddc162c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80" data-api-unique-id='returndetailview-rc17107b7ce168281-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Administrative Remarks</h4>
                <div className="text-xs text-muted-foreground italic bg-muted/20 px-4 py-3 rounded border-l-4 border-primary/30" data-api-unique-id='returndetailview-r2e20beadea6bf355-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  {data.notes || 'No internal administrative remarks found.'}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 5. System Audit Footer */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-6 py-6 border-t border-border" data-controller-name="Audit Metadata" data-api-unique-id='returndetailview-r2cfaab69498f28ae-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <div className="flex items-center gap-8" data-api-unique-id='returndetailview-r84fe1be26e8f171a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <div className="flex flex-col gap-1" data-api-unique-id='returndetailview-r9dc2fc3451c2c8a9-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <span className="text-[9px] uppercase font-bold text-muted-foreground/60 tracking-[0.2em]" data-api-unique-id='returndetailview-r39e3a1af70e51fef-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Record Identifier</span>
              <span className="text-[11px] font-bold font-mono text-foreground/70" data-api-unique-id='returndetailview-r1a5a1192f1f433b4-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>{data.id}</span>
            </div>
            <div className="flex flex-col gap-1" data-api-unique-id='returndetailview-r8ab9a6eb5ac6e0ef-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <span className="text-[9px] uppercase font-bold text-muted-foreground/60 tracking-[0.2em]" data-api-unique-id='returndetailview-r46330f980fe7578d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Compliance Check</span>
              <span className="text-[11px] font-bold text-primary flex items-center gap-1.5 uppercase" data-api-unique-id='returndetailview-r9607fdfcaebd41d6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <ShieldCheck className="w-3.5 h-3.5" data-api-unique-id='returndetailview-r61963a682f8cc51c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' /> Verified ERP Data
              </span>
            </div>
          </div>
          <div className="bg-secondary px-4 py-2 rounded-sm border border-border text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80" data-api-unique-id='returndetailview-r9a01cd70a20ec6a6-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            Internal Production Server • Secure Logged Transaction
          </div>
        </section>
      </div>

      {/* ===== Processing Dialog ===== */}
      <Dialog open={isProcessDialogOpen} onOpenChange={setIsProcessDialogOpen} data-api-unique-id='returndetailview-r7c8c583664dfd983-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        <DialogContent className="bg-card border-border sm:max-w-[500px] p-0 overflow-hidden" data-api-unique-id='returndetailview-rb5d6b078b2845e3b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <div className="p-6 space-y-6" data-api-unique-id='returndetailview-r2cc79d26fafc3685-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <DialogHeader data-api-unique-id='returndetailview-r3f2161fc7a37b1d1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4" data-api-unique-id='returndetailview-r6b2aae75a9fb68ed-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <AlertTriangle className="w-6 h-6 text-accent-foreground" data-api-unique-id='returndetailview-r4e5608f30bcc5b6e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
              </div>
              <DialogTitle className="font-header text-xl font-bold tracking-tight" data-api-unique-id='returndetailview-r03c8a0a91a43b5bb-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                Commit Transaction to Ledger?
              </DialogTitle>
            </DialogHeader>
            <Alert className="bg-accent/40 border-accent/60 text-accent-foreground rounded-md py-4" data-api-unique-id='returndetailview-r409475379d571d62-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <Info className="w-4 h-4 text-accent-foreground" data-api-unique-id='returndetailview-r0f458310e2fc491f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
              <AlertTitle className="font-bold text-sm mb-1 uppercase tracking-tight" data-api-unique-id='returndetailview-r510dd2f2c2f86d8b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>Financial Commitment</AlertTitle>
              <AlertDescription className="text-xs font-medium opacity-80 leading-relaxed" data-api-unique-id='returndetailview-r6114d7dba760be2f-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                Processing document <span className="font-bold underline" data-api-unique-id='returndetailview-r432f7dbe185e9103-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>{data.return_code}</span> will finalize all inventory transfers and update corresponding account balances across the ERP ecosystem.
              </AlertDescription>
            </Alert>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium" data-api-unique-id='returndetailview-re27cfb9f7c1f46ce-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              Are you prepared to finalize this document? Commitments cannot be reversed after processing.
            </p>
          </div>
          <DialogFooter className="bg-muted/30 p-6 flex flex-row items-center justify-end gap-3 border-t border-border" data-api-unique-id='returndetailview-r541872484497237b-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <Button variant="outline" onClick={() => setIsProcessDialogOpen(false)} disabled={isProcessing} className="h-10 px-6 font-bold text-xs uppercase tracking-widest" data-api-unique-id='returndetailview-rddad33f5aea134c5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              Keep Draft
            </Button>
            <Button onClick={handleProcess} disabled={isProcessing} className="h-10 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs uppercase tracking-widest min-w-[140px]" data-api-unique-id='returndetailview-r6af8ff22167bbe1a-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              {isProcessing ? <div className="flex items-center gap-2" data-api-unique-id='returndetailview-rb2a8af580d388c70-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                  <div className="w-3 h-3 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id='returndetailview-r4f6ddbb8d8b79e76-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
                  Committing
                </div> : 'Confirm Process'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===== Cancellation Dialog ===== */}
      <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id='returndetailview-r02b4ef5524e643bf-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
        <DialogContent className="bg-card border-border sm:max-w-[500px] p-0 overflow-hidden" data-api-unique-id='returndetailview-rf0aa7b5e5dd0bc5c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
          <div className="p-6 space-y-6" data-api-unique-id='returndetailview-r916d4f7f3a5510a1-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <DialogHeader data-api-unique-id='returndetailview-r7fe963bf3091806e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4" data-api-unique-id='returndetailview-r765960957f8871b0-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                <XCircle className="w-6 h-6 text-destructive" data-api-unique-id='returndetailview-r4906393988b4a7f7-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView' />
              </div>
              <DialogTitle className="font-header text-xl font-bold tracking-tight text-destructive" data-api-unique-id='returndetailview-r45534032cd94ae8c-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                Void Return Draft
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground pt-1 font-medium" data-api-unique-id='returndetailview-rc04d8563c629a826-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                Confirming this action will mark <span className="font-bold text-foreground" data-api-unique-id='returndetailview-r862ef4a92362706e-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>{data.return_code}</span> as <span className="font-bold text-destructive underline decoration-2 underline-offset-4" data-api-unique-id='returndetailview-r0f1aac7118256e43-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>CANCELLED</span>.
              </DialogDescription>
            </DialogHeader>
            <div className="p-4 bg-muted/40 rounded border border-border" data-api-unique-id='returndetailview-r62959981b362439d-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed italic" data-api-unique-id='returndetailview-r0e23cb982a0edaf5-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
                No inventory or financial balances have been altered. This action only terminates the document workflow and will be recorded in the system audit logs.
              </p>
            </div>
          </div>
          <DialogFooter className="bg-muted/30 p-6 flex flex-row items-center justify-end gap-3 border-t border-border" data-api-unique-id='returndetailview-rd06cd5847a39f750-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
            <Button variant="outline" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} className="h-10 px-6 font-bold text-xs uppercase tracking-widest border-border" data-api-unique-id='returndetailview-r062a92b89e2a2eb7-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              Abort
            </Button>
            <Button variant="destructive" onClick={handleCancel} disabled={isCancelling} className="h-10 px-8 font-bold text-xs uppercase tracking-widest min-w-[140px]" data-api-unique-id='returndetailview-r1d806bf6ab750dcb-s2808308584' data-api-unique-page-name='src/backend/components/ReturnDetailView'>
              {isCancelling ? 'Voiding...' : 'Confirm Void'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};
export default ReturnDetailView;