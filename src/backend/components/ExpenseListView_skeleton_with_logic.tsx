'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ExpenseList, ExpenseCreate, ExpenseEdit, ExpenseAnalytics } from '@/backend/route-params';
import type { ExpenseCategory, ExpenseSourceType, PaymentMethod, ExpenseItem, TotalExpensesSummary } from '@/backend/actions/ExpenseList';
import { getExpenseList, deleteExpense } from '@/backend/actions/ExpenseList';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// ===== Constants & Enum Maps =====
const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  RAW_MATERIAL: 'Raw Material',
  PAYROLL: 'Payroll',
  EXTERNAL: 'External'
};
const EXPENSE_SOURCE_TYPE_LABELS: Record<ExpenseSourceType, string> = {
  MANUAL: 'Manual',
  MATERIAL_PURCHASE: 'Material Purchase',
  SALARY_PAYMENT: 'Salary Payment'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// ===== Types =====
interface FilterState {
  category: string;
  sourceType: string;
  startDate: string;
  endDate: string;
  keyword: string;
}
export default function ExpenseListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = useMemo(() => ExpenseList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filters, setFilters] = useState<FilterState>({
    category: urlParams.category,
    sourceType: urlParams.sourceType,
    startDate: urlParams.startDate,
    endDate: urlParams.endDate,
    keyword: ''
  });
  const [data, setData] = useState<ExpenseItem[]>([]);
  const [summary, setSummary] = useState<TotalExpensesSummary>({
    total_aggregated: 0,
    total_system_generated: 0,
    total_manual: 0
  });
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;
  const [loading, setLoading] = useState<boolean>(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  // Use ref to keep track of current filters without adding them to loadData dependencies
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
        pageSize
      });
      setData(result.list);
      setSummary(result.summary);
      setTotal(result.total);
    } catch (error: any) {
      // Framework handles standard errors
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    loadData(filters, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterState,>(field: K, value: FilterState[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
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
      keyword: ''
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
      await deleteExpense({
        expense_id: deleteConfirmId
      });
      toast.success('Expense record deleted successfully');
      setDeleteConfirmId(null);
      loadData(filtersRef.current, page);
    } catch (error: any) {
      // Framework intercepts error
    } finally {
      setDeleting(false);
    }
  };

  // ===== Navigation =====
  const handleGoToAnalytics = () => {
    if (filters.startDate && filters.endDate) {
      ExpenseAnalytics.navigateToWithDateRange(router, {
        startDate: filters.startDate,
        endDate: filters.endDate
      });
    } else {
      ExpenseAnalytics.navigateTo(router);
    }
  };
  const handleGoToCreate = () => {
    if (filters.category) {
      ExpenseCreate.navigateToWithCategory(router, {
        category: filters.category
      });
    } else {
      ExpenseCreate.navigateTo(router);
    }
  };
  const handleGoToEdit = (id: string) => {
    ExpenseEdit.navigateToWithExpenseId(router, {
      expenseId: id
    });
  };

  // ===== Computations =====
  const totalPages = Math.ceil(total / pageSize) || 1;

  // ===== Render =====
  return <div data-api-unique-id='expenselistview-skeleton-with-logic-r8aa58081ac0dd4a0-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
      {/* Top Action & Summary Bar */}
      <section data-api-unique-id='expenselistview-skeleton-with-logic-r15124c666ca50903-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
        <div data-api-unique-id='expenselistview-skeleton-with-logic-rc8d113b33a96f644-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <h2 data-api-unique-id='expenselistview-skeleton-with-logic-rb33224b0851293ba-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Expense Operations</h2>
          <div data-api-unique-id='expenselistview-skeleton-with-logic-re2f0686bd5eb9b24-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <div data-api-unique-id='expenselistview-skeleton-with-logic-r43b87204c816985f-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-re4fb7e290173ff36-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Total Aggregated Expenses</p>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-r11a2c5771316f856-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{summary.total_aggregated.toFixed(2)}</p>
            </div>
            <div data-api-unique-id='expenselistview-skeleton-with-logic-r2ce2f59a8feb0694-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-re60e92ee2e006990-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>System-Generated Total</p>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-rae0ef3f3eb74f560-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{summary.total_system_generated.toFixed(2)}</p>
            </div>
            <div data-api-unique-id='expenselistview-skeleton-with-logic-r21506ab3ced49d3e-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-r751b41bb73174b15-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Manual Expenses Total</p>
              <p data-api-unique-id='expenselistview-skeleton-with-logic-rae8d518f6aa72b09-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{summary.total_manual.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div data-api-unique-id='expenselistview-skeleton-with-logic-rcd9c1e84fefd8661-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleGoToAnalytics} data-api-unique-id='expenselistview-skeleton-with-logic-rf17780f33756ca9e-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>View Analytics Dashboard</Button>
          <Button variant="default" onClick={handleGoToCreate} data-api-unique-id='expenselistview-skeleton-with-logic-r756a0127c088711e-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Create Manual Expense</Button>
        </div>
      </section>

      {/* Filter Control Panel */}
      <section data-api-unique-id='expenselistview-skeleton-with-logic-r4343645341745162-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
        <div data-api-unique-id='expenselistview-skeleton-with-logic-r497bb0f0d4907364-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <Input type="date" value={filters.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} placeholder="Start Date" data-api-unique-id='expenselistview-skeleton-with-logic-r9c2f2c7664033b0d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' />
          <Input type="date" value={filters.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} placeholder="End Date" data-api-unique-id='expenselistview-skeleton-with-logic-rb4dcdc696336c245-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' />
          <Select value={filters.category} onValueChange={val => handleFilterChange('category', val === 'ALL' ? '' : val)} data-api-unique-id='expenselistview-skeleton-with-logic-rdff83199afd1fe4c-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='expenselistview-skeleton-with-logic-r170bacd2faa7e49d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <SelectValue placeholder="All Categories" data-api-unique-id='expenselistview-skeleton-with-logic-rae7238eeb150f419-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='expenselistview-skeleton-with-logic-rdc3d379712320584-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='expenselistview-skeleton-with-logic-rfe7cdd85624c447c-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>All Categories</SelectItem>
              <SelectItem value="RAW_MATERIAL" data-api-unique-id='expenselistview-skeleton-with-logic-r979f12f7ed55a7dd-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.RAW_MATERIAL}</SelectItem>
              <SelectItem value="PAYROLL" data-api-unique-id='expenselistview-skeleton-with-logic-r9405ed8daf1cfedd-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.PAYROLL}</SelectItem>
              <SelectItem value="EXTERNAL" data-api-unique-id='expenselistview-skeleton-with-logic-ra2be8e0c4a958331-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_CATEGORY_LABELS.EXTERNAL}</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.sourceType} onValueChange={val => handleFilterChange('sourceType', val === 'ALL' ? '' : val)} data-api-unique-id='expenselistview-skeleton-with-logic-r25102342f7e57b3c-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='expenselistview-skeleton-with-logic-r95230c1f86b96986-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <SelectValue placeholder="All Sources" data-api-unique-id='expenselistview-skeleton-with-logic-r019cf29933b69822-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='expenselistview-skeleton-with-logic-r0001d147af28f5df-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='expenselistview-skeleton-with-logic-rcabfd54a0cc13a25-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>All Sources</SelectItem>
              <SelectItem value="MANUAL" data-api-unique-id='expenselistview-skeleton-with-logic-r4bac9a3ab0097873-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_SOURCE_TYPE_LABELS.MANUAL}</SelectItem>
              <SelectItem value="MATERIAL_PURCHASE" data-api-unique-id='expenselistview-skeleton-with-logic-r21b790aeb48b20fc-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_SOURCE_TYPE_LABELS.MATERIAL_PURCHASE}</SelectItem>
              <SelectItem value="SALARY_PAYMENT" data-api-unique-id='expenselistview-skeleton-with-logic-ra77459a343bdfecb-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>{EXPENSE_SOURCE_TYPE_LABELS.SALARY_PAYMENT}</SelectItem>
            </SelectContent>
          </Select>

          <Input type="text" value={filters.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} placeholder="Sub-category keyword..." data-api-unique-id='expenselistview-skeleton-with-logic-r6ed527a9efe0e159-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' />
        </div>
        <div data-api-unique-id='expenselistview-skeleton-with-logic-r774627458093fdeb-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <Button variant="outline" onClick={handleClearFilters} data-api-unique-id='expenselistview-skeleton-with-logic-r066be8c689b24730-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Clear Parameters</Button>
          <Button variant="default" onClick={handleApplyFilters} data-api-unique-id='expenselistview-skeleton-with-logic-ra9b2907ab360be25-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Apply Filters</Button>
        </div>
      </section>

      {/* Expense Data Grid */}
      <section data-api-unique-id='expenselistview-skeleton-with-logic-r2e35984b69b9aa06-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
        <Table data-api-unique-id='expenselistview-skeleton-with-logic-r40cd6f01b1eca144-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='expenselistview-skeleton-with-logic-re61d355ea8b37709-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='expenselistview-skeleton-with-logic-r162f465a58386b32-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-rfce5ccd161fab2cd-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Date</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-ra95497bc87dd2fa1-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Category</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-re688fbb7ab18892d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Sub-category</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-r7a490915759f111c-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Description</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-r653bb6376802ae3d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Amount</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-r6bd56a5915825322-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Source Type</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-rffcf195c44c9e9d8-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Payment Method</TableHead>
              <TableHead data-api-unique-id='expenselistview-skeleton-with-logic-r69c13e269cdfc257-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='expenselistview-skeleton-with-logic-reec984fecd4a8c65-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='expenselistview-skeleton-with-logic-rb71d01e6d9d3f96e-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='expenselistview-skeleton-with-logic-re5c4a90e3a7f6100-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Loading data...</TableCell>
              </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='expenselistview-skeleton-with-logic-ra6b4d1bd15c15ae4-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='expenselistview-skeleton-with-logic-re1f0d309a41c96e0-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>No expense records found.</TableCell>
              </TableRow> : data.map((item, index) => <TableRow key={item.expense_id} data-api-unique-id='expenselistview-skeleton-with-logic-ree1e45a55eb17a7f-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rc8d988485694f852-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>{item.expense_date.substring(0, 10)}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-r2bf6d7dc9d8516ee-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>{EXPENSE_CATEGORY_LABELS[item.expense_category]}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rf81c4ff445efffaf-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>{item.expense_subCategory || '-'}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-re8b434d205827cce-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-expense_description`} data-api-map-var-name='item'>{item.expense_description}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rd28cfb6f2c63a6c2-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>{item.expense_amount.toFixed(2)}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rd62ecb56d45e07e8-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>{EXPENSE_SOURCE_TYPE_LABELS[item.expense_sourceType]}</TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rf919fd11acc4a5db-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.expense_paymentMethod ? PAYMENT_METHOD_LABELS[item.expense_paymentMethod] : '-'}
                  </TableCell>
                  <TableCell data-api-unique-id='expenselistview-skeleton-with-logic-rf7e1ef436f8a68b2-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.expense_sourceType === 'MANUAL' ? <div data-api-unique-id='expenselistview-skeleton-with-logic-r0b9153a45f2d44df-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" size="sm" onClick={() => handleGoToEdit(item.expense_id)} data-api-unique-id='expenselistview-skeleton-with-logic-r88ef07f82f9918fa-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                          Edit
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => setDeleteConfirmId(item.expense_id)} data-api-unique-id='expenselistview-skeleton-with-logic-rcfc9e16d524bf586-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>
                          Delete
                        </Button>
                      </div> : <span data-api-unique-id='expenselistview-skeleton-with-logic-rd75dfe6d88af5c30-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic' data-api-in-loop='1'>System Locked / Read-Only</span>}
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        {/* Grid Footer - Pagination */}
        <div data-api-unique-id='expenselistview-skeleton-with-logic-rd3f832ed11acb977-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <p data-api-unique-id='expenselistview-skeleton-with-logic-rb23d9f9fbf1b1f4d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            Showing {total === 0 ? 0 : (page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}
          </p>
          <div data-api-unique-id='expenselistview-skeleton-with-logic-ra23ff0a2a0406784-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => handlePageChange(Math.max(1, page - 1))} disabled={page === 1 || loading} data-api-unique-id='expenselistview-skeleton-with-logic-r7d157867fcaf9a4d-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='expenselistview-skeleton-with-logic-r755359a97cfb372e-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Page {page} of {totalPages}</span>
            <Button variant="outline" onClick={() => handlePageChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages || loading} data-api-unique-id='expenselistview-skeleton-with-logic-rd0130565f2343664-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirmId} onOpenChange={open => !open && setDeleteConfirmId(null)} data-api-unique-id='expenselistview-skeleton-with-logic-r2a098ff5462fca20-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='expenselistview-skeleton-with-logic-r0cc5cdc1af0ee9ff-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='expenselistview-skeleton-with-logic-re3f35d3c84469f84-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='expenselistview-skeleton-with-logic-r687e1548a0b50482-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Delete Expense</DialogTitle>
          </DialogHeader>
          <p data-api-unique-id='expenselistview-skeleton-with-logic-r61e0ae0a0f40c397-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>Are you sure you want to delete this expense record? This action cannot be undone.</p>
          <DialogFooter data-api-unique-id='expenselistview-skeleton-with-logic-ra9a2c8c2426d1713-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)} disabled={deleting} data-api-unique-id='expenselistview-skeleton-with-logic-r71640a4268f5a939-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleting} data-api-unique-id='expenselistview-skeleton-with-logic-re519d97944bd0a09-s1154413881' data-api-unique-page-name='src/backend/components/ExpenseListView_skeleton_with_logic'>
              {deleting ? 'Deleting...' : 'Confirm'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}