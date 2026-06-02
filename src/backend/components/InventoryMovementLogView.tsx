'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { History, ArrowUpRight, ArrowDownLeft, Filter, RotateCcw, FileText, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, User, ExternalLink, Package, Layers, AlertCircle } from 'lucide-react';
import { InventoryMovementLogState, InventoryMovementLogHandlers, ITEM_TYPE_LABELS, MOVEMENT_TYPE_LABELS } from '@/backend/hooks/useInventoryMovementLog';
import { InventoryMovementType } from '@/backend/actions/InventoryMovementLog';
interface Props {
  state: InventoryMovementLogState;
  handlers: InventoryMovementLogHandlers;
}

/**
 * InventoryMovementLogView
 * Professional Industrial ERP style focusing on data density, 
 * rigorous alignment, and high-contrast audit clarity.
 */
export const InventoryMovementLogView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='inventorymovementlogview-r3d43e763680d0874-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
      
      {/* 1. Authoritative Header */}
      <section className="border-b border-border bg-card" data-controller-name="Page Identity" data-api-unique-id='inventorymovementlogview-r3175af111cca2eda-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='inventorymovementlogview-r1cfb8f26fa37d924-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4" data-api-unique-id='inventorymovementlogview-rdcd73df62daea900-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <div className="space-y-1" data-api-unique-id='inventorymovementlogview-r177742d1b1f3e256-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <div className="flex items-center gap-3" data-api-unique-id='inventorymovementlogview-r8f935c0586607e8c-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div className="p-2 bg-primary rounded-md" data-api-unique-id='inventorymovementlogview-r09dc380c2c8b12a3-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <History className="w-5 h-5 text-primary-foreground" data-api-unique-id='inventorymovementlogview-r150c2b85a86a50b1-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>
                <h1 className="text-2xl font-bold font-header tracking-tight" data-api-unique-id='inventorymovementlogview-rf1400dd966de7f20-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Inventory Movement Log</h1>
              </div>
              <p className="text-muted-foreground text-sm pl-[44px]" data-api-unique-id='inventorymovementlogview-rc79fff6cee27a742-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                Centralized audit trail for all stock transactions and inventory adjustments.
              </p>
            </div>
            <div className="flex items-center gap-2" data-api-unique-id='inventorymovementlogview-r36b895283648107e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <Button variant="outline" className="h-9 px-4 hover:bg-accent hover:text-accent-foreground border-border" data-api-unique-id='inventorymovementlogview-r71ca2e7e0c3de66b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <FileText className="w-4 h-4 mr-2" data-api-unique-id='inventorymovementlogview-rdac6a83d914a89f7-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Active Context Banner */}
      {state.hasActiveContext && <section className="bg-accent/30 border-b border-accent" data-controller-name="Active Context Filter" data-api-unique-id='inventorymovementlogview-rff1e7099a1a91b22-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <div className="container mx-auto px-8 py-2.5 flex items-center justify-between" data-api-unique-id='inventorymovementlogview-r3f0be39004dfbec7-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <div className="flex items-center gap-3" data-api-unique-id='inventorymovementlogview-r2178067316087aa7-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <Badge className="bg-primary text-primary-foreground border-none px-2 py-0.5 text-[10px] uppercase font-bold" data-api-unique-id='inventorymovementlogview-radb5e14602ae1360-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                Filtered View
              </Badge>
              <div className="flex items-center gap-1.5 text-sm text-accent-foreground font-medium" data-api-unique-id='inventorymovementlogview-r75af9e8a4c469830-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <AlertCircle className="w-4 h-4" data-api-unique-id='inventorymovementlogview-r846432faeead511c-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                <span data-api-unique-id='inventorymovementlogview-re0631f922472606f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Viewing audit history for a specific entity.</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handlers.handleClearContext} className="text-accent-foreground hover:bg-accent hover:text-accent-foreground h-7 text-xs" data-api-unique-id='inventorymovementlogview-rea821e9b5edcb1e6-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              Clear Global Filters
            </Button>
          </div>
        </section>}

      {/* 3. Operational KPIs */}
      <section className="bg-background" data-controller-name="Inventory Audit Stats" data-api-unique-id='inventorymovementlogview-rc5e9e13a1f4710cb-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
        <div className="container mx-auto px-8 pt-8 pb-4" data-api-unique-id='inventorymovementlogview-rf992a047854c82c1-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='inventorymovementlogview-rac16f44337c76695-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='inventorymovementlogview-r6d3fd41e0a056093-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <CardContent className="p-5 flex items-center justify-between" data-api-unique-id='inventorymovementlogview-rf98a1e8ec8b891b7-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div data-api-unique-id='inventorymovementlogview-r5d75718416d00dcb-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1" data-api-unique-id='inventorymovementlogview-rd7555e03cc36bfe9-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Total Logs</p>
                  <p className="text-2xl font-bold font-header" data-api-unique-id='inventorymovementlogview-re13ff967dc13e19f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{state.summary.totalTransactions.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-secondary rounded-full" data-api-unique-id='inventorymovementlogview-r45777fad05f8d1dc-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Layers className="w-5 h-5 text-secondary-foreground" data-api-unique-id='inventorymovementlogview-ra5131c7059fcb141-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='inventorymovementlogview-reed2b01608dccaec-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <CardContent className="p-5 flex items-center justify-between" data-api-unique-id='inventorymovementlogview-rd1f7918322b8e9a8-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div data-api-unique-id='inventorymovementlogview-r1f069314ede1d762-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1" data-api-unique-id='inventorymovementlogview-re077f8746fd17eb5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Inbound Volume</p>
                  <p className="text-2xl font-bold font-header text-blue-600" data-api-unique-id='inventorymovementlogview-rff87adf864099d0e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    +{state.summary.totalInboundVolume.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-full" data-api-unique-id='inventorymovementlogview-r9a6d0510a9af447f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <ArrowUpRight className="w-5 h-5 text-blue-600" data-api-unique-id='inventorymovementlogview-r85fec70476f2f396-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-xs overflow-hidden" data-api-unique-id='inventorymovementlogview-r9fa5f469776223fe-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <CardContent className="p-5 flex items-center justify-between" data-api-unique-id='inventorymovementlogview-rcfad9ff2f812e39b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div data-api-unique-id='inventorymovementlogview-r89744ed3b330d3b5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1" data-api-unique-id='inventorymovementlogview-r3a0364838ad9aeeb-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Outbound Volume</p>
                  <p className="text-2xl font-bold font-header text-destructive" data-api-unique-id='inventorymovementlogview-r6209800c4052eb79-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    -{state.summary.totalOutboundVolume.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-destructive/10 rounded-full" data-api-unique-id='inventorymovementlogview-ra84f9f0e90c2a246-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <ArrowDownLeft className="w-5 h-5 text-destructive" data-api-unique-id='inventorymovementlogview-rf0259f5c4031fc79-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Multi-Layer Search & Filtering */}
      <section className="bg-background" data-controller-name="Advanced Filter Console" data-api-unique-id='inventorymovementlogview-r0cf04c959beb994c-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='inventorymovementlogview-r1dcac69161164146-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <Card className="border-border bg-card shadow-sm" data-api-unique-id='inventorymovementlogview-r238d42bffd4d7e0b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <CardContent className="p-4 space-y-4" data-api-unique-id='inventorymovementlogview-r1b1ebde1f351c6ef-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              {/* Row 1: Primary Search & Date */}
              <div className="flex flex-wrap items-center gap-3" data-api-unique-id='inventorymovementlogview-rad46837510a5c1d8-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div className="flex-1 min-w-[280px]" data-api-unique-id='inventorymovementlogview-rb20fdec61b923b8d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Input className="h-9 bg-background border-input focus:ring-primary text-sm px-3" placeholder="Search source code, SKU, or keyword..." value={state.formValues.keyword} onChange={e => handlers.handleFormFieldChange('keyword', e.target.value)} data-api-unique-id='inventorymovementlogview-r56cece4213ddb9c5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>

                <div className="flex items-center gap-2 bg-muted/30 p-1 rounded-md border border-border" data-api-unique-id='inventorymovementlogview-r0f022a6a77612d2d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Input type="date" className="h-7 w-[140px] text-xs border-none bg-transparent focus-visible:ring-0" value={state.formValues.startDate} onChange={e => handlers.handleFormFieldChange('startDate', e.target.value)} data-api-unique-id='inventorymovementlogview-ra38648994d589f05-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                  <span className="text-muted-foreground text-xs px-1" data-api-unique-id='inventorymovementlogview-r7e87deee62af0b1d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>—</span>
                  <Input type="date" className="h-7 w-[140px] text-xs border-none bg-transparent focus-visible:ring-0" value={state.formValues.endDate} onChange={e => handlers.handleFormFieldChange('endDate', e.target.value)} data-api-unique-id='inventorymovementlogview-r5aa4c488b35f2918-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                </div>

                <div className="flex items-center gap-2 ml-auto shrink-0" data-api-unique-id='inventorymovementlogview-r1eb430ef3ade3eee-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Button className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 px-5" onClick={handlers.handleApplyFilters} data-api-unique-id='inventorymovementlogview-r3ff602463c23ea96-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <Filter className="w-4 h-4 mr-2" data-api-unique-id='inventorymovementlogview-r55f411f203be2d67-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    Apply Filters
                  </Button>
                  <Button variant="secondary" className="h-9 px-4 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border" onClick={handlers.handleResetFilters} data-api-unique-id='inventorymovementlogview-rbd6e97bcb12057dc-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <RotateCcw className="w-4 h-4 mr-2" data-api-unique-id='inventorymovementlogview-rb734d8b781abb907-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    Reset
                  </Button>
                </div>
              </div>

              {/* Row 2: Categorical Selects */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60" data-api-unique-id='inventorymovementlogview-rbdffd9f7ca76295d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <div className="w-[180px] shrink-0" data-api-unique-id='inventorymovementlogview-rc12c49f425cb46db-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Select value={state.formValues.itemType} onValueChange={v => handlers.handleFormFieldChange('itemType', v as any)} data-api-unique-id='inventorymovementlogview-ra0308a8e9f73cbfe-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectTrigger className="h-9 bg-background border-border text-xs" data-api-unique-id='inventorymovementlogview-r3bd21c583f5a9baa-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectValue placeholder="Item Classification" data-api-unique-id='inventorymovementlogview-rbeb7dca5a2c89dde-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r344ab953aeb626a3-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-rbfb1ab391a6938de-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>All Classifications</SelectItem>
                      <SelectItem value="RAW_MATERIAL" data-api-unique-id='inventorymovementlogview-r961cba294fc863b5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                      <SelectItem value="FINAL_PRODUCT" data-api-unique-id='inventorymovementlogview-r55bf8b30b127e376-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[200px] shrink-0" data-api-unique-id='inventorymovementlogview-rc7fd6430196c1e09-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Select value={state.formValues.movementType} onValueChange={v => handlers.handleFormFieldChange('movementType', v as any)} data-api-unique-id='inventorymovementlogview-r69921cb9e490f4c2-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectTrigger className="h-9 bg-background border-border text-xs" data-api-unique-id='inventorymovementlogview-rc3620226f8013da2-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectValue placeholder="Movement Purpose" data-api-unique-id='inventorymovementlogview-r324ff03376bbda58-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r01fb9585fa987bf3-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-r69eb9895ecfb3ce9-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>All Transactions</SelectItem>
                      {(Object.keys(MOVEMENT_TYPE_LABELS) as InventoryMovementType[]).map((type, index) => <SelectItem key={type} value={type} data-api-unique-id='inventorymovementlogview-r8eb1b1a2a8792cf4-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{MOVEMENT_TYPE_LABELS[type]}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[180px] shrink-0" data-api-unique-id='inventorymovementlogview-r702aeea0463f7833-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Select value={state.formValues.userId} onValueChange={v => handlers.handleFormFieldChange('userId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-r8717fb133d02dfb8-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectTrigger className="h-9 bg-background border-border text-xs" data-api-unique-id='inventorymovementlogview-r2afc8f50781b1150-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectValue placeholder="Operator / User" data-api-unique-id='inventorymovementlogview-r849bee9ab14e9cb2-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r96d4c398c104a759-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-r2c65c288b24d0c61-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>All Operators</SelectItem>
                      {state.userOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-r6fa60222333f61ac-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[200px] shrink-0" data-api-unique-id='inventorymovementlogview-rca56a3beb17aee0c-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Select value={state.formValues.rawMaterialId || 'ALL'} onValueChange={v => handlers.handleFormFieldChange('rawMaterialId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-r158122954ed65bfb-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectTrigger className="h-9 bg-muted/40 border-border text-xs italic" data-api-unique-id='inventorymovementlogview-ra19226561f3db347-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectValue placeholder="Filter by Raw Material" data-api-unique-id='inventorymovementlogview-rd04c1ab4dd457629-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r5ef946c39948ce25-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-r4ce44e91420a1a79-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>All Raw Materials</SelectItem>
                      {state.rawMaterialOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-r7b61a19289e13dd1-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[200px] shrink-0" data-api-unique-id='inventorymovementlogview-raea979350256895d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <Select value={state.formValues.finalProductId || 'ALL'} onValueChange={v => handlers.handleFormFieldChange('finalProductId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-rd4394ec190c4eb92-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectTrigger className="h-9 bg-muted/40 border-border text-xs italic" data-api-unique-id='inventorymovementlogview-r489f73068a140154-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectValue placeholder="Filter by Final Product" data-api-unique-id='inventorymovementlogview-rac77543dd0c7b455-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r9cf2e97a80ebb3e0-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-r37ee3b8523ac1ff6-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>All Final Products</SelectItem>
                      {state.finalProductOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-re41fc2f19706d422-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Audit Trail Matrix */}
      <section className="bg-background" data-controller-name="Movement Log Matrix" data-api-unique-id='inventorymovementlogview-r009c94440c740327-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='inventorymovementlogview-r462e0d33a4036388-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <Card className="border-border shadow-md overflow-hidden bg-card" data-api-unique-id='inventorymovementlogview-reabd3fab8181a73a-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <Table data-api-unique-id='inventorymovementlogview-rfbe1f30ccdc72604-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <TableHeader className="bg-muted/40 border-b border-border" data-api-unique-id='inventorymovementlogview-r8a0823a35e8c0f0a-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <TableRow className="hover:bg-transparent" data-api-unique-id='inventorymovementlogview-rfb23d0a5e9b98910-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <TableHead className="w-[180px] text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-r2db2e3c8c9da3d0e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Timestamp</TableHead>
                  <TableHead className="min-w-[240px] text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-rbc141631bf9d1566-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Inventory Entity</TableHead>
                  <TableHead className="w-[160px] text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-r5b2e2f69a189fb32-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Event Type</TableHead>
                  <TableHead className="text-right text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-rf08824610ec5eb04-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Prev Balance</TableHead>
                  <TableHead className="text-center text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-r950107c2a87ea033-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Delta</TableHead>
                  <TableHead className="text-right text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-rd51f069ca762e573-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Curr Balance</TableHead>
                  <TableHead className="w-[140px] text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-r861a61b3d8da9423-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Reference</TableHead>
                  <TableHead className="w-[180px] text-xs font-bold uppercase tracking-wider text-muted-foreground py-4" data-api-unique-id='inventorymovementlogview-r87a12b93224c528e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Operator</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='inventorymovementlogview-r9062c74b2c93da5f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                {state.loading ? <TableRow data-api-unique-id='inventorymovementlogview-r86a3288565cf4ef2-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <TableCell colSpan={8} className="h-64 text-center" data-api-unique-id='inventorymovementlogview-r044d15c084f5a0d4-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='inventorymovementlogview-rbeff989aaf93b498-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id='inventorymovementlogview-rcbee176cdd07557f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                        <span className="text-sm font-medium text-muted-foreground" data-api-unique-id='inventorymovementlogview-r8d654049a1de92aa-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Synchronizing audit data...</span>
                      </div>
                    </TableCell>
                  </TableRow> : state.data.length === 0 ? <TableRow data-api-unique-id='inventorymovementlogview-r0e3cf9f32da3f45f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <TableCell colSpan={8} className="h-80 text-center" data-api-unique-id='inventorymovementlogview-ra521c69a9e5f2291-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                      <div className="flex flex-col items-center justify-center text-muted-foreground space-y-3" data-api-unique-id='inventorymovementlogview-r3ca2aa52e1a9cdc9-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                        <Search className="w-12 h-12 opacity-10" data-api-unique-id='inventorymovementlogview-r1d4c935a4dd069a1-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                        <p className="text-base font-semibold" data-api-unique-id='inventorymovementlogview-r5392460150fa463e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>No transactions match your criteria</p>
                        <p className="text-sm" data-api-unique-id='inventorymovementlogview-r957c6959fc09942f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>Please verify SKU, date range, or movement type filters.</p>
                        <Button variant="outline" size="sm" onClick={handlers.handleResetFilters} className="mt-2" data-api-unique-id='inventorymovementlogview-r72c71d34e55c129b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                          Clear Search
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow> : state.data.map((item, index) => <TableRow key={item.inventorymovement_id} className="group hover:bg-muted/30 transition-colors border-b border-border last:border-0" data-api-unique-id='inventorymovementlogview-r5164cb9b340adc9f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                      <TableCell className="py-4" data-api-unique-id='inventorymovementlogview-rf63142714c933c56-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        <div className="flex flex-col font-mono text-[11px] leading-tight" data-api-unique-id='inventorymovementlogview-rbe0f1cd19eca2c32-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                          <span className="font-bold text-foreground" data-api-unique-id='inventorymovementlogview-r42afa427a94e7549-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{new Date(item.inventorymovement_createdAt).toLocaleDateString()}</span>
                          <span className="text-muted-foreground" data-api-unique-id='inventorymovementlogview-r181db5b10005c887-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>{new Date(item.inventorymovement_createdAt).toLocaleTimeString()}</span>
                        </div>
                      </TableCell>
                      
                      <TableCell className="py-4" data-api-unique-id='inventorymovementlogview-r52cfb78bde7004e5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        <div className="space-y-1.5" data-api-unique-id='inventorymovementlogview-r1419100465ccab29-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                          <Badge variant="outline" className={`text-[9px] h-4 px-1 rounded-sm border-0 font-black uppercase tracking-tighter ${item.inventorymovement_itemType === 'RAW_MATERIAL' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`} data-api-unique-id='inventorymovementlogview-r215080857fcb7c8e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                            {ITEM_TYPE_LABELS[item.inventorymovement_itemType]}
                          </Badge>
                          <div className="flex flex-col" data-api-unique-id='inventorymovementlogview-ra72cf3b02ec17786-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                            {item.inventorymovement_itemType === 'RAW_MATERIAL' ? <button className="text-left font-bold text-sm hover:text-primary hover:underline transition-all line-clamp-1" onClick={() => handlers.navigateToRawMaterial(item.rawMaterial_id!)} data-api-unique-id='inventorymovementlogview-r18275098f70fbb50-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                                {item.rawMaterial_name}
                                <span className="text-muted-foreground font-mono text-xs ml-2 font-normal" data-api-unique-id='inventorymovementlogview-r6e6c459be48e4396-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>[{item.rawMaterial_materialCode}]</span>
                              </button> : <button className="text-left font-bold text-sm hover:text-primary hover:underline transition-all line-clamp-1" onClick={() => handlers.navigateToFinalProduct(item.finalProduct_id!)} data-api-unique-id='inventorymovementlogview-r456c9ab5dd5041bf-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                                {item.finalProduct_name}
                                <span className="text-muted-foreground font-mono text-xs ml-2 font-normal" data-api-unique-id='inventorymovementlogview-rf5e738b2e262b6db-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>[{item.finalProduct_productCode}]</span>
                              </button>}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="py-4" data-api-unique-id='inventorymovementlogview-r0694cadbf5622e92-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        <span className="text-xs font-semibold px-2 py-0.5 bg-secondary rounded text-secondary-foreground inline-block whitespace-nowrap border border-border/50" data-api-unique-id='inventorymovementlogview-r9f4cf4dd6d5cea52-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                          {MOVEMENT_TYPE_LABELS[item.inventorymovement_movementType]}
                        </span>
                      </TableCell>

                      <TableCell className="text-right py-4 font-mono text-sm text-muted-foreground" data-api-unique-id='inventorymovementlogview-rd4c235bc6bd1451d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        {item.inventorymovement_quantityBefore.toLocaleString()}
                      </TableCell>

                      <TableCell className="text-center py-4" data-api-unique-id='inventorymovementlogview-r7b143e3416d038dd-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        <span className={`font-mono text-xs font-bold px-2 py-1 rounded shadow-sm border ${item.inventorymovement_quantityAfter >= item.inventorymovement_quantityBefore ? 'text-blue-700 bg-blue-50 border-blue-100' : 'text-destructive bg-destructive/5 border-destructive/10'}`} data-api-unique-id='inventorymovementlogview-r30453af9173dc358-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                          {handlers.formatChange(item.inventorymovement_quantityBefore, item.inventorymovement_quantityAfter)}
                        </span>
                      </TableCell>

                      <TableCell className="text-right py-4 font-mono text-sm font-bold text-foreground" data-api-unique-id='inventorymovementlogview-r0a0a48fd15664137-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        {item.inventorymovement_quantityAfter.toLocaleString()}
                      </TableCell>

                      <TableCell className="py-4" data-api-unique-id='inventorymovementlogview-r93fc0fe628b88800-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        {item.inventorymovement_sourceId ? <Button variant="link" className="p-0 h-auto text-[11px] font-mono text-primary hover:no-underline flex items-center gap-1.5" onClick={() => handlers.navigateToSource(item.inventorymovement_movementType, item.inventorymovement_sourceId!)} data-api-unique-id='inventorymovementlogview-r1399891855675d8f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                            <ExternalLink className="w-3 h-3" data-api-unique-id='inventorymovementlogview-rb3c2342a07f0981f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1' />
                            {item.inventorymovement_sourceCode || item.inventorymovement_sourceId.substring(0, 6).toUpperCase()}
                          </Button> : <span className="text-muted-foreground text-xs italic" data-api-unique-id='inventorymovementlogview-rdae90743aeba6618-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>N/A</span>}
                      </TableCell>

                      <TableCell className="py-4" data-api-unique-id='inventorymovementlogview-r5a0d38a72bad26dd-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                        <div className="flex items-center gap-2" data-api-unique-id='inventorymovementlogview-r807f44b9f3cf4054-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                          <Avatar className="h-6 w-6 border border-border" data-api-unique-id='inventorymovementlogview-r8fa6edae5e898454-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                            <AvatarImage src={item.createdBy_avatarUrl || undefined} data-api-unique-id='inventorymovementlogview-r858282e5ee31a0c5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1' />
                            <AvatarFallback className="text-[10px] bg-muted text-muted-foreground uppercase" data-api-unique-id='inventorymovementlogview-rd92f4ac9681a40a4-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                              {item.createdBy_fullName?.charAt(0) || <User className="w-3 h-3" data-api-unique-id='inventorymovementlogview-rfa28029d87de209e-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1' />}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-semibold truncate max-w-[100px] text-foreground/80" data-api-unique-id='inventorymovementlogview-rce388c4d2fa44309-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' data-api-in-loop='1'>
                            {item.createdBy_fullName || 'System'}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </Card>
        </div>
      </section>

      {/* 6. Precision Pagination Controls */}
      <section className="bg-background pb-12" data-controller-name="Pagination Hub" data-api-unique-id='inventorymovementlogview-r3b0a7450d044417d-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='inventorymovementlogview-rb59e4eddb2829bd6-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6" data-api-unique-id='inventorymovementlogview-ra1b85101a7aad1ce-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
            <div className="flex items-center gap-6 text-sm text-muted-foreground" data-api-unique-id='inventorymovementlogview-rce053c6622897f68-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <div className="flex items-center gap-2" data-api-unique-id='inventorymovementlogview-raae8c202dcfdd18a-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <span className="font-medium whitespace-nowrap" data-api-unique-id='inventorymovementlogview-rb7648025f9a904fc-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>View:</span>
                <Select value={String(state.pageSize)} onValueChange={handlers.handlePageSizeChange} data-api-unique-id='inventorymovementlogview-rcbe3d0a12c2a12bd-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                  <SelectTrigger className="h-8 w-[110px] bg-card border-border text-xs" data-api-unique-id='inventorymovementlogview-r5fc72eb6d5f42c66-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectValue data-api-unique-id='inventorymovementlogview-r091671c9ebd4cb36-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border" data-api-unique-id='inventorymovementlogview-r4898de9441a6ab24-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                    <SelectItem value="50" data-api-unique-id='inventorymovementlogview-r2320fed03b5096c0-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>50 Rows</SelectItem>
                    <SelectItem value="100" data-api-unique-id='inventorymovementlogview-rf29c05381da2eef2-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>100 Rows</SelectItem>
                    <SelectItem value="500" data-api-unique-id='inventorymovementlogview-r75b5f35a7f20e184-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>500 Rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="h-4 w-px bg-border hidden md:block" data-api-unique-id='inventorymovementlogview-rf51c071e529913b0-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
              <div className="tabular-nums" data-api-unique-id='inventorymovementlogview-re564d2f28ca31dbd-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                Records <span className="text-foreground font-bold" data-api-unique-id='inventorymovementlogview-r5d086cc9bc8a1089-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{(state.page - 1) * state.pageSize + 1}</span> to <span className="text-foreground font-bold" data-api-unique-id='inventorymovementlogview-r76c7a592a8093a2b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{Math.min(state.page * state.pageSize, state.total)}</span> of <span className="text-foreground font-bold" data-api-unique-id='inventorymovementlogview-rd53616bb64a73842-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>{state.total}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5" data-api-unique-id='inventorymovementlogview-rea1394734f04d951-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-sm border-border hover:bg-accent" disabled={state.page <= 1} onClick={() => handlers.setPage(1)} data-api-unique-id='inventorymovementlogview-r751a0096bbf1888f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <ChevronsLeft className="h-4 w-4" data-api-unique-id='inventorymovementlogview-r0a1c1ba08d95beb1-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-sm border-border hover:bg-accent" disabled={state.page <= 1} onClick={() => handlers.setPage(state.page - 1)} data-api-unique-id='inventorymovementlogview-r8ba38478ff7b14a0-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <ChevronLeft className="h-4 w-4" data-api-unique-id='inventorymovementlogview-r4619c28f80998e41-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
              </Button>
              
              <div className="flex items-center px-4 h-8 bg-muted text-foreground rounded-sm font-mono text-xs border border-border font-bold" data-api-unique-id='inventorymovementlogview-r379da149caa08b6f-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                Page {state.page} <span className="mx-1 text-muted-foreground" data-api-unique-id='inventorymovementlogview-r599401d21d99436b-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>/</span> {state.totalPages || 1}
              </div>

              <Button variant="outline" size="icon" className="h-8 w-8 rounded-sm border-border hover:bg-accent" disabled={state.page >= state.totalPages} onClick={() => handlers.setPage(state.page + 1)} data-api-unique-id='inventorymovementlogview-rde3ae5f57c040a37-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <ChevronRight className="h-4 w-4" data-api-unique-id='inventorymovementlogview-r0e108ee784dec908-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-sm border-border hover:bg-accent" disabled={state.page >= state.totalPages || state.totalPages === 0} onClick={() => handlers.setPage(state.totalPages)} data-api-unique-id='inventorymovementlogview-r5cc760e4c889c9ff-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView'>
                <ChevronsRight className="h-4 w-4" data-api-unique-id='inventorymovementlogview-rc4a6560b46c1e1d5-s3026173727' data-api-unique-page-name='src/backend/components/InventoryMovementLogView' />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>;
};