'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InventoryReports, RawMaterialList, FinalProductList, InventoryMovementLog } from '@/backend/route-params';
import type { InventoryItemType, InventoryMovementType, DashboardKpis, MovementTrendPoint, AssetAllocationData, LowStockItem, AgingItem } from '@/backend/actions/InventoryReports';
import { getInventoryKpis, getStockMovementTrend, getAssetAllocation, getLowStockAlerts, getAgingItems } from '@/backend/actions/InventoryReports';
import { toast } from 'sonner';

// 假设的基础 UI 组件导入（符合 shadcn 规范）
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';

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
type FilterFormFields = {
  itemType: string;
  startDate: string;
  endDate: string;
};
export default function InventoryReportsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 路由参数拆解为原始值，保证 Hook 依赖引用稳定
  const urlParams = InventoryReports.getParams(searchParams);
  const queryItemType = urlParams.itemType;
  const queryStartDate = urlParams.startDate;
  const queryEndDate = urlParams.endDate;

  // ===== State =====
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [kpis, setKpis] = useState<DashboardKpis | null>(null);
  const [trends, setTrends] = useState<MovementTrendPoint[] | null>(null);
  const [allocations, setAllocations] = useState<AssetAllocationData[] | null>(null);
  const [lowStockAlerts, setLowStockAlerts] = useState<LowStockItem[] | null>(null);
  const [agingItems, setAgingItems] = useState<AgingItem[] | null>(null);

  // 纯本地表单状态，仅更新 state 无副作用
  const [formFields, setFormFields] = useState<FilterFormFields>({
    itemType: queryItemType || 'ALL',
    startDate: queryStartDate || '',
    endDate: queryEndDate || ''
  });
  const [isExportDialogOpen, setIsExportDialogOpen] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<string>('CSV');

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FilterFormFields,>(field: K, value: FilterFormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyTypeFilter = useCallback(() => {
    if (formFields.itemType === 'ALL') {
      InventoryReports.navigateTo(router);
    } else {
      InventoryReports.navigateToWithItemType(router, {
        itemType: formFields.itemType
      });
    }
  }, [router, formFields.itemType]);
  const handleApplyDateFilter = useCallback(() => {
    if (formFields.startDate && formFields.endDate) {
      InventoryReports.navigateToWithDateRange(router, {
        startDate: formFields.startDate,
        endDate: formFields.endDate
      });
    } else {
      toast.error('Please select both start and end dates');
    }
  }, [router, formFields.startDate, formFields.endDate]);
  const handleClearFilters = useCallback(() => {
    InventoryReports.navigateTo(router);
    setFormFields({
      itemType: 'ALL',
      startDate: '',
      endDate: ''
    });
  }, [router]);
  const handleExportData = useCallback(() => {
    setIsExportDialogOpen(false);
    toast.success(`Inventory report exported successfully in ${exportFormat} format`);
  }, [exportFormat]);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setIsLoading(true);
      try {
        const itemTypeParam = queryItemType ? queryItemType as InventoryItemType : undefined;
        const [kpisData, trendsData, allocationsData, alertsData, agingData] = await Promise.all([getInventoryKpis({
          item_type: itemTypeParam,
          start_date: queryStartDate,
          end_date: queryEndDate
        }), getStockMovementTrend({
          item_type: itemTypeParam,
          start_date: queryStartDate,
          end_date: queryEndDate
        }), getAssetAllocation({
          item_type: itemTypeParam
        }), getLowStockAlerts({
          item_type: itemTypeParam
        }), getAgingItems({
          item_type: itemTypeParam
        })]);
        if (isMounted) {
          setKpis(kpisData.kpis);
          setTrends(trendsData.trends);
          setAllocations(allocationsData.allocation);
          setLowStockAlerts(alertsData.alerts);
          setAgingItems(agingData.items);
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load inventory data');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, [queryItemType, queryStartDate, queryEndDate]);

  // ===== Render Helpers =====
  const renderLoading = () => <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9b9da0db0a2f7c2d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
      <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5b30997a8bda0d10-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
        <p data-api-unique-id='inventoryreportsview-skeleton-with-logic-r82bd17e4fba02880-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Loading data, please wait...</p>
      </CardContent>
    </Card>;
  const renderEmptyTable = (columns: number) => <TableRow data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc479bf5abb9475e8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
      <TableCell colSpan={columns} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r98b7ea06e1088bc1-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>No data available</TableCell>
    </TableRow>;

  // ===== Render =====
  return <main data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc053c8a06d49116c-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
      {/* Filters Section */}
      <section data-api-unique-id='inventoryreportsview-skeleton-with-logic-ra306ac3553631854-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
        <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r771215ddb0c53818-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r34e3db80dc8c95fc-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r91c4db3ed850da26-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Global Filters & Controls</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6b9c1e3c9312fe20-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <div data-api-unique-id='inventoryreportsview-skeleton-with-logic-r491ae83e4305ad2e-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <fieldset data-api-unique-id='inventoryreportsview-skeleton-with-logic-r88fb6917b83ba771-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <legend data-api-unique-id='inventoryreportsview-skeleton-with-logic-r7e2cd39f34d5f5b0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Item Type Filter</legend>
                <Select value={formFields.itemType} onValueChange={val => handleFormFieldChange('itemType', val)} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9bc5575e8cab9676-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='inventoryreportsview-skeleton-with-logic-r73e75ea6571a6e7a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <SelectValue placeholder="Select Category" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r09acecb03504feb0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r0dd2d1c5a653729e-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <SelectItem value="ALL" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r32f7b490a92f1674-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>All Categories</SelectItem>
                    <SelectItem value="RAW_MATERIAL" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r33e3411770891b9b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                    <SelectItem value="FINAL_PRODUCT" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5ca11fc0b68dd66c-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleApplyTypeFilter} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r55f91c4789663aef-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Apply Type</Button>
              </fieldset>

              <fieldset data-api-unique-id='inventoryreportsview-skeleton-with-logic-rdee86c105e94be6d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <legend data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd9b38ea80806818f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Date Range Filter</legend>
                <Input type="date" value={formFields.startDate} onChange={e => handleFormFieldChange('startDate', e.target.value)} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9265f3d5ec814a2d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' />
                <Input type="date" value={formFields.endDate} onChange={e => handleFormFieldChange('endDate', e.target.value)} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9de3390e51372c75-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' />
                <Button onClick={handleApplyDateFilter} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r336565f29b66f8df-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Apply Dates</Button>
                <Button variant="outline" onClick={handleClearFilters} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r2d4c9c7b3343a0b1-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Clear</Button>
              </fieldset>

              <Dialog open={isExportDialogOpen} onOpenChange={setIsExportDialogOpen} data-api-unique-id='inventoryreportsview-skeleton-with-logic-re34d203c8b35b02c-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <DialogTrigger asChild data-api-unique-id='inventoryreportsview-skeleton-with-logic-rab3ac2546d00af55-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <Button variant="default" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6dfa482914de0bd0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Export Data</Button>
                </DialogTrigger>
                <DialogContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-rbbbb0231d4fde42b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <DialogHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9df73bf8175a38a6-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <DialogTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-rb038aa29cf7268d5-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Export Inventory Report</DialogTitle>
                    <DialogDescription data-api-unique-id='inventoryreportsview-skeleton-with-logic-r03de6deb6f2dad42-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Select format to generate report</DialogDescription>
                  </DialogHeader>
                  <div data-api-unique-id='inventoryreportsview-skeleton-with-logic-r21cd26388c543dd8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <Select value={exportFormat} onValueChange={setExportFormat} data-api-unique-id='inventoryreportsview-skeleton-with-logic-rf1192b2888b1ced0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='inventoryreportsview-skeleton-with-logic-rca0c665f2db52301-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                        <SelectValue placeholder="Format" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9fcaf0f8fe38a094-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r49a1ddcf78f8117f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                        <SelectItem value="CSV" data-api-unique-id='inventoryreportsview-skeleton-with-logic-re614c5b87291776a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>CSV Spreadsheet</SelectItem>
                        <SelectItem value="PDF" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9befbb65b08a1552-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>PDF Document</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter data-api-unique-id='inventoryreportsview-skeleton-with-logic-r45fdeec769196132-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <DialogClose asChild data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc961adbf103416fe-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <Button variant="outline" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r073453d14e52b125-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleExportData} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r1841c3e14d98587b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Download</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* KPI Section */}
      <section data-api-unique-id='inventoryreportsview-skeleton-with-logic-r66ac48e488276296-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
        {isLoading || !kpis ? renderLoading() : <div data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc5f8208fcab10eb5-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5bb5aab3bbedfb99-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-red1c1ea519b1ddd8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r507a95e050409046-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Total Inventory Value</CardTitle>
                <CardDescription data-api-unique-id='inventoryreportsview-skeleton-with-logic-raa87d68e248bf19d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Raw: {kpis.raw_material_value} | Final: {kpis.final_product_value}</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-rff47061790642477-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <p data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6b1cfe656ad573df-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{kpis.total_inventory_value}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8a54877a5623ffb1-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-re12d53ac0ec2188e-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r28ae56b23d616cfb-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Active Low-Stock Alerts</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r52347d4b201feb5c-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <p data-api-unique-id='inventoryreportsview-skeleton-with-logic-re2a7409619d5450f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{kpis.active_low_stock_count}</p>
                {kpis.active_low_stock_count > 0 ? <Badge variant="destructive" data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd07978494ed3aec9-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Critical</Badge> : <Badge variant="default" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8a829b2c63aebea6-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Healthy</Badge>}
              </CardContent>
            </Card>

            <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r99e0fa169597570b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8b1173127bb08aec-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6abc81a7b141e509-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Aging / Non-Moving Items</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-rb3a09b5fdf713549-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <p data-api-unique-id='inventoryreportsview-skeleton-with-logic-r27cfae54ec7af3d7-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{kpis.aging_items_count}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc07d5ab2fa463e1f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r446753911ad08b38-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r74521bc3e6ef6289-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Total Transactions</CardTitle>
                <CardDescription data-api-unique-id='inventoryreportsview-skeleton-with-logic-r916ee35a3f64a5e9-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Volume in selected period</CardDescription>
              </CardHeader>
              <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r4312440982b53647-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                <p data-api-unique-id='inventoryreportsview-skeleton-with-logic-r739e84f0817f6eaa-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>{kpis.total_transactions}</p>
              </CardContent>
            </Card>
          </div>}
      </section>

      {/* Analytics Grid Section */}
      <section data-api-unique-id='inventoryreportsview-skeleton-with-logic-r193138761e03b0f2-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
        <div data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6af67fd90ff5051f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
          {/* Movement Trend Table (Representing Chart) */}
          <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-r520333b5817c49af-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-rbe5cbaae29ea0512-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8eb141ff0a8a564b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Movement Volume Over Time</CardTitle>
              <CardDescription data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd91745eab12b3c8a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Inbound vs Outbound tracking</CardDescription>
            </CardHeader>
            <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc3cff6c22b33e48b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              {isLoading || !trends ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-skeleton-with-logic-r04171543ecffb6c7-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5422007185a0c225-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='inventoryreportsview-skeleton-with-logic-r227853f4f45bc276-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc40eb764998393e5-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Date</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6588024905e84f6f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Inbound Volume</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r93bb8c30209e9bc8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Outbound Volume</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='inventoryreportsview-skeleton-with-logic-rff5ce8cdb72b2c15-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    {trends.length === 0 ? renderEmptyTable(3) : trends.map((trend, index) => <TableRow key={trend.date} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r37036e443ede07a2-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r2fcc5c80c48c77fa-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`trends-${index}-date`} data-api-map-var-name='trend'>{trend.date}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd5fc9a51b7118a60-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`trends-${index}-inbound_volume`} data-api-map-var-name='trend'>{trend.inbound_volume}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r4d837d5974d464c8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`trends-${index}-outbound_volume`} data-api-map-var-name='trend'>{trend.outbound_volume}</TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>

          {/* Asset Allocation Table (Representing Chart) */}
          <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-rdd9d16b21b20cf0b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc746f2e371b4e2a2-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8acf11ec21b9f1f8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Asset Allocation</CardTitle>
              <CardDescription data-api-unique-id='inventoryreportsview-skeleton-with-logic-r415bbad6da4157c1-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Composition of items by total value</CardDescription>
            </CardHeader>
            <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r07d564cbf76554ef-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              {isLoading || !allocations ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-skeleton-with-logic-r80e5361ec90e3ca4-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc3b4623ed039e631-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='inventoryreportsview-skeleton-with-logic-r3ad4da0ba1e4669d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r136c30b6aa2cb041-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Category</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rf9e7a9daae708a80-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Type</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r86a28625889689cf-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Total Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='inventoryreportsview-skeleton-with-logic-r1174aeda204cd17a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    {allocations.length === 0 ? renderEmptyTable(3) : allocations.map((alloc, index) => <TableRow key={`${alloc.item_type}-${alloc.category_name}-${index}`} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r657b32e06b30834b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r0d7f9e457bd0473f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`allocations-${index}-category_name`} data-api-map-var-name='alloc'>{alloc.category_name}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r1135a456ac143ecb-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[alloc.item_type]}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-ra5d7f9a76061f489-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`allocations-${index}-total_value`} data-api-map-var-name='alloc'>{alloc.total_value}</TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Actionable Data Matrices Section */}
      <section data-api-unique-id='inventoryreportsview-skeleton-with-logic-r03672dc30aa9bc74-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
        <div data-api-unique-id='inventoryreportsview-skeleton-with-logic-rddd91540c85721b0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
          {/* Left Panel: Low-Stock Alerts */}
          <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-rce307b106aa101bb-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd90a2aab2181ce59-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-r08670ff2c6b8aedd-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Critical Low-Stock Thresholds</CardTitle>
              <Button variant="outline" size="sm" onClick={() => RawMaterialList.navigateToWithFilters(router, {
              materialType: '',
              supplierId: '',
              stockStatus: 'LOW_STOCK'
            })} data-api-unique-id='inventoryreportsview-skeleton-with-logic-re01cda50e2995ac0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                View Raw Materials
              </Button>
              <Button variant="outline" size="sm" onClick={() => FinalProductList.navigateToWithStockLevel(router, {
              stockLevel: 'LOW_STOCK'
            })} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r62069a03d010dd3a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                View Final Products
              </Button>
            </CardHeader>
            <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc437e8f1bd5f2a76-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              {isLoading || !lowStockAlerts ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9f50cc6571e6da6b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r257daf0eeff42fb0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc0504ab22f297d7f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5ea996b77ad07f7d-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Code & Name</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r2e3281a3769fe6e6-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Category</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rfabe90a79181f610-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Current Qty</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5e4b1cc8301488d8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Threshold</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd2a64e48bbf54e89-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Status</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r24cc8669eb38e3ef-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='inventoryreportsview-skeleton-with-logic-r192cee318b5342c6-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    {lowStockAlerts.length === 0 ? renderEmptyTable(6) : lowStockAlerts.map((alert, index) => <TableRow key={`alert-${alert.item_id}`} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r4f39b4a321933843-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r406124c06fbb6f81-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`lowStockAlerts-${index}-item_code`} data-api-map-var-name='alert'>{alert.item_code} - {alert.item_name}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r2a263b2f104c18c7-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[alert.item_type]} ({alert.category || 'N/A'})</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r304af0046f0c3dd9-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`lowStockAlerts-${index}-current_quantity`} data-api-map-var-name='alert'>{alert.current_quantity}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r08f8974feeeae841-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`lowStockAlerts-${index}-threshold_limit`} data-api-map-var-name='alert'>{alert.threshold_limit}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r9e48b68e3c109d14-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          <Badge variant="destructive" data-api-unique-id='inventoryreportsview-skeleton-with-logic-r4b49f0e1d25e648a-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>Deficit</Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r2292c728512ee678-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button size="sm" variant="secondary" onClick={() => {
                      if (alert.item_type === 'RAW_MATERIAL') {
                        InventoryMovementLog.navigateToWithRawMaterialId(router, {
                          rawMaterialId: alert.item_id
                        });
                      } else {
                        InventoryMovementLog.navigateToWithFinalProductId(router, {
                          finalProductId: alert.item_id
                        });
                      }
                    }} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r5475d4daab44e97c-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                            Log
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>

          {/* Right Panel: Aging & Non-moving Items */}
          <Card data-api-unique-id='inventoryreportsview-skeleton-with-logic-rb9cc9c5776468469-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-r60a224a2a70e8913-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='inventoryreportsview-skeleton-with-logic-ra851a3aa71726244-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Inactive Inventory Identification</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='inventoryreportsview-skeleton-with-logic-r7bd6d3088a25b1a5-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
              {isLoading || !agingItems ? renderLoading() : <Table data-api-unique-id='inventoryreportsview-skeleton-with-logic-r605c45b2dcc565c5-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='inventoryreportsview-skeleton-with-logic-rd706db3d05d33750-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='inventoryreportsview-skeleton-with-logic-r0f218cd25e1f3300-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-raaaf15c54ed8a24f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Code & Name</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r67c6904b4fba6a08-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Category</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r658f16228f1a99c7-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Stock</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc1c12d42934344c8-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Last Movement</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-r73e9acb6142ff797-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Days Idle</TableHead>
                      <TableHead data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc34d01571780afd0-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8e3fb0d0bf49b95f-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic'>
                    {agingItems.length === 0 ? renderEmptyTable(6) : agingItems.map((item, index) => <TableRow key={`aging-${item.item_id}`} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r94627b687beff095-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6ee22cb6ff673824-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`agingItems-${index}-item_code`} data-api-map-var-name='item'>{item.item_code} - {item.item_name}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r6a63f33f7a73e050-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[item.item_type]} ({item.category || 'N/A'})</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r510c95c7ce55cfa6-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`agingItems-${index}-current_quantity`} data-api-map-var-name='item'>{item.current_quantity}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r297a859a4b28f77b-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>{item.last_movement_date ? item.last_movement_date.split('T')[0] : 'Never'}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-rc6789957e23e11c9-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>{item.days_idle > 990 ? '99+' : item.days_idle}</TableCell>
                        <TableCell data-api-unique-id='inventoryreportsview-skeleton-with-logic-r8c1918c7326470c9-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button size="sm" variant="secondary" onClick={() => {
                      if (item.item_type === 'RAW_MATERIAL') {
                        InventoryMovementLog.navigateToWithRawMaterialId(router, {
                          rawMaterialId: item.item_id
                        });
                      } else {
                        InventoryMovementLog.navigateToWithFinalProductId(router, {
                          finalProductId: item.item_id
                        });
                      }
                    }} data-api-unique-id='inventoryreportsview-skeleton-with-logic-r3bd0a1d92645b342-s944900096' data-api-unique-page-name='src/backend/components/InventoryReportsView_skeleton_with_logic' data-api-in-loop='1'>
                            Audit Trail
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>;
}