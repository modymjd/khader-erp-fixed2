'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { UserManagement, AccessRequests, AuditLogs } from '@/backend/route-params';
import type { 
  ManagementUserRole, 
  ManagementUserStatus, 
  UserSummaryOutput, 
  UserItem 
} from '@/backend/actions/UserManagement';
import { 
  getUserManagementSummary, 
  getUserList, 
  changeUserRole, 
  updateUserStatus, 
  forceUserPasswordChange 
} from '@/backend/actions/UserManagement';
import { toast } from "sonner";

// ===== 枚举映射 =====
const ROLE_LABELS: Record<ManagementUserRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee',
};

const STATUS_LABELS: Record<ManagementUserStatus, string> = {
  PENDING_APPROVAL: 'Pending Approval',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  LOCKED: 'Locked',
};

export interface UserManagementState {
  /** 概览统计数据 */
  summary: UserSummaryOutput | null;
  /** 概览加载状态 */
  summaryLoading: boolean;
  /** 用户列表数据 */
  list: UserItem[];
  /** 总条数 */
  total: number;
  /** 列表加载状态 */
  listLoading: boolean;
  /** 搜索输入框的值 */
  inputValue: string;
  /** 应用的过滤角色 */
  appliedRole: ManagementUserRole | '';
  /** 应用的过滤状态 */
  appliedStatus: ManagementUserStatus | '';
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 角色修改弹窗选中的用户 */
  roleDialogUser: UserItem | null;
  /** 角色修改弹窗选中的角色值 */
  roleDialogValue: ManagementUserRole | '';
  /** 状态修改弹窗选中的用户 */
  statusDialogUser: UserItem | null;
  /** 状态修改弹窗选中的目标状态 */
  statusDialogTarget: ManagementUserStatus | '';
  /** 强制修改密码弹窗选中的用户 */
  pwdDialogUser: UserItem | null;
  /** 总页数 */
  totalPages: number;
  /** 角色枚举标签映射 */
  ROLE_LABELS: Record<ManagementUserRole, string>;
  /** 状态枚举标签映射 */
  STATUS_LABELS: Record<ManagementUserStatus, string>;
}

export interface UserManagementHandlers {
  /** 更新搜索输入框 */
  setInputValue: (val: string) => void;
  /** 点击搜索按钮 */
  handleSearchClick: () => void;
  /** 清除所有过滤条件 */
  handleClearFilters: () => void;
  /** 角色筛选切换 */
  handleRoleFilterChange: (val: string) => void;
  /** 状态筛选切换 */
  handleStatusFilterChange: (val: string) => void;
  /** 设置角色修改弹窗用户 */
  setRoleDialogUser: (user: UserItem | null) => void;
  /** 更新角色修改值 */
  setRoleDialogValue: (val: ManagementUserRole) => void;
  /** 提交角色修改 */
  submitRoleChange: () => Promise<void>;
  /** 设置状态修改弹窗用户 */
  setStatusDialogUser: (user: UserItem | null) => void;
  /** 更新状态修改值 */
  setStatusDialogTarget: (val: ManagementUserStatus) => void;
  /** 提交状态修改 */
  submitStatusChange: () => Promise<void>;
  /** 设置强制修改密码弹窗用户 */
  setPwdDialogUser: (user: UserItem | null) => void;
  /** 提交强制修改密码 */
  submitPasswordChange: () => Promise<void>;
  /** 切换分页 */
  handlePageChange: (newPage: number) => void;
  /** 切换每页条数 */
  handlePageSizeChange: (val: string) => void;
  /** 跳转至访问请求 */
  navigateToAccessRequests: () => void;
  /** 跳转至审计日志 */
  navigateToAuditLogs: (userId: string) => void;
}

export const useUserManagement = (): { state: UserManagementState, handlers: UserManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => UserManagement.getParams(searchParams), [searchParams]);

  const [summary, setSummary] = useState<UserSummaryOutput | null>(null);
  const [summaryLoading, setSummaryLoading] = useState<boolean>(true);

  const [list, setList] = useState<UserItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [listLoading, setListLoading] = useState<boolean>(true);

  const [inputValue, setInputValue] = useState<string>('');
  const [appliedKeyword, setAppliedKeyword] = useState<string>('');
  const [appliedRole, setAppliedRole] = useState<ManagementUserRole | ''>(
    (routeParams.role as ManagementUserRole) || ''
  );
  const [appliedStatus, setAppliedStatus] = useState<ManagementUserStatus | ''>(
    (routeParams.status as ManagementUserStatus) || ''
  );
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  const [roleDialogUser, setRoleDialogUser] = useState<UserItem | null>(null);
  const [roleDialogValue, setRoleDialogValue] = useState<ManagementUserRole | ''>('');

  const [statusDialogUser, setStatusDialogUser] = useState<UserItem | null>(null);
  const [statusDialogTarget, setStatusDialogTarget] = useState<ManagementUserStatus | ''>('');

  const [pwdDialogUser, setPwdDialogUser] = useState<UserItem | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      setSummaryLoading(true);
      const res = await getUserManagementSummary();
      setSummary(res.summary);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  const loadList = useCallback(async () => {
    try {
      setListLoading(true);
      const res = await getUserList({
        keyword: appliedKeyword || undefined,
        role: appliedRole || undefined,
        status: appliedStatus || undefined,
        page,
        page_size: pageSize,
      });
      setList(res.list);
      setTotal(res.total);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setListLoading(false);
    }
  }, [appliedKeyword, appliedRole, appliedStatus, page, pageSize]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const handleSearchClick = () => {
    setAppliedKeyword(inputValue);
    setPage(1);
  };

  const handleClearFilters = () => {
    setInputValue('');
    setAppliedKeyword('');
    setAppliedRole('');
    setAppliedStatus('');
    setPage(1);
  };

  const handleRoleFilterChange = (val: string) => {
    setAppliedRole(val === 'ALL' ? '' : (val as ManagementUserRole));
    setPage(1);
  };

  const handleStatusFilterChange = (val: string) => {
    setAppliedStatus(val === 'ALL' ? '' : (val as ManagementUserStatus));
    setPage(1);
  };

  const submitRoleChange = async () => {
    if (!roleDialogUser || !roleDialogValue) return;
    try {
      await changeUserRole({ 
        user_id: roleDialogUser.user_id, 
        new_role: roleDialogValue 
      });
      toast.success('Role successfully updated');
      setRoleDialogUser(null);
      loadList();
      loadSummary();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const submitStatusChange = async () => {
    if (!statusDialogUser || !statusDialogTarget) return;
    try {
      await updateUserStatus({ 
        user_id: statusDialogUser.user_id, 
        new_status: statusDialogTarget 
      });
      toast.success('Status successfully updated');
      setStatusDialogUser(null);
      loadList();
      loadSummary();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const submitPasswordChange = async () => {
    if (!pwdDialogUser) return;
    try {
      await forceUserPasswordChange({ user_id: pwdDialogUser.user_id });
      toast.success('Force password change applied');
      setPwdDialogUser(null);
      loadList();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val));
    setPage(1);
  };

  const navigateToAccessRequests = () => AccessRequests.navigateTo(router);
  const navigateToAuditLogs = (userId: string) => AuditLogs.navigateToWithUserId(router, { userId });

  const totalPages = Math.ceil(total / pageSize) || 1;

  const state: UserManagementState = {
    summary,
    summaryLoading,
    list,
    total,
    listLoading,
    inputValue,
    appliedRole,
    appliedStatus,
    page,
    pageSize,
    roleDialogUser,
    roleDialogValue,
    statusDialogUser,
    statusDialogTarget,
    pwdDialogUser,
    totalPages,
    ROLE_LABELS,
    STATUS_LABELS
  };

  const handlers: UserManagementHandlers = {
    setInputValue,
    handleSearchClick,
    handleClearFilters,
    handleRoleFilterChange,
    handleStatusFilterChange,
    setRoleDialogUser,
    setRoleDialogValue,
    submitRoleChange,
    setStatusDialogUser,
    setStatusDialogTarget,
    submitStatusChange,
    setPwdDialogUser,
    submitPasswordChange,
    handlePageChange,
    handlePageSizeChange,
    navigateToAccessRequests,
    navigateToAuditLogs
  };

  return { state, handlers };
};
