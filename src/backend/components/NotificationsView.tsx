'use client';

import React from 'react';
import type { NotificationType, NotificationReadStatus } from '@/backend/actions/Notifications';
import type { NotificationsState, NotificationsHandlers } from '@/backend/hooks/useNotifications';
import { Bell, CheckCheck, RefreshCw, Search, Calendar, AlertTriangle, CreditCard, Users, ShieldAlert, Info, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Eye, CheckCircle2, Circle, Inbox } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// ===== Configuration & Constants =====

const TYPE_CONFIG: Record<NotificationType, {
  label: string;
  icon: React.ElementType;
  textColor: string;
  bgColor: string;
  borderColor: string;
}> = {
  LOW_STOCK: {
    label: 'Low Stock',
    icon: AlertTriangle,
    textColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  PAYMENT_DUE: {
    label: 'Payment Due',
    icon: CreditCard,
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  ATTENDANCE_EXCEPTION: {
    label: 'Attendance',
    icon: Users,
    textColor: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200'
  },
  SECURITY_ALERT: {
    label: 'Security',
    icon: ShieldAlert,
    textColor: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  },
  GENERAL: {
    label: 'General',
    icon: Info,
    textColor: 'text-slate-600',
    bgColor: 'bg-slate-100',
    borderColor: 'border-slate-200'
  }
};
interface Props {
  state: NotificationsState;
  handlers: NotificationsHandlers;
}
export const NotificationsView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-slate-50/50 font-body text-foreground selection:bg-primary/10" data-api-unique-id='notificationsview-rfabe10e40838ff43-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
      
      {/* --- Section: Dashboard Header --- */}
      <section className="w-full bg-white border-b border-slate-200/80" data-controller-name="Notification Overview" data-api-unique-id='notificationsview-r97600fe781bce2aa-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='notificationsview-rd617166dd991da4f-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='notificationsview-rd96476704e82c5b4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
            <div className="flex items-center gap-5" data-api-unique-id='notificationsview-rd0556b8f87bbef5c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <div className="relative" data-api-unique-id='notificationsview-r2ba5042d605e1a90-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <div className="flex items-center justify-center size-14 rounded-xl bg-primary text-primary-foreground shadow-sm" data-api-unique-id='notificationsview-rdef6329e6eabcbb1-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <Bell className="size-6" data-api-unique-id='notificationsview-rdf7699fc0f333e58-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </div>
                {state.totalUnread > 0 && <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground ring-2 ring-white" data-api-unique-id='notificationsview-ra3a8fcdbd597b3b1-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                    {state.totalUnread > 99 ? '99+' : state.totalUnread}
                  </span>}
              </div>
              <div className="space-y-0.5" data-api-unique-id='notificationsview-r779e580fbfdd1777-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight" data-api-unique-id='notificationsview-reff4e970d9133459-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Notification Center</h1>
                <p className="text-sm text-muted-foreground font-medium flex items-center gap-2" data-api-unique-id='notificationsview-r9ef18006d1d9a634-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  System activities and industrial status alerts
                  <span className="size-1 rounded-full bg-slate-300" data-api-unique-id='notificationsview-r16da56359bd7bd45-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                  <span className="text-primary" data-api-unique-id='notificationsview-r0eda968beb034fc2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>{state.total} Total Records</span>
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3" data-api-unique-id='notificationsview-rd7727de2c6296d7d-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <Button variant="outline" size="sm" className="h-10 px-4 bg-white hover:bg-slate-50 border-slate-200 font-semibold" onClick={handlers.fetchList} data-api-unique-id='notificationsview-r060a6c3f6677121b-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <RefreshCw className={`size-4 mr-2 ${state.loading ? 'animate-spin' : ''}`} data-api-unique-id='notificationsview-rc19af5eea909b60a-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                Sync Data
              </Button>
              <Button variant="default" size="sm" className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-sm" onClick={handlers.handleMarkAllRead} disabled={state.totalUnread === 0 || state.loading} data-api-unique-id='notificationsview-rde21b605e9d24d47-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <CheckCheck className="size-4 mr-2" data-api-unique-id='notificationsview-ra3cdf502794456a2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                Mark All Read
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section: Filtration Rig --- */}
      <section className="w-full bg-white/60 backdrop-blur-sm border-b border-slate-200/60 sticky top-0 z-10" data-controller-name="Notification Filters" data-api-unique-id='notificationsview-r29e342e05b653105-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='notificationsview-r20f8cb607a0a92b4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
          <div className="flex flex-wrap items-center gap-4" data-api-unique-id='notificationsview-r0e719062b6ef574c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
            
            {/* Type Tabs */}
            <Tabs value={state.filters.typeFilter} onValueChange={val => handlers.handleFormFieldChange('typeFilter', val as NotificationType | 'ALL')} className="flex-shrink-0" data-api-unique-id='notificationsview-rb3d404f9ae0c5826-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <TabsList className="bg-slate-100 border border-slate-200 p-1 h-10" data-api-unique-id='notificationsview-rc4ea84c89600d384-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <TabsTrigger value="ALL" className="text-xs font-bold px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm" data-api-unique-id='notificationsview-r689de1d5b0811df4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>ALL</TabsTrigger>
                {Object.entries(TYPE_CONFIG).map(([key, cfg], index) => <TabsTrigger key={key} value={key} className="text-xs font-bold px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm" data-api-unique-id='notificationsview-r19f550acff18d5be-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                    {cfg.label.toUpperCase()}
                  </TabsTrigger>)}
              </TabsList>
            </Tabs>

            <Separator orientation="vertical" className="h-6 mx-2 hidden lg:block" data-api-unique-id='notificationsview-raa075fad913184ac-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />

            {/* Read Status Select */}
            <div className="w-[140px] flex-shrink-0" data-api-unique-id='notificationsview-r1f94961efaecc578-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <Select value={state.filters.readStatusFilter} onValueChange={val => handlers.handleFormFieldChange('readStatusFilter', val as NotificationReadStatus | 'ALL')} data-api-unique-id='notificationsview-r71e0b515a18f9fdb-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <SelectTrigger className="h-10 bg-white border-slate-200 focus:ring-primary/20" data-api-unique-id='notificationsview-r15d653ee79fae7ff-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <SelectValue placeholder="Status" data-api-unique-id='notificationsview-rdec07bff7a63bfa9-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </SelectTrigger>
                <SelectContent className="rounded-md" data-api-unique-id='notificationsview-rc1995a7064d76c38-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <SelectItem value="ALL" className="text-sm" data-api-unique-id='notificationsview-r098406365d29e422-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>All Status</SelectItem>
                  <SelectItem value="UNREAD" className="text-sm" data-api-unique-id='notificationsview-r3afde433a239f4b3-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Unread Only</SelectItem>
                  <SelectItem value="READ" className="text-sm" data-api-unique-id='notificationsview-r49920f1dd2df0b0c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Read Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range Group */}
            <div className="flex items-center bg-white border border-slate-200 rounded-md h-10 px-3 flex-shrink-0" data-api-unique-id='notificationsview-r7b8320b507421b25-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <Calendar className="size-4 text-slate-400 mr-2" data-api-unique-id='notificationsview-r3c75974241484807-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
              <Input type="date" value={state.filters.startDate} onChange={e => handlers.handleFormFieldChange('startDate', e.target.value)} className="border-none focus-visible:ring-0 p-1 h-full text-xs font-medium w-32 bg-transparent uppercase" data-api-unique-id='notificationsview-r2fd677a8d91b01a1-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
              <span className="text-slate-300 mx-1" data-api-unique-id='notificationsview-r45ca48052b518993-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>—</span>
              <Input type="date" value={state.filters.endDate} onChange={e => handlers.handleFormFieldChange('endDate', e.target.value)} className="border-none focus-visible:ring-0 p-1 h-full text-xs font-medium w-32 bg-transparent uppercase" data-api-unique-id='notificationsview-r39e3036a6519daf0-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
            </div>

            {/* Keyword Search */}
            <div className="flex-1 min-w-[240px] relative" data-api-unique-id='notificationsview-rcf6956ee5b118084-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" data-api-unique-id='notificationsview-r34ca6348002522ff-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <Search className="size-4 text-slate-400" data-api-unique-id='notificationsview-rfa42e7cb7e678855-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
              </div>
              <Input type="text" value={state.localKeyword} onChange={handlers.handleKeywordChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} placeholder="Search message content, titles, or IDs..." className="pl-10 h-10 bg-white border-slate-200 focus-visible:ring-primary/20 placeholder:text-slate-400 text-sm" data-api-unique-id='notificationsview-r8a4e30c531a3ec3a-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
            </div>
          </div>
        </div>
      </section>

      {/* --- Section: Primary Data Matrix --- */}
      <section className="w-full" data-controller-name="Notification Data Table" data-api-unique-id='notificationsview-re8c8845dfc37257e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='notificationsview-r958700f09cf621f8-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
          <Card className="border-slate-200 shadow-sm overflow-hidden bg-white" data-api-unique-id='notificationsview-r0782e41dc308a436-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
            <div className="overflow-x-auto" data-api-unique-id='notificationsview-r01dede0337c5db62-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <Table data-api-unique-id='notificationsview-reaec45cd4e8dae37-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <TableHeader className="bg-slate-50/50" data-api-unique-id='notificationsview-r9c362f7daf7ce4be-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <TableRow className="border-b border-slate-200 hover:bg-transparent" data-api-unique-id='notificationsview-rc3158d4e31f4ad2e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                    <TableHead className="w-[180px] h-12 text-[11px] font-bold uppercase tracking-wider text-slate-500 py-0 pl-6" data-api-unique-id='notificationsview-r9bc098674028301e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Category</TableHead>
                    <TableHead className="h-12 text-[11px] font-bold uppercase tracking-wider text-slate-500 py-0" data-api-unique-id='notificationsview-rf30d1b87fbc85914-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Message & Context</TableHead>
                    <TableHead className="w-[200px] h-12 text-[11px] font-bold uppercase tracking-wider text-slate-500 py-0 text-center" data-api-unique-id='notificationsview-r89e167766204d324-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Reference Object</TableHead>
                    <TableHead className="w-[180px] h-12 text-[11px] font-bold uppercase tracking-wider text-slate-500 py-0" data-api-unique-id='notificationsview-r896ec37070727d0b-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Incident Time</TableHead>
                    <TableHead className="w-[180px] h-12 text-[11px] font-bold uppercase tracking-wider text-slate-500 py-0 pr-6 text-right" data-api-unique-id='notificationsview-r46b5bb19f9b28cd0-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='notificationsview-redc36e73630ed8ac-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  {state.loading ? <TableRow data-api-unique-id='notificationsview-rb5ca7c2c2257e0ec-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                      <TableCell colSpan={5} className="h-96" data-api-unique-id='notificationsview-r785410ffa158927d-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                        <div className="flex flex-col items-center justify-center gap-4 text-slate-400" data-api-unique-id='notificationsview-ra94ed56df7657fe8-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                          <RefreshCw className="size-10 animate-spin text-primary/40" data-api-unique-id='notificationsview-r9efe03841d4f7437-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                          <p className="text-sm font-medium animate-pulse" data-api-unique-id='notificationsview-re1093ecf80c9177e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Retrieving system notifications...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id='notificationsview-rbb19bf9490563c57-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                      <TableCell colSpan={5} className="h-96" data-api-unique-id='notificationsview-r65bd5a024d280dae-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                        <div className="flex flex-col items-center justify-center gap-6 max-w-sm mx-auto text-center" data-api-unique-id='notificationsview-ra3aca25ef6936b01-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                          <div className="size-20 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100" data-api-unique-id='notificationsview-r95a78bca78cd2e9c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                            <Inbox className="size-10 text-slate-300" data-api-unique-id='notificationsview-r681568bc192d2b9c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                          </div>
                          <div className="space-y-1.5" data-api-unique-id='notificationsview-rfce8f2178a3229db-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                            <h3 className="text-lg font-bold text-slate-900" data-api-unique-id='notificationsview-r6b12927fe987b443-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>No active alerts</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed" data-api-unique-id='notificationsview-r26951555a7d16a28-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                              There are no notifications matching your current filter criteria in the system ledger.
                            </p>
                          </div>
                          <Button variant="outline" onClick={handlers.handleClearFilters} className="border-slate-200 hover:bg-slate-50" data-api-unique-id='notificationsview-r74b61ed46ace2d2c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                            Clear Active Filters
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => {
                  const cfg = TYPE_CONFIG[item.notification_type];
                  const isUnread = item.read_status === 'UNREAD';
                  const Icon = cfg.icon;
                  return <TableRow key={item.notification_id} className={`group border-b border-slate-100 transition-colors ${isUnread ? 'bg-primary/[0.01]' : 'opacity-80'}`} data-api-unique-id='notificationsview-r236fc3bc2f5233cd-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                          <TableCell className="py-4 pl-6 align-top" data-api-unique-id='notificationsview-rfc0e85693e753e08-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                            <div className="flex items-center gap-3" data-api-unique-id='notificationsview-r404e1f59801c44b4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                              <div className={`p-2 rounded-lg border ${cfg.borderColor} ${cfg.bgColor} ${cfg.textColor}`} data-api-unique-id='notificationsview-r952e1aa4518ebb27-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                <Icon className="size-4" data-api-unique-id='notificationsview-r7b7d184e5369a1a2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1' />
                              </div>
                              <span className={`text-[11px] font-bold uppercase tracking-tight ${isUnread ? 'text-slate-900' : 'text-slate-500'}`} data-api-unique-id='notificationsview-rad27fa92cb4e42ef-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                {cfg.label}
                              </span>
                            </div>
                          </TableCell>
                          
                          <TableCell className="py-4 align-top" data-api-unique-id='notificationsview-r5ec057592ac1b05a-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                            <div className="space-y-1 pr-8" data-api-unique-id='notificationsview-rec467039433c2c3a-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                              <div className="flex items-center gap-2" data-api-unique-id='notificationsview-r53ded2f16a8dcebf-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                <h4 className={`text-sm font-bold line-clamp-1 ${isUnread ? 'text-slate-900' : 'text-slate-600'}`} data-api-unique-id='notificationsview-rdd6912b1bc33faa2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                  {item.notification_title}
                                </h4>
                                {isUnread && <Badge className="h-4 px-1.5 bg-primary text-[9px] font-bold uppercase text-primary-foreground pointer-events-none" data-api-unique-id='notificationsview-rf939e93efeb79fc2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>New</Badge>}
                              </div>
                              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed max-w-2xl font-medium" data-api-unique-id='notificationsview-r644afdf81c53552c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                {item.notification_message}
                              </p>
                            </div>
                          </TableCell>

                          <TableCell className="py-4 align-top text-center" data-api-unique-id='notificationsview-r262676465f0a2025-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                            {item.related_type ? <div className="inline-flex flex-col items-center gap-1.5" data-api-unique-id='notificationsview-raca6f7737be97591-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                <Badge variant="secondary" className="bg-slate-100 text-[10px] font-bold text-slate-600 border-none px-2 rounded-sm uppercase tracking-tighter" data-api-unique-id='notificationsview-rb4c094a7ff796a0b-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                  {item.related_type}
                                </Badge>
                                <span className="text-[11px] font-mono text-slate-400 font-bold" data-api-unique-id='notificationsview-rc63f7c06cde530d6-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>#{item.related_id}</span>
                              </div> : <span className="text-xs text-slate-300 italic" data-api-unique-id='notificationsview-r7f3c0eb590b5f8fd-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>No Ref</span>}
                          </TableCell>

                          <TableCell className="py-4 align-top" data-api-unique-id='notificationsview-r52deade7c6da86bf-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                            <div className="flex flex-col gap-0.5" data-api-unique-id='notificationsview-r836aca12b6bc0e02-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                              <span className="text-xs font-bold text-slate-700" data-api-unique-id='notificationsview-r0ea5641d95ff9f9b-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                {new Date(item.created_at).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 tracking-tight" data-api-unique-id='notificationsview-r3d7133561100045e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                {new Date(item.created_at).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                              </span>
                            </div>
                          </TableCell>

                          <TableCell className="py-4 pr-6 text-right align-top" data-api-unique-id='notificationsview-r24461fdb4404d007-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                            <div className="flex items-center justify-end gap-1.5" data-api-unique-id='notificationsview-r0c361c81e8360199-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className={`size-8 hover:bg-slate-100 ${isUnread ? 'text-primary' : 'text-slate-400'}`} onClick={() => handlers.handleToggleRead(item.notification_id, item.read_status)} title={isUnread ? "Mark as Read" : "Mark as Unread"} data-api-unique-id='notificationsview-r725bb7a785d778f4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                {isUnread ? <CheckCircle2 className="size-4" data-api-unique-id='notificationsview-r98beb8f8aa4e76a4-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1' /> : <Circle className="size-4" data-api-unique-id='notificationsview-rd0cb1ec3bde30d4d-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1' />}
                              </Button>
                              <Button variant="secondary" size="sm" disabled={!item.related_type} onClick={() => handlers.handleViewRecord(item)} className="h-8 px-3 text-[11px] font-bold bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-sm" data-api-unique-id='notificationsview-re1eecae0310396f3-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1'>
                                <Eye className="size-3.5 mr-1.5 text-slate-400" data-api-unique-id='notificationsview-rb54aa90ad546b07e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' data-api-in-loop='1' />
                                VIEW
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>;
                })}
                </TableBody>
              </Table>
            </div>

            {/* --- Table Footer: Pagination --- */}
            <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='notificationsview-r7e76b8ff9b7c12c5-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
              <div className="flex items-center gap-8" data-api-unique-id='notificationsview-re027a16cf2ea8520-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider" data-api-unique-id='notificationsview-r119e9367530bb4b0-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  DISPLAYING <span className="text-slate-900" data-api-unique-id='notificationsview-r49c43e443a729f45-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>{state.list.length}</span> OF <span className="text-slate-900" data-api-unique-id='notificationsview-r3e16ca5b91e08cb2-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>{state.total}</span> LOGS
                </p>
                <div className="flex items-center gap-2" data-api-unique-id='notificationsview-rd9de51b78642b3a7-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <span className="text-[11px] font-bold text-slate-400 uppercase" data-api-unique-id='notificationsview-r533a741f25191157-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>Per page:</span>
                  <Select value={String(state.pageSize)} onValueChange={val => {
                  handlers.setPageSize(Number(val));
                  handlers.setPage(1);
                }} data-api-unique-id='notificationsview-r554e5eacbf4bb26e-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                    <SelectTrigger className="h-8 w-20 text-[11px] font-bold bg-white border-slate-200" data-api-unique-id='notificationsview-r587a671a92ded33f-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                      <SelectValue placeholder="10" data-api-unique-id='notificationsview-rfb1c2afa14cfd886-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='notificationsview-raf6c2f091f19a6cc-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                      <SelectItem value="10" className="text-[11px] font-bold" data-api-unique-id='notificationsview-rbc43dbed78438cf7-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>10</SelectItem>
                      <SelectItem value="20" className="text-[11px] font-bold" data-api-unique-id='notificationsview-rd03014573b3a167f-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>20</SelectItem>
                      <SelectItem value="50" className="text-[11px] font-bold" data-api-unique-id='notificationsview-r29a2acc10517feeb-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-1.5" data-api-unique-id='notificationsview-r92d75b0f5b8ffd6d-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                <Button variant="outline" size="icon" className="size-8 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40" disabled={state.page <= 1} onClick={() => handlers.setPage(1)} data-api-unique-id='notificationsview-rd14da01ac5128038-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <ChevronsLeft className="size-4" data-api-unique-id='notificationsview-rc7ab87f1f25b030f-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </Button>
                <Button variant="outline" size="icon" className="size-8 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40" disabled={state.page <= 1} onClick={() => handlers.setPage(p => p - 1)} data-api-unique-id='notificationsview-r4177b05b8a3e99d1-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <ChevronLeft className="size-4" data-api-unique-id='notificationsview-r1bb910f90dfafd8f-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </Button>
                
                <div className="flex items-center justify-center px-4 h-8 rounded-md bg-white border border-slate-200 text-[11px] font-bold min-w-[120px] shadow-sm" data-api-unique-id='notificationsview-r7178d564626b97ee-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  PAGE {state.page} <span className="text-slate-300 mx-2" data-api-unique-id='notificationsview-rc0f321c4c5a4c2db-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>|</span> {state.totalPages}
                </div>

                <Button variant="outline" size="icon" className="size-8 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40" disabled={state.page >= state.totalPages} onClick={() => handlers.setPage(p => p + 1)} data-api-unique-id='notificationsview-ra1c71568f58ce016-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <ChevronRight className="size-4" data-api-unique-id='notificationsview-r9963d5a7b3dc267c-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </Button>
                <Button variant="outline" size="icon" className="size-8 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40" disabled={state.page >= state.totalPages} onClick={() => handlers.setPage(state.totalPages)} data-api-unique-id='notificationsview-r6e48457abbd8f493-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView'>
                  <ChevronsRight className="size-4" data-api-unique-id='notificationsview-rc71e1d7cb948dc37-s4130690976' data-api-unique-page-name='src/backend/components/NotificationsView' />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;
};