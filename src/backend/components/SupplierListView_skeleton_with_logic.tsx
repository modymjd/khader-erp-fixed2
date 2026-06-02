'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SupplierList, SupplierCreate, SupplierDetail, SupplierEdit, MaterialPurchaseCreate } from '@/backend/route-params';
import type { SupplierStatus, SupplierBalanceFilter, SupplierPerformanceMetrics, SupplierListItem, SupplierAnalyticsData, GetSupplierListInput } from '@/backend/actions/SupplierList';
import { getSupplierList, getSupplierAnalytics, getSupplierMaterialTypeOptions } from '@/backend/actions/SupplierList';
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<SupplierStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const BALANCE_FILTER_LABELS: Record<SupplierBalanceFilter, string> = {
  ALL: 'All Balances',
  HAS_BALANCE: 'Has Balance',
  CLEARED: 'Cleared'
};

// ===== State Types =====
interface FilterState {
  keyword: string;
  status: SupplierStatus | 'ALL';
  balanceFilter: SupplierBalanceFilter;
  materialTypes: string[];
}
interface SortState {
  sortBy: 'supplierCode' | 'name' | 'outstandingBalance' | 'createdAt';
  sortOrder: 'asc' | 'desc';
}
export default function SupplierListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Stable reference for route params
  const routeParams = useMemo(() => SupplierList.getParams(searchParams), [searchParams]);

  // Derived initial status from route (defaulting to ACTIVE if empty per requirement)
  const initialStatus = useMemo(() => {
    if (routeParams.status === 'ACTIVE' || routeParams.status === 'INACTIVE') {
      return routeParams.status as SupplierStatus;
    }
    return 'ACTIVE';
  }, [routeParams.status]);

  // ===== State =====
  const [analytics, setAnalytics] = useState<SupplierAnalyticsData | null>(null);
  const [materialTypeOptions, setMaterialTypeOptions] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    keyword: '',
    status: initialStatus,
    balanceFilter: 'ALL',
    materialTypes: []
  });
  const [sort, setSort] = useState<SortState>({
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [list, setList] = useState<SupplierListItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAnalyticsLoading, setIsAnalyticsLoading] = useState<boolean>(true);
  const [compactView, setCompactView] = useState<boolean>(false);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({
    code: true,
    profile: true,
    materials: true,
    terms: true,
    performance: true,
    balance: true,
    status: true
  });

  // Local state for search input to handle IME
  const [localSearch, setLocalSearch] = useState<string>('');
  const isComposingRef = useRef(false);

  // Stability derivations for array dependencies
  const stableMaterialTypes = useMemo(() => JSON.stringify(filters.materialTypes), [filters.materialTypes]);

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof FilterState,>(field: K, value: FilterState[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    setPage(1); // Reset page on filter change
  }, []);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearch(value);
    if (!isComposingRef.current) {
      handleFilterChange('keyword', value);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    handleFilterChange('keyword', e.currentTarget.value);
  };
  const handleSortChange = (field: SortState['sortBy']) => {
    setSort(prev => {
      if (prev.sortBy === field) {
        return {
          ...prev,
          sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc'
        };
      }
      return {
        sortBy: field,
        sortOrder: 'asc'
      };
    });
    setPage(1);
  };
  const handleClearFilters = () => {
    setLocalSearch('');
    setFilters({
      keyword: '',
      status: 'ALL',
      balanceFilter: 'ALL',
      materialTypes: []
    });
    setPage(1);
  };
  const handleColumnVisibilityChange = (col: string, checked: boolean) => {
    setColumnVisibility(prev => ({
      ...prev,
      [col]: checked
    }));
  };

  // ===== Effects =====
  const fetchAnalyticsAndOptions = useCallback(async () => {
    try {
      setIsAnalyticsLoading(true);
      const [analyticsData, optionsData] = await Promise.all([getSupplierAnalytics(), getSupplierMaterialTypeOptions()]);
      setAnalytics(analyticsData);
      setMaterialTypeOptions(optionsData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load summary data');
    } finally {
      setIsAnalyticsLoading(false);
    }
  }, []);
  const fetchList = useCallback(async () => {
    try {
      setIsLoading(true);
      const parsedMaterialTypes = JSON.parse(stableMaterialTypes);
      const payload: GetSupplierListInput = {
        page,
        page_size: pageSize,
        sort_by: sort.sortBy,
        sort_order: sort.sortOrder
      };
      if (filters.keyword) payload.supplier_keyword = filters.keyword;
      if (filters.status !== 'ALL') payload.supplier_status = filters.status;
      if (filters.balanceFilter !== 'ALL') payload.supplier_balance_filter = filters.balanceFilter;
      if (parsedMaterialTypes.length > 0) payload.supplier_material_types = parsedMaterialTypes;
      const result = await getSupplierList(payload);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load supplier list');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, sort.sortBy, sort.sortOrder, filters.keyword, filters.status, filters.balanceFilter, stableMaterialTypes]);
  useEffect(() => {
    fetchAnalyticsAndOptions();
  }, [fetchAnalyticsAndOptions]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Render Helpers =====
  const renderPagination = () => {
    const totalPages = Math.ceil(total / pageSize);
    if (total === 0) return null;
    return <nav aria-label="Pagination" data-api-unique-id='supplierlistview-skeleton-with-logic-r2346bcd61a9c59d4-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        <span data-api-unique-id='supplierlistview-skeleton-with-logic-ra1bb7a47bc525bd8-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total} Suppliers
        </span>
        <div data-api-unique-id='supplierlistview-skeleton-with-logic-re8f1c4f7d98e2baa-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <Button disabled={page <= 1} onClick={() => setPage(1)} variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-r9e9ee27ad414de3e-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            First
          </Button>
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-r5b4ab0d5399c77ab-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='supplierlistview-skeleton-with-logic-r098463a1db05e219-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'> Page {page} of {totalPages} </span>
          <Button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-rfade3e76a37765c4-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Next
          </Button>
          <Button disabled={page >= totalPages} onClick={() => setPage(totalPages)} variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-rb78580eb6e02cbd6-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Last
          </Button>
        </div>
        <div data-api-unique-id='supplierlistview-skeleton-with-logic-rdae4536d710ee38e-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <Label data-api-unique-id='supplierlistview-skeleton-with-logic-r4fa125745ae3be51-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Rows per page</Label>
          <Select value={pageSize.toString()} onValueChange={v => {
          setPageSize(Number(v));
          setPage(1);
        }} data-api-unique-id='supplierlistview-skeleton-with-logic-r88abdabbfdc1bccc-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='supplierlistview-skeleton-with-logic-r82327b39c0ff5ea9-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <SelectValue placeholder="Select" data-api-unique-id='supplierlistview-skeleton-with-logic-r7852fa7cef947248-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='supplierlistview-skeleton-with-logic-rdec94c99babfc134-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <SelectItem value="20" data-api-unique-id='supplierlistview-skeleton-with-logic-r31ac7995b785cc75-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>20</SelectItem>
              <SelectItem value="50" data-api-unique-id='supplierlistview-skeleton-with-logic-r999fb8b6d86356c8-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>50</SelectItem>
              <SelectItem value="100" data-api-unique-id='supplierlistview-skeleton-with-logic-r6eab4c0a16d24195-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>100</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </nav>;
  };

  // ===== Render =====
  return <main data-api-unique-id='supplierlistview-skeleton-with-logic-r3e9f3cc012a1aceb-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
      <header data-api-unique-id='supplierlistview-skeleton-with-logic-rc6b6a13663e290c2-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        <div data-api-unique-id='supplierlistview-skeleton-with-logic-r538e88d46353d997-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <h1 data-api-unique-id='supplierlistview-skeleton-with-logic-rc019248ce7099570-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Supplier Management</h1>
          <span data-api-unique-id='supplierlistview-skeleton-with-logic-raaf9039759c6203a-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Last Data Sync: {new Date().toLocaleString('en-US')}</span>
        </div>
        <div data-api-unique-id='supplierlistview-skeleton-with-logic-r54bc1c1763e956a9-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <Button variant="secondary" onClick={() => toast("Export functionality not implemented yet")} data-api-unique-id='supplierlistview-skeleton-with-logic-rcbe032c8f6cdbe1b-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Export
          </Button>
          <Button onClick={() => SupplierCreate.navigateTo(router)} data-api-unique-id='supplierlistview-skeleton-with-logic-r1758c2194b34873a-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Add New Supplier
          </Button>
        </div>
      </header>

      {/* Analytics Ribbon */}
      <section data-api-unique-id='supplierlistview-skeleton-with-logic-r6dcdf27ebbb24064-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        {isAnalyticsLoading ? <p data-api-unique-id='supplierlistview-skeleton-with-logic-raf897dceb403b945-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Loading analytics...</p> : analytics ? <div data-api-unique-id='supplierlistview-skeleton-with-logic-r53a6a2ac0a093937-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <Card data-api-unique-id='supplierlistview-skeleton-with-logic-r1a157728a3c55359-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='supplierlistview-skeleton-with-logic-r16f770310c3fad63-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='supplierlistview-skeleton-with-logic-rd84287ad52e87117-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Total Active Suppliers</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='supplierlistview-skeleton-with-logic-rbb01616d98ae08b5-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                {analytics.supplier_total_active}
              </CardContent>
            </Card>
            <Card data-api-unique-id='supplierlistview-skeleton-with-logic-r9d69dc669327888f-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='supplierlistview-skeleton-with-logic-rbbade936a144d828-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='supplierlistview-skeleton-with-logic-r4f5c7e96aa7aeaa9-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Total Outstanding Balance</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='supplierlistview-skeleton-with-logic-rac3828e6f3cb2164-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                {analytics.supplier_total_balance.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD'
            })}
              </CardContent>
            </Card>
            <Card data-api-unique-id='supplierlistview-skeleton-with-logic-rcde80e882dd87e04-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='supplierlistview-skeleton-with-logic-r7f02eb02ce4022a4-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='supplierlistview-skeleton-with-logic-rd55ec3f762f561d6-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Suppliers with Debt</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='supplierlistview-skeleton-with-logic-rc9bbdff36bfcbd45-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                {analytics.supplier_debt_count}
              </CardContent>
            </Card>
            <Card data-api-unique-id='supplierlistview-skeleton-with-logic-rf8a67977f984b351-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='supplierlistview-skeleton-with-logic-r2a13423be2d03e10-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='supplierlistview-skeleton-with-logic-raf40ff4b06a61020-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Avg Delivery Reliability</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='supplierlistview-skeleton-with-logic-radef635a8734a7df-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                {analytics.supplier_avg_reliability}%
              </CardContent>
            </Card>
          </div> : <p data-api-unique-id='supplierlistview-skeleton-with-logic-ra1c40ce55ceae04f-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>No summary data available.</p>}
      </section>

      {/* Data Control Console */}
      <section data-api-unique-id='supplierlistview-skeleton-with-logic-r7c0c8eaa56f82caa-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        <fieldset data-api-unique-id='supplierlistview-skeleton-with-logic-rcb5683c5a5ffcc04-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <legend data-api-unique-id='supplierlistview-skeleton-with-logic-r80d481388a688fbb-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Search and Filters</legend>
          <Input placeholder="Search code, name, phone..." value={localSearch} onChange={handleSearchChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='supplierlistview-skeleton-with-logic-r7184370c10bca8cd-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' />
          
          <Select value={filters.status} onValueChange={val => handleFilterChange('status', val as SupplierStatus | 'ALL')} data-api-unique-id='supplierlistview-skeleton-with-logic-rd9b44075e8acd286-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='supplierlistview-skeleton-with-logic-rfc844eaa5a97b42f-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <SelectValue placeholder="Status" data-api-unique-id='supplierlistview-skeleton-with-logic-rf239b4051c83ad56-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='supplierlistview-skeleton-with-logic-r727145298132a585-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='supplierlistview-skeleton-with-logic-raa8c0eb9d23374a7-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>All Status</SelectItem>
              <SelectItem value="ACTIVE" data-api-unique-id='supplierlistview-skeleton-with-logic-r5aae6e6956c03a6b-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</SelectItem>
              <SelectItem value="INACTIVE" data-api-unique-id='supplierlistview-skeleton-with-logic-r4d7efa18fd0cd8df-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</SelectItem>
            </SelectContent>
          </Select>

          <ToggleGroup type="single" value={filters.balanceFilter} onValueChange={val => {
          if (val) handleFilterChange('balanceFilter', val as SupplierBalanceFilter);
        }} data-api-unique-id='supplierlistview-skeleton-with-logic-r39737da229e8c008-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <ToggleGroupItem value="ALL" data-api-unique-id='supplierlistview-skeleton-with-logic-r6821158a8ac0007e-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>{BALANCE_FILTER_LABELS.ALL}</ToggleGroupItem>
            <ToggleGroupItem value="HAS_BALANCE" data-api-unique-id='supplierlistview-skeleton-with-logic-re5330072407bcec6-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>{BALANCE_FILTER_LABELS.HAS_BALANCE}</ToggleGroupItem>
            <ToggleGroupItem value="CLEARED" data-api-unique-id='supplierlistview-skeleton-with-logic-r7e19206f05005268-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>{BALANCE_FILTER_LABELS.CLEARED}</ToggleGroupItem>
          </ToggleGroup>

          <Popover data-api-unique-id='supplierlistview-skeleton-with-logic-r61ed465dba4d79ec-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <PopoverTrigger asChild data-api-unique-id='supplierlistview-skeleton-with-logic-r71a3825a0beee8e0-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <Button variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-r185a8708260da665-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Material Types ({filters.materialTypes.length})</Button>
            </PopoverTrigger>
            <PopoverContent data-api-unique-id='supplierlistview-skeleton-with-logic-rea37aee624bb2629-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              {materialTypeOptions.length > 0 ? materialTypeOptions.map((type, index) => <div key={type} data-api-unique-id='supplierlistview-skeleton-with-logic-r9ed03ccaf20095e0-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Checkbox id={`type-${type}`} checked={filters.materialTypes.includes(type)} onCheckedChange={checked => {
                const newTypes = checked ? [...filters.materialTypes, type] : filters.materialTypes.filter(t => t !== type);
                handleFilterChange('materialTypes', newTypes);
              }} data-api-unique-id='supplierlistview-skeleton-with-logic-redd69108d23384ff-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' />
                    <Label htmlFor={`type-${type}`} data-api-unique-id='supplierlistview-skeleton-with-logic-rf682d1a8eabc762b-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`materialTypeOptions-${index}-$item`} data-api-map-var-name='type'>{type}</Label>
                  </div>) : <p data-api-unique-id='supplierlistview-skeleton-with-logic-r848ab68b77c9479c-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>No material types found</p>}
            </PopoverContent>
          </Popover>

          <Button variant="ghost" onClick={handleClearFilters} data-api-unique-id='supplierlistview-skeleton-with-logic-r936564ffcb61ef74-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            Clear Filters
          </Button>
        </fieldset>

        <fieldset data-api-unique-id='supplierlistview-skeleton-with-logic-r4a5c416a3e74d291-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <legend data-api-unique-id='supplierlistview-skeleton-with-logic-rc4c2660b6dcf9c51-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>View Configuration</legend>
          <Popover data-api-unique-id='supplierlistview-skeleton-with-logic-r375104c3a2beb768-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <PopoverTrigger asChild data-api-unique-id='supplierlistview-skeleton-with-logic-re72f6c4d9a82d38c-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              <Button variant="outline" data-api-unique-id='supplierlistview-skeleton-with-logic-r1172f795cc1792c5-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Columns</Button>
            </PopoverTrigger>
            <PopoverContent data-api-unique-id='supplierlistview-skeleton-with-logic-rb96407cd213f2a03-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              {Object.keys(columnVisibility).map((col, index) => <div key={col} data-api-unique-id='supplierlistview-skeleton-with-logic-rdbca955be1eccb39-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                  <Checkbox id={`col-${col}`} checked={columnVisibility[col]} onCheckedChange={c => handleColumnVisibilityChange(col, !!c)} data-api-unique-id='supplierlistview-skeleton-with-logic-r3739736cfd5e7ff5-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' />
                  <Label htmlFor={`col-${col}`} data-api-unique-id='supplierlistview-skeleton-with-logic-rdfdd55a14dd003a3-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>{col.charAt(0).toUpperCase() + col.slice(1)}</Label>
                </div>)}
            </PopoverContent>
          </Popover>

          <div data-api-unique-id='supplierlistview-skeleton-with-logic-r77039ff126d55a78-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <Label htmlFor="density-toggle" data-api-unique-id='supplierlistview-skeleton-with-logic-re7a226ba6a2756a0-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Compact View</Label>
            <Checkbox id="density-toggle" checked={compactView} onCheckedChange={c => setCompactView(!!c)} data-api-unique-id='supplierlistview-skeleton-with-logic-r6d17ba4c89870484-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' />
          </div>
        </fieldset>
      </section>

      {/* Main Data Matrix */}
      <section data-api-unique-id='supplierlistview-skeleton-with-logic-r6eec2a59be0e0d4d-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        <Table data-api-unique-id='supplierlistview-skeleton-with-logic-reb6c5267b6efd3f2-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='supplierlistview-skeleton-with-logic-r8a43c69f0c2fa393-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='supplierlistview-skeleton-with-logic-r4a9b4d9aa3b9edbe-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
              {columnVisibility.code && <TableHead onClick={() => handleSortChange('supplierCode')} data-api-unique-id='supplierlistview-skeleton-with-logic-r8c83438eeb23cb22-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                  Code {sort.sortBy === 'supplierCode' ? sort.sortOrder === 'asc' ? '↑' : '↓' : ''}
                </TableHead>}
              {columnVisibility.profile && <TableHead onClick={() => handleSortChange('name')} data-api-unique-id='supplierlistview-skeleton-with-logic-r25ed022ea34c100d-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                  Profile {sort.sortBy === 'name' ? sort.sortOrder === 'asc' ? '↑' : '↓' : ''}
                </TableHead>}
              {columnVisibility.materials && <TableHead data-api-unique-id='supplierlistview-skeleton-with-logic-r4a41552e23b6eb78-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Material Types</TableHead>}
              {columnVisibility.terms && <TableHead data-api-unique-id='supplierlistview-skeleton-with-logic-re3634f8e00a28ea1-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Payment Terms</TableHead>}
              {columnVisibility.performance && <TableHead data-api-unique-id='supplierlistview-skeleton-with-logic-ra7ad6a0a31a2ee59-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Performance</TableHead>}
              {columnVisibility.balance && <TableHead onClick={() => handleSortChange('outstandingBalance')} data-api-unique-id='supplierlistview-skeleton-with-logic-r8898178ffe1c510d-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                  Balance {sort.sortBy === 'outstandingBalance' ? sort.sortOrder === 'asc' ? '↑' : '↓' : ''}
                </TableHead>}
              {columnVisibility.status && <TableHead data-api-unique-id='supplierlistview-skeleton-with-logic-rb3639806f717b467-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Status</TableHead>}
              <TableHead data-api-unique-id='supplierlistview-skeleton-with-logic-rfea082695581a26c-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='supplierlistview-skeleton-with-logic-r544608bc3f24062c-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
            {isLoading ? <TableRow data-api-unique-id='supplierlistview-skeleton-with-logic-rf5c914057bf31256-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='supplierlistview-skeleton-with-logic-r9d0222683089f746-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>Loading data...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='supplierlistview-skeleton-with-logic-recdfed3bc49e10dc-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='supplierlistview-skeleton-with-logic-r2045407faebc5d82-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>No suppliers found based on current criteria.</TableCell>
              </TableRow> : list.map((supplier, index) => <TableRow key={supplier.supplier_id} data-api-unique-id='supplierlistview-skeleton-with-logic-rc3f136eaa3df5549-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                  {columnVisibility.code && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-rc5f0bbe8433790dd-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplier_code`} data-api-map-var-name='supplier'>{supplier.supplier_code}</TableCell>}
                  {columnVisibility.profile && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-rfac3d96f5afb25a6-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='supplierlistview-skeleton-with-logic-rec8a1a29ed348d64-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='supplierlistview-skeleton-with-logic-r6fbb0f556186f4cd-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplier_name`} data-api-map-var-name='supplier'>{supplier.supplier_name}</span>
                        {supplier.supplier_phone && <span data-api-unique-id='supplierlistview-skeleton-with-logic-r92542b148d713b71-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplier_phone`} data-api-map-var-name='supplier'>{supplier.supplier_phone}</span>}
                        {supplier.supplier_email && <span data-api-unique-id='supplierlistview-skeleton-with-logic-r5fa08d6313682f2f-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplier_email`} data-api-map-var-name='supplier'>{supplier.supplier_email}</span>}
                      </div>
                    </TableCell>}
                  {columnVisibility.materials && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-r9950621d21c997fe-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      {supplier.supplier_material_types.length > 0 ? supplier.supplier_material_types.map((mt, index1) => <Badge key={mt} data-api-unique-id='supplierlistview-skeleton-with-logic-r0375d770b08ba875-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplier.supplier_material_types-${index1}-$item`} data-api-map-var-name='mt'>{mt}</Badge>) : '-'}
                    </TableCell>}
                  {columnVisibility.terms && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-r753b6c0d9213036e-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      {supplier.supplier_payment_terms ? <span data-api-unique-id='supplierlistview-skeleton-with-logic-rd2f2d029f7896855-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                          {supplier.supplier_payment_terms.length > 30 ? `${supplier.supplier_payment_terms.substring(0, 30)}...` : supplier.supplier_payment_terms}
                        </span> : '-'}
                    </TableCell>}
                  {columnVisibility.performance && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-r96d4a6066f36add7-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      {supplier.supplier_performance_metrics ? <div data-api-unique-id='supplierlistview-skeleton-with-logic-rb312f88bc19c8a5d-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='supplierlistview-skeleton-with-logic-r572d3e1e7490ed77-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>Rel: {supplier.supplier_performance_metrics.supplier_delivery_reliability ?? '-'}%</span>
                          <span data-api-unique-id='supplierlistview-skeleton-with-logic-r9e3419b18e0aa1d2-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>Lead: {supplier.supplier_performance_metrics.supplier_average_lead_time_days ?? '-'}d</span>
                        </div> : '-'}
                    </TableCell>}
                  {columnVisibility.balance && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-r3a9432d2ef2dbb91-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      {supplier.supplier_outstanding_balance.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              })}
                    </TableCell>}
                  {columnVisibility.status && <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-rae07ff0d04b60fdd-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Badge variant={supplier.supplier_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='supplierlistview-skeleton-with-logic-r4aa76d40d31eb591-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                        {STATUS_LABELS[supplier.supplier_status]}
                      </Badge>
                    </TableCell>}
                  <TableCell data-api-unique-id='supplierlistview-skeleton-with-logic-r1be846c811a1197f-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='supplierlistview-skeleton-with-logic-r1795be74dbb369ef-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="ghost" size="sm" onClick={() => SupplierDetail.navigateToWithSupplierId(router, {
                  supplierId: supplier.supplier_id
                })} data-api-unique-id='supplierlistview-skeleton-with-logic-r3eb129395babc06d-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                        View
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => SupplierEdit.navigateToWithId(router, {
                  id: supplier.supplier_id
                })} data-api-unique-id='supplierlistview-skeleton-with-logic-r047645ec6261014b-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => MaterialPurchaseCreate.navigateToWithSupplierId(router, {
                  supplierId: supplier.supplier_id
                })} data-api-unique-id='supplierlistview-skeleton-with-logic-rac365b09b5df7223-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic' data-api-in-loop='1'>
                        Create Purchase
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </section>

      {/* Pagination Footer */}
      <footer data-api-unique-id='supplierlistview-skeleton-with-logic-r2b8d73b11d14c271-s1363714932' data-api-unique-page-name='src/backend/components/SupplierListView_skeleton_with_logic'>
        {renderPagination()}
      </footer>
    </main>;
}