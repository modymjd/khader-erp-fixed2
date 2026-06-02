'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { AuditLogs } from '@/backend/route-params';
import type { AuditActionType, AuditLogItem, AuditLogDetail, UserOption } from '@/backend/actions/AuditLogs';
import { getAuditLogList, getAuditLogDetail, getAuditLogFilterOptions } from '@/backend/actions/AuditLogs';

// ===== UI Components (shadcn simulations) =====
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Card, CardContent } from "@/components/ui/card";

// ===== 枚举映射 =====
const ACTION_TYPE_LABELS: Record<AuditActionType, string> = {
  CREATE: 'Create',
  UPDATE: 'Update',
  DELETE: 'Delete',
  APPROVE: 'Approve',
  REJECT: 'Reject',
  LOGIN: 'Login',
  LOGOUT: 'Logout',
  PASSWORD_RESET: 'Password Reset',
  SECURITY_EVENT: 'Security Event',
  RESTORE: 'Restore',
  BACKUP: 'Backup'
};
interface FilterForm {
  keyword: string;
  userId: string;
  actionType: string;
  entityType: string;
  startDate: string;
  endDate: string;
}
export default function AuditLogsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = AuditLogs.getParams(searchParams);

  // ===== State =====
  const [filterForm, setFilterForm] = useState<FilterForm>({
    keyword: '',
    userId: params.userId || '',
    actionType: params.actionType || '',
    entityType: params.entityType || '',
    startDate: params.startDate || '',
    endDate: params.endDate || ''
  });
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<{
    users: UserOption[];
    entityTypes: string[];
  }>({
    users: [],
    entityTypes: []
  });
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);
  const [selectedLogDetail, setSelectedLogDetail] = useState<AuditLogDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // ===== Data Fetching =====
  const fetchOptions = useCallback(async () => {
    try {
      const data = await getAuditLogFilterOptions();
      setOptions({
        users: data.users,
        entityTypes: data.entity_types
      });
    } catch (error) {
      console.error(error);
    }
  }, []);
  const fetchLogs = useCallback(async (filters: FilterForm, page: number) => {
    setLoading(true);
    try {
      const payload = {
        keyword: filters.keyword || undefined,
        userId: filters.userId || undefined,
        actionType: filters.actionType as AuditActionType || undefined,
        entityType: filters.entityType || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
        page,
        page_size: pageSize
      };
      const data = await getAuditLogList(payload);
      setLogs(data.list);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [pageSize]);

  // ===== Effects =====
  useEffect(() => {
    fetchOptions();
  }, [fetchOptions]);
  useEffect(() => {
    const initialFilters = {
      keyword: '',
      userId: params.userId || '',
      actionType: params.actionType || '',
      entityType: params.entityType || '',
      startDate: params.startDate || '',
      endDate: params.endDate || ''
    };
    setFilterForm(initialFilters);
    setCurrentPage(1);
    fetchLogs(initialFilters, 1);
  }, [params, fetchLogs]);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterForm,>(field: K, value: FilterForm[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyFilters = () => {
    setCurrentPage(1);
    fetchLogs(filterForm, 1);
  };
  const handleClearFilters = () => {
    setFilterForm({
      keyword: '',
      userId: '',
      actionType: '',
      entityType: '',
      startDate: '',
      endDate: ''
    });
    AuditLogs.navigateTo(router);
  };
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchLogs(filterForm, newPage);
  };
  const handleViewDetail = async (logId: string) => {
    setSelectedLogId(logId);
    setDetailLoading(true);
    try {
      const detail = await getAuditLogDetail({
        log_id: logId
      });
      setSelectedLogDetail(detail);
    } catch (error) {
      console.error(error);
      setSelectedLogId(null);
    } finally {
      setDetailLoading(false);
    }
  };
  const handleCloseDetail = () => {
    setSelectedLogId(null);
    setSelectedLogDetail(null);
  };

  // Quick Navigation Handlers
  const handleUserClick = (userId: string) => {
    AuditLogs.navigateToWithUserId(router, {
      userId
    });
  };
  const handleActionClick = (actionType: string) => {
    AuditLogs.navigateToWithActionType(router, {
      actionType
    });
  };
  const handleEntityClick = (entityType: string) => {
    AuditLogs.navigateToWithEntityType(router, {
      entityType
    });
  };
  const handleDateQuickLink = (dateIsoStr: string) => {
    const dateStr = dateIsoStr.split('T')[0];
    AuditLogs.navigateToWithDateRange(router, {
      startDate: dateStr,
      endDate: dateStr
    });
  };

  // ===== Derived State =====
  const activeFiltersCount = [filterForm.keyword, filterForm.userId, filterForm.actionType, filterForm.entityType, filterForm.startDate, filterForm.endDate].filter(Boolean).length;
  const totalPages = Math.ceil(total / pageSize) || 1;

  // ===== Render =====
  return <div data-api-unique-id='auditlogsview-skeleton-with-logic-r994515d00cf9cb78-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
      {/* Top Control Panel */}
      <Card data-api-unique-id='auditlogsview-skeleton-with-logic-r1e204abca69bc7c3-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
        <CardContent data-api-unique-id='auditlogsview-skeleton-with-logic-rea6763e6b391982a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
          <div data-api-unique-id='auditlogsview-skeleton-with-logic-rb10ecaa0eb0d5b33-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
            <div data-api-unique-id='auditlogsview-skeleton-with-logic-r476402ee8c33b3c2-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              <Input placeholder="Search IP, Browser, Entity ID..." value={filterForm.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} data-api-unique-id='auditlogsview-skeleton-with-logic-rce606768fdef98ca-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
              <Input type="date" value={filterForm.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} data-api-unique-id='auditlogsview-skeleton-with-logic-rc1c440b60bf64c4a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
              <Input type="date" value={filterForm.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} data-api-unique-id='auditlogsview-skeleton-with-logic-r755b16515cb566d4-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
              
              <Select value={filterForm.userId} onValueChange={v => handleFilterChange('userId', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-skeleton-with-logic-rf61242cc9e8171e6-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='auditlogsview-skeleton-with-logic-r4b30a2ff3ee1db78-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectValue placeholder="All Users" data-api-unique-id='auditlogsview-skeleton-with-logic-r9fb3a8ab47aa14bb-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='auditlogsview-skeleton-with-logic-rc4636724b979f28a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='auditlogsview-skeleton-with-logic-radef089164bf5ed0-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>All Users</SelectItem>
                  {options.users.map((u, index) => <SelectItem key={u.user_id} value={u.user_id} data-api-unique-id='auditlogsview-skeleton-with-logic-r092777792eaf2567-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`options.users-${index}-user_name`} data-api-map-var-name='u'>
                      {u.user_name} ({u.account})
                    </SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={filterForm.actionType} onValueChange={v => handleFilterChange('actionType', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-skeleton-with-logic-rab8604a034bdba6b-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='auditlogsview-skeleton-with-logic-rb29a589bb075048d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectValue placeholder="All Actions" data-api-unique-id='auditlogsview-skeleton-with-logic-rede66dd770a4869f-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='auditlogsview-skeleton-with-logic-r215c517dad46ff3c-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='auditlogsview-skeleton-with-logic-r9123eec6049b1fce-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>All Actions</SelectItem>
                  {Object.entries(ACTION_TYPE_LABELS).map(([val, label], index) => <SelectItem key={val} value={val} data-api-unique-id='auditlogsview-skeleton-with-logic-r9fee6472d664de67-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={filterForm.entityType} onValueChange={v => handleFilterChange('entityType', v === 'ALL' ? '' : v)} data-api-unique-id='auditlogsview-skeleton-with-logic-r5b068046af373ba0-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='auditlogsview-skeleton-with-logic-r7cfc36aa0043ba25-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectValue placeholder="All Modules" data-api-unique-id='auditlogsview-skeleton-with-logic-r1b3b04497b05d30a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='auditlogsview-skeleton-with-logic-r1c8efb92c10e13d7-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='auditlogsview-skeleton-with-logic-r7de661269fbe168f-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>All Modules</SelectItem>
                  {options.entityTypes.map((e, index) => <SelectItem key={e} value={e} data-api-unique-id='auditlogsview-skeleton-with-logic-rb79f052a4023249f-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`options.entityTypes-${index}-$item`} data-api-map-var-name='e'>{e}</SelectItem>)}
                </SelectContent>
              </Select>

              <Button onClick={handleClearFilters} disabled={activeFiltersCount === 0} variant="outline" data-api-unique-id='auditlogsview-skeleton-with-logic-r4c4511c581e388b2-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                Clear
              </Button>
              <Button onClick={handleApplyFilters} data-api-unique-id='auditlogsview-skeleton-with-logic-rf146e7b5e5bf2059-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                Apply Search
              </Button>
            </div>

            {/* Active Filters Indicator */}
            {activeFiltersCount > 0 && <div data-api-unique-id='auditlogsview-skeleton-with-logic-r31f86a0442af3a2a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                {filterForm.userId && <Badge variant="secondary" data-api-unique-id='auditlogsview-skeleton-with-logic-r9578578dd8be1cc4-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>User ID Filtered</Badge>}
                {filterForm.actionType && <Badge variant="secondary" data-api-unique-id='auditlogsview-skeleton-with-logic-r0d27eefd3c19a1ab-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Action: {ACTION_TYPE_LABELS[filterForm.actionType as AuditActionType]}</Badge>}
                {filterForm.entityType && <Badge variant="secondary" data-api-unique-id='auditlogsview-skeleton-with-logic-r2ddaa284075ae7fa-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Module: {filterForm.entityType}</Badge>}
                {(filterForm.startDate || filterForm.endDate) && <Badge variant="secondary" data-api-unique-id='auditlogsview-skeleton-with-logic-r82c9b9a265d02985-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Date Range Applied</Badge>}
              </div>}
          </div>
        </CardContent>
      </Card>

      {/* Main Data Grid */}
      <Card data-api-unique-id='auditlogsview-skeleton-with-logic-r1cb79c3d30bd2fa0-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
        <CardContent data-api-unique-id='auditlogsview-skeleton-with-logic-r1c3e7408a911d228-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
          <Table data-api-unique-id='auditlogsview-skeleton-with-logic-r48b21a76e3b4b5de-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='auditlogsview-skeleton-with-logic-r243e1513f0b5ec52-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              <TableRow data-api-unique-id='auditlogsview-skeleton-with-logic-r80e2228e3e1e6087-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-rdcf44cc86dda0479-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Timestamp</TableHead>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-ra23841208eae90d3-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Actor</TableHead>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-red6e93a34df7b612-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Action</TableHead>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-r242eec4ad4faa7ca-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Target Entity</TableHead>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-re33b242156445483-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Network / Client</TableHead>
                <TableHead data-api-unique-id='auditlogsview-skeleton-with-logic-r4bb0b5c43ef31e45-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Operations</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='auditlogsview-skeleton-with-logic-rea103cd504073041-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              {loading ? <TableRow data-api-unique-id='auditlogsview-skeleton-with-logic-rb7388a36a3bbb736-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <TableCell colSpan={6} data-api-unique-id='auditlogsview-skeleton-with-logic-r92071060565594b2-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Loading logs...</TableCell>
                </TableRow> : logs.length === 0 ? <TableRow data-api-unique-id='auditlogsview-skeleton-with-logic-rb0a63e0afb076587-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <TableCell colSpan={6} data-api-unique-id='auditlogsview-skeleton-with-logic-r3ff52b62a32a52ba-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>No audit logs found.</TableCell>
                </TableRow> : logs.map((log, index) => <TableRow key={log.log_id} data-api-unique-id='auditlogsview-skeleton-with-logic-r2065ddba7c92dd27-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-rd7e50b9e541e0823-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="link" onClick={() => handleDateQuickLink(log.created_at)} data-api-unique-id='auditlogsview-skeleton-with-logic-r75335656adf43c09-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                        {new Date(log.created_at).toLocaleString()}
                      </Button>
                    </TableCell>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-ra328ab2657a60ea1-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      {log.actor ? <Button variant="link" onClick={() => handleUserClick(log.actor!.user_id)} data-api-unique-id='auditlogsview-skeleton-with-logic-r5bb0e068e3dc7e43-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`logs-${index}-actor.user_name`} data-api-map-var-name='log'>
                          {log.actor.user_name} ({log.actor.user_role})
                        </Button> : 'System / Anonymous'}
                    </TableCell>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-r827f3541109782e6-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="link" onClick={() => handleActionClick(log.action_type)} data-api-unique-id='auditlogsview-skeleton-with-logic-r82daedc320b9c946-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge data-api-unique-id='auditlogsview-skeleton-with-logic-r7c0cdbd8b780d1cf-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>{ACTION_TYPE_LABELS[log.action_type]}</Badge>
                      </Button>
                    </TableCell>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-rd34dc04f2fd55371-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="link" onClick={() => handleEntityClick(log.entity_type)} data-api-unique-id='auditlogsview-skeleton-with-logic-rc2ae853d717a629a-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`logs-${index}-entity_type`} data-api-map-var-name='log'>
                        {log.entity_type}
                      </Button>
                      {log.entity_id && ` / ${log.entity_id}`}
                    </TableCell>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-r4b11135bc2219464-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='auditlogsview-skeleton-with-logic-r8bcacbe946bb3b5d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>{log.ip_address || 'Unknown IP'}</div>
                      <div data-api-unique-id='auditlogsview-skeleton-with-logic-r3cac9cd848f2e4ee-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>{log.browser || 'Unknown Browser'}</div>
                    </TableCell>
                    <TableCell data-api-unique-id='auditlogsview-skeleton-with-logic-r5ce228c065795e0d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="outline" size="sm" onClick={() => handleViewDetail(log.log_id)} data-api-unique-id='auditlogsview-skeleton-with-logic-r3312d7318074188c-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic' data-api-in-loop='1'>
                        Inspect Details
                      </Button>
                    </TableCell>
                  </TableRow>)}
            </TableBody>
          </Table>

          {/* Pagination */}
          {total > 0 && <div data-api-unique-id='auditlogsview-skeleton-with-logic-r9b1f98e7486f546d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              <Button variant="outline" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1 || loading} data-api-unique-id='auditlogsview-skeleton-with-logic-r89a4e01a039a14f8-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                Previous
              </Button>
              <span data-api-unique-id='auditlogsview-skeleton-with-logic-r42cf517f7c37eb50-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Page {currentPage} of {totalPages} (Total: {total})</span>
              <Button variant="outline" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages || loading} data-api-unique-id='auditlogsview-skeleton-with-logic-r51aa719054b29988-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                Next
              </Button>
            </div>}
        </CardContent>
      </Card>

      {/* Inspection Drawer */}
      <Sheet open={!!selectedLogId} onOpenChange={open => !open && handleCloseDetail()} data-api-unique-id='auditlogsview-skeleton-with-logic-r6f9018f52cef7863-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='auditlogsview-skeleton-with-logic-r4db1199df6f1d0cb-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='auditlogsview-skeleton-with-logic-rb8827370dbb56c23-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='auditlogsview-skeleton-with-logic-r20b89cf43908588b-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              {selectedLogDetail ? `${ACTION_TYPE_LABELS[selectedLogDetail.action_type]} - ${selectedLogDetail.entity_type}` : 'Log Details'}
            </SheetTitle>
            <SheetDescription data-api-unique-id='auditlogsview-skeleton-with-logic-re02a9761b70fc971-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              {selectedLogDetail && new Date(selectedLogDetail.created_at).toLocaleString()}
            </SheetDescription>
          </SheetHeader>

          {detailLoading ? <div data-api-unique-id='auditlogsview-skeleton-with-logic-rac85a067afb5a63d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Loading details...</div> : selectedLogDetail ? <div data-api-unique-id='auditlogsview-skeleton-with-logic-rb96513665f6dcba4-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
              {/* Context Summary Panel */}
              <Card data-api-unique-id='auditlogsview-skeleton-with-logic-r6d562adb6daeb8e6-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                <CardContent data-api-unique-id='auditlogsview-skeleton-with-logic-r784ca14f18b3febe-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <div data-api-unique-id='auditlogsview-skeleton-with-logic-rd1cc74185d1ee491-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                    <div data-api-unique-id='auditlogsview-skeleton-with-logic-r5b57c29cd10f2154-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'><strong data-api-unique-id='auditlogsview-skeleton-with-logic-re80c56cc0ccbc666-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>User:</strong> {selectedLogDetail.actor?.user_name || 'System'} ({selectedLogDetail.actor?.user_id || 'N/A'})</div>
                    <div data-api-unique-id='auditlogsview-skeleton-with-logic-rd55d27fd7ce6f262-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'><strong data-api-unique-id='auditlogsview-skeleton-with-logic-r69156d97b1c5ee4b-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>IP Address:</strong> {selectedLogDetail.ip_address || 'N/A'}</div>
                    <div data-api-unique-id='auditlogsview-skeleton-with-logic-r9df3ece16440dc37-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'><strong data-api-unique-id='auditlogsview-skeleton-with-logic-r9135b7e41b3bbf44-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Browser:</strong> {selectedLogDetail.browser || 'N/A'}</div>
                    <div data-api-unique-id='auditlogsview-skeleton-with-logic-rbaac0607291eee25-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'><strong data-api-unique-id='auditlogsview-skeleton-with-logic-r362885d7c36a7404-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Event ID:</strong> {selectedLogDetail.log_id}</div>
                    <div data-api-unique-id='auditlogsview-skeleton-with-logic-rd1e7c4f6ec61c199-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'><strong data-api-unique-id='auditlogsview-skeleton-with-logic-r298ef512fe66f930-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Entity ID:</strong> {selectedLogDetail.entity_id || 'N/A'}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Data Delta / Diff Section */}
              {selectedLogDetail.action_type === 'UPDATE' ? <div data-api-unique-id='auditlogsview-skeleton-with-logic-rced1370b63f02af0-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <div data-api-unique-id='auditlogsview-skeleton-with-logic-rc71a34b727d84f8d-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                    <h4 data-api-unique-id='auditlogsview-skeleton-with-logic-rc14be773ed323bd5-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Old Value</h4>
                    <pre data-api-unique-id='auditlogsview-skeleton-with-logic-r2789e89834716b44-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                      {JSON.stringify(selectedLogDetail.old_value, null, 2)}
                    </pre>
                  </div>
                  <div data-api-unique-id='auditlogsview-skeleton-with-logic-r5518ebe2d4b7cd72-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                    <h4 data-api-unique-id='auditlogsview-skeleton-with-logic-r4e88c93ab1f4cafd-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>New Value</h4>
                    <pre data-api-unique-id='auditlogsview-skeleton-with-logic-r06d32c735cccfa2e-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                      {JSON.stringify(selectedLogDetail.new_value, null, 2)}
                    </pre>
                  </div>
                </div> : (/* Single State Section */
          <div data-api-unique-id='auditlogsview-skeleton-with-logic-rec2c5d2cf04044a2-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                  <h4 data-api-unique-id='auditlogsview-skeleton-with-logic-r5e43f5e41db2d2c0-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>Payload Details</h4>
                  <pre data-api-unique-id='auditlogsview-skeleton-with-logic-rfaebbff8473fbb69-s1438929883' data-api-unique-page-name='src/backend/components/AuditLogsView_skeleton_with_logic'>
                    {JSON.stringify(selectedLogDetail.new_value || selectedLogDetail.old_value, null, 2)}
                  </pre>
                </div>)}
            </div> : null}
        </SheetContent>
      </Sheet>
    </div>;
}