'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuditLogs } from '@/backend/route-params';
import type { 
  AuditActionType, 
  AuditLogItem, 
  AuditLogDetail, 
  UserOption 
} from '@/backend/actions/AuditLogs';
import { 
  getAuditLogList, 
  getAuditLogDetail, 
  getAuditLogFilterOptions 
} from '@/backend/actions/AuditLogs';

// Inner Interface
interface FilterForm {
  keyword: string;
  userId: string;
  actionType: string;
  entityType: string;
  startDate: string;
  endDate: string;
}

// ===== 枚举映射 =====
const ACTION_TYPE_LABELS: Record<AuditActionType, string> = {
  CREATE: 'Create',
  UPDATE: 'Update',
  DELETE: 'Delete',
  APPROVE: 'Approve',
  REJECT: 'Reject',
  LOGIN: 'Login',
  LOGOUT: 'Logout',
  PASSWORD_RESET: 'Password Reset',
  SECURITY_EVENT: 'Security Event',
  RESTORE: 'Restore',
  BACKUP: 'Backup'
};

export interface AuditLogsState {
  /** 筛选表单数据 */
  filterForm: FilterForm;
  /** 审计日志列表 */
  logs: AuditLogItem[];
  /** 总条数 */
  total: number;
  /** 当前页码 */
  currentPage: number;
  /** 每页条数 */
  pageSize: number;
  /** 列表加载状态 */
  loading: boolean;
  /** 筛选选项（用户列表、实体类型） */
  options: { users: UserOption[], entityTypes: string[] };
  /** 当前选中的日志ID */
  selectedLogId: string | null;
  /** 当前选中的日志详情 */
  selectedLogDetail: AuditLogDetail | null;
  /** 详情加载状态 */
  detailLoading: boolean;
  /** 激活的筛选条件数量 */
  activeFiltersCount: number;
  /** 总页数 */
  totalPages: number;
  /** 动作类型枚举映射标签 */
  ACTION_TYPE_LABELS: Record<AuditActionType, string>;
}

export interface AuditLogsHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: <K extends keyof FilterForm>(field: K, value: FilterForm[K]) => void;
  /** 执行筛选搜索 */
  handleApplyFilters: () => void;
  /** 重置筛选条件 */
  handleClearFilters: () => void;
  /** 分页切换 */
  handlePageChange: (newPage: number) => void;
  /** 查看日志详情 */
  handleViewDetail: (logId: string) => Promise<void>;
  /** 关闭详情面板 */
  handleCloseDetail: () => void;
  /** 点击用户进行快速筛选 */
  handleUserClick: (userId: string) => void;
  /** 点击动作类型进行快速筛选 */
  handleActionClick: (actionType: string) => void;
  /** 点击模块名称进行快速筛选 */
  handleEntityClick: (entityType: string) => void;
  /** 点击日期进行快速筛选 */
  handleDateQuickLink: (dateIsoStr: string) => void;
}

export const useAuditLogs = (): { state: AuditLogsState, handlers: AuditLogsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = AuditLogs.getParams(searchParams);

  // ===== State =====
  const [filterForm, setFilterForm] = useState<FilterForm>({
    keyword: '',
    userId: params.userId || '',
    actionType: params.actionType || '',
    entityType: params.entityType || '',
    startDate: params.startDate || '',
    endDate: params.endDate || '',
  });

  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(false);

  const [options, setOptions] = useState<{ users: UserOption[], entityTypes: string[] }>({
    users: [],
    entityTypes: []
  });

  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);
  const [selectedLogDetail, setSelectedLogDetail] = useState<AuditLogDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // ===== Data Fetching =====
  const fetchOptions = useCallback(async () => {
    try {
      const data = await getAuditLogFilterOptions();
      setOptions({ users: data.users, entityTypes: data.entity_types });
    } catch (error) {
      console.error(error);
    }
  }, []);

  const fetchLogs = useCallback(async (filters: FilterForm, page: number) => {
    setLoading(true);
    try {
      const payload = {
        keyword: filters.keyword || undefined,
        userId: filters.userId || undefined,
        actionType: (filters.actionType as AuditActionType) || undefined,
        entityType: filters.entityType || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
        page,
        page_size: pageSize
      };
      const data = await getAuditLogList(payload);
      setLogs(data.list);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [pageSize]);

  // ===== Effects =====
  useEffect(() => {
    fetchOptions();
  }, [fetchOptions]);

  useEffect(() => {
    const initialFilters = {
      keyword: '',
      userId: params.userId || '',
      actionType: params.actionType || '',
      entityType: params.entityType || '',
      startDate: params.startDate || '',
      endDate: params.endDate || '',
    };
    setFilterForm(initialFilters);
    setCurrentPage(1);
    fetchLogs(initialFilters, 1);
  }, [params, fetchLogs]);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterForm>(field: K, value: FilterForm[K]) => {
    setFilterForm(prev => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
    fetchLogs(filterForm, 1);
  };

  const handleClearFilters = () => {
    setFilterForm({
      keyword: '',
      userId: '',
      actionType: '',
      entityType: '',
      startDate: '',
      endDate: '',
    });
    AuditLogs.navigateTo(router);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchLogs(filterForm, newPage);
  };

  const handleViewDetail = async (logId: string) => {
    setSelectedLogId(logId);
    setDetailLoading(true);
    try {
      const detail = await getAuditLogDetail({ log_id: logId });
      setSelectedLogDetail(detail);
    } catch (error) {
      console.error(error);
      setSelectedLogId(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseDetail = () => {
    setSelectedLogId(null);
    setSelectedLogDetail(null);
  };

  const handleUserClick = (userId: string) => {
    AuditLogs.navigateToWithUserId(router, { userId });
  };

  const handleActionClick = (actionType: string) => {
    AuditLogs.navigateToWithActionType(router, { actionType });
  };

  const handleEntityClick = (entityType: string) => {
    AuditLogs.navigateToWithEntityType(router, { entityType });
  };

  const handleDateQuickLink = (dateIsoStr: string) => {
    const dateStr = dateIsoStr.split('T')[0];
    AuditLogs.navigateToWithDateRange(router, { startDate: dateStr, endDate: dateStr });
  };

  // ===== Derived State =====
  const activeFiltersCount = useMemo(() => [
    filterForm.keyword, filterForm.userId, filterForm.actionType, 
    filterForm.entityType, filterForm.startDate, filterForm.endDate
  ].filter(Boolean).length, [filterForm]);

  const totalPages = useMemo(() => Math.ceil(total / pageSize) || 1, [total, pageSize]);

  return {
    state: {
      filterForm,
      logs,
      total,
      currentPage,
      pageSize,
      loading,
      options,
      selectedLogId,
      selectedLogDetail,
      detailLoading,
      activeFiltersCount,
      totalPages,
      ACTION_TYPE_LABELS
    },
    handlers: {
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
    }
  };
};
