'use client'

import React from 'react';
import type { NotificationType, NotificationReadStatus } from '@/backend/actions/Notifications';
import type { NotificationsState, NotificationsHandlers } from '@/backend/hooks/useNotifications';
import { 
  Bell, 
  CheckCheck, 
  RefreshCw, 
  Search, 
  Filter, 
  Calendar, 
  AlertTriangle, 
  CreditCard, 
  Users, 
  ShieldAlert, 
  Info,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  CheckCircle2,
  Circle
} from 'lucide-react';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// ===== Helpers & Mappings =====
const TYPE_CONFIG: Record<NotificationType, { label: string; icon: React.ReactNode; color: string }> = {
  LOW_STOCK: { label: 'Low Stock', icon: <AlertTriangle className="w-4 h-4" />, color: 'text-warning' },
  PAYMENT_DUE: { label: 'Payment Due', icon: <CreditCard className="w-4 h-4" />, color: 'text-info' },
  ATTENDANCE_EXCEPTION: { label: 'Attendance', icon: <Users className="w-4 h-4" />, color: 'text-destructive' },
  SECURITY_ALERT: { label: 'Security', icon: <ShieldAlert className="w-4 h-4" />, color: 'text-destructive' },
  GENERAL: { label: 'General', icon: <Info className="w-4 h-4" />, color: 'text-muted-foreground' },
};

const READ_STATUS_LABELS: Record<NotificationReadStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read',
};

interface Props {
  state: NotificationsState;
  handlers: NotificationsHandlers;
}

export const NotificationsView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Notifications Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold tracking-tight">Notifications</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-none font-medium">
                    {state.totalUnread} Unread
                  </Badge>
                  <span className="text-sm text-muted-foreground">Stay updated with system events</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                className="h-10 px-4 hover:bg-accent hover:text-accent-foreground"
                onClick={handlers.fetchList}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button 
                variant="default" 
                size="sm"
                className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handlers.handleMarkAllRead} 
                disabled={state.totalUnread === 0}
              >
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark All Read
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Toolbar Section */}
      <section className="w-full border-b border-border bg-background" data-controller-name="Filter Toolbar">
        <div className="container mx-auto px-8 py-4 space-y-4">
          <div className="flex flex-wrap items-center gap-6">
            <Tabs 
              value={state.filters.typeFilter} 
              onValueChange={(val) => handlers.handleFormFieldChange('typeFilter', val as NotificationType | 'ALL')}
              className="w-auto"
            >
              <TabsList className="bg-muted h-10 p-1">
                <TabsTrigger value="ALL" className="px-4 py-1.5 text-xs font-medium">All Types</TabsTrigger>
                {Object.entries(TYPE_CONFIG).map(([key, cfg]) => (
                  <TabsTrigger key={key} value={key} className="px-4 py-1.5 text-xs font-medium uppercase tracking-wider">
                    {cfg.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Separator orientation="vertical" className="h-8 hidden lg:block" />

            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[300px]">
              <div className="w-[160px]">
                <Select 
                  value={state.filters.readStatusFilter} 
                  onValueChange={(val) => handlers.handleFormFieldChange('readStatusFilter', val as NotificationReadStatus | 'ALL')}
                >
                  <SelectTrigger className="h-10 bg-card border-input focus:ring-primary">
                    <SelectValue placeholder="Read Status" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border bg-popover shadow-md">
                    <SelectItem value="ALL" className="rounded-none">All Status</SelectItem>
                    <SelectItem value="UNREAD" className="rounded-none">Unread</SelectItem>
                    <SelectItem value="READ" className="rounded-none">Read</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2 bg-card border border-input rounded-md px-3 h-10 w-[300px]">
                <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                <Input 
                  type="date" 
                  value={state.filters.startDate}
                  onChange={(e) => handlers.handleFormFieldChange('startDate', e.target.value)}
                  className="border-none focus-visible:ring-0 p-0 text-sm bg-transparent h-full uppercase"
                />
                <span className="text-muted-foreground">→</span>
                <Input 
                  type="date" 
                  value={state.filters.endDate}
                  onChange={(e) => handlers.handleFormFieldChange('endDate', e.target.value)}
                  className="border-none focus-visible:ring-0 p-0 text-sm bg-transparent h-full uppercase"
                />
              </div>

              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="text" 
                  value={state.localKeyword}
                  onChange={handlers.handleKeywordChange}
                  onCompositionStart={handlers.handleCompositionStart}
                  onCompositionEnd={handlers.handleCompositionEnd}
                  placeholder="Search notifications..."
                  className="pl-10 h-10 bg-card border-input focus-visible:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full" data-controller-name="Notification List Table">
        <div className="container mx-auto px-8 py-8">
          <Card className="border border-border bg-card overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent border-b border-border">
                  <TableHead className="w-[180px] font-bold text-xs uppercase tracking-widest text-muted-foreground py-4">Status & Type</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-widest text-muted-foreground py-4">Message Details</TableHead>
                  <TableHead className="w-[200px] font-bold text-xs uppercase tracking-widest text-muted-foreground py-4">Reference</TableHead>
                  <TableHead className="w-[180px] font-bold text-xs uppercase tracking-widest text-muted-foreground py-4">Timestamp</TableHead>
                  <TableHead className="w-[240px] text-right font-bold text-xs uppercase tracking-widest text-muted-foreground py-4">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-[400px] text-center">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                        <p className="text-muted-foreground font-medium">Synchronizing industrial data...</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : state.list.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-[400px] text-center">
                      <div className="flex flex-col items-center justify-center space-y-4 max-w-sm mx-auto">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                          <Filter className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-lg font-semibold">No notifications found</h3>
                          <p className="text-sm text-muted-foreground">Adjust your filters or keywords to find what you're looking for.</p>
                        </div>
                        <Button 
                          variant="outline" 
                          onClick={handlers.handleClearFilters}
                          className="mt-4 hover:bg-accent"
                        >
                          Reset Filters
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  state.list.map(item => {
                    const typeCfg = TYPE_CONFIG[item.notification_type];
                    const isUnread = item.read_status === 'UNREAD';
                    
                    return (
                      <TableRow key={item.notification_id} className={`group border-b border-border/50 hover:bg-muted/30 transition-colors ${isUnread ? 'bg-primary/[0.02]' : ''}`}>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div className={`p-2 rounded-md ${isUnread ? 'bg-primary/20' : 'bg-muted'}`}>
                                {React.cloneElement(typeCfg.icon as React.ReactElement<{ className?: string }>, { className: `w-4 h-4 ${isUnread ? 'text-primary' : 'text-muted-foreground'}` })}
                              </div>
                              {isUnread && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary border-2 border-card"></span>
                                </span>
                              )}
                            </div>
                            <span className={`text-xs font-bold uppercase tracking-tight ${isUnread ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {typeCfg.label}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="space-y-1">
                            <h4 className={`text-sm font-semibold line-clamp-1 ${isUnread ? 'text-primary' : 'text-foreground'}`}>
                              {item.notification_title}
                            </h4>
                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {item.notification_message}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          {item.related_type ? (
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-[10px] bg-muted/50 border-border text-muted-foreground px-2 py-0">
                                {item.related_type}
                              </Badge>
                              <span className="text-xs font-mono text-foreground/80">#{item.related_id}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">— No Reference —</span>
                          )}
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-foreground">
                              {new Date(item.created_at).toLocaleDateString()}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className={`h-8 w-8 p-0 hover:bg-accent hover:text-accent-foreground rounded-full`}
                              onClick={() => handlers.handleToggleRead(item.notification_id, item.read_status)}
                              title={isUnread ? "Mark as Read" : "Mark as Unread"}
                            >
                              {isUnread ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                            </Button>
                            <Button 
                              variant="secondary"
                              size="sm"
                              disabled={!item.related_type}
                              onClick={() => handlers.handleViewRecord(item)}
                              className="h-8 text-xs font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                            >
                              <Eye className="w-3.5 h-3.5 mr-1.5" />
                              View
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>

            {/* Pagination Footer */}
            <div className="p-4 bg-muted/30 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <span className="text-xs text-muted-foreground font-medium">
                  Showing {state.list.length} of <span className="text-foreground">{state.total}</span> records
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">Per page:</span>
                  <Select 
                    value={String(state.pageSize)} 
                    onValueChange={(val) => {
                      handlers.setPageSize(Number(val));
                      handlers.setPage(1);
                    }}
                  >
                    <SelectTrigger className="h-8 w-[80px] text-xs bg-card border-border">
                      <SelectValue placeholder="10" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border">
                      <SelectItem value="10" className="text-xs">10</SelectItem>
                      <SelectItem value="20" className="text-xs">20</SelectItem>
                      <SelectItem value="50" className="text-xs">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Button 
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 border-border hover:bg-accent"
                  disabled={state.page <= 1} 
                  onClick={() => handlers.setPage(1)}
                >
                  <ChevronsLeft className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 border-border hover:bg-accent"
                  disabled={state.page <= 1} 
                  onClick={() => handlers.setPage(p => p - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                
                <div className="px-4 py-1.5 rounded-md bg-card border border-border text-xs font-semibold min-w-[100px] text-center">
                  Page {state.page} <span className="text-muted-foreground mx-1">/</span> {state.totalPages}
                </div>

                <Button 
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 border-border hover:bg-accent"
                  disabled={state.page >= state.totalPages} 
                  onClick={() => handlers.setPage(p => p + 1)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 border-border hover:bg-accent"
                  disabled={state.page >= state.totalPages} 
                  onClick={() => handlers.setPage(state.totalPages)}
                >
                  <ChevronsRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
