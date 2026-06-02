'use client';

import React from 'react';
import { ChevronRight, Save, XCircle, Plus, Trash2, AlertCircle, Package, Users, ClipboardList, Factory, CheckCircle2, Calendar, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Label } from '@/components/ui/label';
import EditableImg from '@/@base/EditableImg';
import type { ProductionOrderEditState, ProductionOrderEditHandlers } from '@/backend/hooks/useProductionOrderEdit';
interface Props {
  state: ProductionOrderEditState;
  handlers: ProductionOrderEditHandlers;
}
export const ProductionOrderEditView = ({
  state,
  handlers
}: Props) => {
  if (state.isLoading) {
    return <div className="flex items-center justify-center min-h-screen bg-background" data-api-unique-id='productionordereditview-rd8cc9817866b9625-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
        <div className="flex flex-col items-center gap-6 text-muted-foreground" data-api-unique-id='productionordereditview-rfbab71be5282a9fa-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
          <div className="relative" data-api-unique-id='productionordereditview-r0620b1887272e8a3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <Factory className="w-16 h-16 animate-pulse text-primary" data-api-unique-id='productionordereditview-rf00c802cf7abc4d2-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full animate-ping" data-api-unique-id='productionordereditview-rd0a2c55d83b52f76-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
          </div>
          <span className="font-header text-sm font-semibold tracking-widest uppercase animate-pulse" data-api-unique-id='productionordereditview-re195121d6fc29ed6-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            Synchronizing Production Data...
          </span>
        </div>
      </div>;
  }
  if (!state.orderData) {
    return <div className="flex items-center justify-center min-h-screen bg-background" data-api-unique-id='productionordereditview-r580c84ddf027429d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
        <Alert variant="destructive" className="max-w-md shadow-lg border-2" data-api-unique-id='productionordereditview-rd1ee2ecbb9b0a6ba-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
          <AlertCircle className="h-5 w-5" data-api-unique-id='productionordereditview-r57e83d5f977de360-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
          <AlertTitle className="font-header font-bold" data-api-unique-id='productionordereditview-r42325720c0231fb6-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>System Error</AlertTitle>
          <AlertDescription className="font-body opacity-90" data-api-unique-id='productionordereditview-r1ad9502553843184-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            Critical failure: Production order sequence could not be retrieved from the database.
          </AlertDescription>
        </Alert>
      </div>;
  }
  const statusColorMap: Record<string, string> = {
    PLANNED: 'bg-muted text-muted-foreground border-muted-foreground/20',
    IN_PROGRESS: 'bg-primary text-primary-foreground border-primary/20',
    COMPLETED: 'bg-emerald-600 text-white border-emerald-700/20',
    CANCELLED: 'bg-destructive text-destructive-foreground border-destructive/20'
  };
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/10" data-api-unique-id='productionordereditview-re599650ddaed38ab-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
      {/* 1. Global Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm" data-api-unique-id='productionordereditview-rbe6ac0b9a90108a9-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
        <div className="container mx-auto px-8 py-4 flex items-center justify-between" data-api-unique-id='productionordereditview-r1b50bef8baf481bb-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
          <div className="flex flex-col gap-1.5" data-api-unique-id='productionordereditview-r043fb1cd32f26ead-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <nav className="flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]" data-api-unique-id='productionordereditview-rc861beca65adfde9-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <span data-api-unique-id='productionordereditview-r86a5e3a5aa9601f3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Manufacturing</span>
              <ChevronRight className="w-3 h-3 mx-1.5 opacity-50" data-api-unique-id='productionordereditview-r31a133de301e9d61-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              <span data-api-unique-id='productionordereditview-rb51e78f6f2a37fd6-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Production Control</span>
              <ChevronRight className="w-3 h-3 mx-1.5 opacity-50" data-api-unique-id='productionordereditview-rfca6a4179f1631c3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              <span className="text-primary" data-api-unique-id='productionordereditview-rf7ac7c9ed88ed79a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Edit Sequence</span>
            </nav>
            <div className="flex items-center gap-4" data-api-unique-id='productionordereditview-r6cbee53060240267-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <div className="p-2 bg-primary/5 rounded-md" data-api-unique-id='productionordereditview-r46a9a284423546dd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <Hash className="w-5 h-5 text-primary" data-api-unique-id='productionordereditview-r0c86ab442800e49c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              </div>
              <h1 className="text-2xl font-header font-bold tracking-tight" data-api-unique-id='productionordereditview-rd6c51cd7dd3e1cf1-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                {state.orderData.production_code}
              </h1>
              <Badge variant="outline" className={`${statusColorMap[state.orderData.status]} text-[10px] font-bold px-3 py-0.5 rounded-full border shadow-sm`} data-api-unique-id='productionordereditview-r6ffe1726a5c38d9e-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                {state.STATUS_LABELS[state.orderData.status]}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-3" data-api-unique-id='productionordereditview-r60fd33ab11f649e5-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <Button variant="outline" size="sm" onClick={handlers.onDiscard} disabled={state.isSaving} className="h-10 px-6 font-semibold border-border hover:bg-secondary hover:text-secondary-foreground transition-all" data-api-unique-id='productionordereditview-rc3185b37e1060b20-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <XCircle className="w-4 h-4 mr-2" data-api-unique-id='productionordereditview-r75d09921aaa155ac-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              Discard
            </Button>
            <Button variant="default" size="sm" onClick={handlers.handleSave} disabled={state.isLocked || state.isSaving} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-md shadow-primary/10 transition-all active:scale-95" data-api-unique-id='productionordereditview-r7925e9d120cd9c17-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <Save className="w-4 h-4 mr-2" data-api-unique-id='productionordereditview-rafc8b3debddb0d0a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              Commit Updates
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Notice Area */}
      {state.isLocked && <div className="w-full bg-destructive/5 border-b border-destructive/10" data-api-unique-id='productionordereditview-r350f003fcace686a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
          <div className="container mx-auto px-8 py-3" data-api-unique-id='productionordereditview-ra35124251fb12e3e-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <Alert variant="destructive" className="bg-transparent border-none p-0 flex items-center gap-3" data-api-unique-id='productionordereditview-r09d2cfaf5279fe64-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <AlertCircle className="h-4 w-4 shrink-0" data-api-unique-id='productionordereditview-r41f883b27afb20f4-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
              <div className="flex flex-col" data-api-unique-id='productionordereditview-re9a5eeaefba7a26c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <AlertTitle className="text-xs font-bold uppercase tracking-widest leading-none mb-1" data-api-unique-id='productionordereditview-r04e8a735dfb33b90-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Immutable Resource Locked</AlertTitle>
                <AlertDescription className="text-xs opacity-80 leading-none" data-api-unique-id='productionordereditview-r511074106ff2cede-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  Production order is finalized. Manual overrides are disabled to maintain audit trail integrity.
                </AlertDescription>
              </div>
            </Alert>
          </div>
        </div>}

      {/* 3. Main Content Area */}
      <main className="container mx-auto px-8 py-10" data-api-unique-id='productionordereditview-rc6d8094ecd8b24ec-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" data-api-unique-id='productionordereditview-r4dc001da5261538d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
          
          {/* Left Column: Core Data */}
          <div className="lg:col-span-7 space-y-10" data-api-unique-id='productionordereditview-rca7e4a31da5d88f7-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <section data-controller-name="Order Configuration" data-api-unique-id='productionordereditview-r4fe262e3ebd366ab-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <Card className="border-border shadow-sm rounded-lg overflow-hidden" data-api-unique-id='productionordereditview-r1779193714904b75-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <CardHeader className="border-b border-border bg-muted/20 py-5 px-8" data-api-unique-id='productionordereditview-r00824d807ede5636-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionordereditview-ra5114832e9cb4360-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <div className="p-1.5 bg-primary/10 rounded" data-api-unique-id='productionordereditview-r829b4f2909583248-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <ClipboardList className="w-4 h-4 text-primary" data-api-unique-id='productionordereditview-r12b9bd6d9489fb37-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>
                    <CardTitle className="text-base font-header font-bold uppercase tracking-wide" data-api-unique-id='productionordereditview-ra1330fff0468b9ec-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Configuration Parameters</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-8" data-api-unique-id='productionordereditview-r1bbbe989e47b8189-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id='productionordereditview-r4953dcd133a969cb-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <div className="space-y-3 col-span-2" data-api-unique-id='productionordereditview-r7fe8c141321d0a71-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Label className="text-[11px] font-bold uppercase text-muted-foreground tracking-widest flex items-center gap-2" data-api-unique-id='productionordereditview-rdda6f04a5f0d6207-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        Target SKU Output
                      </Label>
                      <Select value={state.formData.product_id} onValueChange={val => handlers.handleFieldChange('product_id', val)} disabled={state.isLocked || state.isStarted} data-api-unique-id='productionordereditview-rc9736024ed2b2dce-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <SelectTrigger className="h-11 bg-background border-border hover:border-primary/50 transition-colors" data-api-unique-id='productionordereditview-r75d93da99d62637f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <SelectValue placeholder="Identify production target..." data-api-unique-id='productionordereditview-r9e7d24ac9b9af184-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                        </SelectTrigger>
                        <SelectContent className="rounded-md border-border shadow-xl" data-api-unique-id='productionordereditview-rdeb8a8291c3d7ace-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          {state.products.map((p, index) => <SelectItem key={p.product_id} value={p.product_id} className="cursor-pointer focus:bg-primary/5" data-api-unique-id='productionordereditview-r91334368d6d6fa65-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                              <span className="font-bold text-primary mr-2" data-api-unique-id='productionordereditview-r488c822d4def9c4b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>[{p.product_code}]</span>
                              <span data-api-unique-id='productionordereditview-r3b779b213119f22b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{p.product_name}</span>
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3" data-api-unique-id='productionordereditview-r7a5780d2b3025e27-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Label className="text-[11px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='productionordereditview-r58ea566fb936420f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        Planned Yield (Units)
                      </Label>
                      <Input type="number" className="h-11 px-4 bg-background border-border font-mono font-bold text-lg" value={state.formData.planned_quantity} onChange={e => handlers.handleFieldChange('planned_quantity', Number(e.target.value))} disabled={state.isLocked} min={0} data-api-unique-id='productionordereditview-re37f4dcb6e0fcb4f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>

                    <div className="space-y-3" data-api-unique-id='productionordereditview-r36834585d7ba0aed-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Label className="text-[11px] font-bold uppercase text-muted-foreground tracking-widest flex items-center gap-2" data-api-unique-id='productionordereditview-r068993ad778d53c4-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <Calendar className="w-3 h-3" data-api-unique-id='productionordereditview-r773edbdad86b28a4-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                        Commencement Date
                      </Label>
                      <Input type="date" className="h-11 px-4 bg-background border-border" value={state.formData.production_date} onChange={e => handlers.handleFieldChange('production_date', e.target.value)} disabled={state.isLocked} data-api-unique-id='productionordereditview-rd1a30853304049bd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>

                    <div className="space-y-3 col-span-2" data-api-unique-id='productionordereditview-raf0793f35d3b40d6-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Label className="text-[11px] font-bold uppercase text-muted-foreground tracking-widest flex items-center gap-2" data-api-unique-id='productionordereditview-r19d3a632c74ca206-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <CheckCircle2 className="w-3 h-3" data-api-unique-id='productionordereditview-r2c72fac063925a47-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                        Estimated Completion
                      </Label>
                      <Input type="date" className="h-11 px-4 bg-background border-border" value={state.formData.completion_date} onChange={e => handlers.handleFieldChange('completion_date', e.target.value)} disabled={state.isLocked} data-api-unique-id='productionordereditview-r4fb8391af7003d6f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>

                    <div className="space-y-3 col-span-2" data-api-unique-id='productionordereditview-rc8f53b7d2cfe6d70-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Label className="text-[11px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='productionordereditview-r6fd2fcd0164e8610-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        Technical Directives & Notes
                      </Label>
                      <Textarea className="min-h-[120px] px-4 py-3 bg-background border-border resize-none leading-relaxed text-sm focus:ring-1 ring-primary/20" value={state.formData.notes} onChange={e => handlers.handleFieldChange('notes', e.target.value)} disabled={state.isLocked} placeholder="Enter quality control specs, hazardous material warnings, or special handling instructions..." data-api-unique-id='productionordereditview-r6dab1d4da193f38d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>
                  </form>
                </CardContent>
              </Card>
            </section>

            <section data-controller-name="Performance Metrics" data-api-unique-id='productionordereditview-r807a4e998d5c1ef4-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <Card className="border-border bg-card overflow-hidden shadow-sm" data-api-unique-id='productionordereditview-r798467a7ded6a494-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <CardHeader className="border-b border-border py-4 px-8 bg-muted/10" data-api-unique-id='productionordereditview-r4f9ec01fdab24c0a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionordereditview-rd9f49383d8e99e2d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <Factory className="w-4 h-4 text-primary" data-api-unique-id='productionordereditview-ra32f9a50e17d146f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    <CardTitle className="text-sm font-header font-bold uppercase tracking-wide" data-api-unique-id='productionordereditview-r2834a62ebe9769f5-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Real-time Performance Metrics</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='productionordereditview-r0e0134caa87ee9a3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="grid grid-cols-2 divide-x divide-border" data-api-unique-id='productionordereditview-r8ac316ba24c8210f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <div className="p-10 text-center flex flex-col items-center justify-center group transition-colors" data-api-unique-id='productionordereditview-r3ce68106c82f408d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] mb-4" data-api-unique-id='productionordereditview-r19d773232a908040-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Successful Units</span>
                      <strong className="text-5xl font-header font-bold text-primary tracking-tighter" data-api-unique-id='productionordereditview-r478fe75d960d68cd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        {state.orderData.produced_quantity.toLocaleString()}
                      </strong>
                    </div>
                    <div className="p-10 text-center flex flex-col items-center justify-center group transition-colors bg-destructive/[0.02]" data-api-unique-id='productionordereditview-rd0b62ad97122d513-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] mb-4" data-api-unique-id='productionordereditview-rab85cb23817d28ee-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Material Waste</span>
                      <strong className="text-5xl font-header font-bold text-destructive tracking-tighter" data-api-unique-id='productionordereditview-r879950f619500ddd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        {state.orderData.waste_quantity.toLocaleString()}
                      </strong>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Right Column: Logistics & Resources */}
          <div className="lg:col-span-5 space-y-10" data-api-unique-id='productionordereditview-r1d020c506ca1c570-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
            <section data-controller-name="Inventory Allocation" data-api-unique-id='productionordereditview-rd1422dd64d20df21-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <Card className="border-border bg-card shadow-sm flex flex-col h-full" data-api-unique-id='productionordereditview-rd2179b1358f73074-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <CardHeader className="border-b border-border py-5 px-6 flex flex-row items-center justify-between bg-muted/20" data-api-unique-id='productionordereditview-r32996f5925a3d88f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionordereditview-r8d8b003fcc3cff3b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <div className="p-1.5 bg-primary/10 rounded" data-api-unique-id='productionordereditview-re8c73db6af91ebcc-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Package className="w-4 h-4 text-primary" data-api-unique-id='productionordereditview-r4e9e32a514ab0387-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>
                    <CardTitle className="text-base font-header font-bold uppercase tracking-wide" data-api-unique-id='productionordereditview-rcbe360f829f92222-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Material Usage</CardTitle>
                  </div>
                  {!state.isLocked && <Dialog open={state.isAddMaterialOpen} onOpenChange={handlers.setIsAddMaterialOpen} data-api-unique-id='productionordereditview-r4f512e014e23a0c3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <DialogTrigger asChild data-api-unique-id='productionordereditview-r695409aa07900af0-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <Button size="sm" className="h-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-4 rounded-md" data-api-unique-id='productionordereditview-r1a94dc1a06d10e76-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <Plus className="w-4 h-4 mr-1.5" data-api-unique-id='productionordereditview-r00ce96fbb9dc72d3-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' /> Allocate
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-card border-border" data-api-unique-id='productionordereditview-redfe0dcc546a64d7-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <DialogHeader data-api-unique-id='productionordereditview-rb3a1edf1c31d521b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <DialogTitle className="font-header text-lg font-bold" data-api-unique-id='productionordereditview-re8bd2a7ab627a55c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Allocate Raw Material</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-6" data-api-unique-id='productionordereditview-r2493ffde439d040b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <div className="space-y-2" data-api-unique-id='productionordereditview-r4884174542a2be68-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordereditview-r9213039a82754e06-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Material Catalog</Label>
                            <Select value={state.selectedMaterialIdToAdd} onValueChange={handlers.setSelectedMaterialIdToAdd} data-api-unique-id='productionordereditview-r2de37c3d51e47cfa-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                              <SelectTrigger className="h-11 bg-muted/10" data-api-unique-id='productionordereditview-r1941801a56571dd1-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                                <SelectValue placeholder="Select resource SKU..." data-api-unique-id='productionordereditview-r6a249c48cbadff2a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                              </SelectTrigger>
                              <SelectContent className="rounded-md border-border" data-api-unique-id='productionordereditview-r4ba8677e0498a42f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                                {state.availableMaterials.map((m, index) => <SelectItem key={m.raw_material_id} value={m.raw_material_id} className="focus:bg-primary/5" data-api-unique-id='productionordereditview-rce61e46b237f80dd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                    <span className="font-bold text-primary mr-2" data-api-unique-id='productionordereditview-r8a981185f0ed1586-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{m.material_code}</span>
                                    <span data-api-unique-id='productionordereditview-re0762c3e49f90343-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{m.material_name}</span>
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2" data-api-unique-id='productionordereditview-rbe9a4fed49a208ac-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordereditview-r1551daf22f72277e-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Deployment Quantity</Label>
                            <Input type="number" className="h-11 px-4 bg-muted/10 font-mono" placeholder="0.00" value={state.addMaterialQty || ''} onChange={e => handlers.setAddMaterialQty(Number(e.target.value))} min={0} data-api-unique-id='productionordereditview-rcde9603aae975e29-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                          </div>
                        </div>
                        <DialogFooter className="gap-2" data-api-unique-id='productionordereditview-r4454431b17cb99bd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <Button variant="outline" className="h-10" onClick={() => handlers.setIsAddMaterialOpen(false)} data-api-unique-id='productionordereditview-rc48eaefa1428ed1d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Cancel</Button>
                          <Button variant="default" className="h-10 bg-primary text-primary-foreground" onClick={handlers.confirmAddMaterial} data-api-unique-id='productionordereditview-r485765aebbf2fd86-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Add Allocation</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>}
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='productionordereditview-rb8c1a2a1c6ef945f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="overflow-x-auto" data-api-unique-id='productionordereditview-r712247668a4b8ca4-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <Table data-api-unique-id='productionordereditview-rbff8cc3fec1cd082-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <TableHeader className="bg-muted/30" data-api-unique-id='productionordereditview-red05af089d9feb98-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <TableRow className="border-border hover:bg-transparent" data-api-unique-id='productionordereditview-r56d8dc997908adff-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <TableHead className="text-[10px] font-bold uppercase py-4 px-6 tracking-widest" data-api-unique-id='productionordereditview-r1a83cda0b07c5e16-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Resource</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 px-4 text-center tracking-widest" data-api-unique-id='productionordereditview-r1d7df075a418cb0b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Unit</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 px-4 text-right tracking-widest" data-api-unique-id='productionordereditview-r382d11112826561d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Target</TableHead>
                          <TableHead className="text-[10px] font-bold uppercase py-4 px-6 text-right tracking-widest" data-api-unique-id='productionordereditview-re33cabc70938755d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='productionordereditview-r405cf9c6c2593c8e-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        {state.formData.order_materials.length === 0 ? <TableRow data-api-unique-id='productionordereditview-rfc58b432508b2eba-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                            <TableCell colSpan={4} className="py-16 text-center text-muted-foreground/60 text-xs italic font-body" data-api-unique-id='productionordereditview-r62fbd16e4053817f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                              No inventory assigned to this sequence.
                            </TableCell>
                          </TableRow> : state.formData.order_materials.map((m, index) => <TableRow key={m.raw_material_id} className="border-border hover:bg-muted/5 group transition-colors" data-api-unique-id='productionordereditview-r094008bd7cdfc4f0-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                              <TableCell className="py-5 px-6" data-api-unique-id='productionordereditview-r00920eb5a50ae222-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <div className="flex flex-col gap-1" data-api-unique-id='productionordereditview-rf2ac6921876756d5-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                  <span className="text-xs font-bold text-foreground line-clamp-1" data-api-unique-id='productionordereditview-r662093cd29cf8d1c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{m.material_name}</span>
                                  <span className="text-[10px] font-mono font-bold text-primary/70 uppercase" data-api-unique-id='productionordereditview-ra73c02276c517913-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{m.material_code}</span>
                                </div>
                              </TableCell>
                              <TableCell className="py-5 px-4 text-center" data-api-unique-id='productionordereditview-r20e285e95b884e71-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <Badge variant="secondary" className="text-[9px] px-2 py-0 bg-secondary/50 font-bold uppercase" data-api-unique-id='productionordereditview-r976da3000b4f6d66-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                  {m.measurement_unit}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-5 px-4 text-right" data-api-unique-id='productionordereditview-r719a2d508a231e7c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <Input type="number" className="w-24 h-9 ml-auto text-right text-xs font-bold bg-muted/10 border-border focus:ring-1 focus:ring-primary/20 px-3" value={m.planned_quantity} onChange={e => handlers.handleUpdateMaterialQty(m.raw_material_id, Number(e.target.value))} disabled={state.isLocked} min={0} data-api-unique-id='productionordereditview-r74b7c54acf26fbc6-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1' />
                              </TableCell>
                              <TableCell className="py-5 px-6 text-right" data-api-unique-id='productionordereditview-r60cfec489b1c5894-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full" onClick={() => handlers.handleRemoveMaterial(m.raw_material_id)} disabled={state.isLocked || m.consumed_quantity > 0} data-api-unique-id='productionordereditview-r5b180def2094da89-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                  <Trash2 className="w-4 h-4" data-api-unique-id='productionordereditview-ra1b1513631eed7e2-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1' />
                                </Button>
                              </TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section data-controller-name="Personnel Operations" data-api-unique-id='productionordereditview-rf235da4a90194adf-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
              <Card className="border-border bg-card shadow-sm flex flex-col h-full" data-api-unique-id='productionordereditview-r62469020b5c6e614-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                <CardHeader className="border-b border-border py-5 px-6 flex flex-row items-center justify-between bg-muted/20" data-api-unique-id='productionordereditview-rd32df536a4233662-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <div className="flex items-center gap-3" data-api-unique-id='productionordereditview-r7a6f5fbda1c05e60-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <div className="p-1.5 bg-primary/10 rounded" data-api-unique-id='productionordereditview-r0fe9c74a0f56799c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <Users className="w-4 h-4 text-primary" data-api-unique-id='productionordereditview-r9017dea82879591c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                    </div>
                    <CardTitle className="text-base font-header font-bold uppercase tracking-wide" data-api-unique-id='productionordereditview-rc6c14688e6ab345b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Workforce Deployment</CardTitle>
                  </div>
                  {!state.isLocked && <Dialog open={state.isAddEmployeeOpen} onOpenChange={handlers.setIsAddEmployeeOpen} data-api-unique-id='productionordereditview-reb84899d79306136-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <DialogTrigger asChild data-api-unique-id='productionordereditview-r0d525283894a9b9f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <Button size="sm" className="h-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-4 rounded-md" data-api-unique-id='productionordereditview-rf9341ccaaeaca08b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <Plus className="w-4 h-4 mr-1.5" data-api-unique-id='productionordereditview-r2e5925f4e6958772-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' /> Assign
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-card border-border" data-api-unique-id='productionordereditview-r473232fd6ebc4809-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <DialogHeader data-api-unique-id='productionordereditview-rda3ab47cdafbf43c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <DialogTitle className="font-header text-lg font-bold" data-api-unique-id='productionordereditview-r01dc8c59a7cafe06-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Assign Personnel</DialogTitle>
                        </DialogHeader>
                        <div className="py-8 space-y-4" data-api-unique-id='productionordereditview-r69d8b038d6fad105-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <div className="space-y-2" data-api-unique-id='productionordereditview-r174bdfec29cbedf8-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='productionordereditview-r395671ec75041207-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Select Operator</Label>
                            <Select value={state.selectedEmployeeIdToAdd} onValueChange={handlers.setSelectedEmployeeIdToAdd} data-api-unique-id='productionordereditview-r05dcffc856874dce-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                              <SelectTrigger className="h-11 bg-muted/10" data-api-unique-id='productionordereditview-r024d93bc08ab8c6c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                                <SelectValue placeholder="Identify employee..." data-api-unique-id='productionordereditview-raf5c9fe3f79a9f8d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' />
                              </SelectTrigger>
                              <SelectContent className="rounded-md border-border" data-api-unique-id='productionordereditview-rb5452e35095c18fd-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                                {state.availableEmployees.map((e, index) => <SelectItem key={e.employee_id} value={e.employee_id} className="focus:bg-primary/5" data-api-unique-id='productionordereditview-ra4631480635d48bc-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                    <span className="font-bold text-primary mr-2" data-api-unique-id='productionordereditview-rd0ee02bc479cf24f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.employee_code}</span>
                                    <span data-api-unique-id='productionordereditview-r30a136d7858d1bb8-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.employee_name}</span>
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <DialogFooter data-api-unique-id='productionordereditview-rd9f2f20cd60b1188-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <Button variant="outline" className="h-10" onClick={() => handlers.setIsAddEmployeeOpen(false)} data-api-unique-id='productionordereditview-r09309ddb3f5d6f8a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Cancel</Button>
                          <Button variant="default" className="h-10 bg-primary text-primary-foreground" onClick={handlers.confirmAddEmployee} data-api-unique-id='productionordereditview-r8c18fee9ff3456f7-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Confirm Assignment</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>}
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id='productionordereditview-r25dec39e7196c56b-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                  <Table data-api-unique-id='productionordereditview-ra61171323c833700-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                    <TableHeader className="bg-muted/30" data-api-unique-id='productionordereditview-re4a32c303707456d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      <TableRow className="border-border hover:bg-transparent" data-api-unique-id='productionordereditview-r0eca96e0c4fa7ea2-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                        <TableHead className="text-[10px] font-bold uppercase py-4 px-6 tracking-widest" data-api-unique-id='productionordereditview-ra0cabd3981adb07f-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Personnel</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-4 px-6 tracking-widest" data-api-unique-id='productionordereditview-rfa036c2c6767f99e-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>Dept / Position</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-4 px-6 text-right tracking-widest" data-api-unique-id='productionordereditview-re59e640f3082c99c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id='productionordereditview-rf84b6faae6c65246-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                      {state.formData.order_employees.length === 0 ? <TableRow data-api-unique-id='productionordereditview-r4c8cd7a56fefc48a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                          <TableCell colSpan={3} className="py-16 text-center text-muted-foreground/60 text-xs italic font-body" data-api-unique-id='productionordereditview-ra390acce873f8721-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView'>
                            Zero personnel assigned to this production shift.
                          </TableCell>
                        </TableRow> : state.formData.order_employees.map((e, index) => <TableRow key={e.employee_id} className="border-border hover:bg-muted/5 group transition-colors" data-api-unique-id='productionordereditview-rbe2ec9cc60fe2cdf-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                            <TableCell className="py-5 px-6" data-api-unique-id='productionordereditview-r9842248d53bd8fcf-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                              <div className="flex items-center gap-4" data-api-unique-id='productionordereditview-r99c3a2de482fa19d-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <div className="w-10 h-10 rounded-full border border-border overflow-hidden bg-secondary/30 shrink-0 shadow-sm" data-api-unique-id='productionordereditview-r76ac65ad4751f65a-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                  <EditableImg propKey={`avatar-${e.employee_id}`} keywords={e.employee_name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300" data-api-unique-id='productionordereditview-r84f59042186fb2b7-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1' />
                                </div>
                                <div className="flex flex-col gap-0.5" data-api-unique-id='productionordereditview-rea139e5ed16cdbac-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                  <span className="text-xs font-bold text-foreground leading-tight" data-api-unique-id='productionordereditview-r366e0e7adcc1df06-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.employee_name}</span>
                                  <span className="text-[10px] font-mono font-bold text-primary/70 uppercase leading-tight" data-api-unique-id='productionordereditview-rae089390d55382a8-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.employee_code}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-5 px-6" data-api-unique-id='productionordereditview-r4424cea3f10a7e49-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                              <div className="flex flex-col gap-0.5" data-api-unique-id='productionordereditview-rab027752a9e1408c-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <span className="text-[10px] text-foreground uppercase tracking-wider font-bold" data-api-unique-id='productionordereditview-r534b0152c86940d8-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.department}</span>
                                <span className="text-[10px] text-muted-foreground italic font-medium" data-api-unique-id='productionordereditview-rb90688a579590918-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>{e.position}</span>
                              </div>
                            </TableCell>
                            <TableCell className="py-5 px-6 text-right" data-api-unique-id='productionordereditview-r6b9cedcf9b0c6bcf-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full" onClick={() => handlers.handleRemoveEmployee(e.employee_id)} disabled={state.isLocked} data-api-unique-id='productionordereditview-r5b6669e415bb6652-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1'>
                                <Trash2 className="w-4 h-4" data-api-unique-id='productionordereditview-r589b57076d298fb9-s2018020566' data-api-unique-page-name='src/backend/components/ProductionOrderEditView' data-api-in-loop='1' />
                              </Button>
                            </TableCell>
                          </TableRow>)}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </section>
          </div>

        </div>
      </main>
    </div>;
};
export default ProductionOrderEditView;