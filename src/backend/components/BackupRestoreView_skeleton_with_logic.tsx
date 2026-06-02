'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackupRestore, AuditLogs } from '@/backend/route-params';
import type { BackupStatus, BackupSnapshotItem, GetSnapshotsInput, GetBackupDashboardStatsOutput } from '@/backend/actions/BackupRestore';
import { getSnapshotsList, getSnapshotDetail, getBackupDashboardStats, createSnapshot, restoreSnapshot } from '@/backend/actions/BackupRestore';
import { toast } from "sonner";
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

// ===== 枚举映射 =====
const STATUS_LABELS: Record<BackupStatus, string> = {
  PENDING: 'Pending',
  SUCCESS: 'Success',
  FAILED: 'Failed'
};

// ===== 格式化工具 =====
const formatDateTime = (isoString?: string | null) => {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleString('en-US');
};
const formatBytes = (bytes?: number | null) => {
  if (bytes === null || bytes === undefined) return '-';
  return `${bytes} MB`;
};
export default function BackupRestorePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    snapshotId
  } = BackupRestore.getParams(searchParams);

  // ===== States =====
  const [stats, setStats] = useState<GetBackupDashboardStatsOutput | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [list, setList] = useState<BackupSnapshotItem[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [filters, setFilters] = useState<GetSnapshotsInput>({
    page: 1,
    page_size: 20
  });
  const [detailData, setDetailData] = useState<BackupSnapshotItem | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [createNotes, setCreateNotes] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [restoreConfirmCode, setRestoreConfirmCode] = useState('');
  const [isRestoring, setIsRestoring] = useState(false);

  // Search Input (Scenario A: side-effect via filters change)
  const [localKeyword, setLocalKeyword] = useState('');
  const isComposingKeyword = useRef(false);

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof GetSnapshotsInput,>(field: K, value: GetSnapshotsInput[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
      page: 1
    }));
  }, []);
  const handlePageChange = useCallback((newPage: number) => {
    setFilters(prev => ({
      ...prev,
      page: newPage
    }));
  }, []);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalKeyword(e.target.value);
    if (!isComposingKeyword.current) {
      handleFilterChange('keyword', e.target.value);
    }
  };
  const handleSearchCompositionStart = () => {
    isComposingKeyword.current = true;
  };
  const handleSearchCompositionEnd = () => {
    isComposingKeyword.current = false;
    handleFilterChange('keyword', localKeyword);
  };
  const handleDateChange = (field: 'start_date' | 'end_date', val: string) => {
    handleFilterChange(field, val || undefined);
  };
  const handleStatusChange = (val: string) => {
    handleFilterChange('status', val === 'ALL' ? undefined : val as BackupStatus);
  };
  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await getBackupDashboardStats();
      setStats(data);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setStatsLoading(false);
    }
  }, []);
  const fetchList = useCallback(async () => {
    setListLoading(true);
    try {
      const data = await getSnapshotsList(filters);
      setList(data.list);
      setTotal(data.total);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setListLoading(false);
    }
  }, [filters]);
  const fetchDetail = useCallback(async (id: string) => {
    setDetailLoading(true);
    try {
      const data = await getSnapshotDetail({
        snapshot_id: id
      });
      setDetailData(data.snapshot);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setDetailLoading(false);
    }
  }, []);
  const submitCreateSnapshot = async () => {
    setIsCreating(true);
    try {
      await createSnapshot({
        notes: createNotes
      });
      toast.success('Snapshot creation initiated');
      setIsCreateDialogOpen(false);
      setCreateNotes('');
      fetchStats();
      fetchList();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setIsCreating(false);
    }
  };
  const submitRestoreSnapshot = async () => {
    if (!detailData) return;
    setIsRestoring(true);
    try {
      await restoreSnapshot({
        snapshot_id: detailData.snapshot_id,
        confirmation_code: restoreConfirmCode
      });
      toast.success('System restore sequence initiated successfully');
      setRestoreConfirmCode('');
      BackupRestore.navigateTo(router);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setIsRestoring(false);
    }
  };
  const handleRestoreCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Scenario B: Pure local state update, no side effect
    setRestoreConfirmCode(e.target.value);
  };

  // ===== Effects =====
  useEffect(() => {
    fetchStats();
  }, [fetchStats]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);
  useEffect(() => {
    if (snapshotId) {
      fetchDetail(snapshotId);
    } else {
      setDetailData(null);
      setRestoreConfirmCode('');
    }
  }, [snapshotId, fetchDetail]);

  // ===== Computed =====
  const totalPages = Math.ceil(total / (filters.page_size || 20));
  const isSheetOpen = useMemo(() => !!snapshotId, [snapshotId]);
  const isRestoreDisabled = !detailData || detailData.snapshot_status !== 'SUCCESS' || restoreConfirmCode !== detailData.snapshot_code || isRestoring;

  // ===== Render =====
  return <main data-api-unique-id='backuprestoreview-skeleton-with-logic-rcd9884e156c45fb7-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
      <header data-api-unique-id='backuprestoreview-skeleton-with-logic-r5162acdbaff4cb7f-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
        <div data-api-unique-id='backuprestoreview-skeleton-with-logic-r6cba369fd6b6bef1-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
          <h1 data-api-unique-id='backuprestoreview-skeleton-with-logic-r627320bad374570d-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Backup & Restore Management</h1>
          {statsLoading ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r1e51216ba6a2a5f5-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Loading stats...</p> : stats ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r19f202b869a9357f-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              Total Snapshots: {stats.total_snapshots} | Last Successful Backup: {formatDateTime(stats.last_successful_backup_at)}
            </p> : <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r6f6d5e0d8ca18974-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Stats unavailable</p>}
        </div>
        <div data-api-unique-id='backuprestoreview-skeleton-with-logic-redd8db440d1a15a9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
          <Button variant="secondary" onClick={() => AuditLogs.navigateToWithActionType(router, {
          actionType: 'BACKUP,RESTORE'
        })} data-api-unique-id='backuprestoreview-skeleton-with-logic-red7b750addc8c482-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
            View Audit Logs
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen} data-api-unique-id='backuprestoreview-skeleton-with-logic-re5d5a1d2d4b54c50-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
            <DialogTrigger asChild data-api-unique-id='backuprestoreview-skeleton-with-logic-r6f7ccb070fc7d69c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <Button data-api-unique-id='backuprestoreview-skeleton-with-logic-r3e0c3688f34b6abb-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Create Snapshot</Button>
            </DialogTrigger>
            <DialogContent data-api-unique-id='backuprestoreview-skeleton-with-logic-r9e81f83a5bc6e1a3-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <DialogHeader data-api-unique-id='backuprestoreview-skeleton-with-logic-r9066750ac216fb91-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <DialogTitle data-api-unique-id='backuprestoreview-skeleton-with-logic-r42418cc4e5338d51-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Create Manual Snapshot</DialogTitle>
                <DialogDescription data-api-unique-id='backuprestoreview-skeleton-with-logic-r34f84a9a8e08eddd-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  Start a manual database backup. You can provide optional notes to identify this snapshot later.
                </DialogDescription>
              </DialogHeader>
              <Textarea placeholder="Enter notes (optional)" value={createNotes} onChange={e => setCreateNotes(e.target.value)} disabled={isCreating} data-api-unique-id='backuprestoreview-skeleton-with-logic-r61c11e86db790648-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
              <DialogFooter data-api-unique-id='backuprestoreview-skeleton-with-logic-r99bae26557dd928e-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} disabled={isCreating} data-api-unique-id='backuprestoreview-skeleton-with-logic-r63e9f9e38694f03f-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Cancel</Button>
                <Button onClick={submitCreateSnapshot} disabled={isCreating} data-api-unique-id='backuprestoreview-skeleton-with-logic-r038c141d1ea9386e-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <section data-api-unique-id='backuprestoreview-skeleton-with-logic-rf6d7dc91cd1cdc0c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
        <Alert data-api-unique-id='backuprestoreview-skeleton-with-logic-r2d3789acd5a7aaf0-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
          <AlertTitle data-api-unique-id='backuprestoreview-skeleton-with-logic-r0ac08cebf63b16be-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Backup Policy & System Integrity</AlertTitle>
          <AlertDescription data-api-unique-id='backuprestoreview-skeleton-with-logic-ref5fcba98d985f59-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
            All restore operations are strictly manual and inherently destructive. Restoring a snapshot will irrevocably overwrite current database data and immediately disconnect all active users.
          </AlertDescription>
        </Alert>
      </section>

      <section data-api-unique-id='backuprestoreview-skeleton-with-logic-r97acfe01d7029e8a-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
        <div data-api-unique-id='backuprestoreview-skeleton-with-logic-rc0b44127598d2a07-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
          <Input placeholder="Search Snapshot Code" value={localKeyword} onChange={handleSearchChange} onCompositionStart={handleSearchCompositionStart} onCompositionEnd={handleSearchCompositionEnd} data-api-unique-id='backuprestoreview-skeleton-with-logic-rbc22cf0137a68878-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
          <input type="date" value={filters.start_date || ''} onChange={e => handleDateChange('start_date', e.target.value)} data-api-unique-id='backuprestoreview-skeleton-with-logic-r1bc1c983ada28eb9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
          <input type="date" value={filters.end_date || ''} onChange={e => handleDateChange('end_date', e.target.value)} data-api-unique-id='backuprestoreview-skeleton-with-logic-r3c778d1c31d5accb-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
          <Select value={filters.status || 'ALL'} onValueChange={handleStatusChange} data-api-unique-id='backuprestoreview-skeleton-with-logic-rade8db792633ddf9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='backuprestoreview-skeleton-with-logic-r381a8dc139ee3557-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <SelectValue placeholder="All Statuses" data-api-unique-id='backuprestoreview-skeleton-with-logic-r1eb19bf94a10b2d9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='backuprestoreview-skeleton-with-logic-r743160c3cdcaeb12-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='backuprestoreview-skeleton-with-logic-r89099b8de9cb4dcb-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>All Statuses</SelectItem>
              <SelectItem value="PENDING" data-api-unique-id='backuprestoreview-skeleton-with-logic-rbd4dc41729330c6e-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{STATUS_LABELS.PENDING}</SelectItem>
              <SelectItem value="SUCCESS" data-api-unique-id='backuprestoreview-skeleton-with-logic-r2dc2621ba5a337f9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{STATUS_LABELS.SUCCESS}</SelectItem>
              <SelectItem value="FAILED" data-api-unique-id='backuprestoreview-skeleton-with-logic-r42c8062a0ff1b0d1-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{STATUS_LABELS.FAILED}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {listLoading ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r92478f176057edf9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Loading snapshots...</p> : list.length === 0 ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r650e48045c9616fc-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>No snapshots found.</p> : <>
            <Table data-api-unique-id='backuprestoreview-skeleton-with-logic-rd5a56bb7894ca433-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='backuprestoreview-skeleton-with-logic-r39eb50db0c0d5be4-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <TableRow data-api-unique-id='backuprestoreview-skeleton-with-logic-r54b9db8d7f43462b-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-r9eeffb8407b3d924-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Snapshot Code</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-r0ce78c8187bddd50-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Created At</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-ref036cc91f0e4926-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Created By</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-ra57fd90c41fa6b7f-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>File Size</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-rab7cc7a779768c2b-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Notes</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-rc1baebf3c6c77b71-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Status</TableHead>
                  <TableHead data-api-unique-id='backuprestoreview-skeleton-with-logic-r5c3bee8972a27e21-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='backuprestoreview-skeleton-with-logic-re8219111bbf53e10-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                {list.map((item, index) => <TableRow key={item.snapshot_id} data-api-unique-id='backuprestoreview-skeleton-with-logic-rf31fa874008555f1-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-r7b8894215ea741c6-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="link" onClick={() => BackupRestore.navigateToWithSnapshotId(router, {
                  snapshotId: item.snapshot_id
                })} data-api-unique-id='backuprestoreview-skeleton-with-logic-rc37dbce4d7594eb0-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-snapshot_code`} data-api-map-var-name='item'>
                        {item.snapshot_code}
                      </Button>
                    </TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-r8b12166165ab861c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>{formatDateTime(item.created_at)}</TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-rcac0cd009b900821-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>{item.created_by_name || 'System'}</TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-rb59e90c033d7847e-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>{formatBytes(item.snapshot_file_size)}</TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-r58047ec948eca862-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>{item.snapshot_notes || '-'}</TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-r779f50affd4949b9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                      <Badge variant={item.snapshot_status === 'SUCCESS' ? 'default' : item.snapshot_status === 'FAILED' ? 'destructive' : 'secondary'} data-api-unique-id='backuprestoreview-skeleton-with-logic-r3910ba9443978155-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                        {STATUS_LABELS[item.snapshot_status]}
                      </Badge>
                    </TableCell>
                    <TableCell data-api-unique-id='backuprestoreview-skeleton-with-logic-r90124022bfda6d46-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="ghost" onClick={() => BackupRestore.navigateToWithSnapshotId(router, {
                  snapshotId: item.snapshot_id
                })} data-api-unique-id='backuprestoreview-skeleton-with-logic-rdfb0579d632beb32-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' data-api-in-loop='1'>
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>
            <Pagination data-api-unique-id='backuprestoreview-skeleton-with-logic-r40f2b777c780c8a7-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <PaginationContent data-api-unique-id='backuprestoreview-skeleton-with-logic-rf23ebbcd3c2b980d-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <PaginationItem data-api-unique-id='backuprestoreview-skeleton-with-logic-r42fcd8ca7d42ef92-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <PaginationPrevious onClick={() => filters.page > 1 && handlePageChange(filters.page - 1)} aria-disabled={filters.page <= 1} data-api-unique-id='backuprestoreview-skeleton-with-logic-r13728e2a734be861-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
                </PaginationItem>
                <PaginationItem data-api-unique-id='backuprestoreview-skeleton-with-logic-r92d4eac9a8d24749-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <span data-api-unique-id='backuprestoreview-skeleton-with-logic-rfb09fed87cb52ae4-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Page {filters.page} of {totalPages || 1} (Total {total})</span>
                </PaginationItem>
                <PaginationItem data-api-unique-id='backuprestoreview-skeleton-with-logic-rda2266581ef05181-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <PaginationNext onClick={() => filters.page < totalPages && handlePageChange(filters.page + 1)} aria-disabled={filters.page >= totalPages} data-api-unique-id='backuprestoreview-skeleton-with-logic-rcb00ffe7d9195f63-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </>}
      </section>

      <Sheet open={isSheetOpen} onOpenChange={open => !open && BackupRestore.navigateTo(router)} data-api-unique-id='backuprestoreview-skeleton-with-logic-ra319f822c3a62583-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='backuprestoreview-skeleton-with-logic-r1ce40e9cc82e1dc7-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='backuprestoreview-skeleton-with-logic-r5f98626d7877718c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='backuprestoreview-skeleton-with-logic-r7fa60a49b3f95c8f-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Snapshot Details</SheetTitle>
            <SheetDescription data-api-unique-id='backuprestoreview-skeleton-with-logic-r163da0ecdfe4b4d0-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              View metadata and execute restore procedures.
            </SheetDescription>
          </SheetHeader>
          
          {detailLoading ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r9f5aeed4b4b137ce-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Loading details...</p> : !detailData ? <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r57c8211cc815da2c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Details unavailable.</p> : <article data-api-unique-id='backuprestoreview-skeleton-with-logic-r9c300010756c5084-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
              <div data-api-unique-id='backuprestoreview-skeleton-with-logic-r8e862243e78a27aa-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <h2 data-api-unique-id='backuprestoreview-skeleton-with-logic-r0d0b453f9134c9c3-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{detailData.snapshot_code}</h2>
                <Badge variant={detailData.snapshot_status === 'SUCCESS' ? 'default' : detailData.snapshot_status === 'FAILED' ? 'destructive' : 'secondary'} data-api-unique-id='backuprestoreview-skeleton-with-logic-r2950d4deb6845b74-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  {STATUS_LABELS[detailData.snapshot_status]}
                </Badge>
              </div>

              <section data-api-unique-id='backuprestoreview-skeleton-with-logic-r9c99dfbafd57beea-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <h3 data-api-unique-id='backuprestoreview-skeleton-with-logic-r801b82722e9a1dde-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Metadata</h3>
                <Card data-api-unique-id='backuprestoreview-skeleton-with-logic-r00c9f04375db44c9-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <CardContent data-api-unique-id='backuprestoreview-skeleton-with-logic-r30d9b8311bed2ab4-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                    <dl data-api-unique-id='backuprestoreview-skeleton-with-logic-r0a114607f49bc11d-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                      <dt data-api-unique-id='backuprestoreview-skeleton-with-logic-r82db95967cef4e8b-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>File Name</dt>
                      <dd data-api-unique-id='backuprestoreview-skeleton-with-logic-r03ced60ed34a6719-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{detailData.snapshot_file_name || '-'}</dd>
                      
                      <dt data-api-unique-id='backuprestoreview-skeleton-with-logic-r303af37045a6279d-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>File Size</dt>
                      <dd data-api-unique-id='backuprestoreview-skeleton-with-logic-r5c146929de476776-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{formatBytes(detailData.snapshot_file_size)}</dd>
                      
                      <dt data-api-unique-id='backuprestoreview-skeleton-with-logic-r32efd26acb585aba-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Creation Date & Time</dt>
                      <dd data-api-unique-id='backuprestoreview-skeleton-with-logic-r8b5319509f6bdec3-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{formatDateTime(detailData.created_at)}</dd>
                      
                      <dt data-api-unique-id='backuprestoreview-skeleton-with-logic-raf4dc4a4f89416e1-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Operator</dt>
                      <dd data-api-unique-id='backuprestoreview-skeleton-with-logic-r4851e05b7695c6a1-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{detailData.created_by_name || 'System'}</dd>
                    </dl>
                    <div data-api-unique-id='backuprestoreview-skeleton-with-logic-r3c2447f88dbd2f17-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                      <strong data-api-unique-id='backuprestoreview-skeleton-with-logic-r620097492de85bdc-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Notes:</strong>
                      <p data-api-unique-id='backuprestoreview-skeleton-with-logic-r6809bc9dbfb63594-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{detailData.snapshot_notes || 'No notes provided.'}</p>
                    </div>
                  </CardContent>
                </Card>
              </section>

              <section data-api-unique-id='backuprestoreview-skeleton-with-logic-r9abf7d7274d07a9c-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <h3 data-api-unique-id='backuprestoreview-skeleton-with-logic-re08a73843e0c2670-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Audit Trail Preview</h3>
                <Button variant="outline" onClick={() => AuditLogs.navigateToWithEntityType(router, {
              entityType: 'backupsnapshot'
            })} data-api-unique-id='backuprestoreview-skeleton-with-logic-rdc20149788e64f17-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  View full audit log for this snapshot
                </Button>
              </section>

              <section data-api-unique-id='backuprestoreview-skeleton-with-logic-r1b780a3190c95b6a-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                <Alert variant="destructive" data-api-unique-id='backuprestoreview-skeleton-with-logic-r09aebf6c777006db-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <AlertTitle data-api-unique-id='backuprestoreview-skeleton-with-logic-r69b28f2af7db4903-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Critical Operation</AlertTitle>
                  <AlertDescription data-api-unique-id='backuprestoreview-skeleton-with-logic-r16221aaa2d318e5b-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                    Executing a restore will irrevocably overwrite current active data. All active system users will be disconnected.
                  </AlertDescription>
                </Alert>

                <Card data-api-unique-id='backuprestoreview-skeleton-with-logic-r4115108e69a848ec-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                  <CardHeader data-api-unique-id='backuprestoreview-skeleton-with-logic-rb3efdac42e319621-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                    <CardTitle data-api-unique-id='backuprestoreview-skeleton-with-logic-r19ae2e6919410cc3-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>Restore Confirmation</CardTitle>
                    <CardDescription data-api-unique-id='backuprestoreview-skeleton-with-logic-re2bcf76f93e048cd-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                      To proceed, type the snapshot code exactly as shown: <strong data-api-unique-id='backuprestoreview-skeleton-with-logic-r4c866b8f14e4b938-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>{detailData.snapshot_code}</strong>
                    </CardDescription>
                  </CardHeader>
                  <CardContent data-api-unique-id='backuprestoreview-skeleton-with-logic-r1f99d1c728e908ff-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                    <Input placeholder="Type snapshot code here" value={restoreConfirmCode} onChange={handleRestoreCodeChange} disabled={detailData.snapshot_status !== 'SUCCESS' || isRestoring} data-api-unique-id='backuprestoreview-skeleton-with-logic-rde2dfec97727b4fb-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic' />
                    <Button variant="destructive" disabled={isRestoreDisabled} onClick={submitRestoreSnapshot} data-api-unique-id='backuprestoreview-skeleton-with-logic-r242255ff4571caa3-s3358792252' data-api-unique-page-name='src/backend/components/BackupRestoreView_skeleton_with_logic'>
                      Initiate Restore
                    </Button>
                  </CardContent>
                </Card>
              </section>
            </article>}
        </SheetContent>
      </Sheet>
    </main>;
}