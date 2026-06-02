'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import { AccessRequests, UserManagement } from '@/backend/route-params';
import type {
  AccessRequestType,
  AccessRequestStatus,
  SystemRole,
  AccessRequestItem,
  AccessRequestKPIs,
  AccessRequestDetail
} from '@/backend/actions/AccessRequests';
import {
  getAccessRequestKPIs,
  getAccessRequests,
  getAccessRequestDetail,
  approveRequest,
  rejectRequest
} from '@/backend/actions/AccessRequests';

// 内部使用的表单类型
interface ApproveFormFields {
  temporary_password?: string;
  force_password_change?: boolean;
}

interface RejectFormFields {
  decision_reason: string;
}

export interface AccessRequestsState {
  /** KPI 指标数据 */
  kpis: AccessRequestKPIs | null;
  /** 请求列表数据 */
  list: AccessRequestItem[];
  /** 列表总数 */
  total: number;
  /** 列表加载状态 */
  loadingList: boolean;
  /** 当前选中的请求 ID */
  selectedId: string | null;
  /** 请求详情数据 */
  detail: AccessRequestDetail | null;
  /** 详情加载状态 */
  loadingDetail: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 搜索输入框的值 */
  searchInput: string;
  /** 状态筛选 */
  statusFilter: AccessRequestStatus | 'ALL';
  /** 类型筛选 */
  typeFilter: AccessRequestType | 'ALL';
  /** 角色筛选 */
  roleFilter: SystemRole | 'ALL';
  /** 批准弹窗是否打开 */
  approveDialogOpen: boolean;
  /** 拒绝弹窗是否打开 */
  rejectDialogOpen: boolean;
  /** 提交中状态 */
  submitting: boolean;
  /** 批准表单数据 */
  approveForm: ApproveFormFields;
  /** 拒绝表单数据 */
  rejectForm: RejectFormFields;
}

export interface AccessRequestsHandlers {
  /** 处理搜索输入变化 */
  handleSearchChange: (val: string) => void;
  /** 处理中文输入开始 */
  handleCompositionStart: () => void;
  /** 处理中文输入结束 */
  handleCompositionEnd: () => void;
  /** 更新批准表单字段 */
  handleApproveFormChange: <K extends keyof ApproveFormFields>(field: K, value: ApproveFormFields[K]) => void;
  /** 更新拒绝表单字段 */
  handleRejectFormChange: <K extends keyof RejectFormFields>(field: K, value: RejectFormFields[K]) => void;
  /** 打开批准弹窗 */
  openApproveDialog: () => void;
  /** 打开拒绝弹窗 */
  openRejectDialog: () => void;
  /** 关闭批准弹窗 */
  setApproveDialogOpen: (open: boolean) => void;
  /** 关闭拒绝弹窗 */
  setRejectDialogOpen: (open: boolean) => void;
  /** 执行批准操作 */
  executeApprove: () => Promise<void>;
  /** 执行拒绝操作 */
  executeReject: () => Promise<void>;
  /** 刷新列表 */
  refreshList: () => void;
  /** 设置页码 */
  setPage: (page: number | ((prev: number) => number)) => void;
  /** 设置状态筛选 */
  setStatusFilter: (status: AccessRequestStatus | 'ALL') => void;
  /** 设置类型筛选 */
  setTypeFilter: (type: AccessRequestType | 'ALL') => void;
  /** 设置角色筛选 */
  setRoleFilter: (role: SystemRole | 'ALL') => void;
  /** 选择请求项 */
  setSelectedId: (id: string | null) => void;
  /** 重置视图路由 */
  navigateToReset: () => void;
  /** 根据状态跳转 */
  navigateToStatus: (status: AccessRequestStatus) => void;
  /** 根据类型跳转 */
  navigateToType: (type: AccessRequestType) => void;
  /** 跳转到用户管理 */
  navigateToUserManagement: () => void;
  /** 查看相同角色用户 */
  navigateToSameRole: (role: SystemRole) => void;
  /** 查看活跃用户 */
  navigateToActiveUsers: () => void;
}

export const useAccessRequests = (): { state: AccessRequestsState, handlers: AccessRequestsHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => AccessRequests.getParams(searchParams), [searchParams]);

  // ===== State - Data =====
  const [kpis, setKpis] = useState<AccessRequestKPIs | null>(null);
  const [list, setList] = useState<AccessRequestItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<AccessRequestDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // ===== State - Filters & Pagination =====
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<AccessRequestStatus | 'ALL'>((initialParams.status as AccessRequestStatus) || 'ALL');
  const [typeFilter, setTypeFilter] = useState<AccessRequestType | 'ALL'>((initialParams.requestType as AccessRequestType) || 'ALL');
  const [roleFilter, setRoleFilter] = useState<SystemRole | 'ALL'>('ALL');

  // ===== State - IME Search Input =====
  const isComposingRef = useRef(false);
  const [searchInput, setSearchInput] = useState('');

  // ===== State - Dialogs =====
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [approveForm, setApproveForm] = useState<ApproveFormFields>({
    temporary_password: '',
    force_password_change: true
  });
  const [rejectForm, setRejectForm] = useState<RejectFormFields>({
    decision_reason: ''
  });

  // ===== Fetch Logic =====
  const fetchKpis = useCallback(async () => {
    try {
      const data = await getAccessRequestKPIs();
      setKpis(data.kpis);
    } catch (e: any) {
      toast.error(e.message);
    }
  }, []);

  const fetchList = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await getAccessRequests({
        keyword: keyword || undefined,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        request_type: typeFilter === 'ALL' ? undefined : typeFilter,
        requested_role: roleFilter === 'ALL' ? undefined : roleFilter,
        page,
        page_size: pageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoadingList(false);
    }
  }, [keyword, statusFilter, typeFilter, roleFilter, page]);

  const fetchDetail = useCallback(async (id: string) => {
    setLoadingDetail(true);
    setDetail(null);
    try {
      const data = await getAccessRequestDetail({ request_id: id });
      setDetail(data.detail);
    } catch (e: any) {
      toast.error(e.message);
      setSelectedId(null);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  // ===== Effects =====
  useEffect(() => {
    fetchKpis();
  }, [fetchKpis]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (selectedId) {
      fetchDetail(selectedId);
    }
  }, [selectedId, fetchDetail]);

  // ===== Handlers Implementation =====
  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    if (!isComposingRef.current) {
      setKeyword(val);
      setPage(1);
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = () => {
    isComposingRef.current = false;
    setKeyword(searchInput);
    setPage(1);
  };

  const handleApproveFormChange = <K extends keyof ApproveFormFields>(field: K, value: ApproveFormFields[K]) => {
    setApproveForm(prev => ({ ...prev, [field]: value }));
  };

  const handleRejectFormChange = <K extends keyof RejectFormFields>(field: K, value: RejectFormFields[K]) => {
    setRejectForm(prev => ({ ...prev, [field]: value }));
  };

  const openApproveDialog = () => {
    setApproveForm({ temporary_password: '', force_password_change: true });
    setApproveDialogOpen(true);
  };

  const openRejectDialog = () => {
    setRejectForm({ decision_reason: '' });
    setRejectDialogOpen(true);
  };

  const executeApprove = async () => {
    if (!detail) return;
    setSubmitting(true);
    try {
      await approveRequest({
        request_id: detail.request_id,
        temporary_password: detail.request_type === 'PASSWORD_RESET' ? approveForm.temporary_password : undefined,
        force_password_change: detail.request_type === 'PASSWORD_RESET' ? approveForm.force_password_change : undefined
      });
      toast.success('Request approved successfully');
      setApproveDialogOpen(false);
      fetchList();
      fetchKpis();
      fetchDetail(detail.request_id);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const executeReject = async () => {
    if (!detail) return;
    if (!rejectForm.decision_reason.trim()) {
      toast.error('Decision reason is required');
      return;
    }
    setSubmitting(true);
    try {
      await rejectRequest({
        request_id: detail.request_id,
        decision_reason: rejectForm.decision_reason
      });
      toast.success('Request rejected successfully');
      setRejectDialogOpen(false);
      fetchList();
      fetchKpis();
      fetchDetail(detail.request_id);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const state: AccessRequestsState = {
    kpis,
    list,
    total,
    loadingList,
    selectedId,
    detail,
    loadingDetail,
    page,
    pageSize,
    searchInput,
    statusFilter,
    typeFilter,
    roleFilter,
    approveDialogOpen,
    rejectDialogOpen,
    submitting,
    approveForm,
    rejectForm
  };

  const handlers: AccessRequestsHandlers = {
    handleSearchChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleApproveFormChange,
    handleRejectFormChange,
    openApproveDialog,
    openRejectDialog,
    setApproveDialogOpen,
    setRejectDialogOpen,
    executeApprove,
    executeReject,
    refreshList: fetchList,
    setPage,
    setStatusFilter,
    setTypeFilter,
    setRoleFilter,
    setSelectedId,
    navigateToReset: () => AccessRequests.navigateTo(router),
    navigateToStatus: (status) => AccessRequests.navigateToWithStatus(router, { status }),
    navigateToType: (requestType) => AccessRequests.navigateToWithRequestType(router, { requestType }),
    navigateToUserManagement: () => UserManagement.navigateTo(router),
    navigateToSameRole: (role) => UserManagement.navigateToWithRole(router, { role }),
    navigateToActiveUsers: () => UserManagement.navigateToWithStatus(router, { status: 'ACTIVE' })
  };

  return { state, handlers };
};
