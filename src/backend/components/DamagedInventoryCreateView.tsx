'use client';

import React from 'react';
import { ChevronRight, Calendar as CalendarIcon, AlertCircle, ArrowRight, ShieldAlert, History, Info, Package, ClipboardCheck, TrendingDown, DollarSign, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { DamagedInventoryCreateState, DamagedInventoryCreateHandlers } from '@/backend/hooks/useDamagedInventoryCreate';
import type { InventoryItemType } from '@/backend/actions/DamagedInventoryCreate';
interface Props {
  state: DamagedInventoryCreateState;
  handlers: DamagedInventoryCreateHandlers;
}
export const DamagedInventoryCreateView = ({
  state,
  handlers
}: Props) => {
  const {
    formState,
    items,
    employees,
    isLoadingInitial,
    isLoadingItems,
    isSubmitting,
    previewMetrics,
    displayDateObj,
    ITEM_TYPE_LABELS,
    REASON_OPTIONS
  } = state;
  const {
    handleFormFieldChange,
    handleDateSelect,
    handleSubmit,
    onCancel,
    onViewList,
    onViewLogs
  } = handlers;
  if (isLoadingInitial) {
    return <div className="flex h-screen w-full items-center justify-center bg-background" data-api-unique-id='damagedinventorycreateview-r8d493823593efc57-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
        <div className="flex flex-col items-center gap-4" data-api-unique-id='damagedinventorycreateview-r145e0422248a10eb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent shadow-sm" data-api-unique-id='damagedinventorycreateview-rb82d413762a42fc8-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
          <p className="font-header text-sm font-medium text-muted-foreground animate-pulse tracking-wide" data-api-unique-id='damagedinventorycreateview-r243b4da91da99627-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
            INITIALIZING SYSTEM MODULE...
          </p>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='damagedinventorycreateview-r6517c88af6c67b2f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
      {/* Page Header Section */}
      <section className="border-b border-border bg-card" data-controller-name="Inventory Module Header" data-api-unique-id='damagedinventorycreateview-ref09d1c1f0db8962-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='damagedinventorycreateview-rfac29ecaee2e882c-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center" data-api-unique-id='damagedinventorycreateview-rdd051aec1620542b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
            <div className="space-y-2" data-api-unique-id='damagedinventorycreateview-r4abb1d3924b50c66-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
              <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70" data-api-unique-id='damagedinventorycreateview-r1dd5f3cd0b4da42c-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <span data-api-unique-id='damagedinventorycreateview-rd36e6d42c7e3e82f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Inventory Control</span>
                <ChevronRight className="h-3.5 w-3.5" data-api-unique-id='damagedinventorycreateview-rdb4cd81d905485d2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                <span data-api-unique-id='damagedinventorycreateview-re0518499e250e771-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Damage Management</span>
                <ChevronRight className="h-3.5 w-3.5" data-api-unique-id='damagedinventorycreateview-rb0ada3900e979018-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                <span className="text-primary font-bold" data-api-unique-id='damagedinventorycreateview-r9a27b53c2c1e4f8d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>New Record</span>
              </nav>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground md:text-3xl" data-api-unique-id='damagedinventorycreateview-rfceefe4d31550d08-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                Register Damaged Inventory
              </h1>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='damagedinventorycreateview-rf757221e92b4a9fb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
              <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 font-bold transition-all border border-border" disabled={isSubmitting} onClick={onCancel} data-api-unique-id='damagedinventorycreateview-rf19e0625e4245908-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                Discard Changes
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-bold shadow-sm" disabled={isSubmitting} onClick={handleSubmit} data-api-unique-id='damagedinventorycreateview-r4ef2e9085c397e0d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                Post Transaction
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section data-controller-name="Entry Form and Analytics" data-api-unique-id='damagedinventorycreateview-rfbaa67d62cc46a15-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='damagedinventorycreateview-r0719f97a9b3da0e4-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start" data-api-unique-id='damagedinventorycreateview-rc476b7c15f5d62a2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
            
            {/* Column A: Data Entry Form */}
            <div className="lg:col-span-8 flex flex-col gap-6" data-api-unique-id='damagedinventorycreateview-r3352ce9704832982-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
              {/* Identification Card */}
              <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='damagedinventorycreateview-raa434f686e125795-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="bg-muted/30 pb-4 border-b border-border" data-api-unique-id='damagedinventorycreateview-rbb3add50bf914645-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='damagedinventorycreateview-rc6672ea6641428f9-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <Package className="h-5 w-5 text-primary" data-api-unique-id='damagedinventorycreateview-rf20f63aca5db7102-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='damagedinventorycreateview-r0a4bcc502444273a-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Asset Identification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6" data-api-unique-id='damagedinventorycreateview-r19770d9b8da99b68-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  {/* Item Category */}
                  <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-r33e6439e9da02830-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-reedfbcd7edc1264f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Classification</Label>
                    <RadioGroup value={formState.itemType} onValueChange={(val: string) => handleFormFieldChange('itemType', val as InventoryItemType)} disabled={isSubmitting} className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-api-unique-id='damagedinventorycreateview-r5c0b8d27966db720-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <div className={cn("flex items-center space-x-3 rounded-md border p-4 transition-all cursor-pointer", formState.itemType === 'RAW_MATERIAL' ? "border-primary bg-accent/30 ring-1 ring-primary/50" : "border-border hover:bg-secondary/50")} data-api-unique-id='damagedinventorycreateview-rc62d42c97bfb661d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <RadioGroupItem value="RAW_MATERIAL" id="type-rm" className="border-primary text-primary" data-api-unique-id='damagedinventorycreateview-rc84f59d13d20cc42-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        <Label htmlFor="type-rm" className="cursor-pointer font-bold text-sm" data-api-unique-id='damagedinventorycreateview-raf47959868897030-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</Label>
                      </div>
                      <div className={cn("flex items-center space-x-3 rounded-md border p-4 transition-all cursor-pointer", formState.itemType === 'FINAL_PRODUCT' ? "border-primary bg-accent/30 ring-1 ring-primary/50" : "border-border hover:bg-secondary/50")} data-api-unique-id='damagedinventorycreateview-r8caa5fb33a5736cb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <RadioGroupItem value="FINAL_PRODUCT" id="type-fp" className="border-primary text-primary" data-api-unique-id='damagedinventorycreateview-ra5ab321b75b27436-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        <Label htmlFor="type-fp" className="cursor-pointer font-bold text-sm" data-api-unique-id='damagedinventorycreateview-r7089c31137b74288-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Select Specific Item */}
                  <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-rd72c05e8e091a085-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-r4cebf9d7a60d553f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>SKU Selection</Label>
                    <Select value={formState.itemId} onValueChange={val => handleFormFieldChange('itemId', val)} disabled={isLoadingItems || isSubmitting} data-api-unique-id='damagedinventorycreateview-rdfe975950f88ca84-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <SelectTrigger className="h-11 bg-card border-input px-4 font-medium" data-api-unique-id='damagedinventorycreateview-r604d9dd068614448-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <SelectValue placeholder={isLoadingItems ? "Syncing assets..." : "Search by product name or code"} data-api-unique-id='damagedinventorycreateview-ra22ee78f61e99ed7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                      </SelectTrigger>
                      <SelectContent className="max-h-[280px] rounded-sm" data-api-unique-id='damagedinventorycreateview-r53d8ef57fa3943bb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        {items.length === 0 ? <SelectItem value="empty" disabled className="text-muted-foreground italic" data-api-unique-id='damagedinventorycreateview-r22c8657d221f0cb7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>No assets matching this category</SelectItem> : items.map((item, index) => <SelectItem key={item.item_id} value={item.item_id} className="cursor-pointer py-3 border-b border-border last:border-0 rounded-none" data-api-unique-id='damagedinventorycreateview-rbb8749d3607deba8-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1'>
                              <div className="flex flex-col gap-1" data-api-unique-id='damagedinventorycreateview-r848d1587588b06f2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1'>
                                <span className="font-bold text-foreground line-clamp-1" data-api-unique-id='damagedinventorycreateview-r65a2de7a1dec3630-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`items-${index}-item_name`} data-api-map-var-name='item'>{item.item_name}</span>
                                <div className="flex items-center gap-2" data-api-unique-id='damagedinventorycreateview-red809597a266a55e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1'>
                                  <Badge variant="outline" className="text-[10px] font-mono py-0 h-4 border-primary/30 text-primary" data-api-unique-id='damagedinventorycreateview-ra70589fafff05be5-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`items-${index}-item_code`} data-api-map-var-name='item'>{item.item_code}</Badge>
                                  <span className="text-[11px] text-muted-foreground font-medium uppercase" data-api-unique-id='damagedinventorycreateview-raa242b3d1a752715-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`items-${index}-current_quantity`} data-api-map-var-name='item'>Current: {item.current_quantity}</span>
                                </div>
                              </div>
                            </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Metrics Card */}
              <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='damagedinventorycreateview-rca796d6d8ce49aaa-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="bg-muted/30 pb-4 border-b border-border" data-api-unique-id='damagedinventorycreateview-rdc24126b6e3f3942-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='damagedinventorycreateview-r3493c49dd5e6179b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <TrendingDown className="h-5 w-5 text-primary" data-api-unique-id='damagedinventorycreateview-r80017cdd7e418b5e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='damagedinventorycreateview-r3d01d0a97e67ccef-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Damage Quantification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6" data-api-unique-id='damagedinventorycreateview-r7202537148794755-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='damagedinventorycreateview-rd4c6e617f27b5938-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    {/* Quantity Lost */}
                    <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-r7dfe36ac24a8f50d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-r15ff9ae9cc09bd57-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Loss Quantity</Label>
                      <div className="flex items-center shadow-sm rounded-md overflow-hidden" data-api-unique-id='damagedinventorycreateview-rcbc6f05b4ce80e1f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <Input type="number" min="0" step="0.001" className="h-11 bg-card border-input rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0 px-4 font-bold text-lg" value={formState.quantityLost} onChange={e => handleFormFieldChange('quantityLost', e.target.value)} disabled={!formState.itemId || isSubmitting} placeholder="0.000" data-api-unique-id='damagedinventorycreateview-re56f479e6ad6c330-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        {previewMetrics.measurementUnit && <div className="flex h-11 min-w-[70px] items-center justify-center border border-l-0 border-input bg-muted/50 px-3 text-xs font-black text-muted-foreground uppercase" data-api-unique-id='damagedinventorycreateview-r98195519b811d559-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                            {previewMetrics.measurementUnit}
                          </div>}
                      </div>
                    </div>

                    {/* Date of Damage */}
                    <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-re8f8aadd2fba3cb3-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-r342619fe1ac40ff3-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Incident Timestamp</Label>
                      <Popover data-api-unique-id='damagedinventorycreateview-r6274f9ca53662e79-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <PopoverTrigger asChild data-api-unique-id='damagedinventorycreateview-r4c22515d85fbbdc7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          <Button variant="outline" disabled={isSubmitting} className="h-11 w-full justify-between bg-card border-input px-4 text-left font-medium" data-api-unique-id='damagedinventorycreateview-rb7412bf652a7fd59-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                            <span className={cn(!formState.damageDate && "text-muted-foreground")} data-api-unique-id='damagedinventorycreateview-r63dd754194a33028-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                              {formState.damageDate || "Select incident date"}
                            </span>
                            <CalendarIcon className="h-4 w-4 text-muted-foreground" data-api-unique-id='damagedinventorycreateview-r1dc496ebdbcb533e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 border-border bg-card shadow-xl" align="start" data-api-unique-id='damagedinventorycreateview-r1ec1dc9b0169c0d4-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          <Calendar mode="single" selected={displayDateObj} onSelect={handleDateSelect} initialFocus className="p-3" data-api-unique-id='damagedinventorycreateview-r5505532ca869095f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Accountability Card */}
              <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='damagedinventorycreateview-rf5a225e90a71bbaa-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="bg-muted/30 pb-4 border-b border-border" data-api-unique-id='damagedinventorycreateview-r029bb7856273c2b9-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex items-center gap-2.5" data-api-unique-id='damagedinventorycreateview-r279752d5d9964ae7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <ClipboardCheck className="h-5 w-5 text-primary" data-api-unique-id='damagedinventorycreateview-rfa30c034fdb0f62e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <CardTitle className="font-header text-sm font-bold uppercase tracking-widest" data-api-unique-id='damagedinventorycreateview-raaa71f5bc784daf5-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Responsibility & Root Cause</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6" data-api-unique-id='damagedinventorycreateview-r09b728abb48dda3f-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='damagedinventorycreateview-r143cb1851afcf93d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    {/* Primary Reason */}
                    <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-r7ed502f245bbb642-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-reb96c00864908220-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Root Cause Category</Label>
                      <Select value={formState.reason} onValueChange={val => handleFormFieldChange('reason', val)} disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-r4f1bac0ab6a9c5da-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <SelectTrigger className="h-11 bg-card border-input px-4 font-medium" data-api-unique-id='damagedinventorycreateview-r70f5c7a04e82a599-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          <SelectValue placeholder="Categorize reason" data-api-unique-id='damagedinventorycreateview-rc039dfdb85704659-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm" data-api-unique-id='damagedinventorycreateview-r9040c09c2c8a6819-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          {REASON_OPTIONS.map((opt, index) => <SelectItem key={opt} value={opt} className="cursor-pointer py-2.5 rounded-none" data-api-unique-id='damagedinventorycreateview-r7077c82bd71812d8-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`REASON_OPTIONS-${index}-$item`} data-api-map-var-name='opt'>{opt}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Responsible Employee */}
                    <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-rc047710f4e441dd4-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-rde8d1a0f1e9ff31b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Assignee of Record</Label>
                      <Select value={formState.responsibleEmployeeId} onValueChange={val => handleFormFieldChange('responsibleEmployeeId', val)} disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-r05282097f61198ce-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <SelectTrigger className="h-11 bg-card border-input px-4 font-medium" data-api-unique-id='damagedinventorycreateview-r5467951aa0497841-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          <SelectValue placeholder="Select personnel" data-api-unique-id='damagedinventorycreateview-rba5d8a6fd36d318a-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-sm max-h-[250px]" data-api-unique-id='damagedinventorycreateview-r102deb7732dfc21a-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                          <SelectItem value="NONE" className="italic text-muted-foreground py-2.5 rounded-none" data-api-unique-id='damagedinventorycreateview-rc58512602c2d1b0b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Not applicable</SelectItem>
                          {employees.map((emp, index) => <SelectItem key={emp.employee_id} value={emp.employee_id} className="cursor-pointer py-2.5 rounded-none" data-api-unique-id='damagedinventorycreateview-re4c035b194b25013-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1'>
                              <span className="font-bold text-primary mr-2" data-api-unique-id='damagedinventorycreateview-r039c286a3159aac8-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`employees-${index}-employee_code`} data-api-map-var-name='emp'>{emp.employee_code}</span>
                              <span className="text-foreground" data-api-unique-id='damagedinventorycreateview-rce2d4f900f133c26-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' data-api-in-loop='1' data-api-bind-info={`employees-${index}-full_name`} data-api-map-var-name='emp'>{emp.full_name}</span>
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div className="space-y-3" data-api-unique-id='damagedinventorycreateview-rd6fee32360a9d721-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id='damagedinventorycreateview-r028c9896b9597fc6-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Narrative Log</Label>
                    <Textarea value={formState.notes} onChange={e => handleFormFieldChange('notes', e.target.value)} placeholder="Enter detailed observation or incident report..." disabled={isSubmitting} className="min-h-[140px] bg-card border-input px-4 py-3 resize-none focus-visible:ring-primary font-medium" data-api-unique-id='damagedinventorycreateview-ra5d134079cd1d0f4-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Column B: Live Impact Analysis Sidebar */}
            <aside className="lg:col-span-4 space-y-6 sticky top-8" data-api-unique-id='damagedinventorycreateview-r222826a13230c536-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
              {/* Financial Impact Preview */}
              <Card className="border-border bg-card shadow-sm overflow-hidden border-l-4 border-l-primary" data-api-unique-id='damagedinventorycreateview-r406930c7d5419273-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="bg-secondary/20 border-b border-border py-4" data-api-unique-id='damagedinventorycreateview-rdd5120a1483db17d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex items-center gap-2" data-api-unique-id='damagedinventorycreateview-rac8232a61ccdeb31-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <DollarSign className="h-4 w-4 text-primary" data-api-unique-id='damagedinventorycreateview-rb348899c60e18f2a-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <CardTitle className="font-header text-xs font-bold uppercase tracking-widest text-primary" data-api-unique-id='damagedinventorycreateview-rbf938bc9872169c6-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Financial Valuation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-5 space-y-4" data-api-unique-id='damagedinventorycreateview-r3bf4b0660db7e0d7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex justify-between items-center py-2 border-b border-border/50" data-api-unique-id='damagedinventorycreateview-r1e231250c2eecde3-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <span className="text-xs font-medium text-muted-foreground uppercase" data-api-unique-id='damagedinventorycreateview-rf46cd1744d0f2e68-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Asset Unit Cost</span>
                    <span className="font-mono font-bold text-foreground" data-api-unique-id='damagedinventorycreateview-r520b9fd5234ab6fe-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      {previewMetrics.unitPrice.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                    </span>
                  </div>
                  <div className="space-y-1" data-api-unique-id='damagedinventorycreateview-r7db492cae0d599ab-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter" data-api-unique-id='damagedinventorycreateview-rce552dc1abb69c66-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Projected Net Loss</span>
                    <div className="flex justify-between items-baseline" data-api-unique-id='damagedinventorycreateview-rc80e24a352b0683d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <span className="text-2xl font-black font-mono text-foreground" data-api-unique-id='damagedinventorycreateview-red0b6b8b12062650-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        {previewMetrics.costImpact.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                      </span>
                      <Badge variant="outline" className={cn("font-mono h-6 border-none", previewMetrics.costImpact > 0 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")} data-api-unique-id='damagedinventorycreateview-r2ee5a3a84a79b108-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        DEDUCTION
                      </Badge>
                    </div>
                  </div>
                  <div className="rounded-sm bg-muted/40 p-3 border border-border/50" data-api-unique-id='damagedinventorycreateview-rd498c24f04a30a03-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <div className="flex items-start gap-2.5 text-[11px] text-muted-foreground leading-relaxed" data-api-unique-id='damagedinventorycreateview-rfb40016e4a34640b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" data-api-unique-id='damagedinventorycreateview-r189831b68fe7c728-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                      Cost calculated using weighted average inventory valuation (AVCO).
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stock Level Projection */}
              <Card className="border-border bg-card shadow-sm overflow-hidden border-l-4 border-l-foreground" data-api-unique-id='damagedinventorycreateview-r930add2a6d29da33-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="bg-secondary/20 border-b border-border py-4" data-api-unique-id='damagedinventorycreateview-rafbcdf3a7c06b5d8-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex items-center gap-2" data-api-unique-id='damagedinventorycreateview-r8127b057312dbfc9-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <TrendingDown className="h-4 w-4 text-foreground" data-api-unique-id='damagedinventorycreateview-r61536035126240fc-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <CardTitle className="font-header text-xs font-bold uppercase tracking-widest text-foreground" data-api-unique-id='damagedinventorycreateview-r148ba7e5a7434a7e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Stock Trajectory</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-5 space-y-6" data-api-unique-id='damagedinventorycreateview-r6f8f18f242c591a6-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="grid grid-cols-2 gap-4" data-api-unique-id='damagedinventorycreateview-rfd9c5a1d5ba9a876-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <div className="space-y-1.5 border-r border-border" data-api-unique-id='damagedinventorycreateview-r7348bc4435aa9ca9-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <p className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='damagedinventorycreateview-r01682aa4cbd76789-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Ledger Stock</p>
                      <p className="text-2xl font-black font-mono text-foreground leading-none" data-api-unique-id='damagedinventorycreateview-r4d42a33f981af124-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>{previewMetrics.currentStock}</p>
                    </div>
                    <div className="space-y-1.5 text-right" data-api-unique-id='damagedinventorycreateview-r41a48e1f197266fb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <p className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='damagedinventorycreateview-rde77ce146767e65e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Post-Entry</p>
                      <p className={cn("text-2xl font-black font-mono leading-none", previewMetrics.showLowStockWarning ? "text-destructive" : "text-primary")} data-api-unique-id='damagedinventorycreateview-r50872a06699d27c3-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        {previewMetrics.projectedStock.toFixed(3)}
                      </p>
                    </div>
                  </div>

                  {previewMetrics.showLowStockWarning && <Alert className="bg-destructive/10 border-destructive/20 rounded-sm" data-api-unique-id='damagedinventorycreateview-r40bafc733be79252-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <AlertTriangle className="h-4 w-4 text-destructive" data-api-unique-id='damagedinventorycreateview-rf88cb246997ca2e5-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                      <AlertTitle className="text-[11px] font-black uppercase text-destructive tracking-widest" data-api-unique-id='damagedinventorycreateview-r5488dba8dc4d985d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>THRESHOLD WARNING</AlertTitle>
                      <AlertDescription className="text-xs text-destructive/90 font-medium" data-api-unique-id='damagedinventorycreateview-r087c06f6b1a16091-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        Projected balance falls below critical safety buffer.
                      </AlertDescription>
                    </Alert>}
                </CardContent>
              </Card>

              {/* Audit Controls */}
              <Card className="border-border bg-card shadow-sm border-t-4 border-t-primary/20" data-api-unique-id='damagedinventorycreateview-ra5dcedc7873e233b-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                <CardHeader className="pb-3 pt-4" data-api-unique-id='damagedinventorycreateview-rbaa4bc4177ee135d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <CardTitle className="font-header text-[10px] font-black uppercase tracking-widest text-muted-foreground" data-api-unique-id='damagedinventorycreateview-r8dafefe5f7e73be2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>Audit & Integrity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5" data-api-unique-id='damagedinventorycreateview-r4355bc300bf36b2e-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                  <div className="flex gap-3 items-start p-3 bg-primary/[0.03] border border-primary/10 rounded-sm" data-api-unique-id='damagedinventorycreateview-r319113c9ef4a52eb-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <ShieldAlert className="h-5 w-5 text-primary shrink-0" data-api-unique-id='damagedinventorycreateview-r9d3b539640d322b0-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <div className="space-y-1" data-api-unique-id='damagedinventorycreateview-r292c35172f96eca7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <p className="text-[11px] font-bold text-foreground leading-tight" data-api-unique-id='damagedinventorycreateview-r7edfcc91b1f5b9f2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>IRREVERSIBLE ACTION</p>
                      <p className="text-[10px] text-muted-foreground leading-normal" data-api-unique-id='damagedinventorycreateview-rb0f13f8d8b265c27-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        Post-confirmation updates the General Ledger instantly. Access rights will be logged.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5" data-api-unique-id='damagedinventorycreateview-rdf3a1a4237937051-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                    <Button variant="ghost" onClick={onViewList} className="w-full justify-between h-9 px-3 text-[11px] font-bold uppercase tracking-tight hover:bg-secondary/80 rounded-none group" data-api-unique-id='damagedinventorycreateview-r5d69718fb74d59c6-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <span className="flex items-center gap-2" data-api-unique-id='damagedinventorycreateview-r0ea996eda81eb664-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <Package className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id='damagedinventorycreateview-r9575911b75d61f7d-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        Asset History
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" data-api-unique-id='damagedinventorycreateview-r3f4f1b2e0cb3bbdf-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    </Button>
                    <Separator className="bg-border/50" data-api-unique-id='damagedinventorycreateview-r457866721d63b2a2-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    <Button variant="ghost" onClick={onViewLogs} className="w-full justify-between h-9 px-3 text-[11px] font-bold uppercase tracking-tight hover:bg-secondary/80 rounded-none group" data-api-unique-id='damagedinventorycreateview-r51556485f4cc7d77-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                      <span className="flex items-center gap-2" data-api-unique-id='damagedinventorycreateview-r9f2b37f975e58e40-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView'>
                        <History className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id='damagedinventorycreateview-r26a223a0122c5ad7-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                        Movement Logs
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" data-api-unique-id='damagedinventorycreateview-re0809af81da112d0-s1222194447' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView' />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>;
};