'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import {
  OrderList,
  OrderCreate,
  OrderDetail,
  OrderEdit,
  CustomerPaymentRegistration
} from '@/backend/route-params';
import type {
  OrderStatus,
  OrderPaymentStatus,
  OrderListItem,
  CustomerOption,
  GetOrderListInput,
  InvoiceSnapshotItem
} from '@/backend/actions/OrderList';
import {
  getOrderList,
  getCustomerOptions,
  getInvoiceSnapshots
} from '@/backend/actions/OrderList';

// ===== 枚举映射 =====
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};

const PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

export interface OrderListState {
  /** 筛选表单数据 */
  filters: {
    keyword: string;
    customer_id: string;
    order_statuses: OrderStatus[];
    payment_statuses: OrderPaymentStatus[];
    start_date: string;
    end_date: string;
  };
  /** 客户下拉选项 */
  customers: CustomerOption[];
  /** 订单列表数据 */
  data: OrderListItem[];
  /** 总条数 */
  totalCount: number;
  /** 汇总指标 */
  metrics: { totalOrders: number; totalValue: number; totalRemaining: number };
  /** 加载状态 */
  isLoading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 排序字段 */
  sortBy: GetOrderListInput['sort_by'];
  /** 排序方向 */
  sortOrder: 'asc' | 'desc';
  /** 已选中的订单ID */
  selectedIds: string[];
  /** 打印弹窗开关 */
  isPrintDialogOpen: boolean;
  /** 待打印的快照数据 */
  printSnapshots: InvoiceSnapshotItem[];
  /** 打印请求中状态 */
  isPrinting: boolean;
  /** 总页数 */
  totalPages: number;
  /** 订单状态枚举标签 */
  ORDER_STATUS_LABELS: Record<OrderStatus, string>;
  /** 支付状态枚举标签 */
  PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string>;
}

export interface OrderListHandlers {
  /** 处理筛选字段变更 */
  onFilterChange: <K extends keyof OrderListState['filters']>(key: K, value: OrderListState['filters'][K]) => void;
  /** 应用筛选条件 */
  onApplyFilters: () => void;
  /** 清空筛选条件 */
  onClearFilters: () => void;
  /** 排序处理 */
  onSort: (column: GetOrderListInput['sort_by']) => void;
  /** 选中/取消选中行 */
  onSelectRow: (id: string, checked: boolean) => void;
  /** 全选/取消全选 */
  onSelectAll: (checked: boolean) => void;
  /** 批量或单条打印发票 */
  onPrintInvoices: (orderIds: string[]) => void;
  /** 切换订单状态筛选 */
  onToggleOrderStatus: (status: OrderStatus, checked: boolean) => void;
  /** 切换支付状态筛选 */
  onTogglePaymentStatus: (status: OrderPaymentStatus, checked: boolean) => void;
  /** 变更页码 */
  onPageChange: (page: number) => void;
  /** 变更分页大小 */
  onPageSizeChange: (size: number) => void;
  /** 设置打印弹窗显示状态 */
  onSetPrintDialogOpen: (open: boolean) => void;
  /** 跳转到创建订单 */
  onNavigateToCreate: () => void;
  /** 跳转到详情页 */
  onNavigateToDetail: (orderId: string) => void;
  /** 跳转到编辑页 */
  onNavigateToEdit: (orderId: string) => void;
  /** 跳转到支付注册 */
  onNavigateToPayment: (orderId: string) => void;
  /** 调用浏览器打印 */
  onPrintBrowser: () => void;
}

export const useOrderList = (): { state: OrderListState, handlers: OrderListHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = OrderList.getParams(searchParams);

  const urlOrderStatus = urlParams.orderStatus;
  const urlPaymentStatus = urlParams.paymentStatus;
  const urlCustomerId = urlParams.customerId;
  const urlStartDate = urlParams.startDate;
  const urlEndDate = urlParams.endDate;

  const parsedOrderStatuses = useMemo(() =>
    urlOrderStatus ? (urlOrderStatus.split(',') as OrderStatus[]) : [],
    [urlOrderStatus]
  );

  const parsedPaymentStatuses = useMemo(() =>
    urlPaymentStatus ? (urlPaymentStatus.split(',') as OrderPaymentStatus[]) : [],
    [urlPaymentStatus]
  );

  const [filters, setFilters] = useState({
    keyword: '',
    customer_id: urlCustomerId,
    order_statuses: parsedOrderStatuses,
    payment_statuses: parsedPaymentStatuses,
    start_date: urlStartDate,
    end_date: urlEndDate,
  });

  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [data, setData] = useState<OrderListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [metrics, setMetrics] = useState({ totalOrders: 0, totalValue: 0, totalRemaining: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState<GetOrderListInput['sort_by']>('order_date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isPrintDialogOpen, setIsPrintDialogOpen] = useState(false);
  const [printSnapshots, setPrintSnapshots] = useState<InvoiceSnapshotItem[]>([]);
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    getCustomerOptions()
      .then((res) => {
        setCustomers(res.list);
      })
      .catch((err) => {
        toast.error(err.message);
      });
  }, []);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      customer_id: urlCustomerId,
      order_statuses: parsedOrderStatuses,
      payment_statuses: parsedPaymentStatuses,
      start_date: urlStartDate,
      end_date: urlEndDate,
    }));
  }, [urlCustomerId, parsedOrderStatuses, parsedPaymentStatuses, urlStartDate, urlEndDate]);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    
    const payload: GetOrderListInput = {
      keyword: appliedKeyword,
      customer_id: urlCustomerId || undefined,
      order_statuses: parsedOrderStatuses.length > 0 ? parsedOrderStatuses : undefined,
      payment_statuses: parsedPaymentStatuses.length > 0 ? parsedPaymentStatuses : undefined,
      start_date: urlStartDate || undefined,
      end_date: urlEndDate || undefined,
      page,
      page_size: pageSize,
      sort_by: sortBy,
      sort_order: sortOrder,
    };

    getOrderList(payload)
      .then((res) => {
        if (isMounted) {
          setData(res.list);
          setTotalCount(res.total_count);
          setMetrics({
            totalOrders: res.metrics_totalOrders,
            totalValue: res.metrics_totalValue,
            totalRemaining: res.metrics_totalRemaining,
          });
          setSelectedIds([]);
        }
      })
      .catch((err) => {
        if (isMounted) {
          toast.error(err.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [
    page,
    pageSize,
    sortBy,
    sortOrder,
    urlCustomerId,
    parsedOrderStatuses,
    parsedPaymentStatuses,
    urlStartDate,
    urlEndDate,
    appliedKeyword,
  ]);

  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  const handlers: OrderListHandlers = {
    onFilterChange: (key, value) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    onApplyFilters: () => {
      setAppliedKeyword(filters.keyword);
      setPage(1);
      OrderList.navigateToWithFilters(router, {
        orderStatus: filters.order_statuses.join(','),
        paymentStatus: filters.payment_statuses.join(','),
        customerId: filters.customer_id,
        startDate: filters.start_date,
        endDate: filters.end_date,
      });
    },
    onClearFilters: () => {
      setFilters({
        keyword: '',
        customer_id: '',
        order_statuses: [],
        payment_statuses: [],
        start_date: '',
        end_date: '',
      });
      setAppliedKeyword('');
      setPage(1);
      OrderList.navigateTo(router);
    },
    onSort: (column) => {
      if (sortBy === column) {
        setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortBy(column);
        setSortOrder('desc');
      }
    },
    onSelectRow: (id, checked) => {
      setSelectedIds((prev) =>
        checked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
      );
    },
    onSelectAll: (checked) => {
      if (checked) {
        setSelectedIds(data.map((item) => item.order_id));
      } else {
        setSelectedIds([]);
      }
    },
    onPrintInvoices: async (orderIds) => {
      if (orderIds.length === 0) return;
      setIsPrinting(true);
      try {
        const res = await getInvoiceSnapshots({ order_ids: orderIds });
        setPrintSnapshots(res.list);
        setIsPrintDialogOpen(true);
      } catch (err: any) {
        toast.error(err.message);
      } finally {
        setIsPrinting(false);
      }
    },
    onToggleOrderStatus: (status, checked) => {
      const newStatuses = checked
        ? [...filters.order_statuses, status]
        : filters.order_statuses.filter((s) => s !== status);
      setFilters((prev) => ({ ...prev, order_statuses: newStatuses }));
    },
    onTogglePaymentStatus: (status, checked) => {
      const newStatuses = checked
        ? [...filters.payment_statuses, status]
        : filters.payment_statuses.filter((s) => s !== status);
      setFilters((prev) => ({ ...prev, payment_statuses: newStatuses }));
    },
    onPageChange: (p) => setPage(p),
    onPageSizeChange: (size) => {
      setPageSize(size);
      setPage(1);
    },
    onSetPrintDialogOpen: (open) => setIsPrintDialogOpen(open),
    onNavigateToCreate: () => OrderCreate.navigateTo(router),
    onNavigateToDetail: (orderId) => OrderDetail.navigateToWithOrderId(router, { orderId }),
    onNavigateToEdit: (orderId) => OrderEdit.navigateToWithSalesorderId(router, { salesorderId: orderId }),
    onNavigateToPayment: (orderId) => CustomerPaymentRegistration.navigateToWithOrderId(router, { orderId }),
    onPrintBrowser: () => window.print(),
  };

  const state: OrderListState = {
    filters,
    customers,
    data,
    totalCount,
    metrics,
    isLoading,
    page,
    pageSize,
    sortBy,
    sortOrder,
    selectedIds,
    isPrintDialogOpen,
    printSnapshots,
    isPrinting,
    totalPages,
    ORDER_STATUS_LABELS,
    PAYMENT_STATUS_LABELS,
  };

  return { state, handlers };
};
