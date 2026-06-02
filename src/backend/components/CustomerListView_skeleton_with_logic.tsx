'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerList, CustomerCreate, CustomerDetail, CustomerEdit, CustomerPaymentRegistration, OrderCreate } from '@/backend/route-params';
import type { CustomerItem, CustomerMetrics, CustomerStatus, CustomerPaymentStatus, GetCustomerListInput } from '@/backend/actions/CustomerList';
import { getCustomerList, getCustomerCategories } from '@/backend/actions/CustomerList';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const PAYMENT_STATUS_LABELS: Record<CustomerPaymentStatus, string> = {
  FULLY_PAID: 'Fully Paid',
  PARTIALLY_PAID: 'Partially Paid',
  UNPAID: 'Unpaid'
};

// ===== 表单类型 =====
interface FormFields {
  keyword: string;
  category: string;
  paymentStatus: string;
  minDebt: string;
  maxDebt: string;
}
export default function CustomerListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL 参数提取
  const {
    category: urlCategory,
    paymentStatus: urlPaymentStatus
  } = useMemo(() => CustomerList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  // 受控表单输入状态（用于用户在输入/选择时的即时反馈，无副作用）
  const [inputForm, setInputForm] = useState<FormFields>({
    keyword: '',
    category: urlCategory || 'ALL',
    paymentStatus: urlPaymentStatus || 'ALL',
    minDebt: '',
    maxDebt: ''
  });

  // 真正的查询条件状态（用于触发后端请求）
  const [queryForm, setQueryForm] = useState<FormFields>({
    keyword: '',
    category: urlCategory || 'ALL',
    paymentStatus: urlPaymentStatus || 'ALL',
    minDebt: '',
    maxDebt: ''
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [list, setList] = useState<CustomerItem[]>([]);
  const [total, setTotal] = useState(0);
  const [metrics, setMetrics] = useState<CustomerMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setInputForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyFilters = useCallback(() => {
    setQueryForm(inputForm);
    setPage(1);
  }, [inputForm]);
  const handleClearFilters = useCallback(() => {
    const emptyForm: FormFields = {
      keyword: '',
      category: 'ALL',
      paymentStatus: 'ALL',
      minDebt: '',
      maxDebt: ''
    };
    setInputForm(emptyForm);
    setQueryForm(emptyForm);
    setPage(1);
  }, []);
  const handleExportData = () => {
    toast.info("Export functionality will be implemented soon.");
  };
  const handlePrevPage = () => setPage(p => Math.max(1, p - 1));
  const handleNextPage = () => setPage(p => p + 1);
  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val));
    setPage(1);
  };

  // ===== Effects =====
  const loadCategories = useCallback(async () => {
    try {
      const res = await getCustomerCategories();
      setAvailableCategories(res.categories);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  }, []);

  // 将依赖拆解为基础类型，保证稳定性
  const {
    keyword: qKeyword,
    category: qCategory,
    paymentStatus: qPaymentStatus,
    minDebt: qMinDebt,
    maxDebt: qMaxDebt
  } = queryForm;
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const input: GetCustomerListInput = {
        keyword: qKeyword,
        category: qCategory === 'ALL' ? undefined : qCategory,
        payment_status: qPaymentStatus === 'ALL' ? undefined : qPaymentStatus,
        min_debt: qMinDebt === '' ? undefined : Number(qMinDebt),
        max_debt: qMaxDebt === '' ? undefined : Number(qMaxDebt),
        page,
        page_size: pageSize
      };
      const res = await getCustomerList(input);
      setList(res.list);
      setTotal(res.total);
      setMetrics(res.metrics);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  }, [qKeyword, qCategory, qPaymentStatus, qMinDebt, qMaxDebt, page, pageSize]);
  useEffect(() => {
    loadCategories();
  }, [loadCategories]);
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Render =====
  const startEntry = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endEntry = Math.min(page * pageSize, total);
  return <div data-api-unique-id='customerlistview-skeleton-with-logic-ra7ea162480fae9da-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
      {/* Section 1: Page Header & Financial Insights */}
      <section data-api-unique-id='customerlistview-skeleton-with-logic-r5d70763c8a635158-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
        <header data-api-unique-id='customerlistview-skeleton-with-logic-r87a8865b813a3f78-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <h1 data-api-unique-id='customerlistview-skeleton-with-logic-r08ac19cac0f01671-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Customer Management</h1>
          <span data-api-unique-id='customerlistview-skeleton-with-logic-ra89ea8c61cd5d87e-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Total Records: {total}</span>
        </header>

        <div data-api-unique-id='customerlistview-skeleton-with-logic-r1e97d33b2c31013c-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <Card data-api-unique-id='customerlistview-skeleton-with-logic-rc9896a2fae74ad1a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='customerlistview-skeleton-with-logic-r7ceb506b3ab31a2f-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='customerlistview-skeleton-with-logic-r26cc0f9b0474d856-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Total Active Customers</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='customerlistview-skeleton-with-logic-r10494c7781d980ae-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              {metrics?.total_active_customers ?? 0}
            </CardContent>
          </Card>
          <Card data-api-unique-id='customerlistview-skeleton-with-logic-r8dbf6972f4b0c427-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='customerlistview-skeleton-with-logic-r9268388de1adf0a7-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='customerlistview-skeleton-with-logic-r59797c99cf4c60eb-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Total Outstanding Debt</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='customerlistview-skeleton-with-logic-r44174f8efe276e45-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              {metrics?.total_outstanding_debt ?? 0}
            </CardContent>
          </Card>
          <Card data-api-unique-id='customerlistview-skeleton-with-logic-r72b0cd03167edce1-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='customerlistview-skeleton-with-logic-rfad82cef09367d17-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='customerlistview-skeleton-with-logic-r9aac8216b4b0ec5f-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Unpaid Accounts Count</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='customerlistview-skeleton-with-logic-rd5d50c9814cb1527-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              {metrics?.unpaid_accounts_count ?? 0}
            </CardContent>
          </Card>
        </div>

        <div data-api-unique-id='customerlistview-skeleton-with-logic-rc731480e4e3833b9-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <Button onClick={() => CustomerCreate.navigateTo(router)} data-api-unique-id='customerlistview-skeleton-with-logic-r8b1bfc8d8a660bb6-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            Create New Customer
          </Button>
        </div>
      </section>

      {/* Section 2: Command & Filter Toolbar */}
      <section data-api-unique-id='customerlistview-skeleton-with-logic-r92d263e1a08a518a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
        <div data-api-unique-id='customerlistview-skeleton-with-logic-rf79e927d6c1b9d9a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <Input placeholder="Search ID, Name, Phone" value={inputForm.keyword} onChange={e => handleFormFieldChange('keyword', e.target.value)} data-api-unique-id='customerlistview-skeleton-with-logic-r4d9dc3d5d5dc3d6a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />

          <Select value={inputForm.category} onValueChange={val => handleFormFieldChange('category', val)} data-api-unique-id='customerlistview-skeleton-with-logic-r13b2384b0f39ba17-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='customerlistview-skeleton-with-logic-rd38a1cdb021acd23-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectValue placeholder="Customer Category" data-api-unique-id='customerlistview-skeleton-with-logic-r515f41e4a5af4c0e-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='customerlistview-skeleton-with-logic-r725271c5e968ddd2-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='customerlistview-skeleton-with-logic-rdffc46735e2fbb9a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>All Categories</SelectItem>
              {availableCategories.map((cat, index) => <SelectItem key={cat} value={cat} data-api-unique-id='customerlistview-skeleton-with-logic-r30fb3823a85ae03a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`availableCategories-${index}-$item`} data-api-map-var-name='cat'>{cat}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={inputForm.paymentStatus} onValueChange={val => handleFormFieldChange('paymentStatus', val)} data-api-unique-id='customerlistview-skeleton-with-logic-r19a8544901faf232-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='customerlistview-skeleton-with-logic-r6b2bad9afa130010-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectValue placeholder="Payment Status" data-api-unique-id='customerlistview-skeleton-with-logic-rd8110bebeecaa6a6-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='customerlistview-skeleton-with-logic-r633a0e9ff3fc0ba5-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='customerlistview-skeleton-with-logic-refb33b489f52be3d-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>All Statuses</SelectItem>
              <SelectItem value="FULLY_PAID" data-api-unique-id='customerlistview-skeleton-with-logic-r2773060aae933a98-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS.FULLY_PAID}</SelectItem>
              <SelectItem value="PARTIALLY_PAID" data-api-unique-id='customerlistview-skeleton-with-logic-rf65d447234e4fc66-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS.PARTIALLY_PAID}</SelectItem>
              <SelectItem value="UNPAID" data-api-unique-id='customerlistview-skeleton-with-logic-rff9115a92d8b3e5e-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>{PAYMENT_STATUS_LABELS.UNPAID}</SelectItem>
            </SelectContent>
          </Select>

          <Input type="number" placeholder="Min Debt" value={inputForm.minDebt} onChange={e => handleFormFieldChange('minDebt', e.target.value)} data-api-unique-id='customerlistview-skeleton-with-logic-rb7a9579ae905d314-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />
          <span data-api-unique-id='customerlistview-skeleton-with-logic-r98b83ccd44547194-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'> - </span>
          <Input type="number" placeholder="Max Debt" value={inputForm.maxDebt} onChange={e => handleFormFieldChange('maxDebt', e.target.value)} data-api-unique-id='customerlistview-skeleton-with-logic-r58804ccb673a9b39-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />

          <Button onClick={handleApplyFilters} data-api-unique-id='customerlistview-skeleton-with-logic-rb09c02bbe2daebf2-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Apply Filters</Button>
          <Button variant="outline" onClick={handleClearFilters} data-api-unique-id='customerlistview-skeleton-with-logic-ra0c678fe9ef227af-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Clear Filters</Button>
          <Button variant="secondary" onClick={handleExportData} data-api-unique-id='customerlistview-skeleton-with-logic-ra3b920bdd7271f29-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Export Data</Button>
        </div>
      </section>

      {/* Section 3: Primary Data Matrix (The Customer Table) */}
      <section data-api-unique-id='customerlistview-skeleton-with-logic-r4419b8c62a89de40-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
        <Table data-api-unique-id='customerlistview-skeleton-with-logic-r63b8114e9bc18bce-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='customerlistview-skeleton-with-logic-r8ce52798bb9fd007-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <TableRow data-api-unique-id='customerlistview-skeleton-with-logic-r6135b131e725b33b-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-rce388ead78bd0995-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Customer ID</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-r67548d39e6112598-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Customer Details</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-r605133bce7b73684-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Category</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-r83e2320e5f5b436a-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Total Purchased Qty</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-r7faac25cb7fd9c7f-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Total Debt</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-rb08674e080c38a4b-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Payment Status</TableHead>
              <TableHead data-api-unique-id='customerlistview-skeleton-with-logic-rac72f6bd0d95bd98-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='customerlistview-skeleton-with-logic-rc408b8dd698fa063-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='customerlistview-skeleton-with-logic-r31d74b6906cb5620-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
                <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-rd367e8cb5f117792-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Loading customer records...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='customerlistview-skeleton-with-logic-r7a9ff7afba38af2b-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
                <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r1d7447670ae3b0bb-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
                  <div data-api-unique-id='customerlistview-skeleton-with-logic-r0818ca08fc419112-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
                    <p data-api-unique-id='customerlistview-skeleton-with-logic-raafdf31172da7906-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>No customers found matching the current filters</p>
                    <Button onClick={handleClearFilters} data-api-unique-id='customerlistview-skeleton-with-logic-r51fcd114ca303dc4-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Clear Filters</Button>
                  </div>
                </TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.customer_id} data-api-unique-id='customerlistview-skeleton-with-logic-r205be1ba667bfc96-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-rf0d87aecc53083b5-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_code`} data-api-map-var-name='item'>{item.customer_code}</TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r198346e02d02416d-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customerlistview-skeleton-with-logic-ra041e8e721b53349-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='customerlistview-skeleton-with-logic-r4558547f42c86abc-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_name`} data-api-map-var-name='item'>{item.customer_name}</span>
                      <br data-api-unique-id='customerlistview-skeleton-with-logic-r8cb7264eb04df2e1-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' />
                      <span data-api-unique-id='customerlistview-skeleton-with-logic-rfabd376f61e93a4c-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>{item.customer_phone || '-'}</span>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r4159fca8bee10256-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>{item.customer_category || '-'}</TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r98a1df53ae5c67d6-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-total_purchased_quantity`} data-api-map-var-name='item'>{item.total_purchased_quantity}</TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r9aefbec4e0e0bef2-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-total_debt`} data-api-map-var-name='item'>{item.total_debt}</TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-rfa4eb7702fdc7547-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.payment_status === 'FULLY_PAID' ? 'default' : 'secondary'} data-api-unique-id='customerlistview-skeleton-with-logic-r150bd125bf54e806-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      {PAYMENT_STATUS_LABELS[item.payment_status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='customerlistview-skeleton-with-logic-r0227947d89e23c90-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customerlistview-skeleton-with-logic-r9e063392d5086127-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button onClick={() => CustomerDetail.navigateToWithCustomerId(router, {
                  customerId: item.customer_id
                })} data-api-unique-id='customerlistview-skeleton-with-logic-r3364c5a2c62c96ae-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                        View
                      </Button>
                      <Button onClick={() => CustomerEdit.navigateToWithCustomerId(router, {
                  customerId: item.customer_id
                })} data-api-unique-id='customerlistview-skeleton-with-logic-r78a095ff15bb5370-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>
                      <Button onClick={() => CustomerPaymentRegistration.navigateToWithCustomerId(router, {
                  customerId: item.customer_id
                })} data-api-unique-id='customerlistview-skeleton-with-logic-r9d18533f404cfe18-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                        Register Payment
                      </Button>
                      <Button onClick={() => OrderCreate.navigateToWithCustomerId(router, {
                  customerId: item.customer_id
                })} data-api-unique-id='customerlistview-skeleton-with-logic-r50948f004b58fedc-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' data-api-in-loop='1'>
                        Create Order
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </section>

      {/* Section 4: Pagination & View Controls */}
      <section data-api-unique-id='customerlistview-skeleton-with-logic-r3ec187154c08e35e-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
        <div data-api-unique-id='customerlistview-skeleton-with-logic-r23832b3a035924c2-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
          <span data-api-unique-id='customerlistview-skeleton-with-logic-r93e6211cb0f28626-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            Showing {startEntry} to {endEntry} of {total} entries
          </span>

          <Select value={pageSize.toString()} onValueChange={handlePageSizeChange} data-api-unique-id='customerlistview-skeleton-with-logic-r26cd4561205324cf-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='customerlistview-skeleton-with-logic-r8c11f736b5d26316-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectValue placeholder="Rows per page" data-api-unique-id='customerlistview-skeleton-with-logic-rc42fe0c87dfedb94-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='customerlistview-skeleton-with-logic-r52543f2d34e31393-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='customerlistview-skeleton-with-logic-r234772a33bc17e6c-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>10 Rows</SelectItem>
              <SelectItem value="20" data-api-unique-id='customerlistview-skeleton-with-logic-r69db2d61fbf6563b-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>20 Rows</SelectItem>
              <SelectItem value="50" data-api-unique-id='customerlistview-skeleton-with-logic-r751645f6d43628bc-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>50 Rows</SelectItem>
            </SelectContent>
          </Select>

          <div data-api-unique-id='customerlistview-skeleton-with-logic-rf7a82578e7b8e122-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
            <Button disabled={page === 1 || loading} onClick={handlePrevPage} data-api-unique-id='customerlistview-skeleton-with-logic-rc6619b1e20e528a7-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='customerlistview-skeleton-with-logic-r8b1bab61af1c7e8c-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>Page {page}</span>
            <Button disabled={endEntry >= total || loading} onClick={handleNextPage} data-api-unique-id='customerlistview-skeleton-with-logic-r5305e5f4900935a4-s3652383829' data-api-unique-page-name='src/backend/components/CustomerListView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </div>
      </section>
    </div>;
}