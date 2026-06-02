'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CustomerList,
  CustomerCreate,
  CustomerDetail,
  CustomerEdit,
  CustomerPaymentRegistration,
  OrderCreate
} from '@/backend/route-params';
import type {
  CustomerItem,
  CustomerMetrics,
  CustomerStatus,
  CustomerPaymentStatus,
  GetCustomerListInput
} from '@/backend/actions/CustomerList';
import {
  getCustomerList,
  getCustomerCategories
} from '@/backend/actions/CustomerList';
import { toast } from "sonner";

// ===== 表单类型 =====
interface FormFields {
  keyword: string;
  category: string;
  paymentStatus: string;
  minDebt: string;
  maxDebt: string;
}

// Export States
export interface CustomerListState {
  /** 可选的客户分类列表 */
  availableCategories: string[];
  /** 受控表单输入状态 */
  inputForm: FormFields;
  /** 客户列表数据 */
  list: CustomerItem[];
  /** 总记录数 */
  total: number;
  /** 统计指标数据 */
  metrics: CustomerMetrics | null;
  /** 加载状态 */
  loading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 分页起始序号 */
  startEntry: number;
  /** 分页结束序号 */
  endEntry: number;
  /** 支付状态枚举标签映射 */
  PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string>;
  /** 状态枚举标签映射 */
  STATUS_LABELS: Record<CustomerStatus, string>;
}

// Export Handlers
export interface CustomerListHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 应用筛选条件 */
  handleApplyFilters: () => void;
  /** 清除筛选条件 */
  handleClearFilters: () => void;
  /** 导出数据 */
  handleExportData: () => void;
  /** 上一页 */
  handlePrevPage: () => void;
  /** 下一页 */
  handleNextPage: () => void;
  /** 修改每页页数 */
  handlePageSizeChange: (val: string) => void;
  /** 跳转到创建客户 */
  navigateToCreate: () => void;
  /** 跳转到客户详情 */
  navigateToDetail: (customerId: string) => void;
  /** 跳转到编辑客户 */
  navigateToEdit: (customerId: string) => void;
  /** 跳转到登记支付 */
  navigateToPayment: (customerId: string) => void;
  /** 跳转到创建订单 */
  navigateToOrder: (customerId: string) => void;
}

export function useCustomerList(): {
  state: CustomerListState
  handlers: CustomerListHandlers
} {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 枚举映射 =====
  const STATUS_LABELS: Record<CustomerStatus, string> = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
  };

  const PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
    FULLY_PAID: 'Fully Paid',
    PARTIALLY_PAID: 'Partially Paid',
    UNPAID: 'Unpaid',
  };

  // URL 参数提取
  const { category: urlCategory, paymentStatus: urlPaymentStatus } = useMemo(
    () => CustomerList.getParams(searchParams),
    [searchParams]
  );

  // ===== State =====
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  
  const [inputForm, setInputForm] = useState<FormFields>({
    keyword: '',
    category: urlCategory || 'ALL',
    paymentStatus: urlPaymentStatus || 'ALL',
    minDebt: '',
    maxDebt: ''
  });

  const [queryForm, setQueryForm] = useState<FormFields>({
    keyword: '',
    category: urlCategory || 'ALL',
    paymentStatus: urlPaymentStatus || 'ALL',
    minDebt: '',
    maxDebt: ''
  });

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [list, setList] = useState<CustomerItem[]>([]);
  const [total, setTotal] = useState(0);
  const [metrics, setMetrics] = useState<CustomerMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setInputForm(prev => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = useCallback(() => {
    setQueryForm(inputForm);
    setPage(1);
  }, [inputForm]);

  const handleClearFilters = useCallback(() => {
    const emptyForm: FormFields = {
      keyword: '',
      category: 'ALL',
      paymentStatus: 'ALL',
      minDebt: '',
      maxDebt: ''
    };
    setInputForm(emptyForm);
    setQueryForm(emptyForm);
    setPage(1);
  }, []);

  const handleExportData = () => {
    toast.info("Export functionality will be implemented soon.");
  };

  const handlePrevPage = () => setPage(p => Math.max(1, p - 1));
  const handleNextPage = () => setPage(p => p + 1);
  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val));
    setPage(1);
  };

  const navigateToCreate = () => CustomerCreate.navigateTo(router);
  const navigateToDetail = (customerId: string) => CustomerDetail.navigateToWithCustomerId(router, { customerId });
  const navigateToEdit = (customerId: string) => CustomerEdit.navigateToWithCustomerId(router, { customerId });
  const navigateToPayment = (customerId: string) => CustomerPaymentRegistration.navigateToWithCustomerId(router, { customerId });
  const navigateToOrder = (customerId: string) => OrderCreate.navigateToWithCustomerId(router, { customerId });

  // ===== Effects =====
  const loadCategories = useCallback(async () => {
    try {
      const res = await getCustomerCategories();
      setAvailableCategories(res.categories);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  }, []);

  const {
    keyword: qKeyword,
    category: qCategory,
    paymentStatus: qPaymentStatus,
    minDebt: qMinDebt,
    maxDebt: qMaxDebt
  } = queryForm;

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const input: GetCustomerListInput = {
        keyword: qKeyword,
        category: qCategory === 'ALL' ? undefined : qCategory,
        payment_status: qPaymentStatus === 'ALL' ? undefined : qPaymentStatus,
        min_debt: qMinDebt === '' ? undefined : Number(qMinDebt),
        max_debt: qMaxDebt === '' ? undefined : Number(qMaxDebt),
        page,
        page_size: pageSize
      };
      
      const res = await getCustomerList(input);
      setList(res.list);
      setTotal(res.total);
      setMetrics(res.metrics);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  }, [qKeyword, qCategory, qPaymentStatus, qMinDebt, qMaxDebt, page, pageSize]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const startEntry = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endEntry = Math.min(page * pageSize, total);

  const state: CustomerListState = {
    availableCategories,
    inputForm,
    list,
    total,
    metrics,
    loading,
    page,
    pageSize,
    startEntry,
    endEntry,
    PAYMENT_STATUS_LABELS,
    STATUS_LABELS
  };

  const handlers: CustomerListHandlers = {
    handleFormFieldChange,
    handleApplyFilters,
    handleClearFilters,
    handleExportData,
    handlePrevPage,
    handleNextPage,
    handlePageSizeChange,
    navigateToCreate,
    navigateToDetail,
    navigateToEdit,
    navigateToPayment,
    navigateToOrder
  };

  return { state, handlers };
}
