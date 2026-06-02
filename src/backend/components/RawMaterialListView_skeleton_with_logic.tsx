'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { RawMaterialList, RawMaterialCreate, RawMaterialDetail, RawMaterialEdit, MaterialPurchaseCreate } from '@/backend/route-params';
import { getRawMaterialList, getRawMaterialFilterOptions, exportRawMaterialList } from '@/backend/actions/RawMaterialList';
import type { GetRawMaterialListInput, RawMaterialItem, RawMaterialKpiInsights, SupplierBasicInfo, StockStatus } from '@/backend/actions/RawMaterialList';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// ===== 枚举映射 =====
const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  LOW_STOCK: 'Low Stock',
  NORMAL: 'Normal'
};
type ColumnKey = 'code' | 'type' | 'supplier' | 'price' | 'stock' | 'threshold' | 'value' | 'status' | 'actions';
const COLUMN_LABELS: Record<ColumnKey, string> = {
  code: 'Material Details',
  type: 'Type',
  supplier: 'Supplier',
  price: 'Unit Price',
  stock: 'Current Stock',
  threshold: 'Low Stock Threshold',
  value: 'Total Value',
  status: 'Stock Status',
  actions: 'Actions'
};
export default function RawMaterialListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initParams = useMemo(() => RawMaterialList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filters, setFilters] = useState<GetRawMaterialListInput>({
    search_keyword: '',
    filter_materialType: initParams.materialType || undefined,
    filter_supplierId: initParams.supplierId || undefined,
    filter_stockStatus: initParams.stockStatus as StockStatus || undefined,
    page: 1,
    page_size: 20
  });
  const [listData, setListData] = useState<RawMaterialItem[]>([]);
  const [kpiData, setKpiData] = useState<RawMaterialKpiInsights | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [filterOptions, setFilterOptions] = useState<{
    material_types: string[];
    suppliers: SupplierBasicInfo[];
  }>({
    material_types: [],
    suppliers: []
  });
  const [searchInput, setSearchInput] = useState(filters.search_keyword || '');
  const isComposingRef = useRef(false);
  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKey, boolean>>({
    code: true,
    type: true,
    supplier: true,
    price: true,
    stock: true,
    threshold: true,
    value: true,
    status: true,
    actions: true
  });

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof GetRawMaterialListInput,>(field: K, value: GetRawMaterialListInput[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
      page: 1
    }));
  };
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isComposingRef.current) {
      handleFilterChange('search_keyword', searchInput);
    }
  };
  const handleSearchBlur = () => {
    if (searchInput !== filters.search_keyword) {
      handleFilterChange('search_keyword', searchInput);
    }
  };
  const clearFilters = () => {
    setSearchInput('');
    setFilters({
      search_keyword: '',
      filter_materialType: undefined,
      filter_supplierId: undefined,
      filter_stockStatus: undefined,
      page: 1,
      page_size: 20
    });
  };
  const handleExport = async () => {
    try {
      const data = await exportRawMaterialList({
        search_keyword: filters.search_keyword,
        filter_materialType: filters.filter_materialType,
        filter_supplierId: filters.filter_supplierId,
        filter_stockStatus: filters.filter_stockStatus
      });
      const headers = ['Code', 'Name', 'Type', 'Supplier', 'Unit Price', 'Quantity', 'Unit', 'Total Value', 'Threshold', 'Status'];
      const csvContent = [headers.join(','), ...data.items.map((item, index) => [item.rawmaterial_materialCode, `"${item.rawmaterial_name.replace(/"/g, '""')}"`, item.rawmaterial_materialType, `"${item.supplier?.supplier_name || '-'}"`, item.rawmaterial_unitPrice.toFixed(2), item.rawmaterial_quantity.toFixed(3), item.rawmaterial_measurementUnit, item.rawmaterial_totalValue.toFixed(2), item.rawmaterial_lowStockThreshold.toFixed(3), STOCK_STATUS_LABELS[item.rawmaterial_stockStatus]].join(','))].join('\n');
      const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `raw_materials_export.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Export successful");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Export failed");
    }
  };
  const toggleColumn = (key: ColumnKey) => {
    setVisibleColumns(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    getRawMaterialFilterOptions().then(data => {
      if (isMounted) setFilterOptions(data);
    }).catch(err => {
      if (isMounted) toast.error(err instanceof Error ? err.message : "Failed to load options");
    });
    return () => {
      isMounted = false;
    };
  }, []);
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    getRawMaterialList(filters).then(data => {
      if (isMounted) {
        setListData(data.items);
        setKpiData(data.kpi_insights);
        setTotalCount(data.total_count);
        setIsLoading(false);
      }
    }).catch(err => {
      if (isMounted) {
        toast.error(err instanceof Error ? err.message : "Failed to load data");
        setIsLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [filters]);

  // ===== Render =====
  return <main data-api-unique-id='rawmateriallistview-skeleton-with-logic-rc53ad15e5b758aab-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
      <header data-api-unique-id='rawmateriallistview-skeleton-with-logic-r009662a67d9524e8-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-r55d4390d0c2e8712-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <h2 data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9d598e7111f4de20-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Raw Materials Workspace</h2>
          <span data-api-unique-id='rawmateriallistview-skeleton-with-logic-r767b3864a59983fc-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Manage your factory's raw material inventory and stock health.</span>
        </div>
        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf5566332969d0ef1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <Button variant="secondary" onClick={() => MaterialPurchaseCreate.navigateTo(router)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf5af479e06ba4ac7-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            Record Material Purchase
          </Button>
          <Button variant="default" onClick={() => RawMaterialCreate.navigateTo(router)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-rd142366abe628fc1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            Add New Raw Material
          </Button>
        </div>
      </header>

      <section data-api-unique-id='rawmateriallistview-skeleton-with-logic-rb78a6146d7497b79-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
        <Card data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf0b9e666d2bebc2d-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9d8ab426a088a901-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='rawmateriallistview-skeleton-with-logic-r35117186a20a36fc-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Total Distinct Materials</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r8c27d8317a4accba-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            {kpiData ? kpiData.total_materials_count : '-'}
          </CardContent>
        </Card>
        <Card data-api-unique-id='rawmateriallistview-skeleton-with-logic-r770ea9eee33ddba1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='rawmateriallistview-skeleton-with-logic-r39349fad0e4d4b8c-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='rawmateriallistview-skeleton-with-logic-r845f5d90eddc42c3-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Total Inventory Value</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r30e31fde4784aeb8-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            {kpiData ? `$${kpiData.total_inventory_value.toFixed(2)}` : '-'}
          </CardContent>
        </Card>
        <Card data-api-unique-id='rawmateriallistview-skeleton-with-logic-re1b2cdd5fc1e6fd5-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='rawmateriallistview-skeleton-with-logic-r1191a521e4f8ccef-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='rawmateriallistview-skeleton-with-logic-r60b7f594083ad13c-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r1c70ac1c138165ee-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            {kpiData ? kpiData.low_stock_items_count : '-'}
          </CardContent>
        </Card>
        <Card data-api-unique-id='rawmateriallistview-skeleton-with-logic-r1b69d451900ef308-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='rawmateriallistview-skeleton-with-logic-r50e27baa22ff18fc-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf19af35a5735f8d5-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Active Suppliers</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r34bf36195ecfb19e-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            {kpiData ? kpiData.active_suppliers_count : '-'}
          </CardContent>
        </Card>
      </section>

      <section data-api-unique-id='rawmateriallistview-skeleton-with-logic-raed6d4f5fe9d079b-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-rb0391a498069e2bd-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <Input placeholder="Search material name or code..." value={searchInput} onChange={handleSearchChange} onCompositionStart={() => {
          isComposingRef.current = true;
        }} onCompositionEnd={() => {
          isComposingRef.current = false;
        }} onKeyDown={handleSearchKeyDown} onBlur={handleSearchBlur} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9bb91e35a43adce7-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' />
          <Select value={filters.filter_materialType || 'ALL'} onValueChange={v => handleFilterChange('filter_materialType', v === 'ALL' ? undefined : v)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r8ba86901e0ec1534-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='rawmateriallistview-skeleton-with-logic-r4dacbb72f47e3d65-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectValue placeholder="All Types" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r5c4232cbd3ac9e13-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7c77d6cd3607320d-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r27d61e1d6140a6d7-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>All Types</SelectItem>
              {filterOptions.material_types.map((t, index) => <SelectItem key={t} value={t} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7f211265dd9175f9-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.material_types-${index}-$item`} data-api-map-var-name='t'>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filters.filter_supplierId || 'ALL'} onValueChange={v => handleFilterChange('filter_supplierId', v === 'ALL' ? undefined : v)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-re5f29e28f361a9c1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7f591cf9840dc2ec-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectValue placeholder="All Suppliers" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7268e40c83f26d23-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r54c66de935336bc5-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9ca6d25fac0ef0ee-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>All Suppliers</SelectItem>
              {filterOptions.suppliers.map((s, index) => <SelectItem key={s.supplier_id} value={s.supplier_id} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r823067a498a00b6e-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.suppliers-${index}-supplier_name`} data-api-map-var-name='s'>{s.supplier_name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filters.filter_stockStatus || 'ALL'} onValueChange={v => handleFilterChange('filter_stockStatus', v === 'ALL' ? undefined : v as StockStatus)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7d0ecf663dc1ee11-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='rawmateriallistview-skeleton-with-logic-rbf7372a14a34e359-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectValue placeholder="All Status" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r73b06dd6b12b8006-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r045bee360386b641-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r2cb03bbf1781b759-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>All Status</SelectItem>
              <SelectItem value="NORMAL" data-api-unique-id='rawmateriallistview-skeleton-with-logic-rfbb073dcf9b34b40-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{STOCK_STATUS_LABELS['NORMAL']}</SelectItem>
              <SelectItem value="LOW_STOCK" data-api-unique-id='rawmateriallistview-skeleton-with-logic-rb4522239445ff48f-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{STOCK_STATUS_LABELS['LOW_STOCK']}</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" onClick={clearFilters} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7d9271a06f423011-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Clear Filters</Button>
        </div>

        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-rafccc42556829cb1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <DropdownMenu data-api-unique-id='rawmateriallistview-skeleton-with-logic-re618f27e7fc353b8-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <DropdownMenuTrigger asChild data-api-unique-id='rawmateriallistview-skeleton-with-logic-r70b354ea50fc902a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <Button variant="outline" data-api-unique-id='rawmateriallistview-skeleton-with-logic-rd8368a18c24b47ff-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Columns</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-r5ba79c2a5d797d77-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              {(Object.keys(COLUMN_LABELS) as ColumnKey[]).map((key, index) => <DropdownMenuCheckboxItem key={key} checked={visibleColumns[key]} onCheckedChange={() => toggleColumn(key)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r483844f9a8bbed53-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                  {COLUMN_LABELS[key]}
                </DropdownMenuCheckboxItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" onClick={handleExport} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r11a88730c890e3d3-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Export CSV</Button>
        </div>
      </section>

      <section data-api-unique-id='rawmateriallistview-skeleton-with-logic-r5bff837ac50f5f3c-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
        <table data-api-unique-id='rawmateriallistview-skeleton-with-logic-r2c0048e03764a7ee-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <thead data-api-unique-id='rawmateriallistview-skeleton-with-logic-r51271fedf4139bf7-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <tr data-api-unique-id='rawmateriallistview-skeleton-with-logic-r335bc2e6e9a9e8b8-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              {visibleColumns.code && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r2803cd69e41b917c-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.code}</th>}
              {visibleColumns.type && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r770c94851c2fcd84-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.type}</th>}
              {visibleColumns.supplier && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r26da5b49bbbc43f8-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.supplier}</th>}
              {visibleColumns.price && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf101fb3e3ca82a1a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.price}</th>}
              {visibleColumns.stock && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r05ab7fca4ae6a1f2-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.stock}</th>}
              {visibleColumns.threshold && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-rbf5c6e5d5f2b5f4a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.threshold}</th>}
              {visibleColumns.value && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r75f5bc7e242e1cbb-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.value}</th>}
              {visibleColumns.status && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r6ff64dba93e8fd94-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.status}</th>}
              {visibleColumns.actions && <th data-api-unique-id='rawmateriallistview-skeleton-with-logic-r64197c4b995946fc-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>{COLUMN_LABELS.actions}</th>}
            </tr>
          </thead>
          <tbody data-api-unique-id='rawmateriallistview-skeleton-with-logic-r6ee816ec698d1a16-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            {isLoading ? <tr data-api-unique-id='rawmateriallistview-skeleton-with-logic-r927817efe63420ba-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
                <td colSpan={9} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r2c49156d47eed5f4-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>Loading raw materials...</td>
              </tr> : listData.length === 0 ? <tr data-api-unique-id='rawmateriallistview-skeleton-with-logic-r858f0c1e75122cae-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
                <td colSpan={9} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r613c1c45ca750945-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>No raw materials found.</td>
              </tr> : listData.map((item, index) => <tr key={item.rawmaterial_id} data-api-unique-id='rawmateriallistview-skeleton-with-logic-rc559b94bb83faa17-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                  {visibleColumns.code && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r32909cc65784118f-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-rd5c4d805de292217-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='rawmateriallistview-skeleton-with-logic-r28892b910e7f2f3a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-rawmaterial_name`} data-api-map-var-name='item'>{item.rawmaterial_name}</span>
                        <br data-api-unique-id='rawmateriallistview-skeleton-with-logic-r2b12ed094ff492f5-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' />
                        <small data-api-unique-id='rawmateriallistview-skeleton-with-logic-recf1adde68ad3adb-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-rawmaterial_materialCode`} data-api-map-var-name='item'>{item.rawmaterial_materialCode}</small>
                      </div>
                    </td>}
                  {visibleColumns.type && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-re8ee8e622064a9f6-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-rawmaterial_materialType`} data-api-map-var-name='item'>{item.rawmaterial_materialType}</td>}
                  {visibleColumns.supplier && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r92d1a80daa6d606f-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>{item.supplier?.supplier_name || '-'}</td>}
                  {visibleColumns.price && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r06ccd6561f1d9366-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>${item.rawmaterial_unitPrice.toFixed(2)}</td>}
                  {visibleColumns.stock && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r0c1548e356647a0e-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-rawmaterial_measurementUnit`} data-api-map-var-name='item'>{item.rawmaterial_quantity.toFixed(3)} {item.rawmaterial_measurementUnit}</td>}
                  {visibleColumns.threshold && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7b8d657c3000a677-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-rawmaterial_measurementUnit`} data-api-map-var-name='item'>{item.rawmaterial_lowStockThreshold.toFixed(3)} {item.rawmaterial_measurementUnit}</td>}
                  {visibleColumns.value && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-r3ce7939de2b09a61-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>${item.rawmaterial_totalValue.toFixed(2)}</td>}
                  {visibleColumns.status && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-rfe7bbde740d06c7a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Badge variant={item.rawmaterial_stockStatus === 'LOW_STOCK' ? 'destructive' : 'default'} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r838eee82687e2528-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                        {STOCK_STATUS_LABELS[item.rawmaterial_stockStatus]}
                      </Badge>
                    </td>}
                  {visibleColumns.actions && <td data-api-unique-id='rawmateriallistview-skeleton-with-logic-rea9c9a542d45649c-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="ghost" size="sm" onClick={() => RawMaterialDetail.navigateToWithId(router, {
                id: item.rawmaterial_id
              })} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r36919d62afcfa0f5-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                        View
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => RawMaterialEdit.navigateToWithId(router, {
                id: item.rawmaterial_id
              })} data-api-unique-id='rawmateriallistview-skeleton-with-logic-rc5d046a89cc1cf04-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => MaterialPurchaseCreate.navigateToWithRawMaterialId(router, {
                rawMaterialId: item.rawmaterial_id
              })} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r418fcd9c80411728-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' data-api-in-loop='1'>
                        Purchase
                      </Button>
                    </td>}
                </tr>)}
          </tbody>
        </table>
      </section>

      <footer data-api-unique-id='rawmateriallistview-skeleton-with-logic-r6fa97a3e89af185a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-r35fdbad8675c0c57-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <span data-api-unique-id='rawmateriallistview-skeleton-with-logic-r7c7ee05b71243075-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            Showing {totalCount === 0 ? 0 : (filters.page! - 1) * filters.page_size! + 1} to {Math.min(filters.page! * filters.page_size!, totalCount)} of {totalCount} entries
          </span>
        </div>
        <div data-api-unique-id='rawmateriallistview-skeleton-with-logic-re8064c985766de18-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
          <Select value={filters.page_size?.toString()} onValueChange={v => handleFilterChange('page_size', parseInt(v, 10))} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9fe521c912e27fdb-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='rawmateriallistview-skeleton-with-logic-rbd266edd53a4d97a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectValue data-api-unique-id='rawmateriallistview-skeleton-with-logic-r9d92cea1628275d1-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='rawmateriallistview-skeleton-with-logic-rf405d12c9072b8cb-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='rawmateriallistview-skeleton-with-logic-r06d976569182e7d6-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>10 per page</SelectItem>
              <SelectItem value="20" data-api-unique-id='rawmateriallistview-skeleton-with-logic-rd554d34f95a30571-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>20 per page</SelectItem>
              <SelectItem value="50" data-api-unique-id='rawmateriallistview-skeleton-with-logic-rc2c07325dc6728ac-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>50 per page</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" disabled={filters.page === 1} onClick={() => handleFilterChange('page', filters.page! - 1)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-r615db0e2dfeef71a-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            Previous
          </Button>
          <Button variant="outline" disabled={filters.page! * filters.page_size! >= totalCount} onClick={() => handleFilterChange('page', filters.page! + 1)} data-api-unique-id='rawmateriallistview-skeleton-with-logic-rb4a22defc1029926-s602071019' data-api-unique-page-name='src/backend/components/RawMaterialListView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </footer>
    </main>;
}