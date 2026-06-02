'use client';

import React from 'react';
import { Database, History, Plus, Search, Info, AlertTriangle, ChevronRight, Calendar, User, HardDrive, FileText, Clock, ShieldAlert, Terminal, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import type { BackupRestoreState, BackupRestoreHandlers } from '@/backend/hooks/useBackupRestore';
interface Props {
  state: BackupRestoreState;
  handlers: BackupRestoreHandlers;
}
export const BackupRestoreView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body antialiased" data-api-unique-id='backuprestoreview-r45b482435fa2f2f9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
      {/* 1. Page Header Area */}
      <section className="w-full border-b bg-white" data-controller-name="System Control Header" data-api-unique-id='backuprestoreview-rbf90a8fbcd6f370a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='backuprestoreview-r94319a7dfd8cd39f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id='backuprestoreview-r49e91daa679940ec-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            <div className="space-y-2" data-api-unique-id='backuprestoreview-rf8825a39dc027954-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <div className="flex items-center gap-3" data-api-unique-id='backuprestoreview-r05c868297e77f933-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <div className="p-2.5 bg-primary/10 rounded-lg" data-api-unique-id='backuprestoreview-r0444d3ab12851248-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <Database className="w-6 h-6 text-primary" data-api-unique-id='backuprestoreview-r26fa46d879f883a2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                </div>
                <h1 className="text-2xl font-header font-bold tracking-tight text-foreground" data-api-unique-id='backuprestoreview-r38b3bdf8928dfba5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  Data Persistence & Recovery
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm" data-api-unique-id='backuprestoreview-rd20140dff461364c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                {state.statsLoading ? <div className="flex items-center gap-2" data-api-unique-id='backuprestoreview-r95d27e272ea4d083-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <div className="animate-pulse h-4 w-32 bg-muted rounded" data-api-unique-id='backuprestoreview-r0ec5eca5998d0482-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    <Separator orientation="vertical" className="h-3" data-api-unique-id='backuprestoreview-rc90464ac451fd807-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    <div className="animate-pulse h-4 w-40 bg-muted rounded" data-api-unique-id='backuprestoreview-r4c0edb0556c99a39-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                  </div> : state.stats ? <>
                    <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id='backuprestoreview-r52362dd8d5a385a6-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <Activity className="w-4 h-4" data-api-unique-id='backuprestoreview-r582246c353c3c8a3-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                      Total Snapshots: <span className="text-foreground font-semibold" data-api-unique-id='backuprestoreview-r4f2dceff5130a814-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>{state.stats.total_snapshots}</span>
                    </div>
                    <Separator orientation="vertical" className="h-4 hidden sm:block" data-api-unique-id='backuprestoreview-r07f53179439e8d6f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    <div className="flex items-center gap-2 text-muted-foreground" data-api-unique-id='backuprestoreview-r10f2b4f6f5053589-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <Clock className="w-4 h-4" data-api-unique-id='backuprestoreview-r680d0b059b71ddf2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                      Last Integrity Sync: <span className="text-foreground font-semibold" data-api-unique-id='backuprestoreview-r3db72ef1b121bb9d-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>{state.formatDateTime(state.stats.last_successful_backup_at)}</span>
                    </div>
                  </> : <span className="text-destructive font-medium" data-api-unique-id='backuprestoreview-rc1dbbc74cd0cec30-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Metric Sync Failure</span>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='backuprestoreview-re6b706143fba16e0-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <Button variant="outline" onClick={handlers.navigateToAuditLogs} className="h-10 px-4 border-input hover:bg-secondary hover:text-secondary-foreground transition-all" data-api-unique-id='backuprestoreview-rfb5c78bc6e119799-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <History className="w-4 h-4 mr-2" data-api-unique-id='backuprestoreview-r567483846816271b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                Audit Trail
              </Button>

              <Dialog open={state.isCreateDialogOpen} onOpenChange={handlers.setIsCreateDialogOpen} data-api-unique-id='backuprestoreview-r60e958ff9ea0b45f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <DialogTrigger asChild data-api-unique-id='backuprestoreview-r0a663aa667b7b984-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <Button className="h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all" data-api-unique-id='backuprestoreview-r781aa55282525989-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <Plus className="w-4 h-4 mr-2" data-api-unique-id='backuprestoreview-r5cd8fafca4da4c43-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    Manual Snapshot
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden border-none shadow-2xl" data-api-unique-id='backuprestoreview-r1e391900ddd4e20b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <DialogHeader className="p-6 bg-secondary/50" data-api-unique-id='backuprestoreview-r8425323e4163082f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <DialogTitle className="font-header text-xl flex items-center gap-2" data-api-unique-id='backuprestoreview-re3c9411f3de5f3b9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <Terminal className="w-5 h-5 text-primary" data-api-unique-id='backuprestoreview-r2cef480df2fb6cbd-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                      Initialize Manual Backup
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground pt-1" data-api-unique-id='backuprestoreview-rc1100272058312c6-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      Full-state cold backup. System resources may experience transient overhead during execution.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="p-6 space-y-4" data-api-unique-id='backuprestoreview-r887f0c5dee204b4b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <div className="space-y-2" data-api-unique-id='backuprestoreview-rf6c0b1dea59a5918-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='backuprestoreview-re5fad1e953af96ad-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        Operational Metadata
                      </label>
                      <Textarea placeholder="Define backup scope or reason (e.g., Pre-Patch Maintenance)..." value={state.createNotes} onChange={e => handlers.setCreateNotes(e.target.value)} disabled={state.isCreating} className="min-h-[120px] bg-background border-input focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none" data-api-unique-id='backuprestoreview-rb6defec62858c5be-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    </div>
                  </div>
                  <DialogFooter className="p-6 bg-muted/20 border-t flex gap-3" data-api-unique-id='backuprestoreview-r59d012323df73913-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <Button variant="ghost" onClick={() => handlers.setIsCreateDialogOpen(false)} disabled={state.isCreating} className="flex-1" data-api-unique-id='backuprestoreview-r0ef164bafc34e860-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      Abort
                    </Button>
                    <Button onClick={handlers.submitCreateSnapshot} disabled={state.isCreating} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='backuprestoreview-r36d4237cc0145f2f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      {state.isCreating ? "Executing..." : "Confirm Deployment"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Advisory Section */}
      <section className="w-full bg-white" data-controller-name="Operational Advisory" data-api-unique-id='backuprestoreview-r1cddc8d452833fee-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
        <div className="container mx-auto px-8 py-2" data-api-unique-id='backuprestoreview-r622273af3662157e-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
          <Alert className="border-accent bg-accent/20 text-accent-foreground py-4 rounded-lg flex items-start gap-4" data-api-unique-id='backuprestoreview-r39ba44599398955d-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            <Info className="h-5 w-5 mt-0.5 shrink-0" data-api-unique-id='backuprestoreview-ra96ad9c31266764e-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
            <div className="space-y-1" data-api-unique-id='backuprestoreview-re8e53f208a5a0785-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <AlertTitle className="font-header font-bold leading-tight" data-api-unique-id='backuprestoreview-r88a48dc3eeb73933-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Critical Infrastructure Notice</AlertTitle>
              <AlertDescription className="text-sm leading-relaxed opacity-90" data-api-unique-id='backuprestoreview-r31243050bacafe67-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                Snapshots represent immutable state points. <span className="font-semibold underline" data-api-unique-id='backuprestoreview-r62a765482bb4ceb7-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Restore operations are destructive</span>: existing live data will be purged and replaced. Active sessions will be terminated immediately upon execution.
              </AlertDescription>
            </div>
          </Alert>
        </div>
      </section>

      {/* 3. Main Workspace */}
      <section className="w-full bg-background" data-controller-name="Snapshot Registry" data-api-unique-id='backuprestoreview-r1c3dd3365337a443-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
        <div className="container mx-auto px-8 py-8 space-y-6" data-api-unique-id='backuprestoreview-rccf755d02c5e19ed-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
          {/* Advanced Filtering Grid */}
          <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-border shadow-sm" data-api-unique-id='backuprestoreview-re5d8547b6f962cec-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            <div className="relative min-w-[320px] flex-1" data-api-unique-id='backuprestoreview-r206548ee6dccb596-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" data-api-unique-id='backuprestoreview-r6a03d809929ada41-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
              <Input className="pl-10 h-11 bg-muted/30 border-none focus-visible:ring-1 focus-visible:ring-primary/30" placeholder="Query snapshot identifier..." value={state.localKeyword} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleSearchCompositionStart} onCompositionEnd={handlers.handleSearchCompositionEnd} data-api-unique-id='backuprestoreview-rdac12a053d22c0e9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='backuprestoreview-rac69e1af258d86f2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <div className="flex items-center bg-muted/30 border border-transparent rounded-lg px-3 h-11 focus-within:border-primary/30 transition-all" data-api-unique-id='backuprestoreview-re3e7736e30c7bb92-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <Calendar className="w-4 h-4 text-muted-foreground mr-3" data-api-unique-id='backuprestoreview-r4f36de8b4a2ae7e9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                <input type="date" className="bg-transparent border-none text-sm focus:outline-none text-foreground w-[120px]" value={state.filters.start_date || ''} onChange={e => handlers.handleDateChange('start_date', e.target.value)} data-api-unique-id='backuprestoreview-r587a1cb82337f3bf-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                <span className="mx-2 text-muted-foreground font-mono text-xs" data-api-unique-id='backuprestoreview-rd81c85327945d0df-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>→</span>
                <input type="date" className="bg-transparent border-none text-sm focus:outline-none text-foreground w-[120px]" value={state.filters.end_date || ''} onChange={e => handlers.handleDateChange('end_date', e.target.value)} data-api-unique-id='backuprestoreview-r71952459a13d03cf-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
              </div>

              <Select value={state.filters.status || 'ALL'} onValueChange={handlers.handleStatusChange} data-api-unique-id='backuprestoreview-r840213b7733e6731-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <SelectTrigger className="w-[180px] h-11 bg-muted/30 border-none" data-api-unique-id='backuprestoreview-rb023740afd4d8b6b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <SelectValue placeholder="Status: All" data-api-unique-id='backuprestoreview-rd5a66ef4ab32e642-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='backuprestoreview-r9c3da67d74eb014a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <SelectItem value="ALL" data-api-unique-id='backuprestoreview-r09ac8fd3e066e766-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>All Manifests</SelectItem>
                  <SelectItem value="PENDING" data-api-unique-id='backuprestoreview-r29747d5dd8ead971-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Pending Batch</SelectItem>
                  <SelectItem value="SUCCESS" data-api-unique-id='backuprestoreview-rf2eaa6de20c511d8-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Success Only</SelectItem>
                  <SelectItem value="FAILED" data-api-unique-id='backuprestoreview-rc0c61b668be7aecb-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Failure Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Data Presentation */}
          <Card className="border-border shadow-sm overflow-hidden bg-white" data-api-unique-id='backuprestoreview-r5df807801022e26c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            <div className="overflow-x-auto" data-api-unique-id='backuprestoreview-r080b401633c285e5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <Table data-api-unique-id='backuprestoreview-r448a60df11dd7131-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <TableHeader className="bg-muted/40" data-api-unique-id='backuprestoreview-r95461e479f0611d5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <TableRow className="border-b hover:bg-transparent" data-api-unique-id='backuprestoreview-rdd3e55e153c75d2e-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <TableHead className="w-[180px] h-12 font-header text-[11px] uppercase tracking-widest text-muted-foreground px-6" data-api-unique-id='backuprestoreview-r9dadb32dfc491d39-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Identifier</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='backuprestoreview-r79d293b83a3d5d2e-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Timestamp</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='backuprestoreview-r214ae660caec6aae-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Principal</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='backuprestoreview-r5280ef0ddd25570f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Data Volume</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='backuprestoreview-rbfcc160d420cbd69-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Status</TableHead>
                    <TableHead className="text-right font-header text-[11px] uppercase tracking-widest text-muted-foreground px-6" data-api-unique-id='backuprestoreview-r8b8be101cd989870-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Management</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='backuprestoreview-r66739f3162da5f4f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  {state.listLoading ? Array.from({
                  length: 6
                }).map((_, index) => <TableRow key={index} data-api-unique-id='backuprestoreview-raca8edd4e2009302-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                        <TableCell colSpan={6} className="h-16 px-6" data-api-unique-id='backuprestoreview-re2124598a7bb76c2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          <div className="flex items-center gap-3 animate-pulse" data-api-unique-id='backuprestoreview-r7e5f5aab8dc6b117-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                            <div className="h-4 w-4 bg-muted rounded-full" data-api-unique-id='backuprestoreview-rea2d582357b20cd8-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1' />
                            <div className="h-4 flex-1 bg-muted rounded" data-api-unique-id='backuprestoreview-r1d8198ca8272543b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1' />
                          </div>
                        </TableCell>
                      </TableRow>) : state.list.length === 0 ? <TableRow data-api-unique-id='backuprestoreview-ra91d82d2c2f6f212-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <TableCell colSpan={6} className="h-48 text-center" data-api-unique-id='backuprestoreview-r8bb9b0c388ac8a68-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        <div className="flex flex-col items-center justify-center text-muted-foreground gap-2" data-api-unique-id='backuprestoreview-r27035b26cce48c30-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                          <Database className="w-10 h-10 opacity-20" data-api-unique-id='backuprestoreview-r29e82be36db3b9ca-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                          <p className="text-sm font-medium" data-api-unique-id='backuprestoreview-rff0e07215ff1bd0b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>No records matching deployment criteria.</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.snapshot_id} className="group hover:bg-muted/20 transition-colors" data-api-unique-id='backuprestoreview-r63e1710c18ed15d8-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                        <TableCell className="px-6 font-mono text-sm font-bold text-primary" data-api-unique-id='backuprestoreview-r510e2d28b404e91a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          <button onClick={() => handlers.navigateToSnapshot(item.snapshot_id)} className="hover:underline underline-offset-4 decoration-primary/40" data-api-unique-id='backuprestoreview-r12d949e7aec194d9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                            {item.snapshot_code}
                          </button>
                        </TableCell>
                        <TableCell className="text-sm text-foreground/80" data-api-unique-id='backuprestoreview-rb023ceb3e28a35f2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          {state.formatDateTime(item.created_at)}
                        </TableCell>
                        <TableCell data-api-unique-id='backuprestoreview-r26f52fc7db5d10a5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2" data-api-unique-id='backuprestoreview-r1122f54d400f5f0a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                            <div className="h-7 w-7 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground ring-1 ring-border" data-api-unique-id='backuprestoreview-r4adec4f00b3d8f61-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                              <User className="w-4 h-4" data-api-unique-id='backuprestoreview-r5c796d5f9206df5c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1' />
                            </div>
                            <span className="text-sm font-medium" data-api-unique-id='backuprestoreview-r7ff518cd37325cd3-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>{item.created_by_name || 'System Engine'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm font-mono text-muted-foreground" data-api-unique-id='backuprestoreview-r275faf12c6224540-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          {state.formatBytes(item.snapshot_file_size)}
                        </TableCell>
                        <TableCell data-api-unique-id='backuprestoreview-r8a28db984cbbdc9c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          <Badge variant="outline" className={`
                              px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase
                              ${item.snapshot_status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                              ${item.snapshot_status === 'FAILED' ? 'bg-rose-50 text-rose-700 border-rose-200' : ''}
                              ${item.snapshot_status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
                            `} data-api-unique-id='backuprestoreview-r347161a8cdce2477-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                            {state.STATUS_LABELS[item.snapshot_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right px-6" data-api-unique-id='backuprestoreview-ref11eba7d12a29d7-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-primary hover:bg-primary/5 opacity-0 group-hover:opacity-100 transition-all" onClick={() => handlers.navigateToSnapshot(item.snapshot_id)} data-api-unique-id='backuprestoreview-r46a18878b2a22ff6-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                            Inspect
                            <ChevronRight className="w-4 h-4 ml-1" data-api-unique-id='backuprestoreview-ra9a6ad104040e4e1-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1' />
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            <div className="px-6 py-4 border-t flex items-center justify-between bg-white" data-api-unique-id='backuprestoreview-r742e7ffa53be8c2f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <div className="text-[13px] text-muted-foreground font-medium" data-api-unique-id='backuprestoreview-rb23982ac793783c3-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                Page <span className="text-foreground" data-api-unique-id='backuprestoreview-rb646621fca5d2f0c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>{state.filters.page}</span> of {state.totalPages || 1}
                <span className="mx-3 opacity-40" data-api-unique-id='backuprestoreview-r175c72b41c0dd7c0-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>|</span>
                Global Index: <span className="text-foreground" data-api-unique-id='backuprestoreview-rd37629113f17f3db-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>{state.total}</span>
              </div>
              <Pagination className="mx-0 w-auto" data-api-unique-id='backuprestoreview-rbadf6661ddbc0ec8-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <PaginationContent className="gap-2" data-api-unique-id='backuprestoreview-ra09e7bdb82d12614-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <PaginationItem data-api-unique-id='backuprestoreview-rf65c68e7e178e293-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <PaginationPrevious onClick={() => state.filters.page > 1 && handlers.handlePageChange(state.filters.page - 1)} className={`h-9 border-none hover:bg-secondary cursor-pointer ${state.filters.page <= 1 ? "pointer-events-none opacity-40" : ""}`} data-api-unique-id='backuprestoreview-r434a3164aa7c4b6d-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                  </PaginationItem>
                  <PaginationItem data-api-unique-id='backuprestoreview-r906fc0a5a107b71c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <PaginationNext onClick={() => state.filters.page < state.totalPages && handlers.handlePageChange(state.filters.page + 1)} className={`h-9 border-none hover:bg-secondary cursor-pointer ${state.filters.page >= state.totalPages ? "pointer-events-none opacity-40" : ""}`} data-api-unique-id='backuprestoreview-r70eb1273f473c3c5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Inspection & Recovery Sheet */}
      <Sheet open={state.isSheetOpen} onOpenChange={open => !open && handlers.closeSheet()} data-api-unique-id='backuprestoreview-r819a4094ca796b62-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
        <SheetContent className="sm:max-w-[600px] bg-white border-l p-0 flex flex-col" data-api-unique-id='backuprestoreview-rf9fd4b7ad065dfda-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
          <SheetHeader className="p-8 border-b bg-muted/10" data-api-unique-id='backuprestoreview-rd745357455345184-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            <div className="flex items-center justify-between mb-2" data-api-unique-id='backuprestoreview-r806aa53c433ecda2-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              <SheetTitle className="text-xl font-header font-bold flex items-center gap-3" data-api-unique-id='backuprestoreview-rce20108b351f47e8-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <div className="w-2 h-6 bg-primary rounded-full" data-api-unique-id='backuprestoreview-r06728ff7d52708d4-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                Snapshot Insight
              </SheetTitle>
              {state.detailData && <Badge className={`
                  px-3 py-1 text-[11px] font-bold uppercase
                  ${state.detailData.snapshot_status === 'SUCCESS' ? 'bg-primary text-primary-foreground' : ''}
                  ${state.detailData.snapshot_status === 'FAILED' ? 'bg-destructive text-destructive-foreground' : ''}
                  ${state.detailData.snapshot_status === 'PENDING' ? 'bg-secondary text-secondary-foreground' : ''}
                `} data-api-unique-id='backuprestoreview-rcd6bcc5f60dd2a12-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  {state.STATUS_LABELS[state.detailData.snapshot_status]}
                </Badge>}
            </div>
            <SheetDescription className="text-muted-foreground leading-relaxed" data-api-unique-id='backuprestoreview-r2d71df70f46a95be-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
              Verify manifest checksums and binary integrity before initiating disaster recovery protocols.
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar" data-api-unique-id='backuprestoreview-rfc38f054c1ba6092-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
            {state.detailLoading ? <div className="h-full flex flex-col items-center justify-center gap-4 py-20" data-api-unique-id='backuprestoreview-r586fa5f4a44a5228-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <div className="animate-spin h-12 w-12 border-2 border-primary border-t-transparent rounded-full" data-api-unique-id='backuprestoreview-rbae4bdc98f0d557b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                <p className="text-sm font-medium text-muted-foreground tracking-wide" data-api-unique-id='backuprestoreview-r1544bdadccaeb0c3-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Synthesizing Metadata...</p>
              </div> : !state.detailData ? <div className="py-20 text-center border-2 border-dashed rounded-xl border-border" data-api-unique-id='backuprestoreview-rd02e918f9e170d04-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                <AlertTriangle className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" data-api-unique-id='backuprestoreview-r87c9a101b58a7dce-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                <p className="text-muted-foreground font-medium" data-api-unique-id='backuprestoreview-r82cc21732da5216a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Record Corruption Detected or Missing Manifest.</p>
              </div> : <div className="space-y-12" data-api-unique-id='backuprestoreview-r76040f7d4ddbba89-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                {/* Section A: Metadata Grid */}
                <div className="space-y-4" data-api-unique-id='backuprestoreview-rfc090a6b83db03ce-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2" data-api-unique-id='backuprestoreview-r2402a87f1d72f31a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <HardDrive className="w-4 h-4 text-primary" data-api-unique-id='backuprestoreview-ra5eb6fa82df3140c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    Archive Specification
                  </h3>
                  <div className="grid grid-cols-2 gap-px bg-border border border-border rounded-xl overflow-hidden" data-api-unique-id='backuprestoreview-rda26dcf6fd20233a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    {[{
                  label: "Blob Name",
                  value: state.detailData.snapshot_file_name,
                  mono: true
                }, {
                  label: "Data Volume",
                  value: state.formatBytes(state.detailData.snapshot_file_size)
                }, {
                  label: "Commit Date",
                  value: state.formatDateTime(state.detailData.created_at)
                }, {
                  label: "Authorized By",
                  value: state.detailData.created_by_name || 'System Operator'
                }].map((cell, index) => <div key={index} className="bg-white p-5 space-y-1.5" data-api-unique-id='backuprestoreview-rd1dc64ed62c529cb-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                        <span className="text-[10px] font-bold uppercase text-muted-foreground/70" data-api-unique-id='backuprestoreview-rb20f12f1b9de0f0b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='cell'>{cell.label}</span>
                        <p className={`text-sm font-medium truncate ${cell.mono ? 'font-mono text-primary' : 'text-foreground'}`} data-api-unique-id='backuprestoreview-r88399116b3e8d604-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' data-api-in-loop='1'>
                          {cell.value || 'NULL'}
                        </p>
                      </div>)}
                  </div>
                  <div className="bg-muted/30 p-5 rounded-xl border border-border/50" data-api-unique-id='backuprestoreview-r31b021c0c3536098-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground mb-3" data-api-unique-id='backuprestoreview-rc67e7056459e8625-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <FileText className="w-3.5 h-3.5" data-api-unique-id='backuprestoreview-r9f0feb07aec5c73f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                      Operator Statement
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed italic bg-white/50 p-4 rounded-lg border border-border/40" data-api-unique-id='backuprestoreview-re369a1becf7c31a5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      {state.detailData.snapshot_notes || 'No operational notes attached to this manifest.'}
                    </p>
                  </div>
                </div>

                {/* Section B: Lifecycle */}
                <div className="space-y-4" data-api-unique-id='backuprestoreview-r8733fb7c9844238d-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2" data-api-unique-id='backuprestoreview-rb076988ba6fe1034-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <Clock className="w-4 h-4 text-primary" data-api-unique-id='backuprestoreview-r0b67211754e18db9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    Lifecycle Timeline
                  </h3>
                  <Button variant="outline" className="w-full h-14 justify-between px-6 border-dashed bg-secondary/10 hover:bg-secondary/20 hover:border-primary/50 transition-all rounded-xl" onClick={handlers.navigateToSnapshotAudit} data-api-unique-id='backuprestoreview-re31ade1bfc536381-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <span className="text-sm font-semibold" data-api-unique-id='backuprestoreview-r375d37d4f7a36b08-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Inspect execution logs for this instance</span>
                    <ChevronRight className="w-5 h-5 opacity-50" data-api-unique-id='backuprestoreview-rd9a6c2ca9a1a6225-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                  </Button>
                </div>

                {/* Section C: Danger Zone */}
                <div className="space-y-4 pt-4 border-t border-destructive/10" data-api-unique-id='backuprestoreview-r802fef15663c1854-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                  <div className="flex items-center gap-2 text-destructive" data-api-unique-id='backuprestoreview-rac00c69ea1fd0814-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <ShieldAlert className="w-5 h-5" data-api-unique-id='backuprestoreview-r30b29c8115a48ef9-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.2em]" data-api-unique-id='backuprestoreview-rccc0fbdd2ec64e80-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>State Reversion Protocol</h3>
                  </div>
                  
                  <Card className="border-destructive/20 shadow-none bg-rose-50/30 overflow-hidden rounded-2xl" data-api-unique-id='backuprestoreview-r378834f382509382-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                    <CardHeader className="bg-rose-100/40 border-b border-destructive/10 py-5 px-6" data-api-unique-id='backuprestoreview-r0e180542cb5b6d5f-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <CardTitle className="text-base font-bold text-destructive" data-api-unique-id='backuprestoreview-r257ce26ba56f265b-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>System Rollback</CardTitle>
                      <CardDescription className="text-rose-900/70 text-xs font-medium" data-api-unique-id='backuprestoreview-r932725b7ae254f3c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        Deployment target: <span className="font-mono bg-rose-200/50 px-1.5 py-0.5 rounded text-destructive" data-api-unique-id='backuprestoreview-r9d780e63b66989d5-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>{state.detailData.snapshot_code}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6" data-api-unique-id='backuprestoreview-r7339eaf598fff87a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                      <Alert variant="destructive" className="bg-white/80 border-destructive/20 py-4 px-5" data-api-unique-id='backuprestoreview-r7c9f3d68e879187d-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        <AlertTriangle className="h-5 w-5" data-api-unique-id='backuprestoreview-r5b6f7590db6cd4bd-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                        <div className="ml-2" data-api-unique-id='backuprestoreview-r97250a2cef726022-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                          <AlertTitle className="font-bold text-sm" data-api-unique-id='backuprestoreview-r07be3f136670175e-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>Irreversible Operation</AlertTitle>
                          <AlertDescription className="text-[12px] leading-relaxed opacity-90" data-api-unique-id='backuprestoreview-r4b7443b2d9548515-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                            Current database delta since this commit will be permanently erased. Termination of all active nodes is imminent.
                          </AlertDescription>
                        </div>
                      </Alert>

                      <div className="space-y-3" data-api-unique-id='backuprestoreview-rb2d5c60e4c856270-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        <p className="text-[12px] font-semibold text-muted-foreground uppercase tracking-wide" data-api-unique-id='backuprestoreview-r15a7b29ad280274a-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                          Rollback Authorization Code
                        </p>
                        <div className="bg-white border-2 border-dashed border-destructive/20 py-4 rounded-xl font-mono text-center text-xl font-black select-all tracking-[0.3em] text-destructive shadow-inner" data-api-unique-id='backuprestoreview-r629f69c1b8577e6c-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                          {state.detailData.snapshot_code}
                        </div>
                        <Input placeholder="Type identifier to authorize..." className="bg-white border-destructive/30 focus-visible:ring-destructive h-12 text-center text-lg font-mono uppercase font-bold transition-all rounded-xl shadow-sm" value={state.restoreConfirmCode} onChange={handlers.handleRestoreCodeChange} disabled={state.detailData.snapshot_status !== 'SUCCESS' || state.isRestoring} data-api-unique-id='backuprestoreview-r1129ad20cf375432-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                      </div>

                      <Button variant="destructive" className="w-full h-14 text-sm font-bold shadow-lg shadow-destructive/10 rounded-xl hover:scale-[0.99] active:scale-[0.97] transition-all" disabled={state.isRestoreDisabled || state.isRestoring} onClick={handlers.submitRestoreSnapshot} data-api-unique-id='backuprestoreview-re3e353e1b5637701-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                        {state.isRestoring ? <span className="flex items-center gap-2" data-api-unique-id='backuprestoreview-r0a89da9a6289fcf6-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView'>
                            <Activity className="w-4 h-4 animate-spin" data-api-unique-id='backuprestoreview-r92cc5329247bb7c1-s3586829558' data-api-unique-page-name='src/backend/components/BackupRestoreView' />
                            Synchronizing State...
                          </span> : "Execute System Rollback"}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>}
          </div>
        </SheetContent>
      </Sheet>
    </div>;
};