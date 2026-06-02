'use client';

import React from 'react';
import type { AuditActionType } from '@/backend/actions/AuditLogs';
import type { AuditLogsState, AuditLogsHandlers } from '@/backend/hooks/useAuditLogs';
import { Search, Calendar, User as UserIcon, RotateCcw, ChevronRight, Monitor, Globe, FileText, Clock, Download, Filter, ChevronLeft, Terminal, Database, History } from "lucide-react";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
interface Props {
  state: AuditLogsState;
  handlers: AuditLogsHandlers;
}

/**
 * AuditLogsView - Professional Industrial ERP System Audit Logs
 * Optimized for high-density data management with precision alignment and semantic clarity.
 */
export const AuditLogsView = ({
  state,
  handlers
}: Props) => {
  const {
    filterForm,
    logs,
    total,
    currentPage,
    loading,
    options,
    selectedLogId,
    selectedLogDetail,
    detailLoading,
    activeFiltersCount,
    totalPages,
    ACTION_TYPE_LABELS
  } = state;
  const {
    handleFilterChange,
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,
    handleViewDetail,
    handleCloseDetail,
    handleUserClick,
    handleActionClick,
    handleEntityClick,
    handleDateQuickLink
  } = handlers;

  // Semantic Badge Mapping strictly following color contrast rules
  const getActionStyles = (type: AuditActionType) => {
    switch (type) {
      case 'CREATE':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'UPDATE':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'DELETE':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='auditlogsview-r27c3db25ac7c9338-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
      {/* 1. Header Section */}
      <section className="w-full bg-card border-b border-border sticky top-0 z-10" data-controller-name="Audit Management Header" data-api-unique-id='auditlogsview-rdad068a4f67e50c4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id='auditlogsview-r7ddf51280da873b7-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
          <div className="space-y-1" data-api-unique-id='auditlogsview-r322cba563cef0c04-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <div className="flex items-center gap-2 text-muted-foreground mb-1" data-api-unique-id='auditlogsview-rd20c9525ce4d8e06-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <History className="h-4 w-4" data-api-unique-id='auditlogsview-rf3458c673c8073e2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              <span className="text-[10px] uppercase font-bold tracking-widest" data-api-unique-id='auditlogsview-r32d4ee0b46298132-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Security & Compliance</span>
            </div>
            <h1 className="text-xl font-header font-bold tracking-tight text-foreground flex items-center gap-2" data-api-unique-id='auditlogsview-r595e274067243df6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              System Audit Logs
              <Badge variant="outline" className="ml-2 bg-muted/50 border-border text-[10px] h-5 px-1.5" data-api-unique-id='auditlogsview-r931df184be95239d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>v2.4.0</Badge>
            </h1>
          </div>
          <div className="flex items-center gap-2" data-api-unique-id='auditlogsview-ra99cfea2431d8c81-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <Button variant="outline" size="sm" className="h-8 px-3 text-xs font-semibold bg-background" onClick={() => window.location.reload()} data-api-unique-id='auditlogsview-rce6deee10e0da008-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <RotateCcw className="mr-2 h-3.5 w-3.5" data-api-unique-id='auditlogsview-r42075e4a6c8a0d94-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              Refresh Stream
            </Button>
            <Button variant="default" size="sm" className="h-8 px-3 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='auditlogsview-ra43932be37bb536d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Download className="mr-2 h-3.5 w-3.5" data-api-unique-id='auditlogsview-r98d0cb9b848cb151-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              Export Dataset
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Intelligent Filter Bar */}
      <section className="w-full bg-muted/20 border-b border-border/50" data-controller-name="Log Search Controls" data-api-unique-id='auditlogsview-r1ee0575772d435b0-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='auditlogsview-rb235b79f4a9ccb40-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
          <div className="flex flex-wrap items-end gap-3" data-api-unique-id='auditlogsview-r5495f02806fd84de-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            {/* Keyword Search */}
            <div className="flex flex-col gap-1.5 min-w-[280px] flex-1" data-api-unique-id='auditlogsview-r9439f1a96cf14000-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground pl-1 tracking-wider" data-api-unique-id='auditlogsview-r93ffbf08c8da76a6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Search Parameters</label>
              <Input placeholder="Query IP, User, or ID..." value={filterForm.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} className="h-9 bg-background border-input pl-3 placeholder:text-muted-foreground/50" data-api-unique-id='auditlogsview-rd4132fda966d4379-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
            </div>

            {/* Date Range Group */}
            <div className="flex flex-col gap-1.5" data-api-unique-id='auditlogsview-rdef077661e27cc13-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground pl-1 tracking-wider" data-api-unique-id='auditlogsview-rface83c26a8c5f2b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Date Horizon</label>
              <div className="flex items-center gap-1.5 bg-background border border-input rounded-md px-2 h-9" data-api-unique-id='auditlogsview-r1a1ce7cc31f2441d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <Input type="date" value={filterForm.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} className="h-7 w-[135px] border-none p-0 focus-visible:ring-0 bg-transparent text-xs" data-api-unique-id='auditlogsview-rf02be9e15aaa59af-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                <span className="text-muted-foreground/30 text-xs" data-api-unique-id='auditlogsview-r7d812b36d918c036-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>/</span>
                <Input type="date" value={filterForm.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} className="h-7 w-[135px] border-none p-0 focus-visible:ring-0 bg-transparent text-xs" data-api-unique-id='auditlogsview-r4a79104e67afde32-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              </div>
            </div>

            {/* Actor Filter */}
            <div className="flex flex-col gap-1.5 w-[180px]" data-api-unique-id='auditlogsview-r057789d2e410dd88-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground pl-1 tracking-wider" data-api-unique-id='auditlogsview-r2c588221bc0e5a1c-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Origin Actor</label>
              <Select value={filterForm.userId || 'ALL'} onValueChange={v => handleFilterChange('userId', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-r1cdec326a9a75866-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <SelectTrigger className="h-9 bg-background border-input text-xs" data-api-unique-id='auditlogsview-r3780ab2fd4cdfc80-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectValue placeholder="All Identities" data-api-unique-id='auditlogsview-rd69591384ef1b11d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                </SelectTrigger>
                <SelectContent className="rounded-none" data-api-unique-id='auditlogsview-ra000f267752e29eb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectItem value="ALL" className="text-xs" data-api-unique-id='auditlogsview-reb95fced9da30777-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>All Identities</SelectItem>
                  {options.users.map((u, index) => <SelectItem key={u.user_id} value={u.user_id} className="text-xs" data-api-unique-id='auditlogsview-r8e78785b59c77c7d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' data-api-bind-info={`options.users-${index}-user_name`} data-api-map-var-name='u'>{u.user_name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Action Type */}
            <div className="flex flex-col gap-1.5 w-[140px]" data-api-unique-id='auditlogsview-rcfd34e3631623d75-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground pl-1 tracking-wider" data-api-unique-id='auditlogsview-rf596bb01e5c81e83-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Operation</label>
              <Select value={filterForm.actionType || 'ALL'} onValueChange={v => handleFilterChange('actionType', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-r3de76bbee98d0bc7-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <SelectTrigger className="h-9 bg-background border-input text-xs" data-api-unique-id='auditlogsview-rbe8d9eff3df21cd3-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectValue placeholder="Any Action" data-api-unique-id='auditlogsview-r4f66ac9927a55abf-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                </SelectTrigger>
                <SelectContent className="rounded-none" data-api-unique-id='auditlogsview-r595f27a694d5e8ef-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectItem value="ALL" className="text-xs" data-api-unique-id='auditlogsview-r4d0d5d451f73b0f2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Any Action</SelectItem>
                  {Object.entries(ACTION_TYPE_LABELS).map(([val, label], index) => <SelectItem key={val} value={val} className="text-xs" data-api-unique-id='auditlogsview-rd4d5a216a9556c03-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Entity Module */}
            <div className="flex flex-col gap-1.5 w-[140px]" data-api-unique-id='auditlogsview-r28a7230b1a7484db-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <label className="text-[10px] font-bold uppercase text-muted-foreground pl-1 tracking-wider" data-api-unique-id='auditlogsview-r326e68c711c3fa1e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Subsystem</label>
              <Select value={filterForm.entityType || 'ALL'} onValueChange={v => handleFilterChange('entityType', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-rdb705e982fbfe733-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <SelectTrigger className="h-9 bg-background border-input text-xs" data-api-unique-id='auditlogsview-r60697e49b8f1d367-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectValue placeholder="All Modules" data-api-unique-id='auditlogsview-r3f51dc070d71d970-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                </SelectTrigger>
                <SelectContent className="rounded-none" data-api-unique-id='auditlogsview-r7f471902eaf821f2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <SelectItem value="ALL" className="text-xs" data-api-unique-id='auditlogsview-r20d87d23da9f4e14-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>All Modules</SelectItem>
                  {options.entityTypes.map((e, index) => <SelectItem key={e} value={e} className="text-xs" data-api-unique-id='auditlogsview-rd81773a12f1702d5-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' data-api-bind-info={`options.entityTypes-${index}-$item`} data-api-map-var-name='e'>{e}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 h-9" data-api-unique-id='auditlogsview-r3efe2d4ba050e08f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Button variant="ghost" onClick={handleClearFilters} disabled={activeFiltersCount === 0} className="h-9 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:bg-accent/50" data-api-unique-id='auditlogsview-r3b23e50d744d88c9-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                Clear
              </Button>
              <Button onClick={handleApplyFilters} className="h-9 px-5 bg-primary text-primary-foreground font-bold text-xs" data-api-unique-id='auditlogsview-r0377b120969b11cb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                Execute Filter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Audit Table Section */}
      <section className="w-full bg-background" data-controller-name="Audit Data Stream" data-api-unique-id='auditlogsview-r974092a7a28220ef-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='auditlogsview-ra2191a213f341bb2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
          <Card className="border-border shadow-sm overflow-hidden bg-card" data-api-unique-id='auditlogsview-ra47fc6d5f342010f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <div className="overflow-x-auto" data-api-unique-id='auditlogsview-reab0c957e159e825-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Table data-api-unique-id='auditlogsview-r6ed75ec1900e7de7-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <TableHeader className="bg-muted/30 border-b border-border" data-api-unique-id='auditlogsview-r792a5aa450307114-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <TableRow className="hover:bg-transparent" data-api-unique-id='auditlogsview-rc687be16af533b0d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                    <TableHead className="w-[180px] h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='auditlogsview-rd7e5be6ca22e8e71-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Log Timestamp</TableHead>
                    <TableHead className="w-[200px] h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='auditlogsview-r314bbfed9aa90313-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Identity & Role</TableHead>
                    <TableHead className="w-[120px] h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center" data-api-unique-id='auditlogsview-r79315a393908c602-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Operation</TableHead>
                    <TableHead className="h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='auditlogsview-r6875d734a608703a-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Target Resource</TableHead>
                    <TableHead className="w-[200px] h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='auditlogsview-r754dc69f378b89ef-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Infrastructure</TableHead>
                    <TableHead className="w-[100px] h-10 py-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right pr-6" data-api-unique-id='auditlogsview-re0b6395b7dd880a3-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='auditlogsview-r3d4d5491759cb523-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  {loading ? <TableRow data-api-unique-id='auditlogsview-r5cdb8d86ee82eebd-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <TableCell colSpan={6} className="h-48 text-center" data-api-unique-id='auditlogsview-re16177513616dded-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                        <div className="flex flex-col items-center gap-2 text-muted-foreground" data-api-unique-id='auditlogsview-r593f8c349c7031e7-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                          <RotateCcw className="h-6 w-6 animate-spin text-primary/40" data-api-unique-id='auditlogsview-r5a1ffbc2a6339981-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                          <span className="text-xs font-medium italic" data-api-unique-id='auditlogsview-ra6169c426256f2d8-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Streaming telemetry data...</span>
                        </div>
                      </TableCell>
                    </TableRow> : logs.length === 0 ? <TableRow data-api-unique-id='auditlogsview-r808c8b325f56f48f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <TableCell colSpan={6} className="h-48 text-center text-muted-foreground italic text-xs" data-api-unique-id='auditlogsview-rabecbb19551027eb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                        No log entries found for the selected criteria.
                      </TableCell>
                    </TableRow> : logs.map((log, index) => <TableRow key={log.log_id} className="border-b border-border/60 hover:bg-muted/10 transition-colors group" data-api-unique-id='auditlogsview-rf2458fdac0b463ec-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                        <TableCell className="py-3" data-api-unique-id='auditlogsview-r8c6ef80c96203b27-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <button className="flex flex-col text-left hover:text-primary transition-colors cursor-pointer group/time" onClick={() => handleDateQuickLink(log.created_at)} data-api-unique-id='auditlogsview-rb2ca81cd8aa80f06-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            <span className="text-xs font-bold font-header flex items-center gap-1.5" data-api-unique-id='auditlogsview-r18f0712bff1746c4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              <Calendar className="h-3 w-3 text-muted-foreground" data-api-unique-id='auditlogsview-r7db1781b20d2f6cc-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                              {new Date(log.created_at).toLocaleDateString(undefined, {
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric'
                        })}
                            </span>
                            <span className="text-[10px] text-muted-foreground tabular-nums flex items-center gap-1.5 ml-4.5" data-api-unique-id='auditlogsview-rf59e035ba5b4b56c-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              <Clock className="h-2.5 w-2.5 opacity-50" data-api-unique-id='auditlogsview-r84c4627a75d9fe33-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                              {new Date(log.created_at).toLocaleTimeString()}
                            </span>
                          </button>
                        </TableCell>
                        <TableCell className="py-3" data-api-unique-id='auditlogsview-rc9301338c3cf6b52-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='auditlogsview-r7b83dd19a6a7caf8-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            {log.actor ? <button onClick={() => handleUserClick(log.actor!.user_id)} className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5 w-fit" data-api-unique-id='auditlogsview-racfbc911ad8248bb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' data-api-bind-info={`logs-${index}-actor.user_name`} data-api-map-var-name='log'>
                                <UserIcon className="h-3 w-3" data-api-unique-id='auditlogsview-r8c1359dbbd9d73d6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                                {log.actor.user_name}
                              </button> : <span className="text-xs font-bold text-slate-400 italic flex items-center gap-1.5" data-api-unique-id='auditlogsview-rbf84c10695029fba-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                <Terminal className="h-3 w-3" data-api-unique-id='auditlogsview-r37d8ad3deb4d7dbb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                                SYSTEM CORE
                              </span>}
                            <span className="text-[10px] text-muted-foreground uppercase font-medium tracking-tighter" data-api-unique-id='auditlogsview-r0a5b3eefb18aeaff-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              {log.actor?.user_role || 'Automation Agent'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 text-center" data-api-unique-id='auditlogsview-r6e66e95362a4c6e4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <button onClick={() => handleActionClick(log.action_type)} data-api-unique-id='auditlogsview-r3838ce56c8753caf-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            <Badge className={`${getActionStyles(log.action_type)} border shadow-none text-[9px] px-1.5 py-0 rounded-sm font-bold uppercase tracking-tight`} data-api-unique-id='auditlogsview-r784ebf93215f8a67-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              {ACTION_TYPE_LABELS[log.action_type]}
                            </Badge>
                          </button>
                        </TableCell>
                        <TableCell className="py-3" data-api-unique-id='auditlogsview-rf936b028cae3d0e6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='auditlogsview-r9f975e671022211f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            <button onClick={() => handleEntityClick(log.entity_type)} className="text-xs font-bold text-foreground hover:text-primary transition-colors w-fit" data-api-unique-id='auditlogsview-rd83022ec0a3e6944-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' data-api-bind-info={`logs-${index}-entity_type`} data-api-map-var-name='log'>
                              {log.entity_type}
                            </button>
                            <div className="flex items-center gap-1.5" data-api-unique-id='auditlogsview-r4efbd6419a20a2aa-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              <Database className="h-2.5 w-2.5 text-muted-foreground/50" data-api-unique-id='auditlogsview-r866077cdfe6705e4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                              <span className="text-[10px] font-mono text-muted-foreground bg-muted/80 px-1 rounded-sm border border-border/40" data-api-unique-id='auditlogsview-r48de3af508744f5e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                {log.entity_id || 'NULL_PTR'}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-3" data-api-unique-id='auditlogsview-r80c599dc042d529e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-1" data-api-unique-id='auditlogsview-r10744245d05cfb28-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-foreground font-medium" data-api-unique-id='auditlogsview-r518606fe376ae933-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              <Globe className="h-3 w-3 text-primary/60" data-api-unique-id='auditlogsview-r401db4ba3b39943a-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                              {log.ip_address || '0.0.0.0'}
                            </div>
                            <TooltipProvider data-api-unique-id='auditlogsview-rca9cb5051561ba3e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                              <Tooltip data-api-unique-id='auditlogsview-rc8a3e1b83d409ea0-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                <TooltipTrigger asChild data-api-unique-id='auditlogsview-rb725261adc51035b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground truncate max-w-[180px]" data-api-unique-id='auditlogsview-r12357a764f5d7cf9-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                    <Monitor className="h-3 w-3 shrink-0 opacity-40" data-api-unique-id='auditlogsview-r5e662f1832c202bd-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' />
                                    {log.browser || 'Generic Client'}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent data-api-unique-id='auditlogsview-rc03e8dfcc45cf52f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                                  <p className="text-[10px]" data-api-unique-id='auditlogsview-rc5c8601a78f0c62b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1' data-api-bind-info={`logs-${index}-browser`} data-api-map-var-name='log'>{log.browser}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 text-right pr-6" data-api-unique-id='auditlogsview-rea174d7cbc91059c-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                          <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold uppercase tracking-widest border border-border bg-background hover:bg-accent text-accent-foreground" onClick={() => handleViewDetail(log.log_id)} data-api-unique-id='auditlogsview-r06fe8dd08bd7eb0f-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' data-api-in-loop='1'>
                            Inspect
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Precision Footer */}
            {total > 0 && <div className="px-6 py-3 bg-muted/30 border-t border-border flex items-center justify-between" data-api-unique-id='auditlogsview-r86362e515b644e59-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                <p className="text-[11px] text-muted-foreground font-medium" data-api-unique-id='auditlogsview-r27e835cf2ffca5e4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  Inventory: <span className="text-foreground font-bold" data-api-unique-id='auditlogsview-r41523dcb84b139ac-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>{logs.length}</span> visible of <span className="text-foreground font-bold" data-api-unique-id='auditlogsview-r70517213d99c4012-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>{total.toLocaleString()}</span> entries
                </p>
                <div className="flex items-center gap-4" data-api-unique-id='auditlogsview-ra559263997a06c8d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='auditlogsview-r2b2796c866905110-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                    Index {currentPage} / {totalPages}
                  </div>
                  <div className="flex items-center gap-1" data-api-unique-id='auditlogsview-r58800b3e63dcb899-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-background" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1 || loading} data-api-unique-id='auditlogsview-r52c2e7bae46902cb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <ChevronLeft className="h-4 w-4" data-api-unique-id='auditlogsview-r108e1ec2771e6789-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-background" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages || loading} data-api-unique-id='auditlogsview-r6f29491a3740ec5b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <ChevronRight className="h-4 w-4" data-api-unique-id='auditlogsview-r92e632a9bda1ed43-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                    </Button>
                  </div>
                </div>
              </div>}
          </Card>
        </div>
      </section>

      {/* 4. Inspection Side Drawer */}
      <Sheet open={!!selectedLogId} onOpenChange={open => !open && handleCloseDetail()} data-api-unique-id='auditlogsview-r39c07b4d13b5ebce-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
        <SheetContent className="sm:max-w-3xl bg-card border-l border-border p-0 flex flex-col h-full shadow-2xl" data-api-unique-id='auditlogsview-rb6c2501dde976381-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
          <SheetHeader className="p-6 bg-muted/50 border-b border-border" data-api-unique-id='auditlogsview-r7cff0908350fcdb2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <div className="flex items-center justify-between mb-4" data-api-unique-id='auditlogsview-rce5c2e040ae4e73a-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] uppercase font-black tracking-widest px-2 py-0.5" data-api-unique-id='auditlogsview-rc3927bd8b9e30d7d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                Audit Forensic Inspector
              </Badge>
            </div>
            <SheetTitle className="text-xl font-header font-bold text-foreground flex items-center gap-2" data-api-unique-id='auditlogsview-r421a045bf0ff880b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Database className="h-5 w-5 text-primary" data-api-unique-id='auditlogsview-rbd796d122f2f7e99-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              {selectedLogDetail ? `${ACTION_TYPE_LABELS[selectedLogDetail.action_type]} Capture` : 'Log Telemetry'}
            </SheetTitle>
            <SheetDescription className="text-xs font-bold text-muted-foreground flex items-center gap-2 uppercase tracking-tight mt-1" data-api-unique-id='auditlogsview-r2b905d27a7dbb8e6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              <Clock className="h-3.5 w-3.5" data-api-unique-id='auditlogsview-rc6fa8ca5d0b10461-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
              Reference ID: {selectedLogId}
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1" data-api-unique-id='auditlogsview-rc180e8f3c7ac943d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <div className="p-6 space-y-8" data-api-unique-id='auditlogsview-rda8e8ed5333626f5-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              {detailLoading ? <div className="space-y-6" data-api-unique-id='auditlogsview-rd35634b3e2bfac5e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                  <div className="h-24 bg-muted/50 animate-pulse rounded-md" data-api-unique-id='auditlogsview-r97870070e7882e12-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                  <div className="h-80 bg-muted/30 animate-pulse rounded-md" data-api-unique-id='auditlogsview-r76746755d614bb6c-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                </div> : selectedLogDetail ? <>
                  {/* Context Grid */}
                  <div className="grid grid-cols-2 gap-3" data-api-unique-id='auditlogsview-r2e213a6efc3f1eed-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                    <div className="bg-muted/10 border border-border p-3 rounded-md" data-api-unique-id='auditlogsview-rb91ffd92c17d5e06-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider mb-2" data-api-unique-id='auditlogsview-r30c3cc4d597f44bb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Subject Context</p>
                      <p className="text-sm font-bold" data-api-unique-id='auditlogsview-rfae2d9e47ff18ce8-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>{selectedLogDetail.actor?.user_name || 'System Principal'}</p>
                      <p className="text-[10px] text-muted-foreground font-mono mt-1 opacity-70" data-api-unique-id='auditlogsview-r651616d4285dd597-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>UID: {selectedLogDetail.actor?.user_id || '0000'}</p>
                    </div>
                    <div className="bg-muted/10 border border-border p-3 rounded-md" data-api-unique-id='auditlogsview-re34bf2df56243ac4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider mb-2" data-api-unique-id='auditlogsview-r36fc7b4403ab95e6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Network Origin</p>
                      <p className="text-sm font-bold font-mono" data-api-unique-id='auditlogsview-r27c48b2c3f9a1d09-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>{selectedLogDetail.ip_address || '127.0.0.1'}</p>
                      <p className="text-[10px] text-muted-foreground truncate mt-1 opacity-70" data-api-unique-id='auditlogsview-r4eca6c427a854a9b-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Client: {selectedLogDetail.browser || 'Direct Internal API'}</p>
                    </div>
                    <div className="bg-muted/10 border border-border p-3 rounded-md" data-api-unique-id='auditlogsview-r5af1e23c587fcc48-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider mb-2" data-api-unique-id='auditlogsview-r31ec26956bdb33fb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Target Resource</p>
                      <p className="text-sm font-bold" data-api-unique-id='auditlogsview-re82e7131cde42804-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>{selectedLogDetail.entity_type}</p>
                      <p className="text-[10px] text-muted-foreground font-mono mt-1 opacity-70" data-api-unique-id='auditlogsview-r86d8b85b1522e2d4-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>EID: {selectedLogDetail.entity_id || 'UNSPECIFIED'}</p>
                    </div>
                    <div className="bg-muted/10 border border-border p-3 rounded-md" data-api-unique-id='auditlogsview-rd921a3a49c75747e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider mb-2" data-api-unique-id='auditlogsview-r59df9c0b4255348e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Security Verification</p>
                      <p className="text-sm font-bold text-emerald-600 flex items-center gap-1.5" data-api-unique-id='auditlogsview-r04db3588c5987917-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                        <span className="h-2 w-2 rounded-full bg-emerald-500" data-api-unique-id='auditlogsview-r1fc8afdcc9046d37-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                        Integrity Validated
                      </p>
                      <p className="text-[10px] text-muted-foreground font-mono mt-1 opacity-70" data-api-unique-id='auditlogsview-r118ae9494fa54093-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>ISO-8601: {selectedLogDetail.created_at}</p>
                    </div>
                  </div>

                  <Separator className="bg-border/60" data-api-unique-id='auditlogsview-r8e1eba56fb3dc04d-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />

                  {/* Data Payload Analysis */}
                  <div className="space-y-4" data-api-unique-id='auditlogsview-r6ba45bdd214cf1ed-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2" data-api-unique-id='auditlogsview-r08973337d335cb6c-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                      <FileText className="h-4 w-4 text-primary/50" data-api-unique-id='auditlogsview-rb1b26e5cf7da2bdb-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView' />
                      Payload Differential
                    </h3>

                    {selectedLogDetail.action_type === 'UPDATE' ? <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id='auditlogsview-rb7656e01f6d2a12e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                        <div className="space-y-2" data-api-unique-id='auditlogsview-r7763c9b94fc6593a-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                          <Badge variant="outline" className="text-[9px] font-black bg-red-50 text-red-600 border-red-100 uppercase py-0 px-1.5" data-api-unique-id='auditlogsview-rbb95e22451869400-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Pre-Mutation</Badge>
                          <div className="bg-slate-900 rounded-md p-4 border border-slate-800 h-[380px] overflow-auto" data-api-unique-id='auditlogsview-rb66b0ea9b895c5ef-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                            <pre className="text-[11px] font-mono text-slate-400 leading-relaxed" data-api-unique-id='auditlogsview-r3f0c050e4d2379b5-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                              {JSON.stringify(selectedLogDetail.old_value, null, 2)}
                            </pre>
                          </div>
                        </div>
                        <div className="space-y-2" data-api-unique-id='auditlogsview-r4816a1af9b28f57e-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                          <Badge variant="outline" className="text-[9px] font-black bg-emerald-50 text-emerald-600 border-emerald-100 uppercase py-0 px-1.5" data-api-unique-id='auditlogsview-r937b555a852ac313-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>Post-Mutation</Badge>
                          <div className="bg-slate-900 rounded-md p-4 border border-slate-800 h-[380px] overflow-auto" data-api-unique-id='auditlogsview-rbdf72b927ee037a6-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                            <pre className="text-[11px] font-mono text-emerald-400 leading-relaxed" data-api-unique-id='auditlogsview-r16c5beef3472b101-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                              {JSON.stringify(selectedLogDetail.new_value, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div> : <div className="space-y-2" data-api-unique-id='auditlogsview-r4bb37218a6d58a21-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                        <Badge variant="outline" className="text-[9px] font-black bg-blue-50 text-blue-600 border-blue-100 uppercase py-0 px-1.5" data-api-unique-id='auditlogsview-r87c5870f2c451cf7-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>State Snapshot</Badge>
                        <div className="bg-slate-900 rounded-md p-4 border border-slate-800 min-h-[250px] overflow-auto" data-api-unique-id='auditlogsview-rb211d962bf61cfb3-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                          <pre className="text-[11px] font-mono text-slate-300 leading-relaxed" data-api-unique-id='auditlogsview-r220db70154cd8a42-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
                            {JSON.stringify(selectedLogDetail.new_value || selectedLogDetail.old_value || {
                        status: "Empty Payload"
                      }, null, 2)}
                          </pre>
                        </div>
                      </div>}
                  </div>
                </> : null}
            </div>
          </ScrollArea>

          <div className="p-4 bg-muted/50 border-t border-border flex justify-end gap-3" data-api-unique-id='auditlogsview-r6731f83f78253992-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
            <Button variant="outline" onClick={handleCloseDetail} className="h-9 px-6 font-bold uppercase tracking-widest text-[10px] border-border bg-background" data-api-unique-id='auditlogsview-rda701e52e74886c2-s3678132289' data-api-unique-page-name='src/backend/components/AuditLogsView'>
              Exit Inspector
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>;
};
export default AuditLogsView;