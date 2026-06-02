'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DamagedInventoryList, DamagedInventoryCreate } from '@/backend/route-params';
import { getDamagedInventoryList, getEmployeeOptions } from '@/backend/actions/DamagedInventoryList';
import type { DamagedInventoryItem, DamagedInventoryKPIs, EmployeeOption, InventoryItemType } from '@/backend/actions/DamagedInventoryList';
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// ===== Enum Mappings =====
const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};

// ===== Types =====
type FilterFields = {
  keyword: string;
  itemType: string;
  responsibleEmployeeId: string;
  startDate: string;
  endDate: string;
};
export default function DamagedInventoryListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => DamagedInventoryList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filterForm, setFilterForm] = useState<FilterFields>({
    keyword: '',
    itemType: initialParams.itemType || 'ALL',
    responsibleEmployeeId: initialParams.responsibleEmployeeId || 'ALL',
    startDate: initialParams.startDate || '',
    endDate: initialParams.endDate || ''
  });
  const [activeFilters, setActiveFilters] = useState<FilterFields>(filterForm);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DamagedInventoryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [kpis, setKpis] = useState<DamagedInventoryKPIs>({
    totalCostImpact: 0,
    totalQuantityLost: 0,
    incidentCount: 0
  });
  const [employeeOptions, setEmployeeOptions] = useState<EmployeeOption[]>([]);
  const [viewingRecord, setViewingRecord] = useState<DamagedInventoryItem | null>(null);

  // ===== API Calls =====
  const fetchEmployees = useCallback(async () => {
    try {
      const res = await getEmployeeOptions();
      setEmployeeOptions(res.list);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load employees");
    }
  }, []);
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        keyword: activeFilters.keyword || undefined,
        itemType: activeFilters.itemType !== 'ALL' ? activeFilters.itemType : undefined,
        responsibleEmployeeId: activeFilters.responsibleEmployeeId !== 'ALL' ? activeFilters.responsibleEmployeeId : undefined,
        startDate: activeFilters.startDate || undefined,
        endDate: activeFilters.endDate || undefined,
        page,
        pageSize
      };
      const res = await getDamagedInventoryList(payload);
      setData(res.list);
      setTotal(res.total);
      setKpis(res.kpis);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [activeFilters, page, pageSize]);

  // ===== Effects =====
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterFields,>(key: K, value: FilterFields[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [key]: value
    }));
  };
  const applyFilters = () => {
    setActiveFilters(filterForm);
    setPage(1);
  };
  const clearFilters = () => {
    const reset = {
      keyword: '',
      itemType: 'ALL',
      responsibleEmployeeId: 'ALL',
      startDate: '',
      endDate: ''
    };
    setFilterForm(reset);
    setActiveFilters(reset);
    setPage(1);
  };
  const handleRecordDamage = () => {
    DamagedInventoryCreate.navigateTo(router);
  };

  // ===== Render =====
  return <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r9658a80b850d1174-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
      {/* Action Toolbar */}
      <Card data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r011de3231d9fd890-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
        <CardContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r1dc6ba734cd2b646-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <Button onClick={handleRecordDamage} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r822ff05acf55349c-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            Record Damage
          </Button>
        </CardContent>
      </Card>

      {/* KPIs Summary */}
      <Card data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rf4a4598858f39947-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r8043c4d311bcd5d4-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r0c41ad47facddb10-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Impact Summary</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r0ccdeaaf9339ccca-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra38aa3e86a37498d-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r79691bc4c36afd60-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Total Cost Impact: </span>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r3662be780a8f6c39-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{kpis?.totalCostImpact?.toFixed(2) || '0.00'}</span>
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5e07233f541c0130-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rcf50d7c966b6078a-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Total Quantity Lost: </span>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r1918e445ce63dc19-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{kpis?.totalQuantityLost?.toFixed(3) || '0.000'}</span>
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra51650f8e88877fe-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r6cbad6b7209e3b38-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Incident Count: </span>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rdf54d6f90383833b-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{kpis?.incidentCount || 0}</span>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r6adb2f045df97cc8-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r1d48b843dbd221d0-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra5c75c2d9eafa5de-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Filters</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rfc653e73399c7f20-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r9e024e6362ecaa1f-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Input placeholder="Search code or item name..." value={filterForm.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rb9e3b9d9a7aaf5b3-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r1e4cd514e5734c35-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Select value={filterForm.itemType} onValueChange={val => handleFilterChange('itemType', val)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7849fe475f5e7d21-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rce125cb5fda85f06-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectValue placeholder="Item Type" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5747086440ac09da-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r981641c3abfbd64a-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rf5a93619b7644e90-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>All Types</SelectItem>
                <SelectItem value="RAW_MATERIAL" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-re2a051b0d23a52eb-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{ITEM_TYPE_LABELS.RAW_MATERIAL}</SelectItem>
                <SelectItem value="FINAL_PRODUCT" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r4d22736d5a9d68ca-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{ITEM_TYPE_LABELS.FINAL_PRODUCT}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r2109d41925de4b5e-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Select value={filterForm.responsibleEmployeeId} onValueChange={val => handleFilterChange('responsibleEmployeeId', val)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5627430f018112cc-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rc953fab31e8a29b7-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectValue placeholder="Responsible Employee" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rf726a69e35ba8a58-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5ce950e4bef51219-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r8b91bf9f436751ee-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>All Employees</SelectItem>
                {employeeOptions.map((emp, index) => <SelectItem key={emp.id} value={emp.id} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r6aff24832846aa5b-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`employeeOptions-${index}-employeeCode`} data-api-map-var-name='emp'>
                    {emp.employeeCode} - {emp.fullName}
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rf7c818202133ac9d-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Input type="date" placeholder="Start Date" value={filterForm.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rec52924c497811b0-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rb9d1c4b9507ca93c-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Input type="date" placeholder="End Date" value={filterForm.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7899e08f91b4a351-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
          </div>
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5836677be1ab6e26-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Button onClick={applyFilters} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5a795c6d26bb85c0-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Apply Filters</Button>
            <Button variant="secondary" onClick={clearFilters} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7e835e7e1cbf7806-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Clear Filters</Button>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra1bb89d151521e83-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
        <CardContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r0458e01fcfb6dc95-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <Table data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r09db2392c05c70fe-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5148db3a433df44a-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              <TableRow data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r01b5ff6381d2f042-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r558deb3da58a833f-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Damage ID</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r142b06be669314ef-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Date</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r852338f96e5db6eb-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Item Details</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7adece4ef8b1c21f-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Item Type</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r02fdfd30d6fc4e9d-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Qty Lost</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-re2a0dff8c88fb0b6-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Cost Impact</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r234395452674091f-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Responsible</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r48fc691e95a650ab-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Reason</TableHead>
                <TableHead data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r2ff30924c4fbd921-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r428c081bd4318c81-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              {loading ? <TableRow data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rb3a3e5e195cf94dd-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-re67884ae4bbedcf8-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Loading data...</TableCell>
                </TableRow> : data.length === 0 ? <TableRow data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ree0d845e02d136f1-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r9fe47edb58911e28-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>No damage records found.</TableCell>
                </TableRow> : data.map((row, index) => <TableRow key={row.id} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r915e6dbf4e72661a-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rc34ec303d2d04f9e-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-damageCode`} data-api-map-var-name='row'>{row.damageCode}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r103e0959cef25131-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>{new Date(row.damageDate).toLocaleDateString()}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rc707fa3b41678bb5-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-itemCode`} data-api-map-var-name='row'>
                      {row.itemCode} - {row.itemName}
                    </TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r2dde142b5e1e9672-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>{ITEM_TYPE_LABELS[row.itemType as InventoryItemType] || row.itemType}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5449f371cc776036-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>{row.quantityLost?.toFixed(3)}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r9ebafaefaeec65c7-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>{row.costImpact?.toFixed(2)}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7d7c9cbd3acf489c-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>{row.responsibleEmployeeName || 'N/A'}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-racaffbc6750816d9-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`data-${index}-reason`} data-api-map-var-name='row'>{row.reason}</TableCell>
                    <TableCell data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rba9b6187af9e62b3-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="outline" size="sm" onClick={() => setViewingRecord(row)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rf9ed3ef6a638ee46-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' data-api-in-loop='1'>
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>)}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r40df4f633d37ffc9-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <Button disabled={page <= 1 || loading} onClick={() => setPage(p => Math.max(1, p - 1))} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r75294945ba568c03-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rd29a09566cdaf0dd-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              Page {page} (Total: {total})
            </span>
            <Button disabled={page * pageSize >= total || loading} onClick={() => setPage(p => p + 1)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r08ab168d1e8249d8-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              Next
            </Button>
            <Select value={pageSize.toString()} onValueChange={val => {
            setPageSize(Number(val));
            setPage(1);
          }} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rcf99a3701d325404-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra07474bc87538841-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectValue placeholder="Rows per page" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-ra4c9818c8316ee22-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r181c38c62f41c332-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <SelectItem value="10" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r164864ad08e72cc5-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>10 Rows</SelectItem>
                <SelectItem value="20" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r3294caff469733e9-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>20 Rows</SelectItem>
                <SelectItem value="50" data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r826ece0701fb3049-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>50 Rows</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Record Details Dialog */}
      <Dialog open={!!viewingRecord} onOpenChange={open => !open && setViewingRecord(null)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r2b01342b14f76578-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r22ca356f222ce136-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r0cbbc7ba2bdd3bf5-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='damagedinventorylistview-skeleton-with-logic-reb03105f9d14796d-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Damage Record Details</DialogTitle>
          </DialogHeader>
          {viewingRecord && <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r5d1a16a441672230-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r4e608edf6369e237-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r825ee2c4b4eb82a9-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Code:</strong> {viewingRecord.damageCode}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r9730abe2279d0f4a-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rd71124392b2977e3-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Date:</strong> {new Date(viewingRecord.damageDate).toLocaleString()}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7fd5c9a4b7c82b76-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rd9219fee6194fcc7-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Item Type:</strong> {ITEM_TYPE_LABELS[viewingRecord.itemType as InventoryItemType]}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rc6011d81a40aca5b-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-rffa375a52e397cf4-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Item:</strong> {viewingRecord.itemCode} - {viewingRecord.itemName}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r80895a31e33ff2e4-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r8c337a8a439f5c45-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Quantity Lost:</strong> {viewingRecord.quantityLost.toFixed(3)}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-refd3fb504ba617d8-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r2c748b403aa7bbc1-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Cost Impact:</strong> {viewingRecord.costImpact.toFixed(2)}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r7c611e35174b1957-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r39dec557102bb567-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Responsible Employee:</strong> {viewingRecord.responsibleEmployeeName || 'None'}
              </div>
              <div data-api-unique-id='damagedinventorylistview-skeleton-with-logic-raa31bef28220c688-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>
                <strong data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r38e98816851752f4-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Reason:</strong>
                <p data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r3d0e120dc0df2fcb-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>{viewingRecord.reason}</p>
              </div>
              <Button onClick={() => setViewingRecord(null)} data-api-unique-id='damagedinventorylistview-skeleton-with-logic-r28664e8e00ed4aa3-s1279321308' data-api-unique-page-name='src/backend/components/DamagedInventoryListView_skeleton_with_logic'>Close</Button>
            </div>}
        </DialogContent>
      </Dialog>
    </div>;
}