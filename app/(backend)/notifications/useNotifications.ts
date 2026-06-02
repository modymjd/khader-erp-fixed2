'use client'
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Notifications, RawMaterialList, FinalProductList, OrderDetail, AttendanceDashboard } from '@/backend/route-params';
import type { NotificationType, NotificationReadStatus, NotificationItem } from '@/backend/actions/Notifications';
import { getNotificationList, toggleNotificationReadStatus, markAllNotificationsAsRead } from '@/backend/actions/Notifications';
import { toast } from "sonner";

const getParams = Notifications.getParams;

interface FormFields {
  typeFilter: NotificationType | 'ALL';
  readStatusFilter: NotificationReadStatus | 'ALL';
  startDate: string;
  endDate: string;
}

export interface NotificationsState {
  /** 筛选表单字段 */
  filters: FormFields;
  /** 搜索关键词（防抖后） */
  keyword: string;
  /** 本地搜索关键词（输入框实时） */
  localKeyword: string;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 通知列表数据 */
  list: NotificationItem[];
  /** 总条数 */
  total: number;
  /** 未读总数 */
  totalUnread: number;
  /** 加载状态 */
  loading: boolean;
  /** 总页数 */
  totalPages: number;
}

export interface NotificationsHandlers {
  /** 表单字段变更处理 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 搜索词变更处理 */
  handleKeywordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 中文输入开始 */
  handleCompositionStart: () => void;
  /** 中文输入结束 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  /** 获取列表数据 */
  fetchList: () => Promise<void>;
  /** 全部标记为已读 */
  handleMarkAllRead: () => Promise<void>;
  /** 切换单条已读/未读状态 */
  handleToggleRead: (id: string, currentStatus: NotificationReadStatus) => Promise<void>;
  /** 清空筛选条件 */
  handleClearFilters: () => void;
  /** 查看关联详情 */
  handleViewRecord: (item: NotificationItem) => void;
  /** 设置页码 */
  setPage: (page: number | ((p: number) => number)) => void;
  /** 设置每页条数 */
  setPageSize: (size: number) => void;
}

export const useNotifications = (): { state: NotificationsState, handlers: NotificationsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filters, setFilters] = useState<FormFields>({
    typeFilter: urlParams.type ? (urlParams.type as NotificationType) : 'ALL',
    readStatusFilter: urlParams.readStatus ? (urlParams.readStatus as NotificationReadStatus) : 'ALL',
    startDate: '',
    endDate: ''
  });

  const [keyword, setKeyword] = useState('');
  const [localKeyword, setLocalKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [list, setList] = useState<NotificationItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalUnread, setTotalUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  const isComposingRef = useRef(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setPage(1);
  }, []);

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalKeyword(val);
    if (!isComposingRef.current) {
      setKeyword(val);
      setPage(1);
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    setKeyword(localKeyword);
    setPage(1);
  };

  const fetchList = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getNotificationList({
        notification_type: filters.typeFilter === 'ALL' ? undefined : filters.typeFilter,
        read_status: filters.readStatusFilter === 'ALL' ? undefined : filters.readStatusFilter,
        keyword: keyword || undefined,
        start_date: filters.startDate ? new Date(filters.startDate).toISOString() : undefined,
        end_date: filters.endDate ? new Date(filters.endDate).toISOString() : undefined,
        page,
        page_size: pageSize,
      });
      setList(res.list);
      setTotal(res.total);
      setTotalUnread(res.total_unread_count);
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  }, [filters, keyword, page, pageSize]);

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      toast.success('All notifications marked as read');
      fetchList();
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to mark all as read');
    }
  };

  const handleToggleRead = async (id: string, currentStatus: NotificationReadStatus) => {
    try {
      const newStatus: NotificationReadStatus = currentStatus === 'READ' ? 'UNREAD' : 'READ';
      await toggleNotificationReadStatus({ notification_id: id, read_status: newStatus });
      fetchList();
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to update status');
    }
  };

  const handleClearFilters = () => {
    setFilters({
      typeFilter: 'ALL',
      readStatusFilter: 'ALL',
      startDate: '',
      endDate: ''
    });
    setLocalKeyword('');
    setKeyword('');
    setPage(1);
  };

  const handleViewRecord = (item: NotificationItem) => {
    if (!item.related_type || !item.related_id) {
      toast.info("No related record detail available.");
      return;
    }
    const typeStr = item.related_type.toLowerCase();
    
    if (typeStr === 'salesorder') {
      OrderDetail.navigateToWithOrderId(router, { orderId: item.related_id });
    } else if (typeStr === 'rawmaterial') {
      RawMaterialList.navigateTo(router);
    } else if (typeStr === 'finalproduct') {
      FinalProductList.navigateTo(router);
    } else if (typeStr === 'attendance' || typeStr === 'employee') {
      AttendanceDashboard.navigateTo(router);
    } else {
      toast.info("Viewer not configured for this record type.");
    }
  };

  // ===== Effects =====
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Render Helpers =====
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    state: {
      filters,
      keyword,
      localKeyword,
      page,
      pageSize,
      list,
      total,
      totalUnread,
      loading,
      totalPages
    },
    handlers: {
      handleFormFieldChange,
      handleKeywordChange,
      handleCompositionStart,
      handleCompositionEnd,
      fetchList,
      handleMarkAllRead,
      handleToggleRead,
      handleClearFilters,
      handleViewRecord,
      setPage,
      setPageSize
    }
  };
};
