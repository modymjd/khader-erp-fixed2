'use client';

import React from 'react';
import type { ReturnCreateState, ReturnCreateHandlers } from '@/backend/hooks/useReturnCreate';
import { ReturnType, ReturnReasonCategory } from '@/backend/actions/ReturnCreate';
import { Button, Input, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Badge, Card, CardContent, CardHeader, CardTitle } from '@/backend/components/ui';
import { ArrowLeft, Save, Search, Trash2, ChevronRight, FileText, AlertCircle, Box, TrendingUp, RefreshCcw, Plus, ArrowUpRight, ArrowDownLeft, Info } from 'lucide-react';
interface Props {
  state: ReturnCreateState;
  handlers: ReturnCreateHandlers;
}
export const ReturnCreateView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='returncreateview-rfef485a74cb6d97d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
      {/* 1. Sticky Action Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md" data-api-unique-id='returncreateview-rf17552302aab62dc-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='returncreateview-r77677a9ef63f7e0e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
          <div className="flex flex-col gap-3" data-api-unique-id='returncreateview-r50d1d895fa257c01-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
            <nav className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='returncreateview-rc847eb3b3f3fc0fd-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <span className="cursor-default" data-api-unique-id='returncreateview-r5f20a66df7c2e29a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Returns Management</span>
              <ChevronRight className="w-3 h-3" data-api-unique-id='returncreateview-r9986ec505c0c1d5b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
              <span className="text-primary" data-api-unique-id='returncreateview-r87024af196baac50-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Create Document</span>
            </nav>

            <div className="flex items-center justify-between" data-api-unique-id='returncreateview-rd637881e92725257-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <div className="flex items-center gap-4" data-api-unique-id='returncreateview-r2cc18ec5bfcca82b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <h1 className="text-2xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='returncreateview-r4bf7f33b33c96811-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Initialize Return Document
                </h1>
                <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 px-2.5 py-0.5 rounded-sm font-bold text-[10px] uppercase" data-api-unique-id='returncreateview-r30d05a70e323db45-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Draft Mode
                </Badge>
              </div>
              <div className="flex items-center gap-3" data-api-unique-id='returncreateview-r2bae5f2982560338-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <Button variant="secondary" size="sm" onClick={handlers.handleCancel} disabled={state.isSubmitting} className="h-10 px-4 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border" data-api-unique-id='returncreateview-r9f604d92b766e1c0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <ArrowLeft className="w-4 h-4" data-api-unique-id='returncreateview-r05dfdeedd3d1c682-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                  Discard Changes
                </Button>
                <Button variant="default" size="sm" onClick={handlers.handleSaveDraft} disabled={state.isSubmitting} className="h-10 px-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-semibold" data-api-unique-id='returncreateview-rdd0a639a9007ecec-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <Save className="w-4 h-4" data-api-unique-id='returncreateview-r26306014637ab7d0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                  Commit to Ledger
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-8 py-8 space-y-8" data-api-unique-id='returncreateview-reac264d27fe888ef-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
        {/* Module A: Context Configuration */}
        <section data-controller-name="Return Context Parameters" data-api-unique-id='returncreateview-rf7e70be1fb3647dd-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
          <Card className="border-border bg-card shadow-xs overflow-hidden ring-1 ring-border/50" data-api-unique-id='returncreateview-r0d696da2f8338204-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
            <CardHeader className="border-b bg-muted/20 py-4 px-6" data-api-unique-id='returncreateview-r7632a5fca073ef04-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <div className="flex items-center gap-2 text-primary" data-api-unique-id='returncreateview-r75f5960921a6b610-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <FileText className="w-5 h-5" data-api-unique-id='returncreateview-r8e785f2b60614d0d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                <CardTitle className="text-sm font-header uppercase tracking-widest font-bold" data-api-unique-id='returncreateview-r419bfbefb3b7712a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Document Configuration
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6" data-api-unique-id='returncreateview-r4f36fefe57b7d1c2-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end" data-api-unique-id='returncreateview-r037d7ba5c3103290-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                {/* Return Type */}
                <div className="space-y-2" data-api-unique-id='returncreateview-rb091ea3ec543c595-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1" data-api-unique-id='returncreateview-r157a7ee8557f92ce-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    Return Classification
                  </label>
                  <Select value={state.returnType} onValueChange={val => handlers.setReturnType(val as ReturnType)} disabled={state.isTypeLocked} data-api-unique-id='returncreateview-r7e1d6d3b88c6540c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <SelectTrigger className="h-10 bg-background border-input px-3 ring-offset-background" data-api-unique-id='returncreateview-rdf42083c2007d1c8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <SelectValue placeholder="Select type" data-api-unique-id='returncreateview-ra286aa06895a12b8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-sm" data-api-unique-id='returncreateview-r374d6cf28a76344a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      {Object.entries(state.RETURN_TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-sm cursor-pointer py-2" data-api-unique-id='returncreateview-r880d4b23ff7af233-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                          {label}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Conditional Source Search */}
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && <div className="space-y-2 md:col-span-1" data-api-unique-id='returncreateview-ra1ca537257f4efb1-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1" data-api-unique-id='returncreateview-r7b78b9a0a2635ad5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      {state.returnType === 'CUSTOMER_RETURN' ? 'Reference Sales Order' : 'Reference Purchase'}
                    </label>
                    <div className="flex gap-1.5" data-api-unique-id='returncreateview-r673c9dddbab57cbf-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <Input value={state.sourceId} readOnly placeholder="Link document..." className="h-10 bg-muted/30 cursor-not-allowed px-3 font-mono text-sm border-dashed" data-api-unique-id='returncreateview-rc9dbfdaaf84a652a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                      {!state.isSourceLocked && <Dialog open={state.returnType === 'CUSTOMER_RETURN' ? state.isOrderDialogOpen : state.isPurchaseDialogOpen} onOpenChange={state.returnType === 'CUSTOMER_RETURN' ? handlers.setIsOrderDialogOpen : handlers.setIsPurchaseDialogOpen} data-api-unique-id='returncreateview-recc0faf65f69b195-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                          <DialogTrigger asChild data-api-unique-id='returncreateview-rd3f7ccb6c96c178a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                            <Button variant="secondary" className="h-10 w-10 p-0 bg-accent text-accent-foreground hover:bg-accent/80 shrink-0" data-api-unique-id='returncreateview-r28d2e0ee6a1f4418-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                              <Search className="w-4 h-4" data-api-unique-id='returncreateview-rff7b83ae3abd63b3-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl bg-card border-border h-[80vh] flex flex-col p-0 overflow-hidden" data-api-unique-id='returncreateview-r30e0120c0a07e084-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                            <DialogHeader className="p-6 border-b bg-muted/10" data-api-unique-id='returncreateview-r874bce9f10aa7c3d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                              <DialogTitle className="font-header text-lg uppercase tracking-tight font-bold" data-api-unique-id='returncreateview-rb3567adac8c95c64-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                Select {state.returnType === 'CUSTOMER_RETURN' ? 'Sales Order' : 'Material Purchase'}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="p-6 flex-1 overflow-auto space-y-6" data-api-unique-id='returncreateview-r1b0ee0d9837efd4c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                              <div className="flex gap-2" data-api-unique-id='returncreateview-r16bdb623ef94857f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                <Input placeholder="Search by ID or code..." value={state.returnType === 'CUSTOMER_RETURN' ? state.orderSearchQuery : state.purchaseSearchQuery} onChange={e => state.returnType === 'CUSTOMER_RETURN' ? handlers.setOrderSearchQuery(e.target.value) : handlers.setPurchaseSearchQuery(e.target.value)} className="h-11 px-4" data-api-unique-id='returncreateview-r0739a13e93449a7a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                                <Button onClick={state.returnType === 'CUSTOMER_RETURN' ? handlers.handleSearchOrders : handlers.handleSearchPurchases} disabled={state.isOrderSearchLoading || state.isPurchaseSearchLoading} className="bg-primary hover:bg-primary/90 h-11 px-8" data-api-unique-id='returncreateview-rcc1cc5987ca4ee91-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                  Search
                                </Button>
                              </div>
                              <div className="border rounded-md overflow-hidden" data-api-unique-id='returncreateview-r917e5f4588a07512-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                <Table data-api-unique-id='returncreateview-ra08b594fa922057b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                  <TableHeader className="bg-muted/50" data-api-unique-id='returncreateview-r6f75de156d4952a0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                    <TableRow data-api-unique-id='returncreateview-r67c6f3c11b0b4af5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                      <TableHead className="text-[10px] uppercase font-bold py-3" data-api-unique-id='returncreateview-r0e64e59a05f99f81-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Document Code</TableHead>
                                      <TableHead className="text-[10px] uppercase font-bold py-3" data-api-unique-id='returncreateview-r33f6a2f64476b7d0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                        {state.returnType === 'CUSTOMER_RETURN' ? 'Client' : 'Supplier'}
                                      </TableHead>
                                      <TableHead className="text-[10px] uppercase font-bold py-3 text-right" data-api-unique-id='returncreateview-r62c9a6d304be3b90-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Action</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody data-api-unique-id='returncreateview-r5cf7fa6f74ecd0f4-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                    {(state.returnType === 'CUSTOMER_RETURN' ? state.orderSearchResults : state.purchaseSearchResults).map((item: any, index) => <TableRow key={item.order_id || item.purchase_id} className="hover:bg-accent/5" data-api-unique-id='returncreateview-r25d99719e91c4017-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                        <TableCell className="font-mono text-sm py-4" data-api-unique-id='returncreateview-r945bf373f6df1a8d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.order_code || item.purchase_code}</TableCell>
                                        <TableCell className="text-sm py-4 font-medium" data-api-unique-id='returncreateview-r4c90e1470ebb47da-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.customer_name || item.supplier_name}</TableCell>
                                        <TableCell className="text-right py-4" data-api-unique-id='returncreateview-rf92caf7a5189367c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                          <Button size="sm" variant="secondary" className="text-[11px] font-bold uppercase bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => {
                                    if (state.returnType === 'CUSTOMER_RETURN') {
                                      handlers.setIsOrderDialogOpen(false);
                                      handlers.fetchOrderContext(item.order_id);
                                    } else {
                                      handlers.setIsPurchaseDialogOpen(false);
                                      handlers.fetchPurchaseContext(item.purchase_id);
                                    }
                                  }} data-api-unique-id='returncreateview-rb18cf9eb6c8fc5b6-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                            Link Item
                                          </Button>
                                        </TableCell>
                                      </TableRow>)}
                                  </TableBody>
                                </Table>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>}
                    </div>
                  </div>}

                {/* Return Date */}
                <div className="space-y-2" data-api-unique-id='returncreateview-rcacab5aa315ffef8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1" data-api-unique-id='returncreateview-r54a544a3129db906-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    Filing Date
                  </label>
                  <Input type="date" value={state.returnDate} onChange={e => handlers.setReturnDate(e.target.value)} className="h-10 px-3 font-mono" data-api-unique-id='returncreateview-r1af693cb9cc71a9d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                </div>

                {/* Entity Sync Status */}
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && <div className="h-10 px-4 bg-muted/40 border border-border rounded-md flex items-center justify-between" data-api-unique-id='returncreateview-r08f8a93d36329041-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <div className="flex flex-col min-w-0" data-api-unique-id='returncreateview-r252dd40134390a33-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <span className="text-[8px] uppercase font-black text-muted-foreground tracking-tighter" data-api-unique-id='returncreateview-r718d062f1a5e64d8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Current Entity</span>
                      <span className="text-xs font-bold truncate leading-none mt-0.5" data-api-unique-id='returncreateview-r80a01c45681dc71b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        {state.contextLoading ? 'Synchronizing...' : state.entityName || 'Unlinked'}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-5 border-primary/30 bg-primary/5 text-primary font-mono tabular-nums" data-api-unique-id='returncreateview-r94939008b4dedf75-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      BAL: {state.entityBalance.toLocaleString()}
                    </Badge>
                  </div>}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Module B: Line Item Matrix */}
        <section data-controller-name="Return Line Items Matrix" data-api-unique-id='returncreateview-rb13f8cb3ac5333d0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
          <Card className="border-border bg-card shadow-xs overflow-hidden ring-1 ring-border/50" data-api-unique-id='returncreateview-r94d314d180d4979c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
            <CardHeader className="border-b bg-muted/20 py-4 px-6 flex flex-row items-center justify-between space-y-0" data-api-unique-id='returncreateview-ra0b2708da7f88cfe-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <div className="flex items-center gap-2 text-primary" data-api-unique-id='returncreateview-r2fd6ae73947cb88d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <Box className="w-5 h-5" data-api-unique-id='returncreateview-r80d5eece23dd3c07-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                <CardTitle className="text-sm font-header uppercase tracking-widest font-bold" data-api-unique-id='returncreateview-ra94d9fc97663793a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Material Returns Registry
                </CardTitle>
              </div>
              <div className="flex items-center gap-2" data-api-unique-id='returncreateview-r5ade07b2e0e445b0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                {(state.returnType === 'CUSTOMER_RETURN' || state.returnType === 'SUPPLIER_RETURN') && <Button variant="outline" size="sm" className="h-8 gap-2 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-4" onClick={handlers.handleFetchRemaining} disabled={!state.sourceId || state.contextLoading} data-api-unique-id='returncreateview-r4cefaf1f50ae8489-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <RefreshCcw className="w-3.5 h-3.5" data-api-unique-id='returncreateview-r23312e4d45fb5aee-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                    Sync Ledger Items
                  </Button>}
                {state.returnType === 'INTERNAL_RETURN' && <Dialog open={state.isInventoryDialogOpen} onOpenChange={handlers.setIsInventoryDialogOpen} data-api-unique-id='returncreateview-r4cb4b431e9200441-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <DialogTrigger asChild data-api-unique-id='returncreateview-rb460eaa8c9b9eae6-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <Button variant="outline" size="sm" className="h-8 gap-2 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground px-4" data-api-unique-id='returncreateview-rfc4296d99ad0e60d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        <Plus className="w-3.5 h-3.5" data-api-unique-id='returncreateview-rf571d1d7ec72aabb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                        Query Inventory
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl bg-card border-border h-[80vh] flex flex-col p-0" data-api-unique-id='returncreateview-r736c9a1545a43c65-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <DialogHeader className="p-6 border-b bg-muted/10" data-api-unique-id='returncreateview-r901d218f871a9b52-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        <DialogTitle className="font-header uppercase tracking-tight font-bold" data-api-unique-id='returncreateview-rfff9d6f76979136c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Inventory Selection</DialogTitle>
                      </DialogHeader>
                      <div className="p-6 overflow-auto space-y-4" data-api-unique-id='returncreateview-r141d08e067582aac-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        <div className="flex gap-2" data-api-unique-id='returncreateview-rc8a01a8d1351eacb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                          <Input placeholder="Filter by SKU or name..." value={state.inventorySearchQuery} onChange={e => handlers.setInventorySearchQuery(e.target.value)} className="h-10 px-4" data-api-unique-id='returncreateview-r848c76f2a8e15ca7-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                          <Button onClick={handlers.handleSearchInventory} disabled={state.isInventorySearchLoading} className="h-10 px-6" data-api-unique-id='returncreateview-rd31bb02ea955078e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                            Filter
                          </Button>
                        </div>
                        <div className="border rounded-md overflow-hidden" data-api-unique-id='returncreateview-r9451063e6ebc6b2e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                          <Table data-api-unique-id='returncreateview-rd2162567ef94a224-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                            <TableHeader className="bg-muted/50" data-api-unique-id='returncreateview-rc43da1052687295b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                              <TableRow data-api-unique-id='returncreateview-r15c3da2240cdf39f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                                <TableHead className="text-[10px] uppercase font-bold" data-api-unique-id='returncreateview-r41c2b7c1628a7c6b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Category</TableHead>
                                <TableHead className="text-[10px] uppercase font-bold" data-api-unique-id='returncreateview-ra27a7351fd6cb0f5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Identity</TableHead>
                                <TableHead className="text-[10px] uppercase font-bold" data-api-unique-id='returncreateview-r01801491752ebf93-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>On-Hand</TableHead>
                                <TableHead className="text-[10px] uppercase font-bold text-right" data-api-unique-id='returncreateview-rc262efdfcb0b6dc8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Action</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody data-api-unique-id='returncreateview-r09e3d9b5d5777571-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                              {state.inventorySearchResults.map((item, index) => <TableRow key={item.item_id} data-api-unique-id='returncreateview-r7ad881a3f4bd8f4e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                  <TableCell data-api-unique-id='returncreateview-r6632e0ebe5c88d00-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                    <Badge variant="secondary" className="text-[9px] uppercase font-bold px-1.5 h-4" data-api-unique-id='returncreateview-ra30ef845d69949cf-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                      {state.ITEM_TYPE_LABELS[item.item_type]}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-sm font-bold text-foreground" data-api-unique-id='returncreateview-rd320a03d85e9b085-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.item_name}</TableCell>
                                  <TableCell className="text-sm font-mono font-medium" data-api-unique-id='returncreateview-r3c4dec96ec1fc882-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.current_quantity.toFixed(3)}</TableCell>
                                  <TableCell className="text-right" data-api-unique-id='returncreateview-re021c2f4ab127d4a-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                    <Button size="sm" variant="ghost" className="text-primary hover:bg-primary/10 text-xs font-bold" onClick={() => handlers.handleAddInternalItem(item)} data-api-unique-id='returncreateview-rb7bb96352e20c1f9-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                      Append
                                    </Button>
                                  </TableCell>
                                </TableRow>)}
                            </TableBody>
                          </Table>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>}
                <Button variant="ghost" size="sm" className="h-8 text-destructive hover:bg-destructive hover:text-destructive-foreground px-4 font-semibold transition-all" onClick={handlers.handleClearMatrix} data-api-unique-id='returncreateview-rf07ddf8b133ca6b5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Clear Matrix
                </Button>
              </div>
            </CardHeader>
            <div className="overflow-x-auto" data-api-unique-id='returncreateview-r96a5175aecd65a1c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <Table data-api-unique-id='returncreateview-rcbe47a7954d8ae4d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <TableHeader className="bg-muted/30" data-api-unique-id='returncreateview-rae4868b3c0ae88d8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <TableRow className="hover:bg-transparent border-b" data-api-unique-id='returncreateview-r9a3a94c070d382c8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <TableHead className="text-[10px] font-bold uppercase py-4 pl-6 text-muted-foreground" data-api-unique-id='returncreateview-ra7225333f2e45f63-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Product Detail</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-right text-muted-foreground" data-api-unique-id='returncreateview-rfc7c9a3fea870c50-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Orig. Qty</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-right text-muted-foreground" data-api-unique-id='returncreateview-r2e57eb05852666ca-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Limit</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase w-32 text-muted-foreground" data-api-unique-id='returncreateview-r35108011d283df07-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Return Qty</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-right text-muted-foreground" data-api-unique-id='returncreateview-redc7af6fa6867ae2-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Unit Cost</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase min-w-[160px] text-muted-foreground" data-api-unique-id='returncreateview-r7b5431f1d9887225-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Defect Category</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-right text-muted-foreground" data-api-unique-id='returncreateview-r01ccb0180f4d47e0-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Subtotal</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-center pr-6 text-muted-foreground" data-api-unique-id='returncreateview-r3af490cdafa673f6-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Ops</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='returncreateview-rad9c0e058f63c7b3-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  {state.matrixItems.length === 0 ? <TableRow data-api-unique-id='returncreateview-r2473d37851981dc6-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <TableCell colSpan={8} className="h-48 text-center bg-muted/5" data-api-unique-id='returncreateview-r214b974d2c8ee1f5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        <div className="flex flex-col items-center justify-center gap-2 opacity-40" data-api-unique-id='returncreateview-r6a0aae54880e04e4-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                          <Box className="w-10 h-10" data-api-unique-id='returncreateview-r28e53dd031202087-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                          <p className="text-xs font-bold uppercase tracking-widest" data-api-unique-id='returncreateview-ra8702138cd333110-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>No Line Items Registered</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.matrixItems.map((item, index) => {
                  const isOverLimit = item.return_quantity > item.max_returnable_quantity;
                  return <TableRow key={item.ui_id} className="group hover:bg-muted/10 border-b" data-api-unique-id='returncreateview-r73c900c1a53b8f27-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                          <TableCell className="pl-6 py-4" data-api-unique-id='returncreateview-r759073a8a45cf96d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            <div className="flex flex-col" data-api-unique-id='returncreateview-rb66581cfb78ed805-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                              <span className="font-bold text-sm tracking-tight text-foreground line-clamp-1" data-api-unique-id='returncreateview-r8e504601f1fe67f9-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.item_name}</span>
                              <span className="text-[10px] text-muted-foreground font-mono uppercase mt-0.5" data-api-unique-id='returncreateview-ra057058c42ad144c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>REF: {item.ui_id.split('-')[0]}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm py-4" data-api-unique-id='returncreateview-r40b613da963082fb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.original_quantity.toFixed(3)}</TableCell>
                          <TableCell className="text-right font-mono text-sm font-semibold text-muted-foreground py-4" data-api-unique-id='returncreateview-r85a97edaab5b7212-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            {item.max_returnable_quantity.toFixed(3)}
                          </TableCell>
                          <TableCell className="py-4" data-api-unique-id='returncreateview-r50d1b20e62b8922f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            <Input type="number" className={`h-9 font-mono text-center px-2 transition-all ${isOverLimit ? 'border-destructive ring-destructive/20 text-destructive' : 'border-input focus:ring-primary/20'}`} value={item.return_quantity || ''} onChange={e => handlers.updateMatrixItem(item.ui_id, 'return_quantity', parseFloat(e.target.value) || 0)} data-api-unique-id='returncreateview-r867075d00d1842eb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm py-4" data-api-unique-id='returncreateview-r9e0ff088c2017fdb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{item.unit_price.toFixed(2)}</TableCell>
                          <TableCell className="py-4" data-api-unique-id='returncreateview-re4f203b415c10728-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            <Select value={item.return_reason} onValueChange={val => handlers.updateMatrixItem(item.ui_id, 'return_reason', val as ReturnReasonCategory)} data-api-unique-id='returncreateview-r9eb4c7835e699f32-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                              <SelectTrigger className="h-9 text-[11px] font-medium border-muted-foreground/20" data-api-unique-id='returncreateview-rc82a54edaf90aeb3-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                <SelectValue placeholder="Select Reason" data-api-unique-id='returncreateview-r560738f738e04b94-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1' />
                              </SelectTrigger>
                              <SelectContent className="rounded-sm" data-api-unique-id='returncreateview-r6e18efe83c825f50-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                {Object.entries(state.REASON_LABELS).map(([key, label], index1) => <SelectItem key={key} value={key} className="rounded-sm text-[11px] py-2" data-api-unique-id='returncreateview-r9565ce10961ffef6-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                                    {label}
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm font-black text-primary py-4" data-api-unique-id='returncreateview-rb4968a137a293729-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            {(item.return_quantity * item.unit_price).toFixed(2)}
                          </TableCell>
                          <TableCell className="text-center pr-6 py-4" data-api-unique-id='returncreateview-re5eb79679ee825c3-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all" onClick={() => handlers.removeMatrixItem(item.ui_id)} data-api-unique-id='returncreateview-r98e1b7bb90978b1b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                              <Trash2 className="w-4 h-4" data-api-unique-id='returncreateview-r41806172fc804caf-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>;
                })}
                </TableBody>
              </Table>
            </div>
            {state.matrixItems.length > 0 && <div className="bg-muted/10 border-t py-4 px-6 flex justify-between items-center" data-api-unique-id='returncreateview-r3aee9334a00328ff-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='returncreateview-reb5074187c2f5978-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded-sm" data-api-unique-id='returncreateview-r3e05119fc8d6fec4-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    {state.matrixItems.length}
                  </span>
                  Processing Line Items
                </div>
                {state.matrixItems.some(i => i.return_quantity > i.max_returnable_quantity) && <div className="flex items-center gap-2 text-[10px] font-black text-destructive animate-pulse bg-destructive/5 px-3 py-1 rounded border border-destructive/20" data-api-unique-id='returncreateview-r2e6c225b623cbe61-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <AlertCircle className="w-4 h-4" data-api-unique-id='returncreateview-rb168c08f5d2f9f0e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                    QUANTITY EXCEEDS MAX ALLOWABLE THRESHOLD
                  </div>}
              </div>}
          </Card>
        </section>

        {/* Module C: Impact Analysis */}
        <section data-controller-name="Impact Analysis & Remarks" className="grid grid-cols-1 lg:grid-cols-5 gap-8" data-api-unique-id='returncreateview-r6f092fdee2ab22d9-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
          {/* Remarks & Justification */}
          <div className="lg:col-span-3 space-y-6" data-api-unique-id='returncreateview-r07b2d192bb871fd7-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
            <Card className="border-border bg-card shadow-xs ring-1 ring-border/50 h-full" data-api-unique-id='returncreateview-r7cbc13a6deb19b5d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <CardHeader className="border-b bg-muted/20 py-4 px-6" data-api-unique-id='returncreateview-rd2b22a1552356fbd-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <CardTitle className="text-xs font-header uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2" data-api-unique-id='returncreateview-rc7f87c25d2edae60-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <Info className="w-4 h-4" data-api-unique-id='returncreateview-r2e7806bb01fd8608-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                  Audit & Justification
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6" data-api-unique-id='returncreateview-r3566388de248088c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <div className="space-y-2" data-api-unique-id='returncreateview-r8abb8f0d33b6e873-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <div className="flex items-center justify-between px-1" data-api-unique-id='returncreateview-re4068c9e6ae187ca-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <label className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='returncreateview-rcdb931368e3f4997-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Master Return Reason</label>
                    <span className="text-[9px] font-bold text-destructive bg-destructive/5 px-1.5 rounded uppercase border border-destructive/10" data-api-unique-id='returncreateview-r175a6dd9c419b31c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Required</span>
                  </div>
                  <Textarea placeholder="Provide detailed legal/business justification for this return..." value={state.globalReason} onChange={e => handlers.setGlobalReason(e.target.value)} className="min-h-[120px] resize-none bg-background px-4 py-3 border-input focus:ring-primary/20" data-api-unique-id='returncreateview-rcc4bcdf385336602-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                </div>
                <div className="space-y-2" data-api-unique-id='returncreateview-r19c056085ce16536-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <label className="text-[10px] font-black text-muted-foreground uppercase px-1" data-api-unique-id='returncreateview-r22eb8310751641d5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Internal Reference Notes</label>
                  <Textarea placeholder="Internal audit notes (not visible to external entities)..." value={state.internalNotes} onChange={e => handlers.setInternalNotes(e.target.value)} className="min-h-[80px] resize-none bg-background px-4 py-3 border-dashed border-input focus:ring-primary/20" data-api-unique-id='returncreateview-r5d28ac60c67d1d7f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Financial & Stock Preview */}
          <div className="lg:col-span-2 space-y-6" data-api-unique-id='returncreateview-r867320a99f430684-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
            <Card className="border-border bg-card shadow-sm overflow-hidden border-l-4 border-l-primary h-full" data-api-unique-id='returncreateview-r6bb9123735cabdba-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
              <CardHeader className="border-b bg-muted/20 py-4 px-6 flex flex-row items-center justify-between" data-api-unique-id='returncreateview-rf995a81946da94a5-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                <CardTitle className="text-xs font-header uppercase tracking-widest text-muted-foreground font-bold" data-api-unique-id='returncreateview-ref82a76e95207bfe-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  Pro-Forma Impact
                </CardTitle>
                <TrendingUp className="w-4 h-4 text-primary" data-api-unique-id='returncreateview-rb6985de373fd73ee-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
              </CardHeader>
              <CardContent className="p-0 flex flex-col h-[calc(100%-57px)]" data-api-unique-id='returncreateview-rdf702ba9f782ca31-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                {/* Notice */}
                <div className="bg-accent/30 border-b border-accent/20 p-4 flex gap-3" data-api-unique-id='returncreateview-r9c3513d612cb3a09-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <AlertCircle className="w-5 h-5 text-accent-foreground shrink-0 mt-0.5" data-api-unique-id='returncreateview-r7417bbee0505c1ff-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                  <p className="text-[11px] text-accent-foreground leading-relaxed font-semibold uppercase tracking-tight" data-api-unique-id='returncreateview-r80030be152e0db03-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    Draft active: Final stock adjustment and ledger reconciliation will occur upon official document posting.
                  </p>
                </div>

                {/* Financial Summary */}
                <div className="p-6 border-b bg-primary/[0.02]" data-api-unique-id='returncreateview-rc60314d7fbc07cc8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <div className="flex flex-col" data-api-unique-id='returncreateview-r8a91efb02b3d56b4-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest" data-api-unique-id='returncreateview-rd4a83846aa42d79f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Aggregate Value</span>
                    <div className="flex items-baseline gap-2 mt-2" data-api-unique-id='returncreateview-rbec04148a6094495-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <span className="text-5xl font-display font-bold tabular-nums text-foreground tracking-tighter" data-api-unique-id='returncreateview-r647ec2ef5c4bd126-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        {state.totalFinancialImpact.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                      </span>
                      <span className="text-xs font-black text-muted-foreground uppercase" data-api-unique-id='returncreateview-rdfb9d6e3f712ed76-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>USD</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2" data-api-unique-id='returncreateview-rea2f1811ffdf00d2-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse" data-api-unique-id='returncreateview-r991845ed90f93bf8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'></div>
                      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-tight" data-api-unique-id='returncreateview-r7de3192fdc66a324-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                        {state.returnType === 'CUSTOMER_RETURN' && 'Credit Exposure Adjustment'}
                        {state.returnType === 'SUPPLIER_RETURN' && 'Debit Claim Adjustment'}
                        {state.returnType === 'INTERNAL_RETURN' && 'Operating Expense Impact'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inventory Movement */}
                <div className="p-6 flex-1 overflow-auto" data-api-unique-id='returncreateview-rb57668a90a99c1e8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4" data-api-unique-id='returncreateview-r25abf92578e5409c-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Stock Flow Projection</span>
                  {state.projectedMovements.length === 0 ? <div className="flex flex-col items-center justify-center py-10 opacity-30 border-2 border-dashed rounded-lg" data-api-unique-id='returncreateview-re142ca64112d469b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      <Box className="w-8 h-8 mb-2" data-api-unique-id='returncreateview-r95b3d9e84c3b254d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
                      <p className="text-[10px] font-bold uppercase italic" data-api-unique-id='returncreateview-r8622b9855cf926cb-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>Pending Data Entry</p>
                    </div> : <div className="space-y-3" data-api-unique-id='returncreateview-r456f727f79c9eb8e-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView'>
                      {state.projectedMovements.map((move, index) => <div key={move.ui_id} className="flex items-center justify-between p-3 rounded-md border bg-muted/10 group hover:border-primary/50 transition-colors" data-api-unique-id='returncreateview-raa486b84af02b59b-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                          <div className="flex flex-col min-w-0 mr-4" data-api-unique-id='returncreateview-rb1421f162a896553-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            <span className="text-xs font-bold truncate text-foreground" data-api-unique-id='returncreateview-r2e7dea314d3d9445-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{move.name}</span>
                            <span className="text-[9px] text-muted-foreground uppercase font-medium mt-0.5" data-api-unique-id='returncreateview-r6d1bb390fa15c78d-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>LOC: {move.target}</span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0" data-api-unique-id='returncreateview-r8fc3259de7ed3348-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                            {move.direction === 'IN' ? <ArrowDownLeft className="w-3.5 h-3.5 text-success" data-api-unique-id='returncreateview-rad6f509021bc9434-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1' /> : <ArrowUpRight className="w-3.5 h-3.5 text-destructive" data-api-unique-id='returncreateview-rcbd195f5cee07ea8-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1' />}
                            <Badge className={`px-2 py-0.5 text-[10px] font-black tracking-tighter border-0 ${move.direction === 'IN' ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}`} data-api-unique-id='returncreateview-r6ed37fd33b0e634f-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>
                              {move.direction}
                            </Badge>
                            <span className="font-mono text-sm font-black tabular-nums" data-api-unique-id='returncreateview-re0e3efd6037f9ab7-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' data-api-in-loop='1'>{move.quantity.toFixed(3)}</span>
                          </div>
                        </div>)}
                    </div>}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="h-20" data-api-unique-id='returncreateview-r353d10c5e8719c06-s1444482747' data-api-unique-page-name='src/backend/components/ReturnCreateView' />
    </div>;
};