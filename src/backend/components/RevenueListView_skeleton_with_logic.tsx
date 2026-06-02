'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RevenueList as RouteRevenueList, ManualRevenueCreate, OrderDetail } from '@/backend/route-params';
import type { GetRevenueListInput, RevenueItem, RevenueSummary, RevenueSourceTypeEnum, PaymentMethodEnum, PaymentStatusEnum } from '@/backend/actions/RevenueList';
import { getRevenueList } from '@/backend/actions/RevenueList';
import { toast } from 'sonner';

// Shadcn UI stand-ins (assuming standard structure without classNames)
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// ===== 枚举映射 =====
const REVENUE_SOURCE_TYPE_LABELS: Record<RevenueSourceTypeEnum, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue'
};
const PAYMENT_METHOD_LABELS: Record<PaymentMethodEnum, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};
const PAYMENT_STATUS_LABELS: Record<PaymentStatusEnum, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid'
};

// ===== 类型定义 =====
interface FilterForm {
  keyword: string;
  sourceType: RevenueSourceTypeEnum | 'ALL';
  paymentStatus: PaymentStatusEnum | 'ALL';
  paymentMethod: PaymentMethodEnum | 'ALL';
  startDate: string;
  endDate: string;
  page: number;
  pageSize: number;
}
export default function RevenueListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 读取 URL 初始参数
  const urlParams = RouteRevenueList.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<RevenueItem[]>([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState<RevenueSummary>({
    total_revenue: 0,
    order_revenue: 0,
    manual_revenue: 0
  });

  // 过滤表单状态
  const [filters, setFilters] = useState<FilterForm>({
    keyword: '',
    sourceType: urlParams.sourceType as RevenueSourceTypeEnum || 'ALL',
    paymentStatus: 'ALL',
    paymentMethod: 'ALL',
    startDate: urlParams.startDate || '',
    endDate: urlParams.endDate || '',
    page: 1,
    pageSize: 20
  });

  // IME 输入相关
  const isComposingRef = useRef(false);
  const [localKeyword, setLocalKeyword] = useState('');

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterForm,>(field: K, value: FilterForm[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
      page: 1
    }));
  };
  const handleClearFilters = () => {
    setLocalKeyword('');
    setFilters({
      keyword: '',
      sourceType: 'ALL',
      paymentStatus: 'ALL',
      paymentMethod: 'ALL',
      startDate: '',
      endDate: '',
      page: 1,
      pageSize: 20
    });
  };
  const handlePageChange = (newPage: number) => {
    setFilters(prev => ({
      ...prev,
      page: newPage
    }));
  };
  const handlePageSizeChange = (newSize: string) => {
    setFilters(prev => ({
      ...prev,
      pageSize: Number(newSize),
      page: 1
    }));
  };
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };
  const formatDate = (isoString: string) => {
    return isoString.split('T')[0];
  };

  // ===== Effects =====
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const payload: GetRevenueListInput = {
          keyword: filters.keyword || undefined,
          sourceType: filters.sourceType === 'ALL' ? undefined : filters.sourceType as RevenueSourceTypeEnum,
          paymentStatus: filters.paymentStatus === 'ALL' ? undefined : filters.paymentStatus as PaymentStatusEnum,
          paymentMethod: filters.paymentMethod === 'ALL' ? undefined : filters.paymentMethod as PaymentMethodEnum,
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
          page: filters.page,
          page_size: filters.pageSize
        };
        const data = await getRevenueList(payload);
        setList(data.list);
        setTotal(data.total);
        setSummary(data.summary);
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast(error.message);
        } else {
          toast('Failed to load revenue data');
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [filters.keyword, filters.sourceType, filters.paymentStatus, filters.paymentMethod, filters.startDate, filters.endDate, filters.page, filters.pageSize]);

  // ===== Render =====
  return <div data-api-unique-id='revenuelistview-skeleton-with-logic-r2224cd8a1eb6d8c5-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
      <header data-api-unique-id='revenuelistview-skeleton-with-logic-rd5b78441374effb6-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r8441988d3fff1b29-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <h1 data-api-unique-id='revenuelistview-skeleton-with-logic-r7445a6328b4aa12d-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Revenue Management</h1>
          <span data-api-unique-id='revenuelistview-skeleton-with-logic-r6b02c5e656dbfe87-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Last Updated: {new Date().toLocaleTimeString()}</span>
        </div>
        <Button onClick={() => ManualRevenueCreate.navigateTo(router)} data-api-unique-id='revenuelistview-skeleton-with-logic-r87c4d6d9040d5232-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          Add Manual Revenue
        </Button>
      </header>

      <section data-api-unique-id='revenuelistview-skeleton-with-logic-r95a4ae2ac386dc4c-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
        <Card data-api-unique-id='revenuelistview-skeleton-with-logic-rb01e860e756a79ac-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='revenuelistview-skeleton-with-logic-re2e5267f10e019d7-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='revenuelistview-skeleton-with-logic-r3bc760a549b51d66-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='revenuelistview-skeleton-with-logic-rc816d3481e8915d7-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            {formatCurrency(summary.total_revenue)}
          </CardContent>
        </Card>
        <Card data-api-unique-id='revenuelistview-skeleton-with-logic-rf3b563db52aa6189-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='revenuelistview-skeleton-with-logic-r0138b6d4a7f4bb53-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='revenuelistview-skeleton-with-logic-r93adb72b37300471-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Order Revenue</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='revenuelistview-skeleton-with-logic-r2df9f0b6ff8a50ad-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            {formatCurrency(summary.order_revenue)}
          </CardContent>
        </Card>
        <Card data-api-unique-id='revenuelistview-skeleton-with-logic-rabc40a381b0db373-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='revenuelistview-skeleton-with-logic-r28cadc3bd3d07404-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='revenuelistview-skeleton-with-logic-r355e713be6e894e3-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Manual Revenue</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='revenuelistview-skeleton-with-logic-r033e6e75b4d97e7e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            {formatCurrency(summary.manual_revenue)}
          </CardContent>
        </Card>
      </section>

      <section data-api-unique-id='revenuelistview-skeleton-with-logic-ra9ccf5f71476d2fa-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r0d344bfa1e5bcc3a-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <Input placeholder="Search by code, ref or description" value={localKeyword} onChange={e => {
          setLocalKeyword(e.target.value);
          if (!isComposingRef.current) {
            handleFilterChange('keyword', e.target.value);
          }
        }} onCompositionStart={() => {
          isComposingRef.current = true;
        }} onCompositionEnd={e => {
          isComposingRef.current = false;
          handleFilterChange('keyword', e.currentTarget.value);
        }} data-api-unique-id='revenuelistview-skeleton-with-logic-r0290a3b1b1b38690-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-rebb8137b5fea5e63-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <label data-api-unique-id='revenuelistview-skeleton-with-logic-r153094984a82a364-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Start Date</label>
          <Input type="date" value={filters.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='revenuelistview-skeleton-with-logic-r97a0fcf97b1335ea-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-ra6ab79d523fbb546-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <label data-api-unique-id='revenuelistview-skeleton-with-logic-r087dd0f8e9ffe4c5-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>End Date</label>
          <Input type="date" value={filters.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='revenuelistview-skeleton-with-logic-rbccdf2e434c9a9ce-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r6d9a7082df63c9f3-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <Select value={filters.sourceType} onValueChange={val => handleFilterChange('sourceType', val as RevenueSourceTypeEnum | 'ALL')} data-api-unique-id='revenuelistview-skeleton-with-logic-r864080c819e542e0-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='revenuelistview-skeleton-with-logic-re5a4e71b434f5036-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectValue placeholder="All Source Types" data-api-unique-id='revenuelistview-skeleton-with-logic-r331773e8e0c3b2a0-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='revenuelistview-skeleton-with-logic-r316c62cdf0630aad-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='revenuelistview-skeleton-with-logic-rc1fdbf725422d90b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>All Sources</SelectItem>
              <SelectItem value="ORDER_PAYMENT" data-api-unique-id='revenuelistview-skeleton-with-logic-rd244019d0b21f83e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{REVENUE_SOURCE_TYPE_LABELS['ORDER_PAYMENT']}</SelectItem>
              <SelectItem value="MANUAL_REVENUE" data-api-unique-id='revenuelistview-skeleton-with-logic-r4c5e500bc5960c8b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{REVENUE_SOURCE_TYPE_LABELS['MANUAL_REVENUE']}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r0d6536b537307cfb-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <Select value={filters.paymentStatus} onValueChange={val => handleFilterChange('paymentStatus', val as PaymentStatusEnum | 'ALL')} data-api-unique-id='revenuelistview-skeleton-with-logic-r5ac605553db446c1-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='revenuelistview-skeleton-with-logic-r864e2e300eae156a-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectValue placeholder="All Statuses" data-api-unique-id='revenuelistview-skeleton-with-logic-r70febb7430cdb4c6-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='revenuelistview-skeleton-with-logic-rdeb789fcfbff1c63-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='revenuelistview-skeleton-with-logic-re23f07cc29fd3392-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>All Statuses</SelectItem>
              <SelectItem value="FULLY_PAID" data-api-unique-id='revenuelistview-skeleton-with-logic-rc9c2f6a49c66a61d-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS['FULLY_PAID']}</SelectItem>
              <SelectItem value="PARTIALLY_PAID" data-api-unique-id='revenuelistview-skeleton-with-logic-r22783e32a55f58dc-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS['PARTIALLY_PAID']}</SelectItem>
              <SelectItem value="UNPAID" data-api-unique-id='revenuelistview-skeleton-with-logic-r4988b8098ff609f1-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS['UNPAID']}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r437a8ff7376d3ff9-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <Select value={filters.paymentMethod} onValueChange={val => handleFilterChange('paymentMethod', val as PaymentMethodEnum | 'ALL')} data-api-unique-id='revenuelistview-skeleton-with-logic-r30db07ac606d5f2c-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='revenuelistview-skeleton-with-logic-r36f4fbd105d01330-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectValue placeholder="All Methods" data-api-unique-id='revenuelistview-skeleton-with-logic-rc02492ee0f7ce652-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='revenuelistview-skeleton-with-logic-r45db92fcbfca3cc1-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='revenuelistview-skeleton-with-logic-r759e8ded46e49650-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>All Methods</SelectItem>
              <SelectItem value="CASH" data-api-unique-id='revenuelistview-skeleton-with-logic-r7177a9aa5a6ca100-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['CASH']}</SelectItem>
              <SelectItem value="BANK_TRANSFER" data-api-unique-id='revenuelistview-skeleton-with-logic-rdaf6995bda0a6b25-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['BANK_TRANSFER']}</SelectItem>
              <SelectItem value="CARD" data-api-unique-id='revenuelistview-skeleton-with-logic-r3104ea3680a0517e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['CARD']}</SelectItem>
              <SelectItem value="CHEQUE" data-api-unique-id='revenuelistview-skeleton-with-logic-r589b5d59d4f72377-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['CHEQUE']}</SelectItem>
              <SelectItem value="MOBILE_WALLET" data-api-unique-id='revenuelistview-skeleton-with-logic-r0d220267645a16de-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['MOBILE_WALLET']}</SelectItem>
              <SelectItem value="OTHER" data-api-unique-id='revenuelistview-skeleton-with-logic-r6debe01b3fcf6c09-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>{PAYMENT_METHOD_LABELS['OTHER']}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='revenuelistview-skeleton-with-logic-r7f1922ac171c9036-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleClearFilters} data-api-unique-id='revenuelistview-skeleton-with-logic-raa80485dfd40d700-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            Clear Filters
          </Button>
          <Button variant="outline" onClick={() => toast('Exporting data...')} data-api-unique-id='revenuelistview-skeleton-with-logic-ra2d33bbc0b383717-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            Export Data
          </Button>
        </div>
      </section>

      <section data-api-unique-id='revenuelistview-skeleton-with-logic-r60ee6d04737c3a8b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
        <Table data-api-unique-id='revenuelistview-skeleton-with-logic-rbe3635e3fd12cbe1-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='revenuelistview-skeleton-with-logic-r49aaa52b5c4102aa-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='revenuelistview-skeleton-with-logic-r634a3bc38a4b690a-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-rcf9fc7c1082b2971-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Date</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-rb24392b424a2d5eb-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Revenue Code</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-ra81989606080fa99-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Source Type</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-r559866c572bb40fc-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Source Reference</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-r29e8b369ca43f1fa-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Description</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-r5c2405cbf326a902-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Payment Method</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-r2af53b53073ee27d-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Payment Status</TableHead>
              <TableHead data-api-unique-id='revenuelistview-skeleton-with-logic-rc1c0103e7015860f-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='revenuelistview-skeleton-with-logic-rd6578cc3a2158e4e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='revenuelistview-skeleton-with-logic-r555fbcdb84385ef4-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='revenuelistview-skeleton-with-logic-r3d21b5d5b23f5f15-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>Loading data...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='revenuelistview-skeleton-with-logic-r5c43ba87ff3061fc-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
                <TableCell colSpan={8} data-api-unique-id='revenuelistview-skeleton-with-logic-r787bb7a4dc0b4e0b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>No records found matching current filters.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.revenue_id} data-api-unique-id='revenuelistview-skeleton-with-logic-r0a6f4ad2f729f0d5-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-r73b57c6458afea3a-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(item.revenue_date)}</TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-r12c68db838d39cab-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-revenue_code`} data-api-map-var-name='item'>{item.revenue_code}</TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-rf8debff52a4d884d-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>{REVENUE_SOURCE_TYPE_LABELS[item.source_type]}</TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-rc8cd341b01759251-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.order_id ? <Button variant="link" onClick={() => OrderDetail.navigateToWithOrderId(router, {
                orderId: item.order_id!
              })} data-api-unique-id='revenuelistview-skeleton-with-logic-r4a7c9a1c22683be1-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-source_reference`} data-api-map-var-name='item'>
                        {item.source_reference}
                      </Button> : <span data-api-unique-id='revenuelistview-skeleton-with-logic-rf1198af36ddfa47b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-source_reference`} data-api-map-var-name='item'>{item.source_reference}</span>}
                  </TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-rcdeddea47c36ce52-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-description`} data-api-map-var-name='item'>{item.description}</TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-r1f29fd596cc53f1e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.payment_method ? PAYMENT_METHOD_LABELS[item.payment_method] : 'N/A'}
                  </TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-rc2e15417437dd7f6-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_STATUS_LABELS[item.payment_status]}</TableCell>
                  <TableCell data-api-unique-id='revenuelistview-skeleton-with-logic-r5b40e2e3cffcafcd-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' data-api-in-loop='1'>{formatCurrency(item.amount)}</TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        <footer data-api-unique-id='revenuelistview-skeleton-with-logic-r96d0aed9fe7ad639-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
          <div data-api-unique-id='revenuelistview-skeleton-with-logic-r37c640dd2438b5a4-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <span data-api-unique-id='revenuelistview-skeleton-with-logic-r7add901fd7ba4440-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              Showing {(filters.page - 1) * filters.pageSize + (list.length > 0 ? 1 : 0)} to{' '}
              {Math.min(filters.page * filters.pageSize, total)} of {total} total records
            </span>
          </div>
          <div data-api-unique-id='revenuelistview-skeleton-with-logic-rfe62076b5eeddf26-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <Select value={filters.pageSize.toString()} onValueChange={handlePageSizeChange} data-api-unique-id='revenuelistview-skeleton-with-logic-rd7b210c61ed736dd-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='revenuelistview-skeleton-with-logic-rcad5ed68f87cd86e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
                <SelectValue placeholder="Rows per page" data-api-unique-id='revenuelistview-skeleton-with-logic-rdc0ddf9cb470407f-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='revenuelistview-skeleton-with-logic-raf43a247704f92e8-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
                <SelectItem value="20" data-api-unique-id='revenuelistview-skeleton-with-logic-r6d7bedc80a126cbb-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>20 per page</SelectItem>
                <SelectItem value="50" data-api-unique-id='revenuelistview-skeleton-with-logic-rfc945ae604c419ae-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>50 per page</SelectItem>
                <SelectItem value="100" data-api-unique-id='revenuelistview-skeleton-with-logic-rd1d3e518ba8be01b-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>100 per page</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='revenuelistview-skeleton-with-logic-r6082784a07a34332-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
            <Button variant="outline" disabled={filters.page <= 1} onClick={() => handlePageChange(filters.page - 1)} data-api-unique-id='revenuelistview-skeleton-with-logic-r7668cb70b8b65fdc-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              Previous Page
            </Button>
            <span data-api-unique-id='revenuelistview-skeleton-with-logic-rdd2c29516366066e-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'> Page {filters.page} </span>
            <Button variant="outline" disabled={filters.page * filters.pageSize >= total} onClick={() => handlePageChange(filters.page + 1)} data-api-unique-id='revenuelistview-skeleton-with-logic-re6ba0607fcc7d131-s1649886707' data-api-unique-page-name='src/backend/components/RevenueListView_skeleton_with_logic'>
              Next Page
            </Button>
          </div>
        </footer>
      </section>
    </div>;
}