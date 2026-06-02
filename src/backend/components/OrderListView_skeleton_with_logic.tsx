'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { OrderList, OrderCreate, OrderDetail, OrderEdit, CustomerPaymentRegistration } from '@/backend/route-params';
import type { OrderStatus, OrderPaymentStatus, OrderListItem, CustomerOption, GetOrderListInput, InvoiceSnapshotItem } from '@/backend/actions/OrderList';
import { getOrderList, getCustomerOptions, getInvoiceSnapshots } from '@/backend/actions/OrderList';
import { Button, Input, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Checkbox, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Dialog, DialogContent, DialogHeader, DialogTitle, Badge } from '@/backend/components/ui';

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
export default function OrderListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = OrderList.getParams(searchParams);

  // 解构基本类型依赖，确保 Hook 依赖稳定
  const urlOrderStatus = urlParams.orderStatus;
  const urlPaymentStatus = urlParams.paymentStatus;
  const urlCustomerId = urlParams.customerId;
  const urlStartDate = urlParams.startDate;
  const urlEndDate = urlParams.endDate;
  const parsedOrderStatuses = useMemo(() => urlOrderStatus ? urlOrderStatus.split(',') as OrderStatus[] : [], [urlOrderStatus]);
  const parsedPaymentStatuses = useMemo(() => urlPaymentStatus ? urlPaymentStatus.split(',') as OrderPaymentStatus[] : [], [urlPaymentStatus]);

  // ===== State =====

  // 筛选表单状态
  const [filters, setFilters] = useState({
    keyword: '',
    customer_id: urlCustomerId,
    order_statuses: parsedOrderStatuses,
    payment_statuses: parsedPaymentStatuses,
    start_date: urlStartDate,
    end_date: urlEndDate
  });

  // 已应用的关键字（点击搜索时生效，不进入 URL）
  const [appliedKeyword, setAppliedKeyword] = useState('');

  // 列表数据
  const [data, setData] = useState<OrderListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [metrics, setMetrics] = useState({
    totalOrders: 0,
    totalValue: 0,
    totalRemaining: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  // 选项数据
  const [customers, setCustomers] = useState<CustomerOption[]>([]);

  // 分页和排序
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState<GetOrderListInput['sort_by']>('order_date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // 多选
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // 打印相关
  const [isPrintDialogOpen, setIsPrintDialogOpen] = useState(false);
  const [printSnapshots, setPrintSnapshots] = useState<InvoiceSnapshotItem[]>([]);
  const [isPrinting, setIsPrinting] = useState(false);

  // ===== Effects =====

  // 初始加载筛选项
  useEffect(() => {
    getCustomerOptions().then(res => {
      setCustomers(res.list);
    }).catch(err => {
      toast.error(err.message);
    });
  }, []);

  // 当 URL 参数变化时，同步到本地筛选状态
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      customer_id: urlCustomerId,
      order_statuses: parsedOrderStatuses,
      payment_statuses: parsedPaymentStatuses,
      start_date: urlStartDate,
      end_date: urlEndDate
    }));
  }, [urlCustomerId, parsedOrderStatuses, parsedPaymentStatuses, urlStartDate, urlEndDate]);

  // 获取表格数据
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
      sort_order: sortOrder
    };
    getOrderList(payload).then(res => {
      if (isMounted) {
        setData(res.list);
        setTotalCount(res.total_count);
        setMetrics({
          totalOrders: res.metrics_totalOrders,
          totalValue: res.metrics_totalValue,
          totalRemaining: res.metrics_totalRemaining
        });
        // 数据加载后清空选中
        setSelectedIds([]);
      }
    }).catch(err => {
      if (isMounted) {
        toast.error(err.message);
      }
    }).finally(() => {
      if (isMounted) {
        setIsLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [page, pageSize, sortBy, sortOrder, urlCustomerId, parsedOrderStatuses, parsedPaymentStatuses, urlStartDate, urlEndDate, appliedKeyword]);

  // ===== Handlers =====

  type FilterFields = typeof filters;
  const handleFilterChange = <K extends keyof FilterFields,>(key: K, value: FilterFields[K]) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };
  const handleApplyFilters = () => {
    setAppliedKeyword(filters.keyword);
    setPage(1);
    OrderList.navigateToWithFilters(router, {
      orderStatus: filters.order_statuses.join(','),
      paymentStatus: filters.payment_statuses.join(','),
      customerId: filters.customer_id,
      startDate: filters.start_date,
      endDate: filters.end_date
    });
  };
  const handleClearFilters = () => {
    setFilters({
      keyword: '',
      customer_id: '',
      order_statuses: [],
      payment_statuses: [],
      start_date: '',
      end_date: ''
    });
    setAppliedKeyword('');
    setPage(1);
    OrderList.navigateTo(router);
  };
  const handleSort = (column: GetOrderListInput['sort_by']) => {
    if (sortBy === column) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };
  const handleSelectRow = (id: string, checked: boolean) => {
    setSelectedIds(prev => checked ? [...prev, id] : prev.filter(selectedId => selectedId !== id));
  };
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(data.map((item, index) => item.order_id));
    } else {
      setSelectedIds([]);
    }
  };
  const handlePrintInvoices = async (orderIds: string[]) => {
    if (orderIds.length === 0) return;
    setIsPrinting(true);
    try {
      const res = await getInvoiceSnapshots({
        order_ids: orderIds
      });
      setPrintSnapshots(res.list);
      setIsPrintDialogOpen(true);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsPrinting(false);
    }
  };
  const toggleOrderStatus = (status: OrderStatus, checked: boolean) => {
    const newStatuses = checked ? [...filters.order_statuses, status] : filters.order_statuses.filter(s => s !== status);
    handleFilterChange('order_statuses', newStatuses);
  };
  const togglePaymentStatus = (status: OrderPaymentStatus, checked: boolean) => {
    const newStatuses = checked ? [...filters.payment_statuses, status] : filters.payment_statuses.filter(s => s !== status);
    handleFilterChange('payment_statuses', newStatuses);
  };

  // ===== Render =====

  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  return <div data-api-unique-id='orderlistview-skeleton-with-logic-r474384a2058d2553-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
      {/* 1. Page Header */}
      <header data-api-unique-id='orderlistview-skeleton-with-logic-reaf5bce5778e627a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        <h1 data-api-unique-id='orderlistview-skeleton-with-logic-r5c7dbeb418e87dbd-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Sales Orders</h1>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-ref3a8e8851167d1c-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <Button onClick={() => OrderCreate.navigateTo(router)} data-api-unique-id='orderlistview-skeleton-with-logic-r65daafe2483f005d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>+ Create Order</Button>
          <Button variant="outline" data-api-unique-id='orderlistview-skeleton-with-logic-ra9b0e9d4fe9eea46-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Export Data</Button>
        </div>
      </header>

      {/* 2. Filter Matrix */}
      <section data-api-unique-id='orderlistview-skeleton-with-logic-r1b7783ee6dde816b-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-rb3c62c75e9fc9f19-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-rbe5bb54614c13ef2-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Keyword Search</label>
          <Input value={filters.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} placeholder="Order ID / Customer..." data-api-unique-id='orderlistview-skeleton-with-logic-r379698de35767670-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
        </div>
        
        <div data-api-unique-id='orderlistview-skeleton-with-logic-r79c28797516b2302-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-r63448b1a699463b7-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Customer</label>
          <Select value={filters.customer_id} onValueChange={val => handleFilterChange('customer_id', val === 'ALL' ? '' : val)} data-api-unique-id='orderlistview-skeleton-with-logic-r83fd74fd99bcd0ea-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='orderlistview-skeleton-with-logic-rebcec31a13d44975-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              <SelectValue placeholder="All Customers" data-api-unique-id='orderlistview-skeleton-with-logic-r4a62147a04e96e02-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='orderlistview-skeleton-with-logic-r930b5a7e04908b90-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='orderlistview-skeleton-with-logic-rf5652f06c695c602-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>All Customers</SelectItem>
              {customers.map((c, index) => <SelectItem key={c.customer_id} value={c.customer_id} data-api-unique-id='orderlistview-skeleton-with-logic-r8ec4a3566eab8d5a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customers-${index}-customer_name`} data-api-map-var-name='c'>
                  {c.customer_name}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='orderlistview-skeleton-with-logic-rac8e3e9ebd036902-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-r1ca640ee9a31ed0a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Order Status</label>
          <div data-api-unique-id='orderlistview-skeleton-with-logic-re541f9f28a4032be-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((status, index) => <label key={status} data-api-unique-id='orderlistview-skeleton-with-logic-rb4ffc00d3baa99f0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                <Checkbox checked={filters.order_statuses.includes(status)} onCheckedChange={checked => toggleOrderStatus(status, !!checked)} data-api-unique-id='orderlistview-skeleton-with-logic-r6bba0437c522b141-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' />
                <span data-api-unique-id='orderlistview-skeleton-with-logic-r089d88d9c00f89e5-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[status]}</span>
              </label>)}
          </div>
        </div>

        <div data-api-unique-id='orderlistview-skeleton-with-logic-rcdcb71c979721b8d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-r9336a4389773c2b3-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Payment Status</label>
          <div data-api-unique-id='orderlistview-skeleton-with-logic-rc66657a320f86a1f-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            {(Object.keys(PAYMENT_STATUS_LABELS) as OrderPaymentStatus[]).map((status, index) => <label key={status} data-api-unique-id='orderlistview-skeleton-with-logic-r5b0f0dca18e15a09-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                <Checkbox checked={filters.payment_statuses.includes(status)} onCheckedChange={checked => togglePaymentStatus(status, !!checked)} data-api-unique-id='orderlistview-skeleton-with-logic-rebfd5a5da3829b00-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' />
                <span data-api-unique-id='orderlistview-skeleton-with-logic-r9fe884bbba65f3ae-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_STATUS_LABELS[status]}</span>
              </label>)}
          </div>
        </div>

        <div data-api-unique-id='orderlistview-skeleton-with-logic-r72105d1fd2e7478a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-r65c5fcda07130f26-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Start Date</label>
          <Input type="date" value={filters.start_date} onChange={e => handleFilterChange('start_date', e.target.value)} data-api-unique-id='orderlistview-skeleton-with-logic-r42f75fb155e58002-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='orderlistview-skeleton-with-logic-r9e3497add40bd6bc-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <label data-api-unique-id='orderlistview-skeleton-with-logic-r6f73ae15a113bc15-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>End Date</label>
          <Input type="date" value={filters.end_date} onChange={e => handleFilterChange('end_date', e.target.value)} data-api-unique-id='orderlistview-skeleton-with-logic-r086561bf05f32e70-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='orderlistview-skeleton-with-logic-r5eaf26ecb8494530-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleClearFilters} data-api-unique-id='orderlistview-skeleton-with-logic-re550c37a8b59a535-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Clear Filters</Button>
          <Button onClick={handleApplyFilters} data-api-unique-id='orderlistview-skeleton-with-logic-r6c77e0c138e6e17f-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Search / Apply</Button>
        </div>
      </section>

      {/* 3. Contextual Metrics */}
      <section data-api-unique-id='orderlistview-skeleton-with-logic-r6a5035078aa876d2-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-rc8cdf7639e7a3ef6-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <span data-api-unique-id='orderlistview-skeleton-with-logic-rd41893c9de0bf124-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Total Orders: </span>
          <strong data-api-unique-id='orderlistview-skeleton-with-logic-r2b7115d6c3589fd1-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>{metrics.totalOrders}</strong>
        </div>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-r35145f23e7e54671-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <span data-api-unique-id='orderlistview-skeleton-with-logic-r46f5d146f1110205-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Total Order Value: </span>
          <strong data-api-unique-id='orderlistview-skeleton-with-logic-rbe34282389f948f0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>{metrics.totalValue.toFixed(2)}</strong>
        </div>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-re9bd709dbfbc722f-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <span data-api-unique-id='orderlistview-skeleton-with-logic-rd52f2aec85d7dc6e-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Total Remaining: </span>
          <strong data-api-unique-id='orderlistview-skeleton-with-logic-r7da5d7f4366a1408-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>{metrics.totalRemaining.toFixed(2)}</strong>
        </div>
      </section>

      {/* 4. Data Table */}
      <main data-api-unique-id='orderlistview-skeleton-with-logic-r531e88263e08ea0d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        {selectedIds.length > 0 && <div data-api-unique-id='orderlistview-skeleton-with-logic-r1696d8ccac7fde8d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <span data-api-unique-id='orderlistview-skeleton-with-logic-rd585f91fa9693396-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>{selectedIds.length} items selected</span>
            <Button disabled={isPrinting} onClick={() => handlePrintInvoices(selectedIds)} data-api-unique-id='orderlistview-skeleton-with-logic-r36887ed8dd485a38-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              Print Selected Invoices
            </Button>
          </div>}

        <Table data-api-unique-id='orderlistview-skeleton-with-logic-rdf6e143a82f645f8-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='orderlistview-skeleton-with-logic-r37941229aa087946-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='orderlistview-skeleton-with-logic-r04f97f788b50f1b0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='orderlistview-skeleton-with-logic-re1dc6dcde66a1e5b-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                <Checkbox checked={data.length > 0 && selectedIds.length === data.length} onCheckedChange={checked => handleSelectAll(!!checked)} data-api-unique-id='orderlistview-skeleton-with-logic-re2cee00e0ba925e8-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
              </TableHead>
              <TableHead onClick={() => handleSort('order_code')} data-api-unique-id='orderlistview-skeleton-with-logic-rb147cc8234e0f820-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Order ID {sortBy === 'order_code' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('customer_name')} data-api-unique-id='orderlistview-skeleton-with-logic-r5d6c58df63d76f8c-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Customer {sortBy === 'customer_name' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_date')} data-api-unique-id='orderlistview-skeleton-with-logic-rf2614e2d32164d37-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Order Date {sortBy === 'order_date' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_deliveryDate')} data-api-unique-id='orderlistview-skeleton-with-logic-r0f12fe3e7a71c4c6-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Delivery Date {sortBy === 'order_deliveryDate' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_totalAmount')} data-api-unique-id='orderlistview-skeleton-with-logic-rf657dedd54503aa6-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Total Amount {sortBy === 'order_totalAmount' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_paidAmount')} data-api-unique-id='orderlistview-skeleton-with-logic-ra697102870e2f0da-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Paid Amount {sortBy === 'order_paidAmount' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_remainingAmount')} data-api-unique-id='orderlistview-skeleton-with-logic-rcd3530e923b1ad39-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Remaining Amount {sortBy === 'order_remainingAmount' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_status')} data-api-unique-id='orderlistview-skeleton-with-logic-rb3cf1fdc2d2242ae-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Order Status {sortBy === 'order_status' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead onClick={() => handleSort('order_paymentStatus')} data-api-unique-id='orderlistview-skeleton-with-logic-r4ff4bd3bd5e2d1c7-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                Payment Status {sortBy === 'order_paymentStatus' ? sortOrder === 'asc' ? '↑' : '↓' : ''}
              </TableHead>
              <TableHead data-api-unique-id='orderlistview-skeleton-with-logic-rf0db565a7f7ad746-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody data-api-unique-id='orderlistview-skeleton-with-logic-r3fc28ae78ed56b2c-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            {isLoading ? <TableRow data-api-unique-id='orderlistview-skeleton-with-logic-r5ea788e157cf53f3-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                <TableCell colSpan={11} data-api-unique-id='orderlistview-skeleton-with-logic-rd65c6ba04499eaad-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Loading...</TableCell>
              </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='orderlistview-skeleton-with-logic-reefa27cad982ebe4-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
                <TableCell colSpan={11} data-api-unique-id='orderlistview-skeleton-with-logic-r5cd2e77f0069717e-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>No records found.</TableCell>
              </TableRow> : data.map((item, index) => <TableRow key={item.order_id} data-api-unique-id='orderlistview-skeleton-with-logic-r386e3e860504633a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-rb8d78b7d342da60f-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Checkbox checked={selectedIds.includes(item.order_id)} onCheckedChange={checked => handleSelectRow(item.order_id, !!checked)} data-api-unique-id='orderlistview-skeleton-with-logic-rd5d1e0f72a99f2d9-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' />
                  </TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-rf8d091065d086e4e-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <button onClick={() => OrderDetail.navigateToWithOrderId(router, {
                orderId: item.order_id
              })} data-api-unique-id='orderlistview-skeleton-with-logic-rae591cfcfb770a73-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-order_code`} data-api-map-var-name='item'>
                      {item.order_code}
                    </button>
                  </TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-r3dd2023c8d20caa6-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-customer_name`} data-api-map-var-name='item'>{item.customer_name}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-r72ef348aea6c83fa-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{item.order_date.substring(0, 10)}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-r789b1d8d8e1f1721-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{item.order_deliveryDate ? item.order_deliveryDate.substring(0, 10) : '-'}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-ra52dba20b9710fa3-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{item.order_totalAmount.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-rc1dbf01151812c28-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{item.order_paidAmount.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-rea39a1cd96eed895-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{item.order_remainingAmount.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-rdf93b70af2b94cb6-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="outline" data-api-unique-id='orderlistview-skeleton-with-logic-rf9d9390f94f90c6d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{ORDER_STATUS_LABELS[item.order_status]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-r80959679830268a0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="outline" data-api-unique-id='orderlistview-skeleton-with-logic-rad8dfedbe1f65fb0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_STATUS_LABELS[item.order_paymentStatus]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='orderlistview-skeleton-with-logic-r7d463f0ff88161aa-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="outline" size="sm" onClick={() => OrderDetail.navigateToWithOrderId(router, {
                orderId: item.order_id
              })} data-api-unique-id='orderlistview-skeleton-with-logic-r444ecd4bf6d826b1-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                      View
                    </Button>
                    {(item.order_status === 'DRAFT' || item.order_status === 'PENDING') && <Button variant="outline" size="sm" onClick={() => OrderEdit.navigateToWithSalesorderId(router, {
                salesorderId: item.order_id
              })} data-api-unique-id='orderlistview-skeleton-with-logic-r8e05db6e6cd42ba1-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>}
                    {(item.order_paymentStatus === 'UNPAID' || item.order_paymentStatus === 'PARTIALLY_PAID') && <Button variant="outline" size="sm" onClick={() => CustomerPaymentRegistration.navigateToWithOrderId(router, {
                orderId: item.order_id
              })} data-api-unique-id='orderlistview-skeleton-with-logic-ra5f074fee27c4416-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                        Register Payment
                      </Button>}
                    <Button variant="outline" size="sm" disabled={isPrinting} onClick={() => handlePrintInvoices([item.order_id])} data-api-unique-id='orderlistview-skeleton-with-logic-r142a198c56dfe0e0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                      Print Invoice
                    </Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </main>

      {/* 5. Pagination */}
      <footer data-api-unique-id='orderlistview-skeleton-with-logic-r6784e42cddac1e25-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-rb54cb794eb52b7da-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <span data-api-unique-id='orderlistview-skeleton-with-logic-rdce28643afdc02f2-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            Showing {(page - 1) * pageSize + (data.length > 0 ? 1 : 0)} to{' '}
            {Math.min(page * pageSize, totalCount)} of {totalCount} entries
          </span>
        </div>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-r87dbd865304f8f85-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <Select value={pageSize.toString()} onValueChange={val => {
          setPageSize(Number(val));
          setPage(1);
        }} data-api-unique-id='orderlistview-skeleton-with-logic-rc26a8e610eb4794e-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='orderlistview-skeleton-with-logic-r7ecc9c9a252f8d51-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              <SelectValue data-api-unique-id='orderlistview-skeleton-with-logic-rdc54dbc609d0a969-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='orderlistview-skeleton-with-logic-rabf7b97626b1f9cf-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
              <SelectItem value="20" data-api-unique-id='orderlistview-skeleton-with-logic-r5dc7b5020e9d5e27-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>20 / page</SelectItem>
              <SelectItem value="50" data-api-unique-id='orderlistview-skeleton-with-logic-r86c554639b5fa4f7-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>50 / page</SelectItem>
              <SelectItem value="100" data-api-unique-id='orderlistview-skeleton-with-logic-rfd91c5456ddbd756-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>100 / page</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='orderlistview-skeleton-with-logic-rdf3121467f57294a-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <Button disabled={page <= 1} onClick={() => setPage(1)} data-api-unique-id='orderlistview-skeleton-with-logic-re03086e3c31833a2-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>First</Button>
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='orderlistview-skeleton-with-logic-r9254bb750c1a1c94-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Previous</Button>
          <span data-api-unique-id='orderlistview-skeleton-with-logic-r0c8bb0674f19ef8c-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Page {page} of {totalPages}</span>
          <Button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} data-api-unique-id='orderlistview-skeleton-with-logic-r80d9416331bfec78-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Next</Button>
          <Button disabled={page >= totalPages} onClick={() => setPage(totalPages)} data-api-unique-id='orderlistview-skeleton-with-logic-r6dba19468731fc77-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Last</Button>
        </div>
      </footer>

      {/* Print Invoice Dialog */}
      <Dialog open={isPrintDialogOpen} onOpenChange={setIsPrintDialogOpen} data-api-unique-id='orderlistview-skeleton-with-logic-r7b7f2ac6a3c868bf-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='orderlistview-skeleton-with-logic-re9d92e52ea282e0f-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='orderlistview-skeleton-with-logic-rfbe29e4d45f29699-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='orderlistview-skeleton-with-logic-r456a6e8a13d793d1-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Invoice Preview</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='orderlistview-skeleton-with-logic-r2a7adc71920d2b15-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            {printSnapshots.length === 0 ? <p data-api-unique-id='orderlistview-skeleton-with-logic-r7527b98ccf01c08b-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>No snapshots available.</p> : printSnapshots.map((snap, index) => <div key={snap.order_id} data-api-unique-id='orderlistview-skeleton-with-logic-ra27414b3f8957a47-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                  <h3 data-api-unique-id='orderlistview-skeleton-with-logic-rc1ea59f27dbf884d-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`printSnapshots-${index}-order_code`} data-api-map-var-name='snap'>Order: {snap.order_code}</h3>
                  <pre data-api-unique-id='orderlistview-skeleton-with-logic-r9341150258f09551-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    {JSON.stringify(snap.invoice_snapshot ?? {}, null, 2)}
                  </pre>
                  <hr data-api-unique-id='orderlistview-skeleton-with-logic-r37829d57d81bd199-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic' data-api-in-loop='1' />
                </div>)}
          </div>
          <div data-api-unique-id='orderlistview-skeleton-with-logic-r1e6086d923f11ae0-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>
            <Button onClick={() => window.print()} data-api-unique-id='orderlistview-skeleton-with-logic-r405ce10a49d8b452-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Confirm Print</Button>
            <Button variant="outline" onClick={() => setIsPrintDialogOpen(false)} data-api-unique-id='orderlistview-skeleton-with-logic-r131feadddb8845a8-s4261359574' data-api-unique-page-name='src/backend/components/OrderListView_skeleton_with_logic'>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>;
}