'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { FinalProductList, FinalProductCreate, FinalProductDetail, FinalProductEdit } from '@/backend/route-params';
import { getFinalProductList, getFinalProductKPIs, getFinalProductCategoryOptions } from '@/backend/actions/FinalProductList';
import type { FinalProductItem, FinalProductStatus, StockLevel, StockLevelFilter, GetFinalProductKPIsOutput, GetFinalProductListInput } from '@/backend/actions/FinalProductList';

// Shadcn UI components (Assumed standard exports)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// ===== Enum Mappings =====
const STATUS_LABELS: Record<FinalProductStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued'
};
const STOCK_LEVEL_LABELS: Record<StockLevel, string> = {
  NORMAL: 'Normal',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock'
};
const STOCK_FILTER_LABELS: Record<StockLevelFilter, string> = {
  ALL: 'All Levels',
  NORMAL: 'Normal',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock'
};
export default function FinalProductListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Stable params reference
  const urlParams = FinalProductList.getParams(searchParams);
  const stableUrlParams = useMemo(() => urlParams, [urlParams.category, urlParams.status, urlParams.stockLevel]);

  // ===== State =====
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<string>(stableUrlParams.category || '__ALL__');
  const [status, setStatus] = useState<FinalProductStatus | '__ALL__'>(stableUrlParams.status as FinalProductStatus || '__ALL__');
  const [stockLevel, setStockLevel] = useState<StockLevelFilter>(stableUrlParams.stockLevel as StockLevelFilter || 'ALL');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [list, setList] = useState<FinalProductItem[]>([]);
  const [total, setTotal] = useState(0);
  const [kpis, setKpis] = useState<GetFinalProductKPIsOutput | null>(null);
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingKpis, setIsLoadingKpis] = useState(true);
  const isComposingRef = useRef(false);

  // ===== Handlers =====
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value);
    if (!isComposingRef.current) {
      setPage(1);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    setPage(1);
  };
  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setPage(1);
  };
  const handleStatusChange = (val: FinalProductStatus | '__ALL__') => {
    setStatus(val);
    setPage(1);
  };
  const handleStockLevelChange = (val: StockLevelFilter) => {
    setStockLevel(val);
    setPage(1);
  };
  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val));
    setPage(1);
  };
  const handleReset = () => {
    setKeyword('');
    setCategory('__ALL__');
    setStatus('__ALL__');
    setStockLevel('ALL');
    setPage(1);
    FinalProductList.navigateTo(router);
  };

  // Navigations
  const handleCreate = () => FinalProductCreate.navigateTo(router);
  const handleView = (id: string) => FinalProductDetail.navigateToWithId(router, {
    id
  });
  const handleEdit = (id: string) => FinalProductEdit.navigateToWithProductId(router, {
    productId: id
  });

  // ===== Effects =====
  const fetchKpisAndCategories = useCallback(async () => {
    try {
      setIsLoadingKpis(true);
      const [kpiData, catData] = await Promise.all([getFinalProductKPIs(), getFinalProductCategoryOptions()]);
      setKpis(kpiData);
      setCategoryOptions(catData.categories);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch dashboard data');
    } finally {
      setIsLoadingKpis(false);
    }
  }, []);
  const fetchList = useCallback(async () => {
    if (isComposingRef.current) return;
    try {
      setIsLoadingList(true);
      const input: GetFinalProductListInput = {
        keyword: keyword || undefined,
        category: category === '__ALL__' ? undefined : category,
        status: status === '__ALL__' ? undefined : status,
        stockLevel,
        page,
        pageSize
      };
      const data = await getFinalProductList(input);
      setList(data.list);
      setTotal(data.total);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to fetch products');
    } finally {
      setIsLoadingList(false);
    }
  }, [keyword, category, status, stockLevel, page, pageSize]);
  useEffect(() => {
    fetchKpisAndCategories();
  }, [fetchKpisAndCategories]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Render =====
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startRecord = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, total);
  return <div data-api-unique-id='finalproductlistview-skeleton-with-logic-r654bb3e453d8e176-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
      {/* 1. Page Header Module */}
      <section data-api-unique-id='finalproductlistview-skeleton-with-logic-rabdb2ec8e309cae4-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
        <Button onClick={handleCreate} data-api-unique-id='finalproductlistview-skeleton-with-logic-r4f90ade94150ca4f-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Create Product</Button>
      </section>

      {/* 2. Quick Insights / KPI Dashboard Module */}
      <section data-api-unique-id='finalproductlistview-skeleton-with-logic-r162a9be5f45c118f-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
        <Card data-api-unique-id='finalproductlistview-skeleton-with-logic-re372e426d2ae1576-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductlistview-skeleton-with-logic-rc6eb984c45c06537-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductlistview-skeleton-with-logic-rf3c5124cc32d6f69-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Total Active</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductlistview-skeleton-with-logic-r35ecbe126b3802c7-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {isLoadingKpis ? 'Loading...' : kpis?.kpi_totalActive}
          </CardContent>
        </Card>
        
        <Card data-api-unique-id='finalproductlistview-skeleton-with-logic-rcd8270af59c22245-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductlistview-skeleton-with-logic-rac23e0d3f111cc5a-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductlistview-skeleton-with-logic-rde4319dcf8cf75a2-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Discontinued</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductlistview-skeleton-with-logic-ra39838952efa7271-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {isLoadingKpis ? 'Loading...' : kpis?.kpi_totalDiscontinued}
          </CardContent>
        </Card>

        <Card data-api-unique-id='finalproductlistview-skeleton-with-logic-r95767439eecaedc0-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductlistview-skeleton-with-logic-r1b8e96350939bc97-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductlistview-skeleton-with-logic-ra56c5bb8a66692ad-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductlistview-skeleton-with-logic-rd929c746cdf4670d-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {isLoadingKpis ? 'Loading...' : kpis?.kpi_lowStockCount}
          </CardContent>
        </Card>

        <Card data-api-unique-id='finalproductlistview-skeleton-with-logic-ra550c2500f7da825-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='finalproductlistview-skeleton-with-logic-re1dbe7c0922330e3-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='finalproductlistview-skeleton-with-logic-r717f9546b9fdadce-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Total Valuation</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='finalproductlistview-skeleton-with-logic-rd7d3ebdfa072a4f5-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {isLoadingKpis ? 'Loading...' : kpis?.kpi_totalFinancialValue.toFixed(2)}
          </CardContent>
        </Card>
      </section>

      {/* 3. Control & Filter Toolbar Module */}
      <section data-api-unique-id='finalproductlistview-skeleton-with-logic-r1c05b8fc46252bac-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
        <Input value={keyword} onChange={handleKeywordChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} placeholder="Search product code or name..." data-api-unique-id='finalproductlistview-skeleton-with-logic-r079057d835fbbe1c-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' />
        
        <Select value={category} onValueChange={handleCategoryChange} data-api-unique-id='finalproductlistview-skeleton-with-logic-rb24c4d765b505529-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='finalproductlistview-skeleton-with-logic-rbb7fb7003921203e-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectValue placeholder="Select Category" data-api-unique-id='finalproductlistview-skeleton-with-logic-r180bd08f8c943eeb-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='finalproductlistview-skeleton-with-logic-ra2414e1e0d255334-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectItem value="__ALL__" data-api-unique-id='finalproductlistview-skeleton-with-logic-rf77e0e172413f4b7-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>All Categories</SelectItem>
            {categoryOptions.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='finalproductlistview-skeleton-with-logic-r898c7939c14694a0-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categoryOptions-${index}-$item`} data-api-map-var-name='cat'>{cat}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={handleStatusChange} data-api-unique-id='finalproductlistview-skeleton-with-logic-r8336e689f4675d80-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='finalproductlistview-skeleton-with-logic-r3ee0fa03888a8671-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectValue placeholder="Commercial Status" data-api-unique-id='finalproductlistview-skeleton-with-logic-r84d6392147c73cab-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='finalproductlistview-skeleton-with-logic-r6731f28130fdfd52-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectItem value="__ALL__" data-api-unique-id='finalproductlistview-skeleton-with-logic-r134cc8c919732d16-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>All Statuses</SelectItem>
            {(Object.keys(STATUS_LABELS) as FinalProductStatus[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='finalproductlistview-skeleton-with-logic-r893c34ed41012fe1-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[key]}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={stockLevel} onValueChange={handleStockLevelChange} data-api-unique-id='finalproductlistview-skeleton-with-logic-re1bc7d8c844043e6-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='finalproductlistview-skeleton-with-logic-rd892e22426145f9e-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectValue placeholder="Stock Level" data-api-unique-id='finalproductlistview-skeleton-with-logic-rec8811515cdcc0aa-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='finalproductlistview-skeleton-with-logic-ra30e9fa9b57730f4-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {(Object.keys(STOCK_FILTER_LABELS) as StockLevelFilter[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='finalproductlistview-skeleton-with-logic-ra6a9c37a4119cdf3-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>{STOCK_FILTER_LABELS[key]}</SelectItem>)}
          </SelectContent>
        </Select>

        <Button onClick={handleReset} variant="outline" data-api-unique-id='finalproductlistview-skeleton-with-logic-rd079333d79d45e83-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Reset Filters</Button>
        <Button variant="secondary" disabled data-api-unique-id='finalproductlistview-skeleton-with-logic-r0ac6565c73fa375e-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Export</Button>
        <Button variant="secondary" disabled data-api-unique-id='finalproductlistview-skeleton-with-logic-rf7f2c145b741bdb0-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Columns</Button>
      </section>

      {/* 4. Core Data Matrix Module */}
      <section data-api-unique-id='finalproductlistview-skeleton-with-logic-r0f70fe90a63548da-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
        <Table data-api-unique-id='finalproductlistview-skeleton-with-logic-r2f23d3929329714f-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='finalproductlistview-skeleton-with-logic-rd1167e27be65d8a1-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='finalproductlistview-skeleton-with-logic-r41d6716fd4364281-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-rd2440597d78d8db0-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Product ID / Code</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r7fef0e68368447fa-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Product Name</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r06066aee2239c56a-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Category</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r1e9e131f05b8b890-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Unit Price | Total Value</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r161b875eefcd9edb-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Qty | Threshold</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r5317baa3577135bb-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Stock Health</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-rca2e1fb731ba5fe0-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Commercial Status</TableHead>
              <TableHead data-api-unique-id='finalproductlistview-skeleton-with-logic-r7516457031858973-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='finalproductlistview-skeleton-with-logic-r4acea0fef8d196e7-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            {isLoadingList ? <TableRow data-api-unique-id='finalproductlistview-skeleton-with-logic-r39585b5ada413462-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
                <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-rfb01d6fb9f9aec86-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>Loading products...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='finalproductlistview-skeleton-with-logic-r61dbdca1a9cea196-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
                <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-rd4acf023aeb7fb12-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>No products found matching the criteria.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.finalproduct_id} data-api-unique-id='finalproductlistview-skeleton-with-logic-rdaeb76c06c1b12dd-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r83d1bcb33037e3ec-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-finalproduct_productCode`} data-api-map-var-name='item'>{item.finalproduct_productCode}</TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-rfd8acb7bf17bffd5-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-finalproduct_name`} data-api-map-var-name='item'>{item.finalproduct_name}</TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r676885f1a54b29bc-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>{item.finalproduct_category || 'N/A'}</TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r4837f340acc45f3c-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.finalproduct_unitPrice.toFixed(2)} | {item.finalproduct_totalValue.toFixed(2)}
                  </TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-rd1408c91b0f88ba7-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.finalproduct_quantity.toFixed(3)} | {item.finalproduct_lowStockThreshold.toFixed(3)}
                  </TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r1e280946d0e7e167-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.finalproduct_stockHealth === 'NORMAL' ? 'default' : 'destructive'} data-api-unique-id='finalproductlistview-skeleton-with-logic-r4495873d67b47c20-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                      {STOCK_LEVEL_LABELS[item.finalproduct_stockHealth]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r42eff9a8e00eeb9d-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.finalproduct_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='finalproductlistview-skeleton-with-logic-r148029026ab945ce-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.finalproduct_status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='finalproductlistview-skeleton-with-logic-r662e145f5938927a-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button onClick={() => handleView(item.finalproduct_id)} variant="ghost" size="sm" data-api-unique-id='finalproductlistview-skeleton-with-logic-r9a4370ab88107ff5-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                      View
                    </Button>
                    <Button onClick={() => handleEdit(item.finalproduct_id)} variant="ghost" size="sm" data-api-unique-id='finalproductlistview-skeleton-with-logic-raecfa452f0e673c5-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' data-api-in-loop='1'>
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </section>

      {/* 5. Pagination & Footer Module */}
      <section data-api-unique-id='finalproductlistview-skeleton-with-logic-r829f49e275689f44-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
        <span data-api-unique-id='finalproductlistview-skeleton-with-logic-rb2b122c2f09648fe-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          Showing {startRecord} - {endRecord} of {total} products
        </span>
        
        <Select value={pageSize.toString()} onValueChange={handlePageSizeChange} data-api-unique-id='finalproductlistview-skeleton-with-logic-rba7adad1f0b3e9c7-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='finalproductlistview-skeleton-with-logic-r3b737efa7718ef14-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectValue data-api-unique-id='finalproductlistview-skeleton-with-logic-r4df0d270f0ac5e29-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='finalproductlistview-skeleton-with-logic-rd21a6910a7fa5478-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
            <SelectItem value="20" data-api-unique-id='finalproductlistview-skeleton-with-logic-r191eb131f6abe9b1-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>20 / page</SelectItem>
            <SelectItem value="50" data-api-unique-id='finalproductlistview-skeleton-with-logic-rad3d238bb139fe44-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>50 / page</SelectItem>
            <SelectItem value="100" data-api-unique-id='finalproductlistview-skeleton-with-logic-r42ea5ffb90a9edcf-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>100 / page</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={() => setPage(prev => Math.max(1, prev - 1))} disabled={page <= 1 || isLoadingList} variant="outline" data-api-unique-id='finalproductlistview-skeleton-with-logic-rf41283bed3a66963-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          Previous
        </Button>
        
        <span data-api-unique-id='finalproductlistview-skeleton-with-logic-reebdb0b4476dd88a-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          Page {page} of {totalPages}
        </span>
        
        <Button onClick={() => setPage(prev => Math.min(totalPages, prev + 1))} disabled={page >= totalPages || isLoadingList} variant="outline" data-api-unique-id='finalproductlistview-skeleton-with-logic-r0d86503a66c8451c-s2863764830' data-api-unique-page-name='src/backend/components/FinalProductListView_skeleton_with_logic'>
          Next
        </Button>
      </section>
    </div>;
}