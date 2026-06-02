'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { InventoryMovementLog, RawMaterialDetail, FinalProductDetail, MaterialPurchaseDetail, ProductionOrderDetail, ReturnDetail } from '@/backend/route-params';
import type { InventoryItemType, InventoryMovementType, MovementLogItem, MovementLogSummary, GenericOption } from '@/backend/actions/InventoryMovementLog';
import { getInventoryMovementLogList, getRawMaterialOptions, getFinalProductOptions, getUserOptions } from '@/backend/actions/InventoryMovementLog';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ===== 枚举映射 =====
const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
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

// ===== 内部数据结构 =====
interface FormFields {
  keyword: string;
  startDate: string;
  endDate: string;
  itemType: InventoryItemType | 'ALL';
  movementType: InventoryMovementType | 'ALL';
  rawMaterialId: string;
  finalProductId: string;
  userId: string;
}
export default function InventoryMovementLogPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    itemType: urlItemType,
    movementType: urlMovementType,
    rawMaterialId: urlRawMaterialId,
    finalProductId: urlFinalProductId,
    userId: urlUserId
  } = InventoryMovementLog.getParams(searchParams);

  // ===== State =====
  const [filters, setFilters] = useState<FormFields>({
    keyword: '',
    startDate: '',
    endDate: '',
    itemType: urlItemType as InventoryItemType || 'ALL',
    movementType: urlMovementType as InventoryMovementType || 'ALL',
    rawMaterialId: urlRawMaterialId || '',
    finalProductId: urlFinalProductId || '',
    userId: urlUserId || ''
  });
  const [formValues, setFormValues] = useState<FormFields>(filters);
  const [data, setData] = useState<MovementLogItem[]>([]);
  const [summary, setSummary] = useState<MovementLogSummary>({
    totalTransactions: 0,
    totalInboundVolume: 0,
    totalOutboundVolume: 0
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const [rawMaterialOptions, setRawMaterialOptions] = useState<GenericOption[]>([]);
  const [finalProductOptions, setFinalProductOptions] = useState<GenericOption[]>([]);
  const [userOptions, setUserOptions] = useState<GenericOption[]>([]);

  // ===== Effects =====
  useEffect(() => {
    getRawMaterialOptions({}).then(setRawMaterialOptions).catch(console.error);
    getFinalProductOptions({}).then(setFinalProductOptions).catch(console.error);
    getUserOptions({}).then(setUserOptions).catch(console.error);
  }, []);
  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        keyword: filters.keyword || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
        itemType: filters.itemType === 'ALL' ? undefined : filters.itemType,
        movementTypes: filters.movementType === 'ALL' ? undefined : [filters.movementType],
        rawMaterialId: filters.rawMaterialId || undefined,
        finalProductId: filters.finalProductId || undefined,
        userId: filters.userId || undefined,
        page,
        pageSize
      };
      const result = await getInventoryMovementLogList(payload);
      setData(result.list);
      setTotal(result.total);
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [filters, page, pageSize]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyFilters = () => {
    setFilters(formValues);
    setPage(1);
  };
  const handleResetFilters = () => {
    const emptyForm: FormFields = {
      keyword: '',
      startDate: '',
      endDate: '',
      itemType: 'ALL',
      movementType: 'ALL',
      rawMaterialId: '',
      finalProductId: '',
      userId: ''
    };
    setFormValues(emptyForm);
    setFilters(emptyForm);
    setPage(1);
  };
  const handleClearContext = () => {
    InventoryMovementLog.navigateTo(router);
    handleResetFilters();
  };

  // ===== Render Helpers =====
  const hasActiveContext = !!(filters.rawMaterialId || filters.finalProductId || filters.userId);
  const formatChange = (before: number, after: number) => {
    const diff = after - before;
    if (diff > 0) return `+${diff}`;
    return `${diff}`;
  };
  const renderSourceLink = (movement: MovementLogItem) => {
    if (!movement.inventorymovement_sourceId) return <span data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r94b06e7c8398fb9f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>-</span>;
    const code = movement.inventorymovement_sourceCode || movement.inventorymovement_sourceId;
    const type = movement.inventorymovement_movementType;
    const sourceId = movement.inventorymovement_sourceId;
    if (type === 'PURCHASE') {
      return <Button variant="link" onClick={() => MaterialPurchaseDetail.navigateToWithPurchaseId(router, {
        purchaseId: sourceId
      })} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r60232ea15440b292-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          {code}
        </Button>;
    }
    if (type === 'PRODUCTION_CONSUMPTION' || type === 'PRODUCTION_OUTPUT') {
      return <Button variant="link" onClick={() => ProductionOrderDetail.navigateToWithProductionorderId(router, {
        productionorderId: sourceId
      })} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r34a76640a0d49d92-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          {code}
        </Button>;
    }
    if (type === 'CUSTOMER_RETURN' || type === 'SUPPLIER_RETURN') {
      return <Button variant="link" onClick={() => ReturnDetail.navigateToWithId(router, {
        id: sourceId
      })} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r49427ca7baf6cce5-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          {code}
        </Button>;
    }
    return <span data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3c6143b39be8d439-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>{code}</span>;
  };
  const totalPages = Math.ceil(total / pageSize);

  // ===== Render =====
  return <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r532bb3e8a245e0a3-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
      <header data-api-unique-id='inventorymovementlogview-skeleton-with-logic-ra4c406520a2acc8f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
        <h2 data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r48128fc225dd10b2-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Inventory Movements Log</h2>
        <p data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3a2db4c0a6465195-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Authoritative stock audit trail for all inventory-affecting transactions.</p>
      </header>

      {hasActiveContext && <section data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4036a6ad8c251547-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <Badge data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r43110fe142dcfc26-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Active Context Filtered</Badge>
          <Button variant="outline" onClick={handleClearContext} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r54d8f51c55f1d328-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Clear Context</Button>
        </section>}

      <section data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r0b81faac56c65208-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
        <Card data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rcdb798ff225d1dce-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r2cf8f122014a928a-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5102c9117e3523be-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Filters</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re4eecf584e403cdc-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rb71ce72a16ce1bd7-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <Input placeholder="Search Keyword / Source Code..." value={formValues.keyword} onChange={e => handleFormFieldChange('keyword', e.target.value)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re7053fdea657135c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
              <Input type="date" value={formValues.startDate} onChange={e => handleFormFieldChange('startDate', e.target.value)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rf601945be16ad616-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
              <Input type="date" value={formValues.endDate} onChange={e => handleFormFieldChange('endDate', e.target.value)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rab8080d23120a9be-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
              <Select value={formValues.itemType} onValueChange={v => handleFormFieldChange('itemType', v as InventoryItemType | 'ALL')} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rfc35beac0b87e7c3-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r1647bb8c0b0f9457-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectValue placeholder="All Item Types" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r2a016c9a1bdb5d1a-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r8bca0206a75bb4ba-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rbebfbccc70736a10-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>All Item Types</SelectItem>
                  <SelectItem value="RAW_MATERIAL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rde8212e0917846c2-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                  <SelectItem value="FINAL_PRODUCT" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r769636bb7f7f48e4-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                </SelectContent>
              </Select>
              <Select value={formValues.movementType} onValueChange={v => handleFormFieldChange('movementType', v as InventoryMovementType | 'ALL')} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r1d39e27c0744c0d5-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3a7592df609ebb5f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectValue placeholder="All Movement Types" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rd53613f5f33c5f51-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r52488a99ec25969b-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r6490ea719e512bfc-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>All Movement Types</SelectItem>
                  {(Object.keys(MOVEMENT_TYPE_LABELS) as InventoryMovementType[]).map((type, index) => <SelectItem key={type} value={type} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4b4be4bb39653d70-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{MOVEMENT_TYPE_LABELS[type]}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={formValues.rawMaterialId} onValueChange={v => handleFormFieldChange('rawMaterialId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rd6b257e07c63622f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r0400a067c12b7d58-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Raw Material" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r7ac72941800a5c4e-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rc52d879e6f850257-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3fae06d0454b97f4-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>All Raw Materials</SelectItem>
                  {rawMaterialOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r0b2805de1ee5e193-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`rawMaterialOptions-${index}-label`} data-api-map-var-name='opt'>
                      {opt.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={formValues.finalProductId} onValueChange={v => handleFormFieldChange('finalProductId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-ra37f994e5150f432-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-raa7084a6a5e69976-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Final Product" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re57e1bc6cef60b81-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3c1c94cf85e97947-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r6d3a468dd2e2a8e6-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>All Final Products</SelectItem>
                  {finalProductOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rbe1a8c8e2849f608-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`finalProductOptions-${index}-label`} data-api-map-var-name='opt'>
                      {opt.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={formValues.userId} onValueChange={v => handleFormFieldChange('userId', v === 'ALL' ? '' : v)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rb64c5867641ea2f1-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r00ebed40bbfaf51c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectValue placeholder="Select User/Operator" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r9bbd44fd997ef2c8-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rcf02a2fb8d3b72d5-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5158fed87f8710ed-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>All Operators</SelectItem>
                  {userOptions.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r6a644bac52e80bbf-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`userOptions-${index}-label`} data-api-map-var-name='opt'>
                      {opt.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r83471f0b49b7cb14-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <Button onClick={handleApplyFilters} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re9870f92993ce5ae-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Apply Filters</Button>
              <Button variant="secondary" onClick={handleResetFilters} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rd37fcc354a816c1d-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Reset</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r2f22c493782d611c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
        <Card data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re5d0b8fae29872a9-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r524baeb0add8f870-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r0523cef1325d1077-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Summary KPIs</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r89fdefe999deface-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5ccdae0cb1ea7867-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <p data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r430e42048fae2517-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Total Transactions: {summary.totalTransactions}</p>
              <p data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r12c0454bc4abf54a-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Total Inbound Volume: {summary.totalInboundVolume}</p>
              <p data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r7979ddf6ed1ca1c2-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Total Outbound Volume: {summary.totalOutboundVolume}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r73582ebbdd208d1e-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
        <Card data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r520de1c6c41c2018-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <CardContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r98464867a3889e92-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <Table data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r01d286593bc40d31-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rdc0505ec14143b18-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                <TableRow data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rd11c51ccb84f19e6-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5051d091afa13f68-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Timestamp</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-ra35ec03f54669eed-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Item Details</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rf286287b6a97f84b-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Movement Type</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4d93b6855834eef7-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Qty Before</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-ra769fb82e134068f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Change</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r706f063a3ddc0a19-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Qty After</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rb2021b94b0f34ecb-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Source Reference</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r8f00e6e3f002d959-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Operator</TableHead>
                  <TableHead data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4abbc5ead5aaf932-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rc8a6ca01939d0a2c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                {loading ? <TableRow data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r39164a0475ee27e4-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                    <TableCell colSpan={9} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-reda8a9f1cbc0ab20-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Loading...</TableCell>
                  </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5ed0012c1db30de4-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
                    <TableCell colSpan={9} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r8b978cb9c3ab31b3-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>No movements found for the selected criteria.</TableCell>
                  </TableRow> : data.map((item, index) => <TableRow key={item.inventorymovement_id} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r238068df678a8f90-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r691df022c272063c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.inventorymovement_createdAt).toLocaleString()}</TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rc13fe427a5944b80-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge variant="outline" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r194150667666f4bd-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[item.inventorymovement_itemType]}</Badge>
                        {item.inventorymovement_itemType === 'RAW_MATERIAL' ? <Button variant="link" onClick={() => RawMaterialDetail.navigateToWithId(router, {
                    id: item.rawMaterial_id!
                  })} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rdd07eec5daed90bd-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-rawMaterial_name`} data-api-map-var-name='item'>
                            {item.rawMaterial_name} ({item.rawMaterial_materialCode})
                          </Button> : <Button variant="link" onClick={() => FinalProductDetail.navigateToWithId(router, {
                    id: item.finalProduct_id!
                  })} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r777c73809fad3ff0-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-finalProduct_name`} data-api-map-var-name='item'>
                            {item.finalProduct_name} ({item.finalProduct_productCode})
                          </Button>}
                      </TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r999ddc12c23fc22f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rd39cb2ea14934f64-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{MOVEMENT_TYPE_LABELS[item.inventorymovement_movementType]}</Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rb5a2d8c325ed3cf2-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-inventorymovement_quantityBefore`} data-api-map-var-name='item'>{item.inventorymovement_quantityBefore}</TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r6025a9f77cafb811-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{formatChange(item.inventorymovement_quantityBefore, item.inventorymovement_quantityAfter)}</TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r084604ba88b2a64b-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-inventorymovement_quantityAfter`} data-api-map-var-name='item'>{item.inventorymovement_quantityAfter}</TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r8c41b3ddd1a76516-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{renderSourceLink(item)}</TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r46ea1dca25af4edc-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                        <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r118b19f85e1e460d-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                          <Avatar data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r56ea4f8df18b747c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>
                            <AvatarImage src={item.createdBy_avatarUrl || undefined} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4f68efdf610f7a74-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1' />
                            <AvatarFallback data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r4a5c9e657e0eaccf-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{item.createdBy_fullName?.charAt(0) || 'U'}</AvatarFallback>
                          </Avatar>
                          <span data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r74f57af99655659c-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{item.createdBy_fullName || 'System'}</span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r27760ed8c8e5c5ea-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' data-api-in-loop='1'>{item.inventorymovement_notes || '-'}</TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r2c74a12021893b59-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
        <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r1757756fee5192aa-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <span data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r74f7b9e3717166c3-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Displaying page {page} of {totalPages === 0 ? 1 : totalPages} (Total: {total} items)</span>
          <Select value={String(pageSize)} onValueChange={v => {
          setPageSize(Number(v));
          setPage(1);
        }} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r074c9f01da47e217-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r3e333822bd18c204-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <SelectValue placeholder="Rows per page" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-rb03eb86581dd4328-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r90da641ad731189f-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
              <SelectItem value="50" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-re0bae8a1fd820592-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>50 Rows</SelectItem>
              <SelectItem value="100" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r430d7a00bf75eb4b-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>100 Rows</SelectItem>
              <SelectItem value="500" data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r64bd7695826d534e-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>500 Rows</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r5b25b50332dc37ba-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage(1)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-ra54a3957f0d74697-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>First</Button>
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage(prev => prev - 1)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r396a9b7d47fd2d54-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Previous</Button>
          <Button variant="outline" disabled={page >= totalPages} onClick={() => setPage(prev => prev + 1)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r1d0de160cef05758-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Next</Button>
          <Button variant="outline" disabled={page >= totalPages || totalPages === 0} onClick={() => setPage(totalPages)} data-api-unique-id='inventorymovementlogview-skeleton-with-logic-r8aa7191de3701b0a-s1398150174' data-api-unique-page-name='src/backend/components/InventoryMovementLogView_skeleton_with_logic'>Last</Button>
        </div>
      </section>
    </div>;
}