'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { AccessRequests, UserManagement } from '@/backend/route-params';
import type { AccessRequestType, AccessRequestStatus, SystemRole, EmployeeMatchStatus, AccessRequestItem, AccessRequestKPIs, AccessRequestDetail } from '@/backend/actions/AccessRequests';
import { getAccessRequestKPIs, getAccessRequests, getAccessRequestDetail, approveRequest, rejectRequest } from '@/backend/actions/AccessRequests';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

// ===== 枚举映射 =====
const REQUEST_TYPE_LABELS: Record<AccessRequestType, string> = {
  FRONTEND_REGISTER: 'Frontend Register',
  BACKEND_REGISTER: 'Backend Register',
  PASSWORD_RESET: 'Password Reset'
};
const STATUS_LABELS: Record<AccessRequestStatus, string> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
};
const ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Admin',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
const MATCH_STATUS_LABELS: Record<EmployeeMatchStatus, string> = {
  MATCH_FOUND: 'Match Found',
  NO_MATCH: 'No Match',
  NOT_APPLICABLE: 'Not Applicable'
};

// ===== 接口定义 =====
interface ApproveFormFields {
  temporary_password?: string;
  force_password_change?: boolean;
}
interface RejectFormFields {
  decision_reason: string;
}
export default function AccessRequestsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParams = useMemo(() => AccessRequests.getParams(searchParams), [searchParams]);

  // ===== State - Data =====
  const [kpis, setKpis] = useState<AccessRequestKPIs | null>(null);
  const [list, setList] = useState<AccessRequestItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<AccessRequestDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // ===== State - Filters & Pagination =====
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<AccessRequestStatus | 'ALL'>(initialParams.status as AccessRequestStatus || 'ALL');
  const [typeFilter, setTypeFilter] = useState<AccessRequestType | 'ALL'>(initialParams.requestType as AccessRequestType || 'ALL');
  const [roleFilter, setRoleFilter] = useState<SystemRole | 'ALL'>('ALL');

  // ===== State - IME Search Input =====
  const isComposingRef = useRef(false);
  const [searchInput, setSearchInput] = useState('');

  // ===== State - Dialogs =====
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [approveForm, setApproveForm] = useState<ApproveFormFields>({
    temporary_password: '',
    force_password_change: true
  });
  const [rejectForm, setRejectForm] = useState<RejectFormFields>({
    decision_reason: ''
  });

  // ===== Handlers =====
  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    if (!isComposingRef.current) {
      setKeyword(val);
      setPage(1);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = () => {
    isComposingRef.current = false;
    setKeyword(searchInput);
    setPage(1);
  };
  const handleApproveFormChange = <K extends keyof ApproveFormFields,>(field: K, value: ApproveFormFields[K]) => {
    setApproveForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleRejectFormChange = <K extends keyof RejectFormFields,>(field: K, value: RejectFormFields[K]) => {
    setRejectForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const openApproveDialog = () => {
    setApproveForm({
      temporary_password: '',
      force_password_change: true
    });
    setApproveDialogOpen(true);
  };
  const openRejectDialog = () => {
    setRejectForm({
      decision_reason: ''
    });
    setRejectDialogOpen(true);
  };

  // ===== Fetch Logic =====
  const fetchKpis = useCallback(async () => {
    try {
      const data = await getAccessRequestKPIs();
      setKpis(data.kpis);
    } catch (e: any) {
      toast.error(e.message);
    }
  }, []);
  const fetchList = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await getAccessRequests({
        keyword: keyword || undefined,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        request_type: typeFilter === 'ALL' ? undefined : typeFilter,
        requested_role: roleFilter === 'ALL' ? undefined : roleFilter,
        page,
        page_size: pageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoadingList(false);
    }
  }, [keyword, statusFilter, typeFilter, roleFilter, page]);
  const fetchDetail = useCallback(async (id: string) => {
    setLoadingDetail(true);
    setDetail(null);
    try {
      const data = await getAccessRequestDetail({
        request_id: id
      });
      setDetail(data.detail);
    } catch (e: any) {
      toast.error(e.message);
      setSelectedId(null);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  // ===== Effects =====
  useEffect(() => {
    fetchKpis();
  }, [fetchKpis]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);
  useEffect(() => {
    if (selectedId) {
      fetchDetail(selectedId);
    }
  }, [selectedId, fetchDetail]);

  // ===== Submit Actions =====
  const executeApprove = async () => {
    if (!detail) return;
    setSubmitting(true);
    try {
      await approveRequest({
        request_id: detail.request_id,
        temporary_password: detail.request_type === 'PASSWORD_RESET' ? approveForm.temporary_password : undefined,
        force_password_change: detail.request_type === 'PASSWORD_RESET' ? approveForm.force_password_change : undefined
      });
      toast.success('Request approved successfully');
      setApproveDialogOpen(false);
      fetchList();
      fetchKpis();
      fetchDetail(detail.request_id);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };
  const executeReject = async () => {
    if (!detail) return;
    if (!rejectForm.decision_reason.trim()) {
      toast.error('Decision reason is required');
      return;
    }
    setSubmitting(true);
    try {
      await rejectRequest({
        request_id: detail.request_id,
        decision_reason: rejectForm.decision_reason
      });
      toast.success('Request rejected successfully');
      setRejectDialogOpen(false);
      fetchList();
      fetchKpis();
      fetchDetail(detail.request_id);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  // ===== Render =====
  return <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r921e96cb0f6f025b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
      {/* Header Section (KPIs) */}
      <header data-api-unique-id='accessrequestsview-skeleton-with-logic-rbb270ddafb15df6b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
        <div data-api-unique-id='accessrequestsview-skeleton-with-logic-raa411a7bceffb4f5-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          <h2 data-api-unique-id='accessrequestsview-skeleton-with-logic-rbe85895e0dded8b7-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Access Requests Control Center</h2>
          <Button variant="outline" size="sm" onClick={() => AccessRequests.navigateTo(router)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r8c7402fc89249af2-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            Reset View
          </Button>
        </div>
        
        <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r2ef9611fc1c720e8-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          {kpis ? <>
              <Card onClick={() => AccessRequests.navigateToWithStatus(router, {
            status: 'PENDING'
          })} data-api-unique-id='accessrequestsview-skeleton-with-logic-r150511b6cb2353bb-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-rfa13b1fdabe74e5a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><CardTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-ra372517370534167-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Total Pending</CardTitle></CardHeader>
                <CardContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r9a69db0d8e84aa75-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{kpis.total_pending}</CardContent>
              </Card>
              <Card onClick={() => AccessRequests.navigateToWithRequestType(router, {
            requestType: 'FRONTEND_REGISTER'
          })} data-api-unique-id='accessrequestsview-skeleton-with-logic-rdd56655e562a29ee-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-r24f1d741a65b51b9-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><CardTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-r35cfe168590dc910-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Pending Registrations</CardTitle></CardHeader>
                <CardContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r33e87cb33bc7550a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{kpis.pending_registrations}</CardContent>
              </Card>
              <Card onClick={() => AccessRequests.navigateToWithRequestType(router, {
            requestType: 'PASSWORD_RESET'
          })} data-api-unique-id='accessrequestsview-skeleton-with-logic-r3ab62c2cbbb71d6e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-rd0e50ab0de1a7e0e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><CardTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-rd63be6a15f6529a4-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Pending Password Resets</CardTitle></CardHeader>
                <CardContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r280bd7f0b9782b13-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{kpis.pending_password_resets}</CardContent>
              </Card>
              <Card data-api-unique-id='accessrequestsview-skeleton-with-logic-r59a4497ade9950d3-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-r9855bc99ecf46ae1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><CardTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-r5d8b1cc956a9ffee-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Processed Today</CardTitle></CardHeader>
                <CardContent data-api-unique-id='accessrequestsview-skeleton-with-logic-rdf376fb3f2ac3cb6-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{kpis.processed_today}</CardContent>
              </Card>
            </> : Array(4).fill(0).map((_, index) => <Skeleton key={index} data-api-unique-id='accessrequestsview-skeleton-with-logic-re53378173ab41712-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1' />)}
        </div>
      </header>

      {/* Workspace Section (Split-Pane Layout) */}
      <main data-api-unique-id='accessrequestsview-skeleton-with-logic-rfc8135c7b0a0b51a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
        
        {/* Left Pane: Requests Queue */}
        <section data-api-unique-id='accessrequestsview-skeleton-with-logic-r2da5dfd0fb54719a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r203044b9af6bb4ea-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <Input placeholder="Search Account, Email, Code..." value={searchInput} onChange={e => handleSearchChange(e.target.value)} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='accessrequestsview-skeleton-with-logic-r6439a0b632240aa0-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />

            <Tabs value={statusFilter} onValueChange={v => {
            setStatusFilter(v as any);
            setPage(1);
          }} data-api-unique-id='accessrequestsview-skeleton-with-logic-ref08a9bdb1b95c93-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <TabsList data-api-unique-id='accessrequestsview-skeleton-with-logic-r78ba1a7279a004da-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <TabsTrigger value="ALL" data-api-unique-id='accessrequestsview-skeleton-with-logic-rbd0040db2d5bea64-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>All Status</TabsTrigger>
                <TabsTrigger value="PENDING" data-api-unique-id='accessrequestsview-skeleton-with-logic-r288f2acc2d16d412-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Pending</TabsTrigger>
                <TabsTrigger value="APPROVED" data-api-unique-id='accessrequestsview-skeleton-with-logic-r23ca8d12ff2d538b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Approved</TabsTrigger>
                <TabsTrigger value="REJECTED" data-api-unique-id='accessrequestsview-skeleton-with-logic-r7cb85d5abdfd2d12-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Rejected</TabsTrigger>
              </TabsList>
            </Tabs>

            <Select value={typeFilter} onValueChange={v => {
            setTypeFilter(v as any);
            setPage(1);
          }} data-api-unique-id='accessrequestsview-skeleton-with-logic-rca2c8c41da0c92c6-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='accessrequestsview-skeleton-with-logic-raa93f05a7dc67158-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><SelectValue placeholder="Request Type" data-api-unique-id='accessrequestsview-skeleton-with-logic-r93e86e0aa6fb3dfc-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' /></SelectTrigger>
              <SelectContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r6fb89f65eddd8844-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='accessrequestsview-skeleton-with-logic-rca597254075ba0a0-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>All Types</SelectItem>
                {Object.entries(REQUEST_TYPE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='accessrequestsview-skeleton-with-logic-r280dc7dd5655106c-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={roleFilter} onValueChange={v => {
            setRoleFilter(v as any);
            setPage(1);
          }} data-api-unique-id='accessrequestsview-skeleton-with-logic-r81268d105bd021ae-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='accessrequestsview-skeleton-with-logic-rc73798eb48c58631-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'><SelectValue placeholder="Requested Role" data-api-unique-id='accessrequestsview-skeleton-with-logic-re1ebd20e134198ac-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' /></SelectTrigger>
              <SelectContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r7f914d452446f7ba-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='accessrequestsview-skeleton-with-logic-r3ec48bfa181d8d1b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>All Roles</SelectItem>
                {Object.entries(ROLE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='accessrequestsview-skeleton-with-logic-r1e7d0fe630802f7a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{v}</SelectItem>)}
              </SelectContent>
            </Select>

            <Button variant="secondary" onClick={() => fetchList()} data-api-unique-id='accessrequestsview-skeleton-with-logic-rfc365802435c5394-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Refresh</Button>
          </div>

          <Table data-api-unique-id='accessrequestsview-skeleton-with-logic-r28439a1dfa1ffc2b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-r43ce1df35e0b4adb-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <TableRow data-api-unique-id='accessrequestsview-skeleton-with-logic-rf9aab48a559301d4-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <TableHead data-api-unique-id='accessrequestsview-skeleton-with-logic-rf647a4397e35afec-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Date</TableHead>
                <TableHead data-api-unique-id='accessrequestsview-skeleton-with-logic-r87e3cd6e012ab816-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Type</TableHead>
                <TableHead data-api-unique-id='accessrequestsview-skeleton-with-logic-r3acbf0065008bd73-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Account</TableHead>
                <TableHead data-api-unique-id='accessrequestsview-skeleton-with-logic-rce596065bded7abb-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Role</TableHead>
                <TableHead data-api-unique-id='accessrequestsview-skeleton-with-logic-r26b8b5db4c3ad939-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='accessrequestsview-skeleton-with-logic-r1cde9ba21eb76d95-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              {loadingList ? <TableRow data-api-unique-id='accessrequestsview-skeleton-with-logic-r041923ecfe367279-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-r079c2cc3ce722fe8-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Loading...</TableCell>
                </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='accessrequestsview-skeleton-with-logic-rfdf8923573614d4b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-r0dd84e645fb53a8e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>No records found.</TableCell>
                </TableRow> : list.map((item, index) => <TableRow key={item.request_id} onClick={() => setSelectedId(item.request_id)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r3a7b617aba2105d9-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>
                    <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-rcc53d3aefe89267d-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.submitted_at).toLocaleString()}</TableCell>
                    <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-r7f77625794295701-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'><Badge data-api-unique-id='accessrequestsview-skeleton-with-logic-r77994d268df5bffe-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{REQUEST_TYPE_LABELS[item.request_type]}</Badge></TableCell>
                    <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-rbc4b29a62ebd684f-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-account`} data-api-map-var-name='item'>{item.account} <br data-api-unique-id='accessrequestsview-skeleton-with-logic-r3eae0b7c14e806a5-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1' /> {item.email}</TableCell>
                    <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-r553d851197155825-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'><Badge variant="outline" data-api-unique-id='accessrequestsview-skeleton-with-logic-rd55861262201d5b7-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{ROLE_LABELS[item.requested_role]}</Badge></TableCell>
                    <TableCell data-api-unique-id='accessrequestsview-skeleton-with-logic-rccc81ce98a33606d-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'><Badge data-api-unique-id='accessrequestsview-skeleton-with-logic-r5236b0832b5fd023-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[item.status]}</Badge></TableCell>
                  </TableRow>)}
            </TableBody>
          </Table>

          <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r62138783eafe9348-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r7828213ce9afa737-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='accessrequestsview-skeleton-with-logic-rb2ad5295a265b0ff-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Page {page}</span>
            <Button disabled={page * pageSize >= total} onClick={() => setPage(p => p + 1)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r23fe3aedcc4301d5-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </section>

        {/* Right Pane: Request Detail */}
        <aside data-api-unique-id='accessrequestsview-skeleton-with-logic-r221a5689df72a318-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          {!selectedId ? <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rdb68122b81b473b7-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Select a request to view details</div> : loadingDetail ? <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r3374ca4b5e0604c8-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Loading details...</div> : detail ? <Card data-api-unique-id='accessrequestsview-skeleton-with-logic-r3cc5945db6497e55-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-r51df1e06305ddfce-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-r5e01fbc54e970e09-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Request #{detail.request_id}</CardTitle>
                <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rc712377c082bd3ae-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <Badge data-api-unique-id='accessrequestsview-skeleton-with-logic-r7968006359df1ded-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{STATUS_LABELS[detail.status]}</Badge>
                  <span data-api-unique-id='accessrequestsview-skeleton-with-logic-r165ea99eaa24a262-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{new Date(detail.submitted_at).toLocaleString()}</span>
                </div>
              </CardHeader>

              <CardContent data-api-unique-id='accessrequestsview-skeleton-with-logic-rd9188cefbb2771b4-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rbbb42921751d3ad3-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <h3 data-api-unique-id='accessrequestsview-skeleton-with-logic-r9ab386e079a88edb-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Applicant Identity</h3>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r6d2d8b36d3dd29f1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-rf1da342b3569d0d1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Account Name</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-ra7c3b79a3d1e968b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{detail.account}</div>
                  </div>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r06ce370b2779a6e1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r854aaa9dc9549ebb-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Email</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r9dd9820656e6450c-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{detail.email}</div>
                  </div>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r6531948ef099fe26-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r533087e0efd75859-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Employee Code / Staff ID</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r91e3a8ffa8581052-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{detail.employee_code || detail.staff_identifier || 'N/A'}</div>
                  </div>
                </div>

                <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rbf5f0137e3fc2a70-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <h3 data-api-unique-id='accessrequestsview-skeleton-with-logic-r800d67b272c529ef-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>System Verification</h3>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rfae67f473dfce095-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r4da11a9956452055-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Match Status</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r408443ab6f2d7ff1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{MATCH_STATUS_LABELS[detail.employee_match_status]}</div>
                  </div>
                </div>

                <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r44d4d84bf2acd343-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                  <h3 data-api-unique-id='accessrequestsview-skeleton-with-logic-r63d5ff1588267cff-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Request Context</h3>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-re4c5ee456843609c-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r4c962796b06142c7-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Target Request Type</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r9323ede6f5d4f15e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{REQUEST_TYPE_LABELS[detail.request_type]}</div>
                  </div>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r73f161ce913288c3-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r7a2b248a8b184ecf-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Requested Role</Label>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-re3f8b92f40303776-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{ROLE_LABELS[detail.requested_role]}</div>
                  </div>
                  <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rf893bd7090c82500-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-rb0a2e83296079cba-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Reason Statement</Label>
                    <Textarea readOnly value={detail.reason || 'No reason provided.'} data-api-unique-id='accessrequestsview-skeleton-with-logic-r727a012dd3f73fc5-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />
                  </div>
                </div>

                {detail.status !== 'PENDING' && <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r9a33d1072a22f6b6-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <h3 data-api-unique-id='accessrequestsview-skeleton-with-logic-r7955c78516acebe9-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Audit Trail</h3>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rc0af9bdde5456849-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                      <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r85ee4dd9ef422c45-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Reviewed By</Label>
                      <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r2a1d2e2fd80423ab-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{detail.reviewed_by_name || 'System'}</div>
                    </div>
                    <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r88b9bd51c1d3e930-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                      <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-rf624c587c327a39d-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Reviewed At</Label>
                      <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r874e8c474ec1ada1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>{detail.reviewed_at ? new Date(detail.reviewed_at).toLocaleString() : 'N/A'}</div>
                    </div>
                    {detail.status === 'REJECTED' && <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r36abd4d72afb3647-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                        <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-rdf3a06c1a9660a33-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Decision Reason</Label>
                        <Textarea readOnly value={detail.decision_reason || ''} data-api-unique-id='accessrequestsview-skeleton-with-logic-ree61c4997d0fbc65-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />
                      </div>}
                  </div>}
              </CardContent>

              <CardFooter data-api-unique-id='accessrequestsview-skeleton-with-logic-r05fded48aa262e8b-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                {detail.status === 'PENDING' ? <>
                    <Button variant="destructive" onClick={openRejectDialog} data-api-unique-id='accessrequestsview-skeleton-with-logic-rbb86082d44d2e92d-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Reject Request</Button>
                    <Button variant="default" onClick={openApproveDialog} data-api-unique-id='accessrequestsview-skeleton-with-logic-r41b80588375a6652-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Approve Request</Button>
                  </> : <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r46253bcebdb3af79-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                    <span data-api-unique-id='accessrequestsview-skeleton-with-logic-ra1ff1c6a40afbed1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>This request has been finalized.</span>
                    {detail.status === 'APPROVED' && <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r5a189b8bef182256-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                        <Button variant="link" onClick={() => UserManagement.navigateTo(router)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r9836f9d3c82f9ff1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Manage Users</Button>
                        <Button variant="link" onClick={() => UserManagement.navigateToWithRole(router, {
                  role: detail.requested_role
                })} data-api-unique-id='accessrequestsview-skeleton-with-logic-ra97b73a5166bc522-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                          View Same Role
                        </Button>
                        <Button variant="link" onClick={() => UserManagement.navigateToWithStatus(router, {
                  status: 'ACTIVE'
                })} data-api-unique-id='accessrequestsview-skeleton-with-logic-r0b3ede42d126f166-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                          View Active Users
                        </Button>
                      </div>}
                  </div>}
              </CardFooter>
            </Card> : <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r31500c02fd4c75f4-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Failed to load detail</div>}
        </aside>
      </main>

      {/* Approve Dialog */}
      <Dialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen} data-api-unique-id='accessrequestsview-skeleton-with-logic-rcdafa9e93cbdae49-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r1f4d9237e01b6a28-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-r072c5a54a9e223ea-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-rfadb729195379a77-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Approve Request</DialogTitle>
          </DialogHeader>
          
          {detail?.request_type === 'PASSWORD_RESET' ? <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r2e8a1a1002aea43f-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r7bb267fe272d24ca-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r47906989621c2499-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Set Temporary Password</Label>
                <Input type="text" value={approveForm.temporary_password || ''} onChange={e => handleApproveFormChange('temporary_password', e.target.value)} data-api-unique-id='accessrequestsview-skeleton-with-logic-rb7dc102b5d30f22e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r01bc7ed7bfc0ed0e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
                <Checkbox checked={approveForm.force_password_change} onCheckedChange={checked => handleApproveFormChange('force_password_change', checked === true)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r0c9663d88ff6089a-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />
                <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-rc69689185c5b6063-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Force Password Change at Next Login</Label>
              </div>
            </div> : <div data-api-unique-id='accessrequestsview-skeleton-with-logic-r366ff7d123146694-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
              Are you sure you want to approve this registration request? 
              This will activate the user account.
            </div>}

          <DialogFooter data-api-unique-id='accessrequestsview-skeleton-with-logic-rae031d5e095445cc-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setApproveDialogOpen(false)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r2a5eff9cd1736b85-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Cancel</Button>
            <Button disabled={submitting} onClick={executeApprove} data-api-unique-id='accessrequestsview-skeleton-with-logic-r9d35bd114dae4f58-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Confirm Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen} data-api-unique-id='accessrequestsview-skeleton-with-logic-r702e4b0df6a34455-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='accessrequestsview-skeleton-with-logic-r8d4ce2b85bfdf996-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='accessrequestsview-skeleton-with-logic-re4ef1c2ffc70c97d-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='accessrequestsview-skeleton-with-logic-r73c851caa06a3915-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Reject Request</DialogTitle>
          </DialogHeader>
          
          <div data-api-unique-id='accessrequestsview-skeleton-with-logic-rbb2eb8cfd6c7db87-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <Label data-api-unique-id='accessrequestsview-skeleton-with-logic-r13a5da77b3bfb545-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Decision Reason (Required for Audit)</Label>
            <Textarea value={rejectForm.decision_reason} onChange={e => handleRejectFormChange('decision_reason', e.target.value)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r2252b52f91f81226-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic' />
          </div>

          <DialogFooter data-api-unique-id='accessrequestsview-skeleton-with-logic-r9a2787368e7936e1-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)} data-api-unique-id='accessrequestsview-skeleton-with-logic-r27372b78dae5b427-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Cancel</Button>
            <Button variant="destructive" disabled={submitting} onClick={executeReject} data-api-unique-id='accessrequestsview-skeleton-with-logic-r74d6868d7e58187e-s2155659724' data-api-unique-page-name='src/backend/components/AccessRequestsView_skeleton_with_logic'>Confirm Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}