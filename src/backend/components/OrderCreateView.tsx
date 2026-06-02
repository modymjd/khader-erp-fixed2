'use client';

import React from 'react';
import { Save, Send, X, Plus, Trash2, ChevronRight, CreditCard, Receipt, Package, Info, CalendarDays, FileText, AlertCircle } from 'lucide-react';
import type { PaymentMethod } from '@/backend/actions/OrderCreate';
import type { OrderCreateState, OrderCreateHandlers } from '@/backend/hooks/useOrderCreate';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
interface Props {
  state: OrderCreateState;
  handlers: OrderCreateHandlers;
}

/**
 * Industrial ERP - Order Creation System
 * Refined for high-density white-and-blue minimalist aesthetics.
 */
export const OrderCreateView = ({
  state,
  handlers
}: Props) => {
  if (state.isInitializing) {
    return <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-4" data-api-unique-id='ordercreateview-r3322ae4b08744880-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
        <div className="flex items-center gap-2 animate-pulse" data-api-unique-id='ordercreateview-r0e3767fa2f0a07a4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
          <Info className="h-6 w-6 text-primary" data-api-unique-id='ordercreateview-r484e1212e698148f-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
          <span className="text-sm font-header font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='ordercreateview-r9a02663ec28836ea-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            Initializing Order Management Systems
          </span>
        </div>
      </div>;
  }
  return <main className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='ordercreateview-r0ebcaaa4dd5acca6-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
      {/* 🟢 Sticky Header: Global Controls */}
      <section className="sticky top-0 z-50 w-full border-b bg-card/90 backdrop-blur-md" data-controller-name="Global Navigation & Actions" data-api-unique-id='ordercreateview-r94db89d78e8831b4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
        <div className="container mx-auto px-8 h-16 flex items-center justify-between" data-api-unique-id='ordercreateview-r8c94402ad8cfa88f-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
          <div className="flex flex-col" data-api-unique-id='ordercreateview-rf07df2ff7d1c4bf5-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            {/* Breadcrumbs - Visual Only */}
            <nav className="flex items-center text-[10px] uppercase font-bold tracking-wider text-muted-foreground/60 mb-1" data-api-unique-id='ordercreateview-ra13050c32a3c0a1e-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <span data-api-unique-id='ordercreateview-r129015ee24cc9093-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Inventory Control</span>
              <ChevronRight className="h-3 w-3 mx-1" data-api-unique-id='ordercreateview-r56082bbce8f347f9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
              <span data-api-unique-id='ordercreateview-r5a1cf6804ee0ae1c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Sales Orders</span>
              <ChevronRight className="h-3 w-3 mx-1" data-api-unique-id='ordercreateview-ra36f429ee1b34276-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
              <span className="text-primary/70" data-api-unique-id='ordercreateview-reca0ed4ea49d8f7b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Terminal Create</span>
            </nav>
            <div className="flex items-center gap-3" data-api-unique-id='ordercreateview-r490fdba34caefb7c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <h1 className="text-xl font-header font-bold tracking-tight text-slate-900" data-api-unique-id='ordercreateview-r8854fb138e6c16d1-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                New Sales Order
              </h1>
              <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200 text-[10px] font-bold px-2 py-0 h-5" data-api-unique-id='ordercreateview-r19d532647db872a9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                DRAFT PHASE
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2" data-api-unique-id='ordercreateview-rfc878e5f4dfcc3bb-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            <Button variant="outline" size="sm" onClick={handlers.handleCancel} disabled={state.isSaving} className="h-9 px-4 border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all font-semibold" data-api-unique-id='ordercreateview-r727bece59395d0b9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <X className="mr-2 h-4 w-4" data-api-unique-id='ordercreateview-ree1503afd7c0462e-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' /> Cancel
            </Button>
            <Button variant="outline" size="sm" onClick={() => handlers.handleSave(false)} disabled={state.isSaving} className="h-9 px-4 border-blue-200 bg-blue-50/50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition-all font-semibold" data-api-unique-id='ordercreateview-r9f0fa54d58023b54-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <Save className="mr-2 h-4 w-4" data-api-unique-id='ordercreateview-rb6567a8bbd42fa47-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' /> Save Draft
            </Button>
            <Button variant="default" size="sm" onClick={() => handlers.handleSave(true)} disabled={state.isSaving} className="h-9 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm font-bold uppercase tracking-wider text-[11px]" data-api-unique-id='ordercreateview-rd0889aa86867f0e2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <Send className="mr-2 h-4 w-4" data-api-unique-id='ordercreateview-rf24076dc0dc2a74d-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' /> Finalize Order
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-6" data-api-unique-id='ordercreateview-re5b2f7e3721df625-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
        {/* 1️⃣ Order Metadata & Customer Information */}
        <section data-controller-name="Customer and Schedule Header" data-api-unique-id='ordercreateview-racb4299ee554ca8b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
          <Card className="border-slate-200 shadow-sm overflow-hidden bg-white" data-api-unique-id='ordercreateview-r6ac65a1ff00a9074-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            <CardHeader className="border-b bg-slate-50/50 py-3 px-6" data-api-unique-id='ordercreateview-rf986d9c462ccb3f7-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <CardTitle className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2" data-api-unique-id='ordercreateview-r6d88795e28893f97-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <Receipt className="h-3.5 w-3.5 text-blue-500" data-api-unique-id='ordercreateview-r3a6213e049a3a057-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                Customer & Logistics Specification
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" data-api-unique-id='ordercreateview-r7823f8ab526dc77b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id='ordercreateview-rebc3df257a973604-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <div className="space-y-1.5" data-api-unique-id='ordercreateview-r24eda32063253f14-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-r62f21d730de2c9b5-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Target Entity</Label>
                  <Select value={state.customerId} onValueChange={handlers.setCustomerId} data-api-unique-id='ordercreateview-rfedaaa607191bbca-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <SelectTrigger className="h-10 bg-slate-50/30 border-slate-200 focus:ring-primary/20" data-api-unique-id='ordercreateview-r0e367dc84634c907-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                      <SelectValue placeholder="Identify entity..." data-api-unique-id='ordercreateview-re606983676e3dd42-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-slate-200" data-api-unique-id='ordercreateview-r91323c31ea59dad5-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                      {state.customerOptions.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} className="rounded-sm" data-api-unique-id='ordercreateview-rbb2fdd7ea80ea89c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                          <span className="font-semibold text-slate-700" data-api-unique-id='ordercreateview-r2f7471d8ef218c75-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>{c.customer_name}</span>
                          <span className="ml-2 text-[10px] text-slate-400" data-api-unique-id='ordercreateview-r48b6bf25f592eec7-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>#{c.customer_code}</span>
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5" data-api-unique-id='ordercreateview-r8810719e79561d6f-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-r55fdd4fded2c1130-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Order Initiation</Label>
                  <div className="relative" data-api-unique-id='ordercreateview-rb6fd827696c3d898-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <Input type="date" className="h-10 px-3 bg-slate-50/30 border-slate-200 focus:ring-primary/20 block w-full" value={state.orderDate} onChange={e => handlers.setOrderDate(e.target.value)} data-api-unique-id='ordercreateview-rf22a15df9c34bdaf-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                  </div>
                </div>

                <div className="space-y-1.5" data-api-unique-id='ordercreateview-re0769008adcbf284-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-ra5e92f04eaedd38a-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Delivery Deadline</Label>
                  <Input type="date" className="h-10 px-3 bg-slate-50/30 border-slate-200 focus:ring-primary/20" value={state.deliveryDate} onChange={e => handlers.setDeliveryDate(e.target.value)} data-api-unique-id='ordercreateview-rdd13260e04243205-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                </div>
              </div>

              <div className="mt-6 space-y-1.5" data-api-unique-id='ordercreateview-r206ae353f0090547-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-r7b0a13dc2269a040-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Technical Instructions / Dispatch Notes</Label>
                <Textarea className="min-h-[70px] px-4 py-3 bg-slate-50/30 border-slate-200 focus:ring-primary/20 resize-none text-sm placeholder:text-slate-300" value={state.notes} onChange={e => handlers.setNotes(e.target.value)} placeholder="Record special handling, site access, or shipping parameters..." data-api-unique-id='ordercreateview-rffbe4840dba08bc2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2️⃣ Product Line Items Table */}
        <section data-controller-name="Product Line Items" data-api-unique-id='ordercreateview-r3a55fa5b57e953ec-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
          <Card className="border-slate-200 shadow-sm bg-white overflow-hidden" data-api-unique-id='ordercreateview-rf40bc42c209d8bd4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            <CardHeader className="border-b bg-slate-50/50 py-3 px-6 flex flex-row items-center justify-between" data-api-unique-id='ordercreateview-r7768f05828cfb910-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <CardTitle className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2" data-api-unique-id='ordercreateview-r929e0707b675ed0b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <Package className="h-3.5 w-3.5 text-blue-500" data-api-unique-id='ordercreateview-r2c56da833efbebbb-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                Line Item Matrix
              </CardTitle>
              <Button variant="outline" size="sm" onClick={handlers.handleAddItem} className="h-8 px-3 text-[10px] font-bold uppercase bg-white border-slate-200 hover:bg-slate-50 text-blue-600 border-blue-100" data-api-unique-id='ordercreateview-ra6c337aced34b361-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <Plus className="mr-1.5 h-3 w-3" data-api-unique-id='ordercreateview-rcfe5ac31866ea202-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' /> Add Product Entry
              </Button>
            </CardHeader>
            <div className="overflow-x-auto" data-api-unique-id='ordercreateview-r058a67aafb3192af-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <Table data-api-unique-id='ordercreateview-r8187973d690148d5-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <TableHeader className="bg-slate-50/30" data-api-unique-id='ordercreateview-re69aeca640a8d53c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <TableRow className="border-b border-slate-200" data-api-unique-id='ordercreateview-r751e6693e7ffaddb-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 px-6" data-api-unique-id='ordercreateview-r7c5614e404458a95-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>SKU / Product Classification</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 w-[120px]" data-api-unique-id='ordercreateview-rdf1e6efd5764d24e-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Units</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 w-[140px]" data-api-unique-id='ordercreateview-r71c0c614d3dc9ae0-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Unit Cost</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 w-[120px]" data-api-unique-id='ordercreateview-rcb2206da329f7370-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Discount</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 w-[120px]" data-api-unique-id='ordercreateview-rb997ac24d3ec5835-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Tax Val</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 text-right w-[150px]" data-api-unique-id='ordercreateview-r06004a631b8ad173-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Net Total</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase text-slate-400 h-10 text-center w-[60px]" data-api-unique-id='ordercreateview-r0ae3582bf8fc6d54-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='ordercreateview-r67706dcf1e22fde4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  {state.items.length === 0 ? <TableRow data-api-unique-id='ordercreateview-r1fd29628ed4f7399-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                      <TableCell colSpan={7} className="h-32 text-center text-slate-400 italic font-body" data-api-unique-id='ordercreateview-r2475f96bee3222db-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                        No product entries detected. Add a row to begin order configuration.
                      </TableCell>
                    </TableRow> : state.items.map((item, index) => {
                  const lineTotal = item.quantity * item.unit_price - item.discount_amount + item.tax_amount;
                  return <TableRow key={item.local_id} className="border-b border-slate-100 hover:bg-blue-50/20 transition-colors" data-api-unique-id='ordercreateview-reb05a42a783f476d-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                          <TableCell className="px-6 py-2" data-api-unique-id='ordercreateview-r44dd3b526bd0b3df-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Select value={item.product_id} onValueChange={val => handlers.handleItemChange(item.local_id, 'product_id', val)} data-api-unique-id='ordercreateview-r16781c1c9e54e626-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                              <SelectTrigger className="h-9 bg-transparent border-slate-200 focus:ring-primary/20 font-medium" data-api-unique-id='ordercreateview-rcf58c364f57c7379-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                                <SelectValue placeholder="SKU Search..." data-api-unique-id='ordercreateview-rba634ad21ef2454b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                              </SelectTrigger>
                              <SelectContent className="rounded-md border-slate-200" data-api-unique-id='ordercreateview-r3d2165369e2fa8fe-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                                {state.productOptions.map((p, index1) => <SelectItem key={p.product_id} value={p.product_id} className="rounded-sm" data-api-unique-id='ordercreateview-r610fc42c3772c377-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                                    <div className="flex items-center justify-between w-[240px]" data-api-unique-id='ordercreateview-reaac89a48288a4c7-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                                      <span className="font-bold text-slate-700" data-api-unique-id='ordercreateview-r1e3aac7667a06cd2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>{p.product_name}</span>
                                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono" data-api-unique-id='ordercreateview-r0e479a0c9c4233cc-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                                        STK: {p.available_quantity}
                                      </span>
                                    </div>
                                  </SelectItem>)}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell data-api-unique-id='ordercreateview-r887522ff2c315276-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Input type="number" className="h-9 px-3 bg-transparent border-slate-200 focus:ring-primary/20 text-right font-mono text-sm" value={item.quantity} onChange={e => handlers.handleItemChange(item.local_id, 'quantity', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-re4e284ef44f6b418-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell data-api-unique-id='ordercreateview-re321dfc02b3982eb-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Input type="number" className="h-9 px-3 bg-transparent border-slate-200 focus:ring-primary/20 text-right font-mono text-sm" value={item.unit_price} onChange={e => handlers.handleItemChange(item.local_id, 'unit_price', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-rff4c81efa82a85b3-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell data-api-unique-id='ordercreateview-r6c9578532829ad42-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Input type="number" className="h-9 px-3 bg-transparent border-slate-200 focus:ring-primary/20 text-right font-mono text-sm" value={item.discount_amount} onChange={e => handlers.handleItemChange(item.local_id, 'discount_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-r5cae51267799c5c2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell data-api-unique-id='ordercreateview-r861746ed3d604d8d-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Input type="number" className="h-9 px-3 bg-transparent border-slate-200 focus:ring-primary/20 text-right font-mono text-sm" value={item.tax_amount} onChange={e => handlers.handleItemChange(item.local_id, 'tax_amount', parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-r87a72e449d08c107-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                          </TableCell>
                          <TableCell className="text-right px-4 font-bold text-slate-700 font-mono" data-api-unique-id='ordercreateview-r70b0b7e0cc56ffe2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            {lineTotal.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                          </TableCell>
                          <TableCell className="text-center px-2" data-api-unique-id='ordercreateview-redfd0a7f317fd39a-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-red-500 hover:bg-red-50" onClick={() => handlers.handleRemoveItem(item.local_id)} data-api-unique-id='ordercreateview-r6c29e5b6436b212c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                              <Trash2 className="h-3.5 w-3.5" data-api-unique-id='ordercreateview-r3a86da5d03515dd9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1' />
                            </Button>
                          </TableCell>
                        </TableRow>;
                })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* 3️⃣ Payment Gateway & Financial Reconciliation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-controller-name="Financial Consolidation" data-api-unique-id='ordercreateview-r8008c495dc6c14c4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
          <Card className="lg:col-span-2 border-slate-200 shadow-sm bg-white h-fit" data-api-unique-id='ordercreateview-r9ca7217cb9015a57-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            <CardHeader className="border-b bg-slate-50/50 py-3 px-6 flex flex-row items-center justify-between" data-api-unique-id='ordercreateview-r716ebe24131f8fdc-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <CardTitle className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2" data-api-unique-id='ordercreateview-rdb90cf70e5b7f783-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <CreditCard className="h-3.5 w-3.5 text-blue-500" data-api-unique-id='ordercreateview-r734323e6e9a3842e-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                Payment Processing Interface
              </CardTitle>
              <div className="flex items-center space-x-3" data-api-unique-id='ordercreateview-r9d71da43ff48dc7c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <Label htmlFor="record-payment" className="text-[10px] font-bold uppercase text-slate-400 cursor-pointer" data-api-unique-id='ordercreateview-r5d83ee1cc8fb4aea-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Reconcile Now</Label>
                <Switch id="record-payment" checked={state.recordPayment} onCheckedChange={handlers.setRecordPayment} className="data-[state=checked]:bg-blue-600" data-api-unique-id='ordercreateview-r5819a83de73be009-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
              </div>
            </CardHeader>
            <CardContent className={`p-6 space-y-6 transition-all duration-500 ${state.recordPayment ? 'opacity-100 scale-100' : 'opacity-40 grayscale pointer-events-none'}`} data-api-unique-id='ordercreateview-r8e7c0b93d515073c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='ordercreateview-r736143eb0f7d7ee9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <div className="space-y-1.5" data-api-unique-id='ordercreateview-r89d3e43855ec2666-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-r8d032c56573fde39-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Captured Amount</Label>
                  <Input type="number" className="h-10 px-3 bg-slate-50/30 border-slate-200 focus:ring-primary/20 font-mono" value={state.paidAmount} onChange={e => handlers.setPaidAmount(parseFloat(e.target.value) || 0)} data-api-unique-id='ordercreateview-rf13320a9f2017b07-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                </div>
                <div className="space-y-1.5" data-api-unique-id='ordercreateview-r0d8eb5aa808044d9-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-r384b2c3fedade774-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Settlement Protocol</Label>
                  <Select value={state.paymentMethod} onValueChange={(val: PaymentMethod) => handlers.setPaymentMethod(val)} data-api-unique-id='ordercreateview-r1ddd34cef499f307-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <SelectTrigger className="h-10 bg-slate-50/30 border-slate-200 focus:ring-primary/20 font-semibold" data-api-unique-id='ordercreateview-r4be17dcd443c0222-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                      <SelectValue placeholder="Protocol Selection..." data-api-unique-id='ordercreateview-rfca15f33aaef35e6-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-slate-200" data-api-unique-id='ordercreateview-r5a95269bd9a70e04-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                      {(Object.keys(state.paymentMethodLabels) as PaymentMethod[]).map((method, index) => <SelectItem key={method} value={method} className="rounded-sm font-medium" data-api-unique-id='ordercreateview-r9872e7226ed54dd1-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' data-api-in-loop='1'>
                          {state.paymentMethodLabels[method]}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2 space-y-1.5" data-api-unique-id='ordercreateview-r713189d8fd65049d-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Label className="text-[11px] font-bold uppercase text-slate-400" data-api-unique-id='ordercreateview-ree321dfac2ed879a-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Transaction Reference / Audit Trail ID</Label>
                  <Input type="text" className="h-10 px-4 bg-slate-50/30 border-slate-200 focus:ring-primary/20 placeholder:text-slate-300" placeholder="Document reference, swift code, or internal ledger ID..." value={state.reference} onChange={e => handlers.setReference(e.target.value)} data-api-unique-id='ordercreateview-r15c914aada0e4fbc-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Totals Summary */}
          <Card className="border-slate-200 shadow-sm bg-white overflow-hidden h-fit sticky top-24" data-api-unique-id='ordercreateview-rc0642f70b852efc4-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
            <CardHeader className="border-b bg-blue-600 py-3 px-6" data-api-unique-id='ordercreateview-r7d61eb5879962b67-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <CardTitle className="text-[11px] font-bold uppercase tracking-[0.1em] text-white flex items-center gap-2" data-api-unique-id='ordercreateview-r3f6d45753a798432-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <FileText className="h-3.5 w-3.5 text-blue-100" data-api-unique-id='ordercreateview-r1f5216d63a1eeaf1-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                Financial Audit Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-5" data-api-unique-id='ordercreateview-r5b12256eee790480-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
              <div className="space-y-3" data-api-unique-id='ordercreateview-rfa5fb64dac7b3343-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <div className="flex justify-between text-sm items-center" data-api-unique-id='ordercreateview-r4486a80e4dae842e-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <span className="text-slate-400 font-medium" data-api-unique-id='ordercreateview-r806613d2b06298ee-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Gross Subtotal</span>
                  <span className="font-mono text-slate-600 font-bold" data-api-unique-id='ordercreateview-r89da8f95056cca23-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>{state.totals.subtotal.toLocaleString('en-US', {
                    minimumFractionDigits: 2
                  })}</span>
                </div>
                <div className="flex justify-between text-sm items-center" data-api-unique-id='ordercreateview-rc1de36db4d7d3f81-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <span className="text-slate-400 font-medium" data-api-unique-id='ordercreateview-rc6ce2c2288801990-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Aggregated Discounts</span>
                  <span className="font-mono text-red-500 font-bold" data-api-unique-id='ordercreateview-r5ff8ebc6d2aad123-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>-{state.totals.discount.toLocaleString('en-US', {
                    minimumFractionDigits: 2
                  })}</span>
                </div>
                <div className="flex justify-between text-sm items-center" data-api-unique-id='ordercreateview-rd4aae781dc8611a2-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <span className="text-slate-400 font-medium" data-api-unique-id='ordercreateview-rae04c4ffb107416b-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Tax Liability (15%)</span>
                  <span className="font-mono text-slate-600 font-bold" data-api-unique-id='ordercreateview-rdc63f52d5a618438-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>{state.totals.tax.toLocaleString('en-US', {
                    minimumFractionDigits: 2
                  })}</span>
                </div>
              </div>

              <Separator className="bg-slate-100" data-api-unique-id='ordercreateview-rcd0e0c61fe1907fd-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />

              <div className="space-y-5" data-api-unique-id='ordercreateview-r1b81348302e56357-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                <div className="flex flex-col gap-1" data-api-unique-id='ordercreateview-rfd96a644bb28d8cd-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600" data-api-unique-id='ordercreateview-rf40e9be191aa2d33-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Net Payable Amount</span>
                  <div className="text-3xl font-header font-extrabold text-slate-900 tracking-tighter" data-api-unique-id='ordercreateview-re449d931e7e7774c-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <span className="text-base font-normal text-slate-400 mr-1" data-api-unique-id='ordercreateview-rdfc1ba58bdf9acb0-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>$</span>
                    {state.totals.grandTotal.toLocaleString('en-US', {
                    minimumFractionDigits: 2
                  })}
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 border border-slate-100 p-4 space-y-2" data-api-unique-id='ordercreateview-rbfb0aeca60948985-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <div className="flex justify-between text-[10px] font-bold uppercase" data-api-unique-id='ordercreateview-r319f170d9b25fad7-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <span className="text-slate-400" data-api-unique-id='ordercreateview-r2b993fabcf9cc8ca-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Total Credits</span>
                    <span className="text-emerald-600" data-api-unique-id='ordercreateview-rb9af43d64f24fede-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>{state.paidAmount.toLocaleString('en-US', {
                      minimumFractionDigits: 2
                    })}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase" data-api-unique-id='ordercreateview-rda26cc3a485e7631-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                    <span className="text-slate-400" data-api-unique-id='ordercreateview-r8653ffe21b122ff1-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Outstanding Balance</span>
                    <span className="text-slate-900" data-api-unique-id='ordercreateview-r3c379d498772e656-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>{state.totals.remainingBalance.toLocaleString('en-US', {
                      minimumFractionDigits: 2
                    })}</span>
                  </div>
                </div>

                <Button className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] font-bold uppercase tracking-widest shadow-blue-200/50 shadow-lg" onClick={() => handlers.handleSave(true)} disabled={state.isSaving} data-api-unique-id='ordercreateview-r8b818d73dda49998-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <Send className="mr-2 h-4 w-4" data-api-unique-id='ordercreateview-r40425313cb1625c6-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' /> Commit to Ledger
                </Button>
                
                <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400 uppercase font-bold" data-api-unique-id='ordercreateview-r0107fad5b96375d7-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>
                  <AlertCircle className="h-3 w-3" data-api-unique-id='ordercreateview-r5c78fd5f6335d64a-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView' />
                  <span data-api-unique-id='ordercreateview-r0b08aab212d8eb6f-s3279594466' data-api-unique-page-name='src/backend/components/OrderCreateView'>Validation check pending submit</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>;
};