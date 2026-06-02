'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReturnList, ReturnCreate, ReturnDetail } from '@/backend/route-params';
import type { ReturnType, ReturnStatus, ReturnListItem, GetReturnListInput } from '@/backend/actions/ReturnList';
import { getReturnList } from '@/backend/actions/ReturnList';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// ===== 枚举映射 =====
const TYPE_LABELS: Record<ReturnType, string> = {
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  INTERNAL_RETURN: 'Internal Return'
};
const STATUS_LABELS: Record<ReturnStatus, string> = {
  DRAFT: 'Draft',
  PROCESSED: 'Processed',
  CANCELLED: 'Cancelled'
};
export default function ReturnListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const urlParams = useMemo(() => ReturnList.getParams(searchParams), [searchParams]);

  // ===== State =====
  type FilterFields = Omit<GetReturnListInput, 'page' | 'page_size'>;
  const [filters, setFilters] = useState<FilterFields>({
    keyword: '',
    type: urlParams.type as ReturnType || undefined,
    status: urlParams.status as ReturnStatus || undefined,
    startDate: urlParams.startDate || undefined,
    endDate: urlParams.endDate || undefined
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [list, setList] = useState<ReturnListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // IME 搜索状态
  const isComposingRef = useRef(false);
  const [localKeyword, setLocalKeyword] = useState(filters.keyword || '');

  // ===== Handlers =====
  const handleFilterChange = useCallback(<K extends keyof FilterFields,>(field: K, value: FilterFields[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    setPage(1);
  }, []);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalKeyword(val);
    if (!isComposingRef.current) {
      handleFilterChange('keyword', val);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    const val = (e.target as HTMLInputElement).value;
    setLocalKeyword(val);
    handleFilterChange('keyword', val);
  };
  const handleClearFilters = () => {
    setFilters({
      keyword: '',
      type: undefined,
      status: undefined,
      startDate: undefined,
      endDate: undefined
    });
    setLocalKeyword('');
    setPage(1);
  };
  const handleCreateReturn = (type: string) => {
    if (type) {
      ReturnCreate.navigateToWithType(router, {
        type
      });
    }
  };
  const handleViewDetail = (id: string) => {
    ReturnDetail.navigateToWithId(router, {
      id
    });
  };
  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= Math.ceil(total / pageSize)) {
      setPage(newPage);
    }
  };

  // ===== Effects =====
  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getReturnList({
        ...filters,
        page,
        page_size: pageSize
      });
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // 框架自动处理 toast 报错
      setList([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [filters.keyword, filters.type, filters.status, filters.startDate, filters.endDate, page, pageSize]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Derived State (KPIs) =====
  const pendingDrafts = useMemo(() => list.filter(item => item.returndoc_status === 'DRAFT').length, [list]);
  const processedImpact = useMemo(() => list.filter(item => item.returndoc_status === 'PROCESSED').reduce((sum, item) => sum + item.returndoc_financialImpact, 0), [list]);
  const totalVolume = useMemo(() => list.reduce((sum, item) => sum + item.returndoc_totalQuantity, 0), [list]);
  const totalPages = Math.ceil(total / pageSize);

  // ===== Render =====
  return <main data-api-unique-id='returnlistview-skeleton-with-logic-re65b800fc3e4fdad-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
      {/* 1. Header & Overview Section */}
      <header data-api-unique-id='returnlistview-skeleton-with-logic-r28dca9d10ae4118f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
        <section data-api-unique-id='returnlistview-skeleton-with-logic-r7b23893b627c197e-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <span data-api-unique-id='returnlistview-skeleton-with-logic-r2595dee0ae2de53e-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Pending Drafts: {pendingDrafts}</span>
          <span data-api-unique-id='returnlistview-skeleton-with-logic-r181dc1876cdf74ef-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Processed Impact: ${processedImpact.toFixed(2)}</span>
          <span data-api-unique-id='returnlistview-skeleton-with-logic-rf1717e6072a5da4a-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Total Volume: {totalVolume}</span>
        </section>

        <section data-api-unique-id='returnlistview-skeleton-with-logic-r158c35db1a9a849e-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Select onValueChange={handleCreateReturn} data-api-unique-id='returnlistview-skeleton-with-logic-ra99718d87781b195-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='returnlistview-skeleton-with-logic-rc9f2d6e54ac29fb5-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectValue placeholder="Create Return" data-api-unique-id='returnlistview-skeleton-with-logic-rbc87dceaeb1bfea6-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='returnlistview-skeleton-with-logic-ree151c3a67464280-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectItem value="CUSTOMER_RETURN" data-api-unique-id='returnlistview-skeleton-with-logic-rb1656d7f85ae0739-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>{TYPE_LABELS['CUSTOMER_RETURN']}</SelectItem>
              <SelectItem value="SUPPLIER_RETURN" data-api-unique-id='returnlistview-skeleton-with-logic-rbfc2a949c305e316-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>{TYPE_LABELS['SUPPLIER_RETURN']}</SelectItem>
              <SelectItem value="INTERNAL_RETURN" data-api-unique-id='returnlistview-skeleton-with-logic-rc67e07e141ac8f68-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>{TYPE_LABELS['INTERNAL_RETURN']}</SelectItem>
            </SelectContent>
          </Select>
        </section>
      </header>

      {/* 2. Command & Filter Interface Section */}
      <section data-api-unique-id='returnlistview-skeleton-with-logic-rd0a85cccdc2b41ab-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
        <div data-api-unique-id='returnlistview-skeleton-with-logic-r40a072d4e03c8e2f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Input placeholder="Search Return ID, Source Ref..." value={localKeyword} onChange={handleSearchChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='returnlistview-skeleton-with-logic-r7476f59c582e81ea-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='returnlistview-skeleton-with-logic-r8609e90a66cf437d-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Select value={filters.type || ''} onValueChange={val => handleFilterChange('type', val as ReturnType)} data-api-unique-id='returnlistview-skeleton-with-logic-rf1781ee8ef0c081b-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='returnlistview-skeleton-with-logic-r7802bd997f937129-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectValue placeholder="Select Type" data-api-unique-id='returnlistview-skeleton-with-logic-rc43231f478ac9212-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='returnlistview-skeleton-with-logic-r96283f0ee22bd258-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              {Object.entries(TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='returnlistview-skeleton-with-logic-r90f5976f1ab1930a-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                  {label}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='returnlistview-skeleton-with-logic-r3e9cd012cf68ac17-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Select value={filters.status || ''} onValueChange={val => handleFilterChange('status', val as ReturnStatus)} data-api-unique-id='returnlistview-skeleton-with-logic-ra9766e666d33094d-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='returnlistview-skeleton-with-logic-rc1143385a8ea351b-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectValue placeholder="Select Status" data-api-unique-id='returnlistview-skeleton-with-logic-r1625fad5aca094e6-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='returnlistview-skeleton-with-logic-r3c31b0a342a8ac3e-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='returnlistview-skeleton-with-logic-r1aa2c8bc0e6857d6-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                  {label}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='returnlistview-skeleton-with-logic-r369a787b12371250-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Input type="date" placeholder="Start Date" value={filters.startDate || ''} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='returnlistview-skeleton-with-logic-r81150c00c1a7bbba-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='returnlistview-skeleton-with-logic-r758b23aa8bd8ac0b-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Input type="date" placeholder="End Date" value={filters.endDate || ''} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='returnlistview-skeleton-with-logic-r41124ef841faa147-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='returnlistview-skeleton-with-logic-re58e55ffe97d8f49-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleClearFilters} data-api-unique-id='returnlistview-skeleton-with-logic-ra1b860166ea43ac3-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            Clear Filters
          </Button>
        </div>
      </section>

      {/* 3. Core Data Matrix Section */}
      <section data-api-unique-id='returnlistview-skeleton-with-logic-rd34b8be81d022a6b-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
        <Table data-api-unique-id='returnlistview-skeleton-with-logic-r8e2c92df177f3a7d-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='returnlistview-skeleton-with-logic-rce555e6757a13b95-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='returnlistview-skeleton-with-logic-r4d42c6bbf32e0733-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-rf67afa9651059331-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Return ID</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-rb55d13cd10774476-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Type</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-rf2c0c144356603db-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Source Ref</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-r1d553943eb70cb7c-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Items & Qty</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-r48119019a5b5669e-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Financial Impact</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-rc63d058868a6ed96-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Return Date</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-r3580b0e238702f91-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='returnlistview-skeleton-with-logic-rd43e9ee262cc1525-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='returnlistview-skeleton-with-logic-r8ef2c0d90605a6f5-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='returnlistview-skeleton-with-logic-r392d95e35bf701e2-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='returnlistview-skeleton-with-logic-r5eb999cbd63d6244-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>Loading data...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='returnlistview-skeleton-with-logic-r62ace1a71116daf8-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='returnlistview-skeleton-with-logic-r024688b127fd2524-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>No return records found.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.returndoc_id} data-api-unique-id='returnlistview-skeleton-with-logic-rb78caf0245bb6b1f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-rc8518f03ab85d88f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-returndoc_returnCode`} data-api-map-var-name='item'>{item.returndoc_returnCode}</TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-raa91301423867f1f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>{TYPE_LABELS[item.returndoc_type]}</TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-r865df5c545997838-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-returndoc_sourceReference`} data-api-map-var-name='item'>{item.returndoc_sourceReference}</TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-r15f32d50c10094d0-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-returndoc_itemsDescription`} data-api-map-var-name='item'>
                    {item.returndoc_itemsDescription} (Qty: {item.returndoc_totalQuantity})
                  </TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-r15d5ad7d466c6674-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>${item.returndoc_financialImpact.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-r8c81ce15ca2cafc9-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                    {new Date(item.returndoc_returnDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-r3195d9f1d1e7798a-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[item.returndoc_status]}</TableCell>
                  <TableCell data-api-unique-id='returnlistview-skeleton-with-logic-rf05561e125a2fc67-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="ghost" onClick={() => handleViewDetail(item.returndoc_id)} data-api-unique-id='returnlistview-skeleton-with-logic-re93ac627f02607a2-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                      View
                    </Button>
                    {item.returndoc_status === 'DRAFT' && <Button variant="ghost" onClick={() => handleViewDetail(item.returndoc_id)} data-api-unique-id='returnlistview-skeleton-with-logic-rdcd9b9d58b8e8cea-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>}
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </section>

      {/* 4. Pagination & Footer Section */}
      <footer data-api-unique-id='returnlistview-skeleton-with-logic-r9e420f710f70467f-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
        <section data-api-unique-id='returnlistview-skeleton-with-logic-r8bac9c4748b66d30-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <span data-api-unique-id='returnlistview-skeleton-with-logic-r9e851eae420cab15-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            Total: {total} records
          </span>
        </section>
        <section data-api-unique-id='returnlistview-skeleton-with-logic-r05af6431f6f04640-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
          <Select value={pageSize.toString()} onValueChange={val => {
          setPageSize(Number(val));
          setPage(1);
        }} data-api-unique-id='returnlistview-skeleton-with-logic-r0138852e53376b9b-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='returnlistview-skeleton-with-logic-r34c854e4661748b7-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectValue placeholder="Rows per page" data-api-unique-id='returnlistview-skeleton-with-logic-ree6bd28a7e5932d4-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='returnlistview-skeleton-with-logic-r003c78504ad2af38-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='returnlistview-skeleton-with-logic-r8c84126eccdd3059-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>10 / page</SelectItem>
              <SelectItem value="20" data-api-unique-id='returnlistview-skeleton-with-logic-r012fc0be81f9a00c-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>20 / page</SelectItem>
              <SelectItem value="50" data-api-unique-id='returnlistview-skeleton-with-logic-rbc9fdb1b3d57fdc1-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>50 / page</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" disabled={page <= 1} onClick={() => handlePageChange(page - 1)} data-api-unique-id='returnlistview-skeleton-with-logic-r9a28ec1e9c037474-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            Previous
          </Button>

          <span data-api-unique-id='returnlistview-skeleton-with-logic-rece091f72cdec978-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            Page {page} of {totalPages || 1}
          </span>

          <Button variant="outline" disabled={page >= totalPages} onClick={() => handlePageChange(page + 1)} data-api-unique-id='returnlistview-skeleton-with-logic-r7c87e37a7558c666-s344240526' data-api-unique-page-name='src/backend/components/ReturnListView_skeleton_with_logic'>
            Next
          </Button>
        </section>
      </footer>
    </main>;
}