'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackupRestore, AuditLogs } from '@/backend/route-params';
import type {
  BackupStatus,
  BackupSnapshotItem,
  GetSnapshotsInput,
  GetBackupDashboardStatsOutput,
} from '@/backend/actions/BackupRestore';
import {
  getSnapshotsList,
  getSnapshotDetail,
  getBackupDashboardStats,
  createSnapshot,
  restoreSnapshot
} from '@/backend/actions/BackupRestore';
import { toast } from "sonner";

// Inner Function
function formatDateTime(isoString?: string | null) {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleString('en-US');
}

function formatBytes(bytes?: number | null) {
  if (bytes === null || bytes === undefined) return '-';
  return `${bytes} MB`;
}

// Export States
export interface BackupRestoreState {
  /** 仪表盘统计数据 */
  stats: GetBackupDashboardStatsOutput | null;
  /** 统计数据加载状态 */
  statsLoading: boolean;
  /** 快照列表数据 */
  list: BackupSnapshotItem[];
  /** 列表总条数 */
  total: number;
  /** 列表加载状态 */
  listLoading: boolean;
  /** 筛选参数 */
  filters: GetSnapshotsInput;
  /** 详情数据 */
  detailData: BackupSnapshotItem | null;
  /** 详情加载状态 */
  detailLoading: boolean;
  /** 创建弹窗开关 */
  isCreateDialogOpen: boolean;
  /** 创建快照的备注 */
  createNotes: string;
  /** 创建中状态 */
  isCreating: boolean;
  /** 恢复确认码输入值 */
  restoreConfirmCode: string;
  /** 恢复中状态 */
  isRestoring: boolean;
  /** 搜索框本地输入值 */
  localKeyword: string;
  /** 总页数 */
  totalPages: number;
  /** 详情侧边栏是否开启 */
  isSheetOpen: boolean;
  /** 恢复按钮是否禁用 */
  isRestoreDisabled: boolean;
  /** 状态标签映射 */
  STATUS_LABELS: Record<BackupStatus, string>;
  /** 格式化日期工具 */
  formatDateTime: (isoString?: string | null) => string;
  /** 格式化文件大小工具 */
  formatBytes: (bytes?: number | null) => string;
}

// Export Handlers
export interface BackupRestoreHandlers {
  /** 切换创建弹窗 */
  setIsCreateDialogOpen: (open: boolean) => void;
  /** 设置创建备注 */
  setCreateNotes: (val: string) => void;
  /** 切换页码 */
  handlePageChange: (newPage: number) => void;
  /** 搜索框变更 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 搜索框中文组合开始 */
  handleSearchCompositionStart: () => void;
  /** 搜索框中文组合结束 */
  handleSearchCompositionEnd: () => void;
  /** 日期筛选变更 */
  handleDateChange: (field: 'start_date' | 'end_date', val: string) => void;
  /** 状态筛选变更 */
  handleStatusChange: (val: string) => void;
  /** 提交创建快照 */
  submitCreateSnapshot: () => Promise<void>;
  /** 提交恢复快照 */
  submitRestoreSnapshot: () => Promise<void>;
  /** 恢复验证码输入 */
  handleRestoreCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 跳转至审计日志 */
  navigateToAuditLogs: () => void;
  /** 跳转至快照详情（URL变更） */
  navigateToSnapshot: (snapshotId: string) => void;
  /** 关闭详情侧边栏 */
  closeSheet: () => void;
  /** 查看快照关联的审计日志 */
  navigateToSnapshotAudit: () => void;
}

export function useBackupRestore(): {
  state: BackupRestoreState;
  handlers: BackupRestoreHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { snapshotId } = BackupRestore.getParams(searchParams);

  const STATUS_LABELS: Record<BackupStatus, string> = {
    PENDING: 'Pending',
    SUCCESS: 'Success',
    FAILED: 'Failed',
  };

  const [stats, setStats] = useState<GetBackupDashboardStatsOutput | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [list, setList] = useState<BackupSnapshotItem[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [filters, setFilters] = useState<GetSnapshotsInput>({
    page: 1,
    page_size: 20,
  });
  const [detailData, setDetailData] = useState<BackupSnapshotItem | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [createNotes, setCreateNotes] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [restoreConfirmCode, setRestoreConfirmCode] = useState('');
  const [isRestoring, setIsRestoring] = useState(false);
  const [localKeyword, setLocalKeyword] = useState('');
  const isComposingKeyword = useRef(false);

  const handleFilterChange = useCallback(<K extends keyof GetSnapshotsInput>(field: K, value: GetSnapshotsInput[K]) => {
    setFilters(prev => ({ ...prev, [field]: value, page: 1 }));
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setFilters(prev => ({ ...prev, page: newPage }));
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
    handleFilterChange('status', val === 'ALL' ? undefined : (val as BackupStatus));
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
      const data = await getSnapshotDetail({ snapshot_id: id });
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
      await createSnapshot({ notes: createNotes });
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
    setRestoreConfirmCode(e.target.value);
  };

  const navigateToAuditLogs = () => {
    AuditLogs.navigateToWithActionType(router, { actionType: 'BACKUP,RESTORE' });
  };

  const navigateToSnapshot = (id: string) => {
    BackupRestore.navigateToWithSnapshotId(router, { snapshotId: id });
  };

  const closeSheet = () => {
    BackupRestore.navigateTo(router);
  };

  const navigateToSnapshotAudit = () => {
    AuditLogs.navigateToWithEntityType(router, { entityType: 'backupsnapshot' });
  };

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

  const totalPages = Math.ceil(total / (filters.page_size || 20));
  const isSheetOpen = useMemo(() => !!snapshotId, [snapshotId]);
  const isRestoreDisabled = !detailData || detailData.snapshot_status !== 'SUCCESS' || restoreConfirmCode !== detailData.snapshot_code || isRestoring;

  return {
    state: {
      stats,
      statsLoading,
      list,
      total,
      listLoading,
      filters,
      detailData,
      detailLoading,
      isCreateDialogOpen,
      createNotes,
      isCreating,
      restoreConfirmCode,
      isRestoring,
      localKeyword,
      totalPages,
      isSheetOpen,
      isRestoreDisabled,
      STATUS_LABELS,
      formatDateTime,
      formatBytes
    },
    handlers: {
      setIsCreateDialogOpen,
      setCreateNotes,
      handlePageChange,
      handleSearchChange,
      handleSearchCompositionStart,
      handleSearchCompositionEnd,
      handleDateChange,
      handleStatusChange,
      submitCreateSnapshot,
      submitRestoreSnapshot,
      handleRestoreCodeChange,
      navigateToAuditLogs,
      navigateToSnapshot,
      closeSheet,
      navigateToSnapshotAudit
    }
  };
}
