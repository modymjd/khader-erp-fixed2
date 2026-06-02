'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { RawMaterialDetail, RawMaterialEdit, MaterialPurchaseDetail, InventoryMovementLog } from '@/backend/route-params';
import { getRawMaterialDetail, getRawMaterialConsumptionSummary, getRawMaterialMovements, getRawMaterialPurchases, logManualMovement } from '@/backend/actions/RawMaterialDetail';
import type { TimeframeSelection, InventoryMovementType, PurchasePaymentStatus, RawMaterialDetailInfo, ConsumptionChartPoint, ProductionUsageOrder, InventoryMovementLogItem, LinkedPurchaseHistoryItem } from '@/backend/actions/RawMaterialDetail';
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, Tabs, TabsContent, TabsList, TabsTrigger, Badge, Textarea } from '@/backend/components/ui';

// ===== 枚举映射 =====
const TIMEFRAME_LABELS: Record<TimeframeSelection, string> = {
  '7D': 'Last 7 Days',
  '30D': 'Last 30 Days',
  'YTD': 'Year to Date'
};
const MOVEMENT_TYPE_LABELS: Record<InventoryMovementType, string> = {
  OPENING_BALANCE: 'Opening Balance',
  PURCHASE: 'Purchase',
  PRODUCTION_CONSUMPTION: 'Production Consumption',
  PRODUCTION_OUTPUT: 'Production Output',
  SALE: 'Sale',
  CUSTOMER_RETURN: 'Customer Return',
  SUPPLIER_RETURN: 'Supplier Return',
  DAMAGE: 'Damage',
  ADJUSTMENT: 'Adjustment'
};
const PAYMENT_STATUS_LABELS: Record<PurchasePaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};

// Form Types
interface ManualMovementForm {
  net_change: string;
  notes: string;
}
export default function RawMaterialDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => RawMaterialDetail.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [detailData, setDetailData] = useState<RawMaterialDetailInfo | null>(null);

  // Consumption State
  const [consumptionTimeframe, setConsumptionTimeframe] = useState<TimeframeSelection>('7D');
  const [consumptionChartData, setConsumptionChartData] = useState<ConsumptionChartPoint[]>([]);
  const [consumptionRecentUsage, setConsumptionRecentUsage] = useState<ProductionUsageOrder[]>([]);
  const [isConsumptionLoading, setIsConsumptionLoading] = useState(false);

  // Movement Log State
  const [movementPage, setMovementPage] = useState(1);
  const [movementPageSize, setMovementPageSize] = useState(20);
  const [movementTypeFilter, setMovementTypeFilter] = useState<InventoryMovementType | 'ALL'>('ALL');
  const [movementDateFrom, setMovementDateFrom] = useState('');
  const [movementDateTo, setMovementDateTo] = useState('');
  const [movementList, setMovementList] = useState<InventoryMovementLogItem[]>([]);
  const [movementTotal, setMovementTotal] = useState(0);
  const [isMovementLoading, setIsMovementLoading] = useState(false);

  // Purchase History State
  const [purchasePage, setPurchasePage] = useState(1);
  const [purchasePageSize, setPurchasePageSize] = useState(20);
  const [purchaseDateFrom, setPurchaseDateFrom] = useState('');
  const [purchaseDateTo, setPurchaseDateTo] = useState('');
  const [purchaseList, setPurchaseList] = useState<LinkedPurchaseHistoryItem[]>([]);
  const [purchaseTotal, setPurchaseTotal] = useState(0);
  const [isPurchaseLoading, setIsPurchaseLoading] = useState(false);

  // Dialog State
  const [isManualMovementOpen, setIsManualMovementOpen] = useState(false);
  const [manualMovementForm, setManualMovementForm] = useState<ManualMovementForm>({
    net_change: '',
    notes: ''
  });
  const [isManualMovementSubmitting, setIsManualMovementSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof ManualMovementForm,>(field: K, value: ManualMovementForm[K]) => {
    setManualMovementForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleEditMaterial = () => {
    if (detailData) {
      RawMaterialEdit.navigateToWithId(router, {
        id: detailData.material_id
      });
    }
  };
  const handleGoToPurchaseDetail = (purchaseId: string) => {
    MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
      purchaseId
    });
  };
  const handleManualMovementSubmit = async () => {
    if (!manualMovementForm.net_change) return;
    try {
      setIsManualMovementSubmitting(true);
      await logManualMovement({
        material_id: params.id,
        net_change: Number(manualMovementForm.net_change),
        notes: manualMovementForm.notes
      });
      toast.success("Manual movement logged successfully");
      setIsManualMovementOpen(false);
      setManualMovementForm({
        net_change: '',
        notes: ''
      });
      fetchDetail();
      fetchMovements();
    } catch (e: any) {
      toast.error(e.message || "Failed to log movement");
    } finally {
      setIsManualMovementSubmitting(false);
    }
  };
  const handleDownloadReport = () => {
    toast.info("Report downloading started (mocked)");
  };

  // ===== Fetch Effects =====
  const fetchDetail = useCallback(async () => {
    if (!params.id) return;
    try {
      const data = await getRawMaterialDetail({
        material_id: params.id
      });
      setDetailData(data.detail);
    } catch (e: any) {
      toast.error(e.message || "Failed to load material details");
    } finally {
      setIsPageLoading(false);
    }
  }, [params.id]);
  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);
  const fetchConsumption = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsConsumptionLoading(true);
      const data = await getRawMaterialConsumptionSummary({
        material_id: params.id,
        timeframe: consumptionTimeframe
      });
      setConsumptionChartData(data.chart_data);
      setConsumptionRecentUsage(data.recent_usage);
    } catch (e: any) {
      toast.error(e.message || "Failed to load consumption summary");
    } finally {
      setIsConsumptionLoading(false);
    }
  }, [params.id, consumptionTimeframe]);
  useEffect(() => {
    fetchConsumption();
  }, [fetchConsumption]);
  const fetchMovements = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsMovementLoading(true);
      const data = await getRawMaterialMovements({
        material_id: params.id,
        page: movementPage,
        page_size: movementPageSize,
        movement_type: movementTypeFilter === 'ALL' ? undefined : movementTypeFilter,
        date_from: movementDateFrom || undefined,
        date_to: movementDateTo || undefined
      });
      setMovementList(data.list);
      setMovementTotal(data.total);
    } catch (e: any) {
      toast.error(e.message || "Failed to load movement log");
    } finally {
      setIsMovementLoading(false);
    }
  }, [params.id, movementPage, movementPageSize, movementTypeFilter, movementDateFrom, movementDateTo]);
  useEffect(() => {
    fetchMovements();
  }, [fetchMovements]);
  const fetchPurchases = useCallback(async () => {
    if (!params.id) return;
    try {
      setIsPurchaseLoading(true);
      const data = await getRawMaterialPurchases({
        material_id: params.id,
        page: purchasePage,
        page_size: purchasePageSize,
        date_from: purchaseDateFrom || undefined,
        date_to: purchaseDateTo || undefined
      });
      setPurchaseList(data.list);
      setPurchaseTotal(data.total);
    } catch (e: any) {
      toast.error(e.message || "Failed to load purchase history");
    } finally {
      setIsPurchaseLoading(false);
    }
  }, [params.id, purchasePage, purchasePageSize, purchaseDateFrom, purchaseDateTo]);
  useEffect(() => {
    fetchPurchases();
  }, [fetchPurchases]);

  // ===== Render Helpers =====
  const renderPagination = (page: number, pageSize: number, total: number, setPage: (p: number) => void) => {
    const maxPage = Math.ceil(total / pageSize) || 1;
    return <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r3a9792c907acf3c5-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra74992fdd3afe65d-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Previous</Button>
        <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r8f7feaca3ea7f772-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'> Page {page} of {maxPage} </span>
        <Button variant="outline" disabled={page >= maxPage} onClick={() => setPage(page + 1)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd4bf8156dfd77b32-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Next</Button>
      </div>;
  };
  if (isPageLoading) {
    return <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r4c2011522baba772-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Loading material details...</div>;
  }
  if (!detailData) {
    return <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r3d0d5b26c9f6e7c2-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Material not found.</div>;
  }
  return <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r990ab4cb3cb2b084-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
      {/* 1. Page Header Module */}
      <header data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r895469b73dfd6003-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <nav data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r56ae40219771d5ed-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0013154266751ac6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Home</span> &gt; <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd4c20b34cb4680d8-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Raw Materials</span> &gt; <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r2771e586d07f6ba0-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>{detailData.material_name}</span>
        </nav>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r9b3f0ed8f0e5d2a9-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rf2dd6b0460b6954a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>{detailData.material_name}</h2>
          <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rfd1bd84e5f744b1a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>{detailData.material_code}</span>
          <Badge variant={detailData.is_low_stock ? "destructive" : "default"} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r7700a0330f9ff023-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
            {detailData.is_low_stock ? "LOW STOCK" : "ADEQUATE"}
          </Badge>
        </div>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r3dc9ff32e89bca8a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleDownloadReport} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rce2e7a053a6fe20c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Download Report</Button>
          
          <Dialog open={isManualMovementOpen} onOpenChange={setIsManualMovementOpen} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r71edc5406f920694-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
            <DialogTrigger asChild data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6cfd20629e39b05e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <Button variant="outline" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r245306203d7f2e5e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Log Manual Movement</Button>
            </DialogTrigger>
            <DialogContent data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6f81c445db1b6ebd-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <DialogHeader data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ref8fa54275aa5697-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <DialogTitle data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-re42028cedd699049-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Log Manual Inventory Movement</DialogTitle>
              </DialogHeader>
              <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r544d46caecee0caf-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <label data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6b173fed7802fdc9-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Net Change Quantity (Positive for addition, Negative for reduction)</label>
                <Input type="number" value={manualMovementForm.net_change} onChange={e => handleFormFieldChange('net_change', e.target.value)} placeholder="e.g. 5 or -2" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r783d65b99ba56673-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r2b4b93ff3826e262-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <label data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra0ff4a95b7e23345-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Notes / Remarks</label>
                <Textarea value={manualMovementForm.notes} onChange={e => handleFormFieldChange('notes', e.target.value)} placeholder="Reason for adjustment..." data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r48668858fc09a6cb-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
              </div>
              <DialogFooter data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-re93cb86f724c0bfa-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <Button variant="outline" onClick={() => setIsManualMovementOpen(false)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r7cc5f288d97d0361-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Cancel</Button>
                <Button onClick={handleManualMovementSubmit} disabled={isManualMovementSubmitting || !manualMovementForm.net_change} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r28211c9b81af66f4-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                  Confirm Log
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button onClick={handleEditMaterial} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r4b58c0a08936e59e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Edit Material Profile</Button>
        </div>
      </header>

      {/* 2. Core Identity & Metrics Dashboard */}
      <section data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r95e22e950161003c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0936a1492799f4a1-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rad7e67ba9dc684bf-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Inventory Health & Capacity</h3>
          <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rbdd15610fac25eb5-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Current Stock Level: {detailData.current_quantity} {detailData.measurement_unit}</div>
          <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb8203b961c091020-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Low Stock Threshold: {detailData.low_stock_threshold} {detailData.measurement_unit}</div>
          <progress value={detailData.current_quantity} max={Math.max(detailData.current_quantity, detailData.low_stock_threshold * 2)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r5da96f0d5147bbe9-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
        </div>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd2ffe9f3a9197300-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rebd8f7431dcabdee-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Financial Valuation</h3>
          <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-re52e62bcf3b6bb81-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Total Value: {detailData.total_value}</div>
          <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd938d02b0d73402f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Unit Price: {detailData.unit_price}</div>
        </div>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r802cc3b8f18031ba-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r317fa3382a84e0e3-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Material Classification</h3>
          <ul data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r284f4c7157ed3b9c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
            <li data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r641928b3914c20f7-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Type: {detailData.material_type}</li>
            <li data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r801f14e7e2afc3d6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Unit: {detailData.measurement_unit}</li>
            <li data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r1bf93b192c4c3da5-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Created: {new Date(detailData.created_at).toLocaleDateString()}</li>
          </ul>
        </div>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r57c71e8c4b88d91a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra5b2bf18c6a82b7b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Sourcing & Supply</h3>
          {detailData.supplier_name ? <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r342f403295c2870f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Primary Supplier: <span data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0610575b525fd762-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>{detailData.supplier_name}</span></div> : <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra24fe6f489dd9ec3-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>No primary supplier linked</div>}
          {detailData.last_purchase_date && <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r91126b091e629620-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Last Purchase: {new Date(detailData.last_purchase_date).toLocaleDateString()}</div>}
        </div>
      </section>

      {/* 3. Consumption Analytics Module */}
      <section data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rf0e1739eb1b15fcb-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r4e6aea150a50b333-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r577ea1c3a46cb52a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-raa78a56bbbb7d2a2-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Production Consumption Trends</h3>
            <Select value={consumptionTimeframe} onValueChange={(val: TimeframeSelection) => setConsumptionTimeframe(val)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb1f6f772c7c984e7-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <SelectTrigger className="w-[180px]" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb70ba5abdc154b63-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <SelectValue placeholder="Select Timeframe" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcd67133c84275b1e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6551bf1e715c8d3b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                {Object.entries(TIMEFRAME_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0385139a4bf7beb0-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          {isConsumptionLoading ? <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rc6076ef63edf7dd1-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Loading consumption summary...</div> : <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rce39c7537e5a289c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r9ef25c917b3dd7fe-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                {consumptionChartData.length > 0 ? consumptionChartData.map((point, index) => <div key={point.date_label} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r5aa4ec0fd8658ddc-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`consumptionChartData-${index}-date_label`} data-api-map-var-name='point'>
                      {point.date_label}: {point.consumed_quantity}
                    </div>) : <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r484652621f1583da-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>No consumption data available.</div>}
              </div>
              <Table data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r06343990d29b2fe4-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r9f73c0a0f1e6dc3d-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r02d8de0d9779f6f2-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r5e44e3ff21b5ae22-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Order Code</TableHead>
                    <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcb043d48e0c8140c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Product Name</TableHead>
                    <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb4a6ac29911cb57f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Consumed Quantity</TableHead>
                    <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r43db6a2c47ee8f70-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Completion Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd8c938636b4e144c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                  {consumptionRecentUsage.length > 0 ? consumptionRecentUsage.map((item, index) => <TableRow key={item.order_id} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r120e12242db862ed-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r44972e49a076579c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`consumptionRecentUsage-${index}-order_code`} data-api-map-var-name='item'>{item.order_code}</TableCell>
                        <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra5c6e7cc2bcedd04-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`consumptionRecentUsage-${index}-product_name`} data-api-map-var-name='item'>{item.product_name}</TableCell>
                        <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rc45ae3f91e05068f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`consumptionRecentUsage-${index}-consumed_quantity`} data-api-map-var-name='item'>{item.consumed_quantity}</TableCell>
                        <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rf66b7d5fa03302dd-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.completion_date ? new Date(item.completion_date).toLocaleDateString() : '-'}</TableCell>
                      </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd749899b75a8fcd6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                      <TableCell colSpan={4} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r88079ea7ec884cd2-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>No recent usage records.</TableCell>
                    </TableRow>}
                </TableBody>
              </Table>
            </div>}
        </div>
      </section>

      {/* 4. Movement Log Module */}
      <section data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r902d7dd2d7287294-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r54f3879db49a6242-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Inventory Movement Log</h3>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r109f3e9b376448b1-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <Input type="date" value={movementDateFrom} onChange={e => {
          setMovementDateFrom(e.target.value);
          setMovementPage(1);
        }} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r10471f8d8ac3371e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
          <Input type="date" value={movementDateTo} onChange={e => {
          setMovementDateTo(e.target.value);
          setMovementPage(1);
        }} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0d65711823e0c699-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
          <Select value={movementTypeFilter} onValueChange={(val: InventoryMovementType | 'ALL') => {
          setMovementTypeFilter(val);
          setMovementPage(1);
        }} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r47985ae6c3a8f14a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
            <SelectTrigger className="w-[220px]" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r740282b1d858e2f8-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <SelectValue placeholder="Filter movement type" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r7d13ccd582de394e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-raf6c8c13f0c462eb-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcd9293f15b11290b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>All Types</SelectItem>
              {Object.entries(MOVEMENT_TYPE_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r635c99fddbe3ca32-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {isMovementLoading ? <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra1647ebc5525e81b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Loading movement log...</div> : <>
            <Table data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r17d88e4b28d387f6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r74960f2322a87ad0-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-re36ae7265134ea72-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ree4287de9375551a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Timestamp</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6ea60231420d6a6b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Type</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra6e06bc421c64fd0-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Before</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcaceb4b9ff98febe-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>After</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r3cb07c999b26c2c6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Net Change</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r12915e358c1aba47-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Operator</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r625e25940f585624-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6a394487ad2601b0-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                {movementList.length > 0 ? movementList.map((item, index) => <TableRow key={item.movement_id} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb822a0a44ca1d80a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r30245cb675d26ea4-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.timestamp).toLocaleString()}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r52d9e95aa74dd767-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{MOVEMENT_TYPE_LABELS[item.movement_type]}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcca9c128e543397f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`movementList-${index}-quantity_before`} data-api-map-var-name='item'>{item.quantity_before}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r92d76144374a8a18-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`movementList-${index}-quantity_after`} data-api-map-var-name='item'>{item.quantity_after}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-redaca97886378814-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`movementList-${index}-net_change`} data-api-map-var-name='item'>{item.net_change}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r8bac8d2735015ab7-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.operator_name || '-'}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-re3ad40054778a766-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{item.notes || '-'}</TableCell>
                    </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0943f74cdf25d28c-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                    <TableCell colSpan={7} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r13e76e7f57b01969-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>No movement records found.</TableCell>
                  </TableRow>}
              </TableBody>
            </Table>
            {renderPagination(movementPage, movementPageSize, movementTotal, setMovementPage)}
          </>}
      </section>

      {/* 5. Purchase History Module */}
      <section data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rdc846d84535ccd61-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
        <h3 data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rddd6289cd0e80a25-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Linked Purchase History</h3>
        <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r58a3b3049b43b2da-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
          <Input type="date" value={purchaseDateFrom} onChange={e => {
          setPurchaseDateFrom(e.target.value);
          setPurchasePage(1);
        }} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd2a8b6e6915921fa-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
          <Input type="date" value={purchaseDateTo} onChange={e => {
          setPurchaseDateTo(e.target.value);
          setPurchasePage(1);
        }} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6aca9723321e8b00-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' />
        </div>

        {isPurchaseLoading ? <div data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r8c0533871de62107-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Loading purchase history...</div> : <>
            <Table data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rdf91435f13347410-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r06e30d57929c8fe6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-reb08e83cd21b2e32-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r0da92a9d4aa1d464-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Purchase Code</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r70a69bdec2e1d645-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Purchase Date</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-ra1963c8b8bf08129-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Supplier</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r25383b18a66dfca3-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Quantity</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r416eda45a4f909ec-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Line Total</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rb6c4879f2b9b453f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Payment Status</TableHead>
                  <TableHead data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r11f03fc07dab3c8a-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rcc4aa9f3c46c065f-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                {purchaseList.length > 0 ? purchaseList.map((item, index) => <TableRow key={item.item_id} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r49f4f5c1d838d708-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r35de27535058364b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseList-${index}-purchase_code`} data-api-map-var-name='item'>{item.purchase_code}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rbd50cfa01e3cda42-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.purchase_date).toLocaleDateString()}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r6aecc5d62e3dcc91-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseList-${index}-supplier_name`} data-api-map-var-name='item'>{item.supplier_name}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd4e910378cb6f538-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseList-${index}-purchased_quantity`} data-api-map-var-name='item'>{item.purchased_quantity}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-rd91b64ef9da950a6-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`purchaseList-${index}-line_total`} data-api-map-var-name='item'>{item.line_total}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r29fb73a81162c92b-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>{PAYMENT_STATUS_LABELS[item.payment_status]}</TableCell>
                      <TableCell data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r56d70aab52c0859e-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="outline" onClick={() => handleGoToPurchaseDetail(item.purchase_id)} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r7390256a80bd58bc-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic' data-api-in-loop='1'>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>) : <TableRow data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r338e7f6e86730352-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>
                    <TableCell colSpan={7} data-api-unique-id='rawmaterialdetailview-skeleton-with-logic-r3ec015e09dd8c5db-s213953357' data-api-unique-page-name='src/backend/components/RawMaterialDetailView_skeleton_with_logic'>No purchase history found.</TableCell>
                  </TableRow>}
              </TableBody>
            </Table>
            {renderPagination(purchasePage, purchasePageSize, purchaseTotal, setPurchasePage)}
          </>}
      </section>
    </div>;
}