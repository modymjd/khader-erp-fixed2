'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ExpenseList, ExpenseCreate, ExpenseEdit, ExpenseAnalytics } from '@/backend/route-params';
import type { 
  ExpenseCategory, 
  ExpenseSourceType, 
  PaymentMethod, 
  ExpenseItem, 
  TotalExpensesSummary 
} from '@/backend/actions/ExpenseList';
import { getExpenseList, deleteExpense } from '@/backend/actions/ExpenseList';
import { toast } from 'sonner';

// Inner Function（不导出的内部辅助函数）
interface FilterState {
  category: string;
  sourceType: string;
  startDate: string;
  endDate: string;
  keyword: string;
}

// Constants
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External',
};

const EXPENSE_SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment',
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other',
};

// Export States
export interface ExpenseListState {
  /** 筛选条件状态 */
  filters: FilterState;
  /** 支出列表数据 */
  data: ExpenseItem[];
  /** 支出汇总统计数据 */
  summary: TotalExpensesSummary;
  /** 数据总条数 */
  total: number;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 总页数 */
  totalPages: number;
  /** 是否正在加载列表 */
  loading: boolean;
  /** 待删除的支出ID */
  deleteConfirmId: string | null;
  /** 是否正在执行删除操作 */
  deleting: boolean;
  /** 支出类别映射表 */
  categoryLabels: Record<ExpenseCategory, string>;
  /** 支出来源映射表 */
  sourceTypeLabels: Record<ExpenseSourceType, string>;
  /** 支付方式映射表 */
  paymentMethodLabels: Record<PaymentMethod, string>;
}

// Export Handlers
export interface ExpenseListHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: <K extends keyof FilterState>(field: K, value: FilterState[K]) => void;
  /** 执行搜索过滤 */
  handleApplyFilters: () => void;
  /** 清空筛选参数 */
  handleClearFilters: () => void;
  /** 切换分页 */
  handlePageChange: (newPage: number) => void;
  /** 设置/关闭删除确认弹窗 */
  setDeleteConfirmId: (id: string | null) => void;
  /** 确认执行删除 */
  confirmDelete: () => Promise<void>;
  /** 跳转到分析图表页 */
  handleGoToAnalytics: () => void;
  /** 跳转到创建支出页 */
  handleGoToCreate: () => void;
  /** 跳转到编辑支出页 */
  handleGoToEdit: (id: string) => void;
}

export const useExpenseList = (): { state: ExpenseListState, handlers: ExpenseListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = useMemo(() => ExpenseList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filters, setFilters] = useState<FilterState>({
    category: urlParams.category,
    sourceType: urlParams.sourceType,
    startDate: urlParams.startDate,
    endDate: urlParams.endDate,
    keyword: '',
  });

  const [data, setData] = useState<ExpenseItem[]>([]);
  const [summary, setSummary] = useState<TotalExpensesSummary>({
    total_aggregated: 0,
    total_system_generated: 0,
    total_manual: 0,
  });
  
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  const [loading, setLoading] = useState<boolean>(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  const filtersRef = useRef<FilterState>(filters);
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  // ===== Data Fetching =====
  const loadData = useCallback(async (currentFilters: FilterState, currentPage: number) => {
    setLoading(true);
    try {
      const result = await getExpenseList({
        category: currentFilters.category || undefined,
        sourceType: currentFilters.sourceType || undefined,
        startDate: currentFilters.startDate || undefined,
        endDate: currentFilters.endDate || undefined,
        subCategoryKeyword: currentFilters.keyword || undefined,
        page: currentPage,
        pageSize,
      });
      setData(result.list);
      setSummary(result.summary);
      setTotal(result.total);
    } catch (error: any) {
      // Framework handles standard errors
    } finally {
      setLoading(false);
    }
  }, [pageSize]);

  // Initial Load
  useEffect(() => {
    loadData(filters, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterState>(field: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    setPage(1);
    loadData(filters, 1);
  };

  const handleClearFilters = () => {
    const emptyFilters: FilterState = {
      category: '',
      sourceType: '',
      startDate: '',
      endDate: '',
      keyword: '',
    };
    setFilters(emptyFilters);
    setPage(1);
    loadData(emptyFilters, 1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    loadData(filtersRef.current, newPage);
  };

  const confirmDelete = async () => {
    if (!deleteConfirmId) return;
    setDeleting(true);
    try {
      await deleteExpense({ expense_id: deleteConfirmId });
      toast.success('Expense record deleted successfully');
      setDeleteConfirmId(null);
      loadData(filtersRef.current, page);
    } catch (error: any) {
      // Framework intercepts error
    } finally {
      setDeleting(false);
    }
  };

  const handleGoToAnalytics = () => {
    if (filters.startDate && filters.endDate) {
      ExpenseAnalytics.navigateToWithDateRange(router, {
        startDate: filters.startDate,
        endDate: filters.endDate,
      });
    } else {
      ExpenseAnalytics.navigateTo(router);
    }
  };

  const handleGoToCreate = () => {
    if (filters.category) {
      ExpenseCreate.navigateToWithCategory(router, { category: filters.category });
    } else {
      ExpenseCreate.navigateTo(router);
    }
  };

  const handleGoToEdit = (id: string) => {
    ExpenseEdit.navigateToWithExpenseId(router, { expenseId: id });
  };

  const totalPages = Math.ceil(total / pageSize) || 1;

  const state: ExpenseListState = {
    filters,
    data,
    summary,
    total,
    page,
    pageSize,
    totalPages,
    loading,
    deleteConfirmId,
    deleting,
    categoryLabels: EXPENSE_CATEGORY_LABELS,
    sourceTypeLabels: EXPENSE_SOURCE_TYPE_LABELS,
    paymentMethodLabels: PAYMENT_METHOD_LABELS,
  };

  const handlers: ExpenseListHandlers = {
    handleFilterChange,
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,
    setDeleteConfirmId,
    confirmDelete,
    handleGoToAnalytics,
    handleGoToCreate,
    handleGoToEdit,
  };

  return { state, handlers };
};
