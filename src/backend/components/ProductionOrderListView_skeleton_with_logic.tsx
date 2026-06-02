'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductionOrderList, ProductionOrderCreate, ProductionOrderDetail, ProductionOrderEdit } from '@/backend/route-params';
import type { ProductionStatus, ProductionOrderListItem, ProductionOrderSummary, FinalProductOption } from '@/backend/actions/ProductionOrderList';
import { getFinalProductOptions, getProductionOrderSummary, getProductionOrderList } from '@/backend/actions/ProductionOrderList';
import { toast } from 'sonner';

// 假设这些来自 shadcn 组件库
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
type FilterState = {
  searchKeyword: string;
  status: ProductionStatus | '';
  productId: string;
  startDate: string;
  endDate: string;
};
export default function ProductionOrderListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 1. 初始化入参，使用 useMemo 和 getParams 以保证依赖引用稳定
  const initialParams = useMemo(() => ProductionOrderList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filter, setFilter] = useState<FilterState>({
    searchKeyword: '',
    status: initialParams.status as ProductionStatus || '',
    productId: initialParams.productId || '',
    startDate: initialParams.startDate || '',
    endDate: initialParams.endDate || ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20
  });

  // 搜索输入框属于场景B（纯本地State，不触发请求副作用，回车或按钮确认后才触发）
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [products, setProducts] = useState<FinalProductOption[]>([]);
  const [list, setList] = useState<ProductionOrderListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState<ProductionOrderSummary>({
    planned_count: 0,
    planned_volume: 0,
    inProgress_count: 0,
    inProgress_volume: 0,
    completed_count: 0,
    completed_volume: 0,
    cancelled_count: 0,
    cancelled_volume: 0
  });

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterState,>(key: K, value: FilterState[K]) => {
    setFilter(prev => ({
      ...prev,
      [key]: value
    }));
    setPagination(p => ({
      ...p,
      page: 1
    }));
  };
  const triggerSearch = () => {
    handleFilterChange('searchKeyword', searchInput);
  };
  const resetFilters = () => {
    setSearchInput('');
    setFilter({
      searchKeyword: '',
      status: '',
      productId: '',
      startDate: '',
      endDate: ''
    });
    setPagination({
      page: 1,
      pageSize: 20
    });
  };

  // ===== Effects =====
  // 获取产品选项字典
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const data = await getFinalProductOptions();
        setProducts(data.products);
      } catch (e: any) {
        toast.error(e.message);
      }
    };
    fetchOptions();
  }, []);

  // 依赖拆解为原始值，防止无限循环
  const {
    searchKeyword,
    status,
    productId,
    startDate,
    endDate
  } = filter;
  const {
    page,
    pageSize
  } = pagination;

  // 获取 Summary (受部分过滤条件影响，如时间、产品、状态)
  useEffect(() => {
    const fetchSummary = async () => {
      setSummaryLoading(true);
      try {
        const data = await getProductionOrderSummary({
          status: status || undefined,
          productId: productId || undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined
        });
        setSummary(data.summary);
      } catch (e: any) {
        toast.error(e.message);
      } finally {
        setSummaryLoading(false);
      }
    };
    fetchSummary();
  }, [status, productId, startDate, endDate]);

  // 获取 List
  useEffect(() => {
    const fetchList = async () => {
      setLoading(true);
      try {
        const data = await getProductionOrderList({
          searchKeyword: searchKeyword || undefined,
          status: status || undefined,
          productId: productId || undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined,
          page,
          pageSize
        });
        setList(data.list);
        setTotal(data.total);
      } catch (e: any) {
        toast.error(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [searchKeyword, status, productId, startDate, endDate, page, pageSize]);

  // ===== Render =====
  return <div data-api-unique-id='productionorderlistview-skeleton-with-logic-rd25de5461a4452a8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
      {/* 顶部操作区 */}
      <header data-api-unique-id='productionorderlistview-skeleton-with-logic-reaa47bdc7d458c9a-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
        <div data-api-unique-id='productionorderlistview-skeleton-with-logic-ref9dca1f0472abf5-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
          <Button variant="secondary" onClick={() => toast.info('Export started')} data-api-unique-id='productionorderlistview-skeleton-with-logic-ra8fa001e9b11ebf3-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            Export
          </Button>
          <Button variant="default" onClick={() => ProductionOrderCreate.navigateTo(router)} data-api-unique-id='productionorderlistview-skeleton-with-logic-r5d8efe3f8e2bd1c3-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            Create Order
          </Button>
        </div>
      </header>

      {/* KPI 卡片区 */}
      <section data-api-unique-id='productionorderlistview-skeleton-with-logic-rf8428736ab6fe4dc-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
        {summaryLoading ? <div data-api-unique-id='productionorderlistview-skeleton-with-logic-rae4ec069d93386ab-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Loading Summary...</div> : <div data-api-unique-id='productionorderlistview-skeleton-with-logic-r17ebb4f27855b490-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            <Card data-api-unique-id='productionorderlistview-skeleton-with-logic-rffe4716df8353837-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='productionorderlistview-skeleton-with-logic-rd177ca7735d8c907-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderlistview-skeleton-with-logic-r8f0d94092a4a7e6c-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>PLANNED</CardTitle></CardHeader>
              <CardContent data-api-unique-id='productionorderlistview-skeleton-with-logic-r7c5b11bed8c08f92-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-raa40d64ed28260ee-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Count: {summary.planned_count}</p>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-r3c3a0dafd5d322ef-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Vol: {summary.planned_volume}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='productionorderlistview-skeleton-with-logic-rab726ec3c2e61cdb-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='productionorderlistview-skeleton-with-logic-rf920ced366c25e5e-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderlistview-skeleton-with-logic-r20d44f19d8962d55-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>IN PROGRESS</CardTitle></CardHeader>
              <CardContent data-api-unique-id='productionorderlistview-skeleton-with-logic-rf35ff2cb01a7620c-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-re63a4d60f02dcf02-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Count: {summary.inProgress_count}</p>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-rb718320b3106191b-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Vol: {summary.inProgress_volume}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='productionorderlistview-skeleton-with-logic-refdefda0126f7017-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='productionorderlistview-skeleton-with-logic-r49beb685ded86dd4-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderlistview-skeleton-with-logic-r1f442c2bddc363c1-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>COMPLETED</CardTitle></CardHeader>
              <CardContent data-api-unique-id='productionorderlistview-skeleton-with-logic-rcc407086919acc88-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-r7b5f05da9afcedf6-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Count: {summary.completed_count}</p>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-r6069bd516a36906d-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Vol: {summary.completed_volume}</p>
              </CardContent>
            </Card>
            <Card data-api-unique-id='productionorderlistview-skeleton-with-logic-r03fa68732af31352-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='productionorderlistview-skeleton-with-logic-r26f7431ef8238905-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'><CardTitle data-api-unique-id='productionorderlistview-skeleton-with-logic-rca028ff06bf42ad7-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>CANCELLED</CardTitle></CardHeader>
              <CardContent data-api-unique-id='productionorderlistview-skeleton-with-logic-rfc1bb4bb0863154d-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-rbb1d384d6ab7366e-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Count: {summary.cancelled_count}</p>
                <p data-api-unique-id='productionorderlistview-skeleton-with-logic-r4328bb2132bc41a8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Vol: {summary.cancelled_volume}</p>
              </CardContent>
            </Card>
          </div>}
      </section>

      {/* 工具栏和过滤器 */}
      <section data-api-unique-id='productionorderlistview-skeleton-with-logic-r7aa435641bbc600a-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
        <div data-api-unique-id='productionorderlistview-skeleton-with-logic-re3c50a91e43c5962-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
          <Input placeholder="Search by Production ID..." value={searchInput} onChange={e => setSearchInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && triggerSearch()} data-api-unique-id='productionorderlistview-skeleton-with-logic-r3cd0f34ac4eb4839-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />

          <Select value={filter.productId} onValueChange={val => handleFilterChange('productId', val === 'ALL' ? '' : val)} data-api-unique-id='productionorderlistview-skeleton-with-logic-r9e18c3509c8e1c08-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='productionorderlistview-skeleton-with-logic-r999eee9a096add9c-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectValue placeholder="All Products" data-api-unique-id='productionorderlistview-skeleton-with-logic-rabfdc621e0c0cfaa-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='productionorderlistview-skeleton-with-logic-r7697075a0bb0c752-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='productionorderlistview-skeleton-with-logic-r5f44b6f76891ad5b-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>All Products</SelectItem>
              {products.map((p, index) => <SelectItem key={p.product_id} value={p.product_id} data-api-unique-id='productionorderlistview-skeleton-with-logic-rf3bbcccbc37538a8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`products-${index}-product_name`} data-api-map-var-name='p'>
                  {p.product_name}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filter.status} onValueChange={val => handleFilterChange('status', val === 'ALL' ? '' : val as ProductionStatus)} data-api-unique-id='productionorderlistview-skeleton-with-logic-r10a9008e1bf4ac29-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='productionorderlistview-skeleton-with-logic-r8a86cd8af5e97399-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectValue placeholder="All Status" data-api-unique-id='productionorderlistview-skeleton-with-logic-rb0e74f6f3e274313-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='productionorderlistview-skeleton-with-logic-r2c41de91a559d095-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='productionorderlistview-skeleton-with-logic-rf19d14a6bc778953-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>All Status</SelectItem>
              {Object.entries(STATUS_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='productionorderlistview-skeleton-with-logic-r2876d20ccff5f374-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
            </SelectContent>
          </Select>

          {/* 使用原生 date input 规避未提供的 Calendar 组件依赖问题 */}
          <Input type="date" placeholder="Start Date" value={filter.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='productionorderlistview-skeleton-with-logic-rc2ccbd7f529af279-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />
          <Input type="date" placeholder="End Date" value={filter.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='productionorderlistview-skeleton-with-logic-r555adebe3125321f-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />
        </div>
        
        <div data-api-unique-id='productionorderlistview-skeleton-with-logic-rfbd115130bc336cc-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
          <Button variant="ghost" onClick={resetFilters} data-api-unique-id='productionorderlistview-skeleton-with-logic-rdb4e869d06a4c707-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Reset Filters</Button>
        </div>
      </section>

      {/* 数据表格区 */}
      <section data-api-unique-id='productionorderlistview-skeleton-with-logic-r3a2e02bb4eab5089-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
        {loading ? <div data-api-unique-id='productionorderlistview-skeleton-with-logic-r3eb906e1fef2a20d-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Loading data...</div> : list.length === 0 ? <div data-api-unique-id='productionorderlistview-skeleton-with-logic-r5247b95b6056efa8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>No records found.</div> : <Table data-api-unique-id='productionorderlistview-skeleton-with-logic-r835f3d69bacb4c91-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='productionorderlistview-skeleton-with-logic-rba6c4f1a6e296d00-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <TableRow data-api-unique-id='productionorderlistview-skeleton-with-logic-r211d66ea20163d14-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-r1ff402da3305c0b5-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Production ID</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-rd5574650648e1cac-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Product Name</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-rd6b763184c906113-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Status</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-re1d454f47c0caabb-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Planned Qty</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-rd3ec3c14aa8e6d54-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Produced Qty</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-r8aba91523e4db7b8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Waste Qty</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-r47c3a7258696653a-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Production Date</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-rbbba6e537138dfce-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Completion Date</TableHead>
                <TableHead data-api-unique-id='productionorderlistview-skeleton-with-logic-r02aba43f4cd1ec3f-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='productionorderlistview-skeleton-with-logic-re3c68a57dc7a522b-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              {list.map((row, index) => <TableRow key={row.productionOrder_id} data-api-unique-id='productionorderlistview-skeleton-with-logic-rd4800e04ab0dd422-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-rc77cc747b7a3e619-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <a href="#" onClick={e => {
                e.preventDefault();
                ProductionOrderDetail.navigateToWithProductionorderId(router, {
                  productionorderId: row.productionOrder_id
                });
              }} data-api-unique-id='productionorderlistview-skeleton-with-logic-r0d243b1d84b2f7e6-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-productionOrder_code`} data-api-map-var-name='row'>
                      {row.productionOrder_code}
                    </a>
                  </TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-rc7727a8009b5d503-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-product_name`} data-api-map-var-name='row'>{row.product_name}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r4cf12fa9c4498cf8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge data-api-unique-id='productionorderlistview-skeleton-with-logic-r4ede9d70d7faeb66-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[row.productionOrder_status]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r43984dd3342098c3-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-productionOrder_plannedQuantity`} data-api-map-var-name='row'>{row.productionOrder_plannedQuantity}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r482a7badb5670fc0-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-productionOrder_producedQuantity`} data-api-map-var-name='row'>{row.productionOrder_producedQuantity}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-re89d83505322dde1-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-productionOrder_wasteQuantity`} data-api-map-var-name='row'>{row.productionOrder_wasteQuantity}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r75a603f36c28d665-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>{row.productionOrder_date.split('T')[0]}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r190ffee46a7e3c95-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>{row.productionOrder_completionDate ? row.productionOrder_completionDate.split('T')[0] : '-'}</TableCell>
                  <TableCell data-api-unique-id='productionorderlistview-skeleton-with-logic-r030d87fa4d7589cc-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                    <DropdownMenu data-api-unique-id='productionorderlistview-skeleton-with-logic-r6eef1aba2e542d1c-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                      <DropdownMenuTrigger asChild data-api-unique-id='productionorderlistview-skeleton-with-logic-rc0db8debc2e88f7e-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" size="sm" data-api-unique-id='productionorderlistview-skeleton-with-logic-r529ab860b31110f0-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>...</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent data-api-unique-id='productionorderlistview-skeleton-with-logic-r1c5d5c3822b4d323-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                        <DropdownMenuItem onClick={() => ProductionOrderDetail.navigateToWithProductionorderId(router, {
                    productionorderId: row.productionOrder_id
                  })} data-api-unique-id='productionorderlistview-skeleton-with-logic-r83644646a2e44af8-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => ProductionOrderEdit.navigateToWithProductionOrderId(router, {
                    productionOrderId: row.productionOrder_id
                  })} data-api-unique-id='productionorderlistview-skeleton-with-logic-r8db4482828c2eda4-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' data-api-in-loop='1'>
                          Edit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}
      </section>

      {/* 分页器区 */}
      <footer data-api-unique-id='productionorderlistview-skeleton-with-logic-rd687d0296cfb5369-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
        <div data-api-unique-id='productionorderlistview-skeleton-with-logic-r0e791c9e9595f163-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
          <span data-api-unique-id='productionorderlistview-skeleton-with-logic-r8da31c3d1ea20f06-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Showing {(pagination.page - 1) * pagination.pageSize + 1}-{Math.min(pagination.page * pagination.pageSize, total)} of {total} records</span>
        </div>
        <div data-api-unique-id='productionorderlistview-skeleton-with-logic-r42ee7ad4d2bedc58-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
          <Select value={String(pagination.pageSize)} onValueChange={val => {
          setPagination({
            page: 1,
            pageSize: Number(val)
          });
        }} data-api-unique-id='productionorderlistview-skeleton-with-logic-r54e37b5db14f97c9-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='productionorderlistview-skeleton-with-logic-re0fc6df4b52810cc-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectValue placeholder="Page Size" data-api-unique-id='productionorderlistview-skeleton-with-logic-r824dc91035bda668-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='productionorderlistview-skeleton-with-logic-re2cfe3fa4c7fa8d2-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='productionorderlistview-skeleton-with-logic-r1e3018c13f77662e-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>10 / page</SelectItem>
              <SelectItem value="20" data-api-unique-id='productionorderlistview-skeleton-with-logic-rdfcffb73d4df8c55-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>20 / page</SelectItem>
              <SelectItem value="50" data-api-unique-id='productionorderlistview-skeleton-with-logic-r8a69633b04a89fce-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>50 / page</SelectItem>
            </SelectContent>
          </Select>
          
          <Button disabled={pagination.page <= 1} onClick={() => setPagination(p => ({
          ...p,
          page: p.page - 1
        }))} data-api-unique-id='productionorderlistview-skeleton-with-logic-rb1c4bc43c2376963-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='productionorderlistview-skeleton-with-logic-r7f3575dc6fb46765-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>Page {pagination.page} of {Math.max(1, Math.ceil(total / pagination.pageSize))}</span>
          <Button disabled={pagination.page >= Math.ceil(total / pagination.pageSize)} onClick={() => setPagination(p => ({
          ...p,
          page: p.page + 1
        }))} data-api-unique-id='productionorderlistview-skeleton-with-logic-rc21c956430938f63-s3428400694' data-api-unique-page-name='src/backend/components/ProductionOrderListView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </footer>
    </div>;
}