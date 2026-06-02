'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MaterialPurchaseList, MaterialPurchaseCreate, MaterialPurchaseDetail } from '@/backend/route-params';
import type { 
  PurchasePaymentStatus, 
  ViewTab, 
  PaymentMethod, 
  PurchaseItem, 
  PurchaseKPIs, 
  SupplierOption, 
  GetMaterialPurchaseListInput 
} from '@/backend/actions/MaterialPurchaseList';
import { 
  getSupplierOptions, 
  getMaterialPurchaseList, 
  recordPurchasePayment 
} from '@/backend/actions/MaterialPurchaseList';
import { toast } from "sonner";

// Inner Constants
const STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

const TAB_LABELS: Record<ViewTab, string> = {
  ALL: 'All Purchases',
  PENDING: 'Pending Payments',
  RECENT: 'Recent (Last 30 Days)'
};

const METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// Inner Function
function getParams(sp: URLSearchParams) {
  return {
    supplierId: sp.get('supplierId') || '',
    paymentStatus: sp.get('paymentStatus') || '',
    startDate: sp.get('startDate') || '',
    endDate: sp.get('endDate') || '',
  };
}

export interface MaterialPurchaseListState {
  loading: boolean; // 加载状态
  suppliers: SupplierOption[]; // 供应商选项列表
  list: PurchaseItem[]; // 采购单列表数据
  total: number; // 总记录数
  kpis: PurchaseKPIs; // 统计数据（成交量、支出额、未结余额）
  filterForm: {
    keyword: string;
    supplierId: string;
    paymentStatus: PurchasePaymentStatus | '';
    startDate: string;
    endDate: string;
  }; // 筛选表单中间状态
  viewTab: ViewTab; // 当前激活的标签页
  page: number; // 当前页码
  pageSize: number; // 每页条数
  paymentDialogOpen: boolean; // 付款弹窗显隐
  selectedPurchase: PurchaseItem | null; // 当前选中的采购单（用于记录付款）
  paymentForm: {
    amount: string;
    paymentMethod: PaymentMethod;
    paymentDate: string;
    reference: string;
    notes: string;
  }; // 付款表单数据
  statusLabels: Record<PurchasePaymentStatus, string>; // 状态枚举映射
  tabLabels: Record<ViewTab, string>; // 标签页枚举映射
  methodLabels: Record<PaymentMethod, string>; // 付款方式枚举映射
}

export interface MaterialPurchaseListHandlers {
  handleFilterFormChange: <K extends keyof MaterialPurchaseListState['filterForm']>(field: K, value: MaterialPurchaseListState['filterForm'][K]) => void; // 处理筛选表单变更
  applyFilters: () => void; // 执行筛选查询
  clearFilters: () => void; // 清空筛选条件
  handleTabChange: (val: string) => void; // 切换标签页
  handlePaymentFormChange: <K extends keyof MaterialPurchaseListState['paymentForm']>(field: K, value: MaterialPurchaseListState['paymentForm'][K]) => void; // 处理付款表单变更
  openPaymentDialog: (item: PurchaseItem) => void; // 打开付款弹窗
  setPaymentDialogOpen: (open: boolean) => void; // 设置付款弹窗显隐
  submitPayment: () => void; // 提交付款记录
  navigateToCreate: () => void; // 跳转到创建页面
  navigateToDetail: (purchaseId: string) => void; // 跳转到详情页面
  setPage: (page: number) => void; // 设置页码
  setPageSize: (size: number) => void; // 设置页大小
  fetchData: () => void; // 手动刷新数据
}

export const useMaterialPurchaseList = (): { state: MaterialPurchaseListState, handlers: MaterialPurchaseListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State =====
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [list, setList] = useState<PurchaseItem[]>([]);
  const [total, setTotal] = useState(0);
  const [kpis, setKpis] = useState<PurchaseKPIs>({ totalPurchaseVolume: 0, totalSpendAmount: 0, outstandingBalance: 0 });

  const [filterForm, setFilterForm] = useState({
    keyword: '',
    supplierId: initialParams.supplierId,
    paymentStatus: (initialParams.paymentStatus ? initialParams.paymentStatus as PurchasePaymentStatus : '') as PurchasePaymentStatus | '',
    startDate: initialParams.startDate,
    endDate: initialParams.endDate
  });

  const [appliedFilters, setAppliedFilters] = useState(filterForm);
  const [viewTab, setViewTab] = useState<ViewTab>('ALL');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState<PurchaseItem | null>(null);
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentMethod: 'CASH' as PaymentMethod,
    paymentDate: new Date().toISOString().split('T')[0],
    reference: '',
    notes: ''
  });

  // ===== Handlers =====
  const handleFilterFormChange: MaterialPurchaseListHandlers['handleFilterFormChange'] = (field, value) => {
    setFilterForm(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    setPage(1);
    setAppliedFilters(filterForm);
  };

  const clearFilters = () => {
    const empty = { keyword: '', supplierId: '', paymentStatus: '' as const, startDate: '', endDate: '' };
    setFilterForm(empty);
    setPage(1);
    setAppliedFilters(empty);
  };

  const handleTabChange = (val: string) => {
    setViewTab(val as ViewTab);
    setPage(1);
  };

  const handlePaymentFormChange: MaterialPurchaseListHandlers['handlePaymentFormChange'] = (field, value) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }));
  };

  const openPaymentDialog = (item: PurchaseItem) => {
    setSelectedPurchase(item);
    setPaymentForm({
      amount: item.remainingAmount.toString(),
      paymentMethod: 'CASH',
      paymentDate: new Date().toISOString().split('T')[0],
      reference: '',
      notes: ''
    });
    setPaymentDialogOpen(true);
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetMaterialPurchaseListInput = {
        keyword: appliedFilters.keyword || undefined,
        supplierId: appliedFilters.supplierId || undefined,
        paymentStatus: appliedFilters.paymentStatus ? [appliedFilters.paymentStatus as PurchasePaymentStatus] : undefined,
        startDate: appliedFilters.startDate || undefined,
        endDate: appliedFilters.endDate || undefined,
        viewTab,
        page,
        pageSize
      };
      const data = await getMaterialPurchaseList(payload);
      setList(data.list);
      setTotal(data.total);
      setKpis(data.kpis);
    } catch (error: any) {
      toast.error(error.message || "Failed to load purchase list");
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, viewTab, page, pageSize]);

  const submitPayment = async () => {
    if (!selectedPurchase) return;
    try {
      await recordPurchasePayment({
        purchaseId: selectedPurchase.purchaseId,
        amount: Number(paymentForm.amount),
        paymentMethod: paymentForm.paymentMethod,
        paymentDate: new Date(paymentForm.paymentDate).toISOString(),
        reference: paymentForm.reference,
        notes: paymentForm.notes
      });
      toast.success("Payment recorded successfully");
      setPaymentDialogOpen(false);
      fetchData();
    } catch (error: any) {
      toast.error(error.message || "Failed to record payment");
    }
  };

  const navigateToCreate = () => {
    MaterialPurchaseCreate.navigateTo(router);
  };

  const navigateToDetail = (purchaseId: string) => {
    MaterialPurchaseDetail.navigateToWithPurchaseId(router, { purchaseId });
  };

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const data = await getSupplierOptions();
        setSuppliers(data);
      } catch (error: any) {
        toast.error(error.message || "Failed to load suppliers");
      }
    };
    fetchSuppliers();
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const state: MaterialPurchaseListState = {
    loading,
    suppliers,
    list,
    total,
    kpis,
    filterForm,
    viewTab,
    page,
    pageSize,
    paymentDialogOpen,
    selectedPurchase,
    paymentForm,
    statusLabels: STATUS_LABELS,
    tabLabels: TAB_LABELS,
    methodLabels: METHOD_LABELS
  };

  const handlers: MaterialPurchaseListHandlers = {
    handleFilterFormChange,
    applyFilters,
    clearFilters,
    handleTabChange,
    handlePaymentFormChange,
    openPaymentDialog,
    setPaymentDialogOpen,
    submitPayment,
    navigateToCreate,
    navigateToDetail,
    setPage: (p) => setPage(p),
    setPageSize: (s) => setPageSize(s),
    fetchData
  };

  return { state, handlers };
};
