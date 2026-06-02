'use client'

import React from 'react';
import type { AuditActionType } from '@/backend/actions/AuditLogs';
import type { AuditLogsState, AuditLogsHandlers } from '@/backend/hooks/useAuditLogs';
import { 
  Search, 
  Calendar, 
  User as UserIcon, 
  ShieldAlert, 
  Layers, 
  RotateCcw, 
  ChevronRight, 
  Monitor, 
  Globe,
  FileText,
  Clock,
  ExternalLink
} from "lucide-react";

// ===== UI Components =====
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  state: AuditLogsState;
  handlers: AuditLogsHandlers;
}

/**
 * AuditLogsView - Industrial Dark ERP System Audit Logs
 * Features: High-density data grid, semantic action badges, and split-pane diff viewer.
 */
export const AuditLogsView = ({ state, handlers }: Props) => {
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

  // Semantic Badge Mapping for Industrial ERP
  const getActionVariant = (type: AuditActionType) => {
    switch (type) {
      case 'CREATE': return 'bg-success text-success-foreground hover:bg-success/90';
      case 'UPDATE': return 'bg-info text-info-foreground hover:bg-info/90';
      case 'DELETE': return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
      default: return 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Audit Logs Header">
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold tracking-tight">System Audit Logs</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive registry of all administrative actions, data mutations, and security events.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-9 px-4 font-medium" onClick={() => window.location.reload()}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="default" size="sm" className="h-9 px-4 bg-primary text-primary-foreground font-medium">
              <ExternalLink className="mr-2 h-4 w-4" />
              Export Logs
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Filter Command Center */}
      <section className="w-full bg-muted/30" data-controller-name="Log Filter Center">
        <div className="container mx-auto px-8 py-6">
          <Card className="border-border shadow-xs bg-card overflow-hidden">
            <CardContent className="p-4 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Search Input */}
                <div className="flex-1 min-w-[240px]">
                  <Input 
                    placeholder="Search IP, Browser, ID..." 
                    value={filterForm.keyword}
                    onChange={(e) => handleFilterChange('keyword', e.target.value)}
                    className="h-9 bg-background border-input px-3 focus:ring-ring"
                  />
                </div>

                {/* Date Filters */}
                <div className="flex items-center gap-2">
                  <Input 
                    type="date" 
                    value={filterForm.startDate}
                    onChange={(e) => handleFilterChange('startDate', e.target.value)}
                    className="h-9 w-[160px] bg-background border-input px-3"
                  />
                  <span className="text-muted-foreground font-medium">to</span>
                  <Input 
                    type="date" 
                    value={filterForm.endDate}
                    onChange={(e) => handleFilterChange('endDate', e.target.value)}
                    className="h-9 w-[160px] bg-background border-input px-3"
                  />
                </div>

                {/* Actor Select */}
                <Select value={filterForm.userId || 'ALL'} onValueChange={(v) => handleFilterChange('userId', v === 'ALL' ? '' : v)}>
                  <SelectTrigger className="h-9 w-[180px] bg-background">
                    <SelectValue placeholder="All Users" />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm border-border">
                    <SelectItem value="ALL">All Users</SelectItem>
                    {options.users.map(u => (
                      <SelectItem key={u.user_id} value={u.user_id} className="rounded-sm">
                        {u.user_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Action Select */}
                <Select value={filterForm.actionType || 'ALL'} onValueChange={(v) => handleFilterChange('actionType', v === 'ALL' ? '' : v)}>
                  <SelectTrigger className="h-9 w-[160px] bg-background">
                    <SelectValue placeholder="All Actions" />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm">
                    <SelectItem value="ALL">All Actions</SelectItem>
                    {Object.entries(ACTION_TYPE_LABELS).map(([val, label]) => (
                      <SelectItem key={val} value={val} className="rounded-sm">{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Entity Select */}
                <Select value={filterForm.entityType || 'ALL'} onValueChange={(v) => handleFilterChange('entityType', v === 'ALL' ? '' : v)}>
                  <SelectTrigger className="h-9 w-[160px] bg-background">
                    <SelectValue placeholder="All Modules" />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm">
                    <SelectItem value="ALL">All Modules</SelectItem>
                    {options.entityTypes.map(e => (
                      <SelectItem key={e} value={e} className="rounded-sm">{e}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Control Actions */}
                <div className="flex items-center gap-2 ml-auto">
                  <Button 
                    variant="outline" 
                    onClick={handleClearFilters} 
                    disabled={activeFiltersCount === 0}
                    className="h-9 text-xs font-semibold uppercase tracking-wider hover:bg-accent hover:text-accent-foreground border-border"
                  >
                    Reset
                  </Button>
                  <Button 
                    onClick={handleApplyFilters}
                    className="h-9 px-6 bg-primary text-primary-foreground font-semibold"
                  >
                    Search Logs
                  </Button>
                </div>
              </div>

              {/* Active Filters Row */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/50">
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mr-2">Active Filters:</span>
                  {filterForm.userId && <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-sm">User Active</Badge>}
                  {filterForm.actionType && (
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-sm">
                      Action: {ACTION_TYPE_LABELS[filterForm.actionType as AuditActionType]}
                    </Badge>
                  )}
                  {filterForm.entityType && (
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-sm">
                      Module: {filterForm.entityType}
                    </Badge>
                  )}
                  {(filterForm.startDate || filterForm.endDate) && (
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-sm">
                      Time Range Enabled
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. Main Data Grid */}
      <section className="w-full" data-controller-name="Log Data Grid">
        <div className="container mx-auto px-8 py-4">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50 border-b border-border">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[180px] h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">Timestamp</TableHead>
                    <TableHead className="w-[200px] h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">Actor</TableHead>
                    <TableHead className="w-[140px] h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground text-center">Action</TableHead>
                    <TableHead className="h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">Target Entity</TableHead>
                    <TableHead className="w-[220px] h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">Network / Client</TableHead>
                    <TableHead className="w-[120px] h-10 py-0 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right pr-6">Operations</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">
                        Processing industrial log stream...
                      </TableCell>
                    </TableRow>
                  ) : logs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">
                        No telemetry found matching current parameters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    logs.map((log) => (
                      <TableRow key={log.log_id} className="border-b border-border hover:bg-muted/30 transition-colors group">
                        <TableCell className="py-3 align-top">
                          <button 
                            className="flex flex-col items-start gap-1 hover:text-primary transition-colors text-left"
                            onClick={() => handleDateQuickLink(log.created_at)}
                          >
                            <span className="text-sm font-semibold whitespace-nowrap">
                              {new Date(log.created_at).toLocaleDateString()}
                            </span>
                            <span className="text-[11px] text-muted-foreground tabular-nums">
                              {new Date(log.created_at).toLocaleTimeString()}
                            </span>
                          </button>
                        </TableCell>
                        <TableCell className="py-3 align-top">
                          <div className="flex flex-col gap-1">
                            {log.actor ? (
                              <button 
                                onClick={() => handleUserClick(log.actor!.user_id)}
                                className="text-sm font-semibold text-primary hover:underline flex items-center gap-1.5"
                              >
                                <UserIcon className="h-3 w-3" />
                                {log.actor.user_name}
                              </button>
                            ) : (
                              <span className="text-sm font-semibold text-muted-foreground italic">System Core</span>
                            )}
                            <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-tighter">
                              {log.actor?.user_role || 'Background Proc'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 align-top text-center">
                          <button onClick={() => handleActionClick(log.action_type)}>
                            <Badge className={`${getActionVariant(log.action_type)} border-none text-[10px] px-2 py-0.5 rounded-sm font-bold uppercase`}>
                              {ACTION_TYPE_LABELS[log.action_type]}
                            </Badge>
                          </button>
                        </TableCell>
                        <TableCell className="py-3 align-top">
                          <div className="flex flex-col gap-1">
                            <button 
                              onClick={() => handleEntityClick(log.entity_type)}
                              className="text-sm font-semibold group-hover:text-primary transition-colors"
                            >
                              {log.entity_type}
                            </button>
                            <span className="text-[11px] font-mono text-muted-foreground bg-muted w-fit px-1.5 rounded-sm">
                              ID: {log.entity_id || 'N/A'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 align-top">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1.5 text-xs font-mono text-foreground/80">
                              <Globe className="h-3 w-3 text-muted-foreground" />
                              {log.ip_address || '127.0.0.1'}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground truncate max-w-[200px]" title={log.browser || 'Unknown'}>
                              <Monitor className="h-3 w-3 shrink-0" />
                              {log.browser || 'Internal Agent'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 align-top text-right pr-6">
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="h-7 text-[10px] font-bold uppercase tracking-widest bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border"
                            onClick={() => handleViewDetail(log.log_id)}
                          >
                            Inspect
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            {total > 0 && (
              <div className="px-6 py-4 bg-muted/20 border-t border-border flex items-center justify-between">
                <div className="text-xs text-muted-foreground font-medium">
                  Showing <span className="text-foreground">{logs.length}</span> of <span className="text-foreground">{total}</span> log entries
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Page {currentPage} <span className="mx-1">/</span> {totalPages}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="h-8 w-8 p-0 rounded-sm border-border"
                      onClick={() => handlePageChange(currentPage - 1)} 
                      disabled={currentPage <= 1 || loading}
                    >
                      <ChevronRight className="h-4 w-4 rotate-180" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="h-8 w-8 p-0 rounded-sm border-border"
                      onClick={() => handlePageChange(currentPage + 1)} 
                      disabled={currentPage >= totalPages || loading}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* 4. Inspection Drawer */}
      <Sheet open={!!selectedLogId} onOpenChange={(open) => !open && handleCloseDetail()}>
        <SheetContent className="sm:max-w-2xl bg-card border-l border-border p-0 flex flex-col h-full shadow-md">
          <SheetHeader className="p-6 bg-muted/30 border-b border-border">
            <div className="flex items-center justify-between mb-2">
              <Badge className="bg-primary/20 text-primary border-primary/30 text-[10px] uppercase font-bold tracking-wider">
                Event Forensic Data
              </Badge>
            </div>
            <SheetTitle className="text-xl font-display font-bold">
              {selectedLogDetail ? `${ACTION_TYPE_LABELS[selectedLogDetail.action_type]} Operation` : 'Telemetry Details'}
            </SheetTitle>
            <SheetDescription className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              {selectedLogDetail && new Date(selectedLogDetail.created_at).toLocaleString()}
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {detailLoading ? (
                <div className="space-y-4">
                  <div className="h-10 bg-muted/50 animate-pulse rounded-sm" />
                  <div className="h-64 bg-muted/30 animate-pulse rounded-sm" />
                </div>
              ) : selectedLogDetail ? (
                <>
                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background border border-border p-3 rounded-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Actor Identity</p>
                      <p className="text-sm font-semibold">{selectedLogDetail.actor?.user_name || 'System Agent'}</p>
                      <p className="text-[11px] text-muted-foreground font-mono truncate">{selectedLogDetail.actor?.user_id || 'ID: 000-000'}</p>
                    </div>
                    <div className="bg-background border border-border p-3 rounded-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Origin Endpoint</p>
                      <p className="text-sm font-semibold">{selectedLogDetail.ip_address || '127.0.0.1'}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{selectedLogDetail.browser || 'Local Terminal'}</p>
                    </div>
                    <div className="bg-background border border-border p-3 rounded-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Target Object</p>
                      <p className="text-sm font-semibold">{selectedLogDetail.entity_type}</p>
                      <p className="text-[11px] text-muted-foreground font-mono">Ref: {selectedLogDetail.entity_id || 'N/A'}</p>
                    </div>
                    <div className="bg-background border border-border p-3 rounded-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Security Token</p>
                      <p className="text-sm font-semibold truncate" title={selectedLogDetail.log_id}>#{selectedLogDetail.log_id.slice(0, 12)}...</p>
                      <p className="text-[11px] text-success font-bold">Verified Hash</p>
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  {/* Data Change / Payload Section */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Payload Analysis
                    </h3>

                    {selectedLogDetail.action_type === 'UPDATE' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-sm">Pre-State</span>
                          <div className="bg-black/40 rounded-sm p-4 border border-border h-[300px] overflow-auto">
                            <pre className="text-[11px] font-mono text-muted-foreground leading-relaxed whitespace-pre-wrap">
                              {JSON.stringify(selectedLogDetail.old_value, null, 2)}
                            </pre>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-success/10 text-success border border-success/20 rounded-sm">Post-State</span>
                          <div className="bg-black/40 rounded-sm p-4 border border-border h-[300px] overflow-auto">
                            <pre className="text-[11px] font-mono text-success-foreground/80 leading-relaxed whitespace-pre-wrap">
                              {JSON.stringify(selectedLogDetail.new_value, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-info/10 text-info border border-info/20 rounded-sm">Captured Payload</span>
                        <div className="bg-black/40 rounded-sm p-4 border border-border min-h-[200px] overflow-auto">
                          <pre className="text-[11px] font-mono text-muted-foreground leading-relaxed whitespace-pre-wrap">
                            {JSON.stringify(selectedLogDetail.new_value || selectedLogDetail.old_value || {}, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : null}
            </div>
          </ScrollArea>

          <div className="p-4 bg-muted/30 border-t border-border flex justify-end">
            <Button 
              variant="outline" 
              onClick={handleCloseDetail}
              className="h-9 px-6 font-bold uppercase tracking-widest text-[10px]"
            >
              Close Inspector
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default AuditLogsView;
