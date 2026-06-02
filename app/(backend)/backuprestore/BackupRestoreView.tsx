'use client'

import React from 'react'
import { 
  Database, 
  History, 
  Plus, 
  Search, 
  Info, 
  AlertTriangle, 
  ChevronRight, 
  Calendar,
  User,
  HardDrive,
  FileText,
  Clock,
  ShieldAlert
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from "@/components/ui/sheet"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination"
import { Separator } from "@/components/ui/separator"

import type { BackupRestoreState, BackupRestoreHandlers } from '@/backend/hooks/useBackupRestore'

interface Props {
  state: BackupRestoreState
  handlers: BackupRestoreHandlers
}

/**
 * BackupRestoreView - Industrial Dark ERP Backup & Restore Management
 * Professional control center for system data integrity.
 */
export const BackupRestoreView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Area */}
      <section className="border-b bg-card/50" data-controller-name="Page Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-header font-bold tracking-tight flex items-center gap-2">
                <Database className="w-8 h-8 text-primary" />
                Backup & Restore Management
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {state.statsLoading ? (
                  <div className="animate-pulse h-4 w-48 bg-muted rounded" />
                ) : state.stats ? (
                  <>
                    <span className="flex items-center gap-1.5">
                      Total Snapshots: <span className="text-foreground font-semibold">{state.stats.total_snapshots}</span>
                    </span>
                    <Separator orientation="vertical" className="h-3" />
                    <span className="flex items-center gap-1.5">
                      Last Success: <span className="text-foreground font-semibold">{state.formatDateTime(state.stats.last_successful_backup_at)}</span>
                    </span>
                  </>
                ) : (
                  <span>System metrics currently unavailable</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                onClick={handlers.navigateToAuditLogs}
                className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border"
              >
                <History className="w-4 h-4 mr-2" />
                View Audit Logs
              </Button>

              <Dialog open={state.isCreateDialogOpen} onOpenChange={handlers.setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Manual Snapshot
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] border-border bg-card">
                  <DialogHeader>
                    <DialogTitle className="font-header text-xl">Create Manual Snapshot</DialogTitle>
                    <DialogDescription className="text-muted-foreground pt-2">
                      Initialize a cold backup of the current system state. This operation may consume significant disk space.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Snapshot Notes
                      </label>
                      <Textarea 
                        placeholder="e.g., Pre-deployment backup - Version 2.4.0" 
                        value={state.createNotes}
                        onChange={(e) => handlers.setCreateNotes(e.target.value)}
                        disabled={state.isCreating}
                        className="min-h-[120px] resize-none border-input focus:ring-primary"
                      />
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => handlers.setIsCreateDialogOpen(false)} 
                      disabled={state.isCreating}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handlers.submitCreateSnapshot} 
                      disabled={state.isCreating}
                      className="bg-primary text-primary-foreground"
                    >
                      {state.isCreating ? "Initializing..." : "Confirm Creation"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Information & Policy Section */}
      <section className="bg-muted/30" data-controller-name="Backup Policy Notice">
        <div className="container mx-auto px-8 py-6">
          <Alert className="border-warning/30 bg-warning/5 text-warning-foreground items-start">
            <Info className="h-5 w-5 text-warning" />
            <AlertTitle className="font-header font-semibold text-warning ml-2">Backup Policy & System Integrity</AlertTitle>
            <AlertDescription className="text-warning/90 mt-1 ml-2 text-sm leading-relaxed">
              Snapshots capture the entire database state at a specific point in time. 
              <strong> All restore operations are strictly manual and inherently destructive.</strong> Restoring a snapshot will irrevocably overwrite current database data and immediately disconnect all active users. Regular automated snapshots are managed via the system crontab.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* 3. Main Data Workspace (Snapshots Matrix) */}
      <section className="bg-background" data-controller-name="Snapshots Matrix">
        <div className="container mx-auto px-8 py-8 space-y-6">
          {/* Data Control Bar */}
          <div className="flex flex-wrap items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
            <div className="relative flex-grow max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                className="pl-10 h-10"
                placeholder="Search Snapshot Code..." 
                value={state.localKeyword}
                onChange={handlers.handleSearchChange}
                onCompositionStart={handlers.handleSearchCompositionStart}
                onCompositionEnd={handlers.handleSearchCompositionEnd}
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-background border rounded-md px-3 h-10">
                <Calendar className="w-4 h-4 text-muted-foreground mr-2" />
                <input 
                  type="date" 
                  className="bg-transparent border-none text-sm focus:outline-none focus:ring-0 text-foreground"
                  value={state.filters.start_date || ''} 
                  onChange={(e) => handlers.handleDateChange('start_date', e.target.value)} 
                />
                <span className="mx-2 text-muted-foreground">to</span>
                <input 
                  type="date" 
                  className="bg-transparent border-none text-sm focus:outline-none focus:ring-0 text-foreground"
                  value={state.filters.end_date || ''} 
                  onChange={(e) => handlers.handleDateChange('end_date', e.target.value)} 
                />
              </div>

              <Select value={state.filters.status || 'ALL'} onValueChange={handlers.handleStatusChange}>
                <SelectTrigger className="w-[180px] h-10">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  <SelectItem value="PENDING">{state.STATUS_LABELS.PENDING}</SelectItem>
                  <SelectItem value="SUCCESS">{state.STATUS_LABELS.SUCCESS}</SelectItem>
                  <SelectItem value="FAILED">{state.STATUS_LABELS.FAILED}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Data Table */}
          <Card className="border-border shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-b">
                    <TableHead className="w-[200px] font-header text-xs uppercase text-muted-foreground py-4">Snapshot Code</TableHead>
                    <TableHead className="font-header text-xs uppercase text-muted-foreground">Created At</TableHead>
                    <TableHead className="font-header text-xs uppercase text-muted-foreground">Created By</TableHead>
                    <TableHead className="font-header text-xs uppercase text-muted-foreground">File Size</TableHead>
                    <TableHead className="font-header text-xs uppercase text-muted-foreground max-w-[200px]">Notes</TableHead>
                    <TableHead className="font-header text-xs uppercase text-muted-foreground">Status</TableHead>
                    <TableHead className="text-right font-header text-xs uppercase text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.listLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={7} className="h-16 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                            <span className="text-muted-foreground animate-pulse">Loading manufacturing data...</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                        No snapshots found within the specified criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((item) => (
                      <TableRow key={item.snapshot_id} className="group transition-colors hover:bg-muted/30">
                        <TableCell className="font-mono font-medium text-primary">
                          <button 
                            onClick={() => handlers.navigateToSnapshot(item.snapshot_id)}
                            className="hover:underline text-left"
                          >
                            {item.snapshot_code}
                          </button>
                        </TableCell>
                        <TableCell className="text-sm">
                          {state.formatDateTime(item.created_at)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center border text-[10px]">
                              <User className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <span className="text-sm">{item.created_by_name || 'System Auto'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {state.formatBytes(item.snapshot_file_size)}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground truncate max-w-[200px]">
                          {item.snapshot_notes || <span className="italic opacity-50">No notes</span>}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            className={`
                              ${item.snapshot_status === 'SUCCESS' ? 'bg-success text-success-foreground hover:bg-success' : ''}
                              ${item.snapshot_status === 'FAILED' ? 'bg-destructive text-destructive-foreground hover:bg-destructive' : ''}
                              ${item.snapshot_status === 'PENDING' ? 'bg-info text-info-foreground hover:bg-info' : ''}
                              shadow-none px-2.5 py-0.5 font-medium
                            `}
                          >
                            {state.STATUS_LABELS[item.snapshot_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="hover:bg-accent hover:text-accent-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handlers.navigateToSnapshot(item.snapshot_id)}
                          >
                            Details
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            <div className="px-6 py-4 border-t flex items-center justify-between bg-muted/20">
              <div className="text-sm text-muted-foreground">
                Displaying page <span className="text-foreground font-semibold">{state.filters.page}</span> of {state.totalPages || 1}
                <span className="mx-2">•</span>
                Total records: <span className="text-foreground font-semibold">{state.total}</span>
              </div>
              <Pagination className="mx-0 w-auto">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      onClick={() => state.filters.page > 1 && handlers.handlePageChange(state.filters.page - 1)} 
                      aria-disabled={state.filters.page <= 1}
                      className={state.filters.page <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext 
                      onClick={() => state.filters.page < state.totalPages && handlers.handlePageChange(state.filters.page + 1)} 
                      aria-disabled={state.filters.page >= state.totalPages}
                      className={state.filters.page >= state.totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Snapshot Detail & Restore Panel */}
      <Sheet open={state.isSheetOpen} onOpenChange={(open) => !open && handlers.closeSheet()}>
        <SheetContent className="sm:max-w-[540px] bg-card border-l overflow-y-auto custom-scrollbar">
          <SheetHeader className="pb-6 border-b">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-2xl font-header font-bold flex items-center gap-2">
                Snapshot Detail
              </SheetTitle>
              {state.detailData && (
                <Badge 
                  className={`
                    ${state.detailData.snapshot_status === 'SUCCESS' ? 'bg-success text-success-foreground' : ''}
                    ${state.detailData.snapshot_status === 'FAILED' ? 'bg-destructive text-destructive-foreground' : ''}
                    ${state.detailData.snapshot_status === 'PENDING' ? 'bg-info text-info-foreground' : ''}
                  `}
                >
                  {state.STATUS_LABELS[state.detailData.snapshot_status]}
                </Badge>
              )}
            </div>
            <SheetDescription className="text-muted-foreground">
              Review binary metadata and initiate disaster recovery procedures.
            </SheetDescription>
          </SheetHeader>
          
          {state.detailLoading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-4">
              <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full" />
              <p className="text-muted-foreground">Fetching snapshot metadata...</p>
            </div>
          ) : !state.detailData ? (
            <div className="py-20 text-center text-muted-foreground">
              <p>Metadata records are missing or corrupted.</p>
            </div>
          ) : (
            <div className="py-8 space-y-10">
              {/* Section A: Snapshot Metadata */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <HardDrive className="w-4 h-4" />
                  Binary Metadata
                </h3>
                <Card className="border shadow-none bg-muted/20">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2 divide-x divide-y border-b last:border-b-0">
                      <div className="p-4 space-y-1">
                        <span className="text-xs text-muted-foreground">File Name</span>
                        <p className="text-sm font-mono truncate">{state.detailData.snapshot_file_name || 'N/A'}</p>
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="text-xs text-muted-foreground">File Size</span>
                        <p className="text-sm font-medium">{state.formatBytes(state.detailData.snapshot_file_size)}</p>
                      </div>
                      <div className="p-4 space-y-1 border-b-0">
                        <span className="text-xs text-muted-foreground">Creation Date</span>
                        <p className="text-sm font-medium">{state.formatDateTime(state.detailData.created_at)}</p>
                      </div>
                      <div className="p-4 space-y-1 border-b-0">
                        <span className="text-xs text-muted-foreground">Operator</span>
                        <p className="text-sm font-medium">{state.detailData.created_by_name || 'System Daemon'}</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <FileText className="w-3.5 h-3.5" />
                        Notes
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed bg-background/50 p-3 rounded border italic">
                        {state.detailData.snapshot_notes || 'No operator notes attached to this record.'}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Section B: Audit Trail */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Audit Trail
                </h3>
                <Button 
                  variant="outline" 
                  className="w-full justify-between h-12 border-dashed hover:bg-muted/50"
                  onClick={handlers.navigateToSnapshotAudit}
                >
                  <span className="flex items-center gap-2">
                    View detailed lifecycle logs for this snapshot
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Section C: Destructive Action Zone */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2 text-destructive">
                  <ShieldAlert className="w-5 h-5" />
                  <h3 className="text-sm font-bold uppercase tracking-widest">Restore Operations</h3>
                </div>
                
                <Card className="border-destructive/30 bg-destructive/5 overflow-hidden">
                  <CardHeader className="bg-destructive/10 border-b border-destructive/20 py-4">
                    <CardTitle className="text-base text-destructive flex items-center gap-2">
                      Critical System Recovery
                    </CardTitle>
                    <CardDescription className="text-destructive/80 font-medium">
                      Overwrite current live database with snapshot <span className="font-mono bg-destructive/20 px-1 rounded">{state.detailData.snapshot_code}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle className="font-bold">Irreversible Action</AlertTitle>
                      <AlertDescription className="text-xs opacity-90">
                        This will terminate all current sessions. Data modified since this snapshot was created will be lost permanently.
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        To proceed, type the snapshot code exactly as shown below:
                      </p>
                      <div className="bg-muted px-4 py-3 rounded border font-mono text-center text-lg select-all tracking-widest">
                        {state.detailData.snapshot_code}
                      </div>
                      <Input 
                        placeholder="Verification code required..." 
                        className="bg-background border-destructive/30 focus:ring-destructive h-12 text-center text-lg font-mono uppercase"
                        value={state.restoreConfirmCode}
                        onChange={handlers.handleRestoreCodeChange}
                        disabled={state.detailData.snapshot_status !== 'SUCCESS' || state.isRestoring}
                      />
                    </div>

                    <Button 
                      variant="destructive" 
                      className="w-full h-12 text-md font-bold shadow-lg shadow-destructive/20"
                      disabled={state.isRestoreDisabled || state.isRestoring} 
                      onClick={handlers.submitRestoreSnapshot}
                    >
                      {state.isRestoring ? "Executing Recovery..." : "Initiate System Restore"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
