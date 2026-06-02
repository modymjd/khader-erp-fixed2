'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MaterialPurchaseList, MaterialPurchaseCreate, MaterialPurchaseDetail } from '@/backend/route-params';
import type { PurchasePaymentStatus, ViewTab, PaymentMethod, PurchaseItem, PurchaseKPIs, SupplierOption, GetMaterialPurchaseListInput, RecordPaymentInput } from '@/backend/actions/MaterialPurchaseList';
import { getSupplierOptions, getMaterialPurchaseList, recordPurchasePayment } from '@/backend/actions/MaterialPurchaseList';
import { toast } from "sonner";
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Tabs, TabsList, TabsTrigger, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/backend/components/ui'; // Assuming generic shadcn export path

// ===== 枚举映射 =====
const STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
const TAB_LABELS: Record<ViewTab, string> = {
  ALL: 'All Purchases',
  PENDING: 'Pending Payments',
  RECENT: 'Recent (Last 30 Days)'
};
const METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  BANK_TRANSFER: 'Bank Transfer',
  CARD: 'Card',
  CHEQUE: 'Cheque',
  MOBILE_WALLET: 'Mobile Wallet',
  OTHER: 'Other'
};

// ===== 页面入参 =====
const getParams = (() => {
  const cache = new WeakMap<URLSearchParams, {
    supplierId: string;
    paymentStatus: string;
    startDate: string;
    endDate: string;
  }>();
  return (sp: URLSearchParams) => {
    if (cache.has(sp)) return cache.get(sp)!;
    const result = {
      supplierId: sp.get('supplierId') || '',
      paymentStatus: sp.get('paymentStatus') || '',
      startDate: sp.get('startDate') || '',
      endDate: sp.get('endDate') || ''
    };
    cache.set(sp, result);
    return result;
  };
})();
export default function MaterialPurchaseListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State =====
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [list, setList] = useState<PurchaseItem[]>([]);
  const [total, setTotal] = useState(0);
  const [kpis, setKpis] = useState<PurchaseKPIs>({
    totalPurchaseVolume: 0,
    totalSpendAmount: 0,
    outstandingBalance: 0
  });

  // Filter Form State (Local)
  const [filterForm, setFilterForm] = useState({
    keyword: '',
    supplierId: initialParams.supplierId,
    paymentStatus: initialParams.paymentStatus ? initialParams.paymentStatus as PurchasePaymentStatus : '',
    startDate: initialParams.startDate,
    endDate: initialParams.endDate
  });

  // Applied Filter State (Triggers Data Fetch)
  const [appliedFilters, setAppliedFilters] = useState(filterForm);
  const [viewTab, setViewTab] = useState<ViewTab>('ALL');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // Dialog State
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState<PurchaseItem | null>(null);
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentMethod: 'CASH' as PaymentMethod,
    paymentDate: new Date().toISOString().split('T')[0],
    reference: '',
    notes: ''
  });

  // ===== Handlers =====
  const handleFilterFormChange = <K extends keyof typeof filterForm,>(field: K, value: typeof filterForm[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const applyFilters = () => {
    setPage(1);
    setAppliedFilters(filterForm);
  };
  const clearFilters = () => {
    const empty = {
      keyword: '',
      supplierId: '',
      paymentStatus: '',
      startDate: '',
      endDate: ''
    };
    setFilterForm(empty);
    setPage(1);
    setAppliedFilters(empty);
  };
  const handleTabChange = (val: string) => {
    setViewTab(val as ViewTab);
    setPage(1);
  };
  const handlePaymentFormChange = <K extends keyof typeof paymentForm,>(field: K, value: typeof paymentForm[K]) => {
    setPaymentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const openPaymentDialog = (item: PurchaseItem) => {
    setSelectedPurchase(item);
    setPaymentForm({
      amount: item.remainingAmount.toString(),
      paymentMethod: 'CASH',
      paymentDate: new Date().toISOString().split('T')[0],
      reference: '',
      notes: ''
    });
    setPaymentDialogOpen(true);
  };
  const submitPayment = async () => {
    if (!selectedPurchase) return;
    try {
      await recordPurchasePayment({
        purchaseId: selectedPurchase.purchaseId,
        amount: Number(paymentForm.amount),
        paymentMethod: paymentForm.paymentMethod,
        paymentDate: new Date(paymentForm.paymentDate).toISOString(),
        reference: paymentForm.reference,
        notes: paymentForm.notes
      });
      toast.success("Payment recorded successfully");
      setPaymentDialogOpen(false);
      fetchData();
    } catch (error: any) {
      toast.error(error.message || "Failed to record payment");
    }
  };
  const navigateToCreate = () => {
    MaterialPurchaseCreate.navigateTo(router);
  };
  const navigateToDetail = (purchaseId: string) => {
    MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
      purchaseId
    });
  };

  // ===== Effects =====
  const fetchSuppliers = useCallback(async () => {
    try {
      const data = await getSupplierOptions();
      setSuppliers(data);
    } catch (error: any) {
      toast.error(error.message || "Failed to load suppliers");
    }
  }, []);
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetMaterialPurchaseListInput = {
        keyword: appliedFilters.keyword || undefined,
        supplierId: appliedFilters.supplierId || undefined,
        paymentStatus: appliedFilters.paymentStatus ? [appliedFilters.paymentStatus as PurchasePaymentStatus] : undefined,
        startDate: appliedFilters.startDate || undefined,
        endDate: appliedFilters.endDate || undefined,
        viewTab,
        page,
        pageSize
      };
      const data = await getMaterialPurchaseList(payload);
      setList(data.list);
      setTotal(data.total);
      setKpis(data.kpis);
    } catch (error: any) {
      toast.error(error.message || "Failed to load purchase list");
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, viewTab, page, pageSize]);
  useEffect(() => {
    fetchSuppliers();
  }, [fetchSuppliers]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Render =====
  return <main data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r8175a3ef19d88c79-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
      <header data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf54a46dd6b553846-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-re2a50ecebe532fdf-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <article data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r6822a6248f424f66-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <span data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r3da495107e4a02ad-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Total Purchase Volume:</span>
            <strong data-api-unique-id='materialpurchaselistview-skeleton-with-logic-ra16f50a9f8cee21f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{kpis.totalPurchaseVolume}</strong>
          </article>
          <article data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r24ad3d4b744e9c9f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <span data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rc96630f78acc0fd4-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Total Spend Amount:</span>
            <strong data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r227cf35cf2aa2280-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{kpis.totalSpendAmount}</strong>
          </article>
          <article data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4a7c3ae8f1e03bc6-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <span data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r90ecba3206fbe3d9-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Outstanding Balance:</span>
            <strong data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf9cb3f002c47cf27-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{kpis.outstandingBalance}</strong>
          </article>
        </section>
        <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r2adf9400824321b1-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <Button onClick={navigateToCreate} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r081097f459dff8a0-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>+ Create Purchase</Button>
        </section>
      </header>

      <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-ra75c231ef61df736-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        <Tabs value={viewTab} onValueChange={handleTabChange} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rb3e027062863b7e5-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <TabsList data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rc3fe0e57c5ce04b4-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <TabsTrigger value="ALL" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r3431d9301aae0dee-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{TAB_LABELS.ALL}</TabsTrigger>
            <TabsTrigger value="PENDING" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r779351df0fb49cf1-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{TAB_LABELS.PENDING}</TabsTrigger>
            <TabsTrigger value="RECENT" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r90fdb39e97ae6b09-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>{TAB_LABELS.RECENT}</TabsTrigger>
          </TabsList>
        </Tabs>
      </section>

      <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r7e6db405eeed58e6-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r85d607848496fffb-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <Input placeholder="Search by ID or Code" value={filterForm.keyword} onChange={e => handleFilterFormChange('keyword', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r08c921ceb0bbf7eb-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
          
          <Select value={filterForm.supplierId} onValueChange={val => handleFilterFormChange('supplierId', val === 'ALL' ? '' : val)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r833c60ab6fb8f108-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4b3830125b5ec755-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectValue placeholder="All Suppliers" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r93cbcbfbe7282049-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rd40b39a6493df510-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-reedf280406549914-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>All Suppliers</SelectItem>
              {suppliers.map((s, index) => <SelectItem key={s.id} value={s.id} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r6d9679644776d91b-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`suppliers-${index}-name`} data-api-map-var-name='s'>{s.name} ({s.code})</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterForm.paymentStatus} onValueChange={val => handleFilterFormChange('paymentStatus', val === 'ALL' ? '' : val)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rade9192fea9204b5-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rfbd609c6790472c9-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectValue placeholder="All Statuses" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r091c36e2e69c33f8-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r61e04467afb34de8-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rc714012a1a167c21-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>All Statuses</SelectItem>
              {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r0cb9e35a72c5df54-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>

          <Input type="date" value={filterForm.startDate} onChange={e => handleFilterFormChange('startDate', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rde3124a464fff475-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
          <Input type="date" value={filterForm.endDate} onChange={e => handleFilterFormChange('endDate', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r5b496b4e9c953d97-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />

          <Button onClick={applyFilters} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rad42df69aff3ea3b-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Search</Button>
          <Button variant="outline" onClick={clearFilters} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-redbb988f110ff5ab-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Clear</Button>
        </fieldset>
      </section>

      <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-red2dcd0555a259ff-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        {loading ? <div data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r8401dc428daf0784-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Loading...</div> : list.length === 0 ? <div data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r72ec2d05d19b7b60-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>No purchase records found.</div> : <Table data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r3f462ba63ae8c802-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='materialpurchaselistview-skeleton-with-logic-re130204795822774-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <TableRow data-api-unique-id='materialpurchaselistview-skeleton-with-logic-racda066692ecf3a2-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r0ad1f64c45ae7ff6-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Purchase ID</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r56ad210238bdcd41-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Supplier</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4650dc7cb058750f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Purchase Date</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r7ab9f231b92405c4-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Items</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r3b9f1f1ff7d5ef7c-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Total Amount</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r112d986d88ba5ad8-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Paid</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r82888a6e86713415-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Remaining</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rd89e66ea207a44af-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Payment Status</TableHead>
                <TableHead data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r0b2fdec827265553-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r9a1595526a0e1378-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              {list.map((item, index) => <TableRow key={item.purchaseId} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r23899f56ca6589a9-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r1b2e1cdd26441b07-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                    <a href="#" onClick={e => {
                e.preventDefault();
                navigateToDetail(item.purchaseId);
              }} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r93b4309af29a2ede-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-purchaseCode`} data-api-map-var-name='item'>
                      {item.purchaseCode}
                    </a>
                  </TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4167869b0f7a1dba-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r67fb067b5228bfd6-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplierName`} data-api-map-var-name='item'>{item.supplierName}</div>
                    <small data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r5f26f7be8192d667-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-supplierCode`} data-api-map-var-name='item'>{item.supplierCode}</small>
                  </TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r1202cb2373259b98-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>{item.purchaseDate.split('T')[0]}</TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r827631fdb0c54bf0-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-itemsCount`} data-api-map-var-name='item'>{item.itemsCount}</TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r96c4e75ffbd90241-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-totalAmount`} data-api-map-var-name='item'>{item.totalAmount}</TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rca60acd59b718bd8-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-paidAmount`} data-api-map-var-name='item'>{item.paidAmount}</TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r412b2b9a65967943-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                    <strong data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r21373e8b4f8391a5-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-remainingAmount`} data-api-map-var-name='item'>{item.remainingAmount}</strong>
                  </TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r358ddfb20a531871-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.paymentStatus === 'UNPAID' ? 'destructive' : item.paymentStatus === 'PARTIALLY_PAID' ? 'secondary' : 'default'} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r721f10a3c0d27661-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.paymentStatus]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r345365410d56cb2f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="outline" size="sm" onClick={() => navigateToDetail(item.purchaseId)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-re21b5ee9b95255f7-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                      View
                    </Button>
                    {item.paymentStatus !== 'FULLY_PAID' && <Button size="sm" onClick={() => openPaymentDialog(item)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r2be6107337f15e4f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>
                        Record Payment
                      </Button>}
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}
      </section>

      <footer data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf60a0e77b6bac740-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        <span data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r6f3c9c4ad0d7c83d-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Total Records: {total}</span>
        <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf47c62dfd38c167b-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <Select value={pageSize.toString()} onValueChange={v => setPageSize(Number(v))} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rd7f09fdb82c43c04-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r492444e9776ceeea-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectValue placeholder="Page Size" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rbb7c0796c5621939-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='materialpurchaselistview-skeleton-with-logic-ra663f6e7da0bc749-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <SelectItem value="20" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rfae268ba77fbb30a-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>20</SelectItem>
              <SelectItem value="50" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r70465a06ddacdd3c-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>50</SelectItem>
              <SelectItem value="100" data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rfa324aeb1547185d-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>100</SelectItem>
            </SelectContent>
          </Select>
          
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r57f6c122ae6a1c63-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Prev</Button>
          <span data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4498773329c1b046-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Page {page}</span>
          <Button disabled={page * pageSize >= total} onClick={() => setPage(p => p + 1)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r66aeb31374f52e79-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Next</Button>
        </fieldset>
      </footer>

      {/* Record Payment Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r407f972a4143fa95-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r70f40f87049b9592-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r92cf2ef80c6b8d57-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rca9cc62bfecb0c7f-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Record Payment for {selectedPurchase?.purchaseCode}</DialogTitle>
          </DialogHeader>
          <section data-api-unique-id='materialpurchaselistview-skeleton-with-logic-ra51a54c7e36f9b76-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rcdede220ef5ae826-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <label data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r18fedc21c1573c25-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Amount (Max: {selectedPurchase?.remainingAmount})</label>
              <Input type="number" min="0.01" step="0.01" max={selectedPurchase?.remainingAmount} value={paymentForm.amount} onChange={e => handlePaymentFormChange('amount', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r32158b8d6645ea9d-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </fieldset>
            
            <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r009463d34c439893-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <label data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r7aa6aaf429baf8ab-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Payment Method</label>
              <Select value={paymentForm.paymentMethod} onValueChange={v => handlePaymentFormChange('paymentMethod', v as PaymentMethod)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r23078392734167b3-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rfd512fcc6646afde-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
                  <SelectValue data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r249d1e7c6af82ae3-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r4ef5a13db4b2a3b3-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
                  {Object.entries(METHOD_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r1da11d8404b1287d-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </fieldset>

            <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r5c0558f0b6df0d47-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <label data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf041da321ae50014-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Payment Date</label>
              <Input type="date" value={paymentForm.paymentDate} onChange={e => handlePaymentFormChange('paymentDate', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rd825d49a1c49de15-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </fieldset>

            <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r817a4cca0af00350-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <label data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rae44dcb4cdce29ba-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Reference</label>
              <Input placeholder="Transaction ID, Cheque Number..." value={paymentForm.reference} onChange={e => handlePaymentFormChange('reference', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-re14b179acc271b90-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </fieldset>

            <fieldset data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r0090c5aa8480aee7-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
              <label data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rf9a770be30e099f1-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Notes</label>
              <Input placeholder="Optional notes" value={paymentForm.notes} onChange={e => handlePaymentFormChange('notes', e.target.value)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r9ba3fab3bc522847-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic' />
            </fieldset>
          </section>
          <DialogFooter data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r2954d84967212e2b-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setPaymentDialogOpen(false)} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-r02705fd9eb738548-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Cancel</Button>
            <Button onClick={submitPayment} data-api-unique-id='materialpurchaselistview-skeleton-with-logic-rc405e75335025906-s2683439215' data-api-unique-page-name='src/backend/components/MaterialPurchaseListView_skeleton_with_logic'>Submit Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>;
}