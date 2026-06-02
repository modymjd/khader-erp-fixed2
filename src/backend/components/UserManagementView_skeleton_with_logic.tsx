'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { UserManagement, AccessRequests, AuditLogs } from '@/backend/route-params';
import type { ManagementUserRole, ManagementUserStatus, UserSummaryOutput, UserItem } from '@/backend/actions/UserManagement';
import { getUserManagementSummary, getUserList, changeUserRole, updateUserStatus, forceUserPasswordChange } from '@/backend/actions/UserManagement';
import { toast } from "sonner";
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, Card, CardHeader, CardTitle, CardContent, Avatar, AvatarFallback, AvatarImage } from '@/backend/components/ui'; // shadcn pseudo-imports, adjusting to standard paths usually assumed in these instructions

// ===== 枚举映射 =====
const ROLE_LABELS: Record<ManagementUserRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};
const STATUS_LABELS: Record<ManagementUserStatus, string> = {
  PENDING_APPROVAL: 'Pending Approval',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  LOCKED: 'Locked'
};
export default function UserManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => UserManagement.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [summary, setSummary] = useState<UserSummaryOutput | null>(null);
  const [summaryLoading, setSummaryLoading] = useState<boolean>(true);
  const [list, setList] = useState<UserItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [listLoading, setListLoading] = useState<boolean>(true);

  // Input states (Scenario B: pure local state, search triggered by button)
  const [inputValue, setInputValue] = useState<string>('');

  // Applied Filter states for data fetching
  const [appliedKeyword, setAppliedKeyword] = useState<string>('');
  const [appliedRole, setAppliedRole] = useState<ManagementUserRole | ''>(routeParams.role as ManagementUserRole || '');
  const [appliedStatus, setAppliedStatus] = useState<ManagementUserStatus | ''>(routeParams.status as ManagementUserStatus || '');
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  // Dialog states
  const [roleDialogUser, setRoleDialogUser] = useState<UserItem | null>(null);
  const [roleDialogValue, setRoleDialogValue] = useState<ManagementUserRole | ''>('');
  const [statusDialogUser, setStatusDialogUser] = useState<UserItem | null>(null);
  const [statusDialogTarget, setStatusDialogTarget] = useState<ManagementUserStatus | ''>('');
  const [pwdDialogUser, setPwdDialogUser] = useState<UserItem | null>(null);

  // ===== Effects & Data Fetching =====
  const loadSummary = useCallback(async () => {
    try {
      setSummaryLoading(true);
      const res = await getUserManagementSummary();
      setSummary(res.summary);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSummaryLoading(false);
    }
  }, []);
  const loadList = useCallback(async () => {
    try {
      setListLoading(true);
      const res = await getUserList({
        keyword: appliedKeyword || undefined,
        role: appliedRole || undefined,
        status: appliedStatus || undefined,
        page,
        page_size: pageSize
      });
      setList(res.list);
      setTotal(res.total);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setListLoading(false);
    }
  }, [appliedKeyword, appliedRole, appliedStatus, page, pageSize]);
  useEffect(() => {
    loadSummary();
  }, [loadSummary]);
  useEffect(() => {
    loadList();
  }, [loadList]);

  // ===== Handlers =====
  const handleSearchClick = () => {
    setAppliedKeyword(inputValue);
    setPage(1);
  };
  const handleClearFilters = () => {
    setInputValue('');
    setAppliedKeyword('');
    setAppliedRole('');
    setAppliedStatus('');
    setPage(1);
  };
  const handleRoleFilterChange = (val: string) => {
    setAppliedRole(val === 'ALL' ? '' : val as ManagementUserRole);
    setPage(1);
  };
  const handleStatusFilterChange = (val: string) => {
    setAppliedStatus(val === 'ALL' ? '' : val as ManagementUserStatus);
    setPage(1);
  };
  const submitRoleChange = async () => {
    if (!roleDialogUser || !roleDialogValue) return;
    try {
      await changeUserRole({
        user_id: roleDialogUser.user_id,
        new_role: roleDialogValue
      });
      toast.success('Role successfully updated');
      setRoleDialogUser(null);
      loadList();
      loadSummary();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };
  const submitStatusChange = async () => {
    if (!statusDialogUser || !statusDialogTarget) return;
    try {
      await updateUserStatus({
        user_id: statusDialogUser.user_id,
        new_status: statusDialogTarget
      });
      toast.success('Status successfully updated');
      setStatusDialogUser(null);
      loadList();
      loadSummary();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };
  const submitPasswordChange = async () => {
    if (!pwdDialogUser) return;
    try {
      await forceUserPasswordChange({
        user_id: pwdDialogUser.user_id
      });
      toast.success('Force password change applied');
      setPwdDialogUser(null);
      loadList();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const handlePageSizeChange = (val: string) => {
    setPageSize(Number(val));
    setPage(1);
  };

  // ===== Render Helpers =====
  const totalPages = Math.ceil(total / pageSize) || 1;

  // ===== Render =====
  return <div data-api-unique-id='usermanagementview-skeleton-with-logic-rc0344d861683b69e-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
      {/* Header Actions */}
      <header data-api-unique-id='usermanagementview-skeleton-with-logic-r5a3a8cd3c277cb0b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <Button variant="default" onClick={() => toast.info('Provision flow not yet implemented')} data-api-unique-id='usermanagementview-skeleton-with-logic-r0fdae96ee7221758-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          Provision New User
        </Button>
        <Button variant="outline" onClick={() => toast.info('Export functionality not yet implemented')} data-api-unique-id='usermanagementview-skeleton-with-logic-ra4679b1766e02505-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          Export Directory
        </Button>
      </header>

      {/* Top KPI Grid */}
      <section data-api-unique-id='usermanagementview-skeleton-with-logic-r9bd471a700590e2c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        {summaryLoading ? <div data-api-unique-id='usermanagementview-skeleton-with-logic-rab906d6de8871e9f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Loading summary metrics...</div> : !summary ? <div data-api-unique-id='usermanagementview-skeleton-with-logic-re5b672c5e6e2d7b1-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Failed to load summary data.</div> : <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)'
      }} data-api-unique-id='usermanagementview-skeleton-with-logic-rf1b46df5d080b5c0-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <Card data-api-unique-id='usermanagementview-skeleton-with-logic-r52f058f6a9245f2f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='usermanagementview-skeleton-with-logic-rfeb86373c5ce47c5-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='usermanagementview-skeleton-with-logic-rd4e1b2bae0d707cc-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Total Active Users</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='usermanagementview-skeleton-with-logic-rd6a1b1e722351367-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <div data-api-unique-id='usermanagementview-skeleton-with-logic-rd77ceb835ae3acad-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>{summary.total_active} Active</div>
                <div data-api-unique-id='usermanagementview-skeleton-with-logic-r1fedb49baf94b4ba-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>{summary.total_inactive} Inactive</div>
              </CardContent>
            </Card>

            <Card data-api-unique-id='usermanagementview-skeleton-with-logic-re1392458b66eceb3-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r0e6976198fefe4b4-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='usermanagementview-skeleton-with-logic-r18b8f755482a9127-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Pending Approvals</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='usermanagementview-skeleton-with-logic-rc562e864b3ef7e2e-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <div data-api-unique-id='usermanagementview-skeleton-with-logic-rcc0fbe637c9266de-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>{summary.pending_approvals} Requests</div>
                <Button variant="link" onClick={() => AccessRequests.navigateTo(router)} data-api-unique-id='usermanagementview-skeleton-with-logic-r2a46fabc3ea87de7-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  View Pending Approvals
                </Button>
              </CardContent>
            </Card>

            <Card data-api-unique-id='usermanagementview-skeleton-with-logic-r123d7aa925155caa-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r8c8b4f6a1e52f0d5-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='usermanagementview-skeleton-with-logic-r1b2c77764bfd42e4-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Role Distribution</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='usermanagementview-skeleton-with-logic-r77d5774d88d23274-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <ul data-api-unique-id='usermanagementview-skeleton-with-logic-rcc7b2c086d592237-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  {summary.role_distribution.map((item, index) => <li key={item.role} data-api-unique-id='usermanagementview-skeleton-with-logic-rb119d87762b6d9ea-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`summary.role_distribution-${index}-count`} data-api-map-var-name='item'>
                      {ROLE_LABELS[item.role]}: {item.count}
                    </li>)}
                </ul>
              </CardContent>
            </Card>

            <Card data-api-unique-id='usermanagementview-skeleton-with-logic-r2e44f649e00bd005-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r25e5fd14b9dbe784-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='usermanagementview-skeleton-with-logic-re78fc2e00735d84f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Security Health</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='usermanagementview-skeleton-with-logic-r46e666e9b7a47122-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <div data-api-unique-id='usermanagementview-skeleton-with-logic-rbe32e511a87b2030-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Locked Accounts: {summary.locked_accounts}</div>
                <div data-api-unique-id='usermanagementview-skeleton-with-logic-rcfabdfd6eb683b53-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>2FA Disabled: {summary.two_factor_disabled}</div>
              </CardContent>
            </Card>
          </div>}
      </section>

      {/* Filters */}
      <section data-api-unique-id='usermanagementview-skeleton-with-logic-r4686a7c99d0f34fa-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <Input placeholder="Search by Account, Email or Name..." value={inputValue} onChange={e => setInputValue(e.target.value)} data-api-unique-id='usermanagementview-skeleton-with-logic-rba229d556ca4c64a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
        <Button onClick={handleSearchClick} variant="default" data-api-unique-id='usermanagementview-skeleton-with-logic-rd946e48cb892c785-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Search</Button>

        <Select value={appliedRole || 'ALL'} onValueChange={handleRoleFilterChange} data-api-unique-id='usermanagementview-skeleton-with-logic-rd5709cbf35673321-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-r5b92aebc7924845b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectValue placeholder="All Roles" data-api-unique-id='usermanagementview-skeleton-with-logic-rd6990fe715d30c88-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='usermanagementview-skeleton-with-logic-r4d37a6c0d1ff8f7a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectItem value="ALL" data-api-unique-id='usermanagementview-skeleton-with-logic-r0a7f97a614b97ce5-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>All Roles</SelectItem>
            {(Object.keys(ROLE_LABELS) as ManagementUserRole[]).map((r, index) => <SelectItem key={r} value={r} data-api-unique-id='usermanagementview-skeleton-with-logic-r12064e9820c293ac-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{ROLE_LABELS[r]}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={appliedStatus || 'ALL'} onValueChange={handleStatusFilterChange} data-api-unique-id='usermanagementview-skeleton-with-logic-r06b8736aaff650ad-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-rba07a8a5bb4775fc-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectValue placeholder="All Statuses" data-api-unique-id='usermanagementview-skeleton-with-logic-r49d1526d6bfb770d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='usermanagementview-skeleton-with-logic-r7d9de1f876d2508d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectItem value="ALL" data-api-unique-id='usermanagementview-skeleton-with-logic-r2e0b7b184020256b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>All Statuses</SelectItem>
            {(Object.keys(STATUS_LABELS) as ManagementUserStatus[]).map((s, index) => <SelectItem key={s} value={s} data-api-unique-id='usermanagementview-skeleton-with-logic-r2528a680662ab5e1-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[s]}</SelectItem>)}
          </SelectContent>
        </Select>

        <Button onClick={handleClearFilters} variant="outline" data-api-unique-id='usermanagementview-skeleton-with-logic-r23c7ca2d833d8b59-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Clear Filters</Button>
      </section>

      {/* Main Table */}
      <section data-api-unique-id='usermanagementview-skeleton-with-logic-re72561c951aae458-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        {listLoading ? <div data-api-unique-id='usermanagementview-skeleton-with-logic-r62b99f7d42c7281b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Loading users...</div> : list.length === 0 ? <div data-api-unique-id='usermanagementview-skeleton-with-logic-r32b0313cfaa0d19d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>No users found.</div> : <Table data-api-unique-id='usermanagementview-skeleton-with-logic-rb328085818078f0c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r6521625200dde9d0-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <TableRow data-api-unique-id='usermanagementview-skeleton-with-logic-r56fcbc197a0c1c4c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-re2c4e585f599b531-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>User Identity</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-r33d6115f6a6abebd-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>System Role</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-rb517942fd997bc94-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Linked Employee</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-r9b71069ce034032a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Security Posture</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-r98aba21f05c8239b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Account Status</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-ra35467c2eb071321-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Last Activity</TableHead>
                <TableHead data-api-unique-id='usermanagementview-skeleton-with-logic-r4f164aa5f62e17e0-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='usermanagementview-skeleton-with-logic-r9d926a3c9c15641d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              {list.map((user, index) => <TableRow key={user.user_id} data-api-unique-id='usermanagementview-skeleton-with-logic-r66d3ab8741b0abcf-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-r8333ce8fd8724884-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='usermanagementview-skeleton-with-logic-ra201519de316ea2a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <Avatar data-api-unique-id='usermanagementview-skeleton-with-logic-rbddfe0d7b25c9583-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <AvatarImage src={user.avatar_url || undefined} data-api-unique-id='usermanagementview-skeleton-with-logic-rc5728646d3d18d10-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1' />
                        <AvatarFallback data-api-unique-id='usermanagementview-skeleton-with-logic-r4a96bcb5b0e002d2-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{user.full_name.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span data-api-unique-id='usermanagementview-skeleton-with-logic-r6b6b0ffa2ca5facf-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-full_name`} data-api-map-var-name='user'>{user.full_name}</span>
                      <span data-api-unique-id='usermanagementview-skeleton-with-logic-r6edfda94bc4afc3a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{user.email || user.account}</span>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-rc3cb9680d3c6dc8c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="outline" data-api-unique-id='usermanagementview-skeleton-with-logic-r02910a108f0be9f5-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{ROLE_LABELS[user.role]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-rd7c700610905e821-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {user.employee_code ? <span data-api-unique-id='usermanagementview-skeleton-with-logic-r6b14bf0712b256c8-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-employee_code`} data-api-map-var-name='user'>{user.employee_code} - {user.employee_name}</span> : <span data-api-unique-id='usermanagementview-skeleton-with-logic-r2d2f7d0ee9c33ae4-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>Unassigned</span>}
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-rb06c280819b08072-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='usermanagementview-skeleton-with-logic-ra2d566b5fca1290d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>2FA: {user.two_factor_enabled ? 'Enabled' : 'Disabled'}</div>
                    {user.locked_until || user.login_attempt_count > 3 ? <div data-api-unique-id='usermanagementview-skeleton-with-logic-rc2a72f72bd1b91fb-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>Locked / High attempts</div> : null}
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-r74fea7885e211f1a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="secondary" data-api-unique-id='usermanagementview-skeleton-with-logic-r82d6f242f6878bac-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[user.status]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-rce74aa3d14cc32c6-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='usermanagementview-skeleton-with-logic-r5ec418d9885e977d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}</div>
                    <div data-api-unique-id='usermanagementview-skeleton-with-logic-rb517aadf2396215f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{user.last_login_ip || 'N/A'}</div>
                  </TableCell>
                  <TableCell data-api-unique-id='usermanagementview-skeleton-with-logic-rd9d432c7db49acea-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <DropdownMenu data-api-unique-id='usermanagementview-skeleton-with-logic-r1263149956162826-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <DropdownMenuTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-r6516d146c89391a8-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" data-api-unique-id='usermanagementview-skeleton-with-logic-ra8e4ace48c3e91e6-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>Options</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent data-api-unique-id='usermanagementview-skeleton-with-logic-rbf9636d245fe8c26-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <DropdownMenuItem onClick={() => {
                    setRoleDialogUser(user);
                    setRoleDialogValue(user.role);
                  }} data-api-unique-id='usermanagementview-skeleton-with-logic-r8f77e186482aa033-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Change Role
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem onClick={() => {
                    setStatusDialogUser(user);
                    // Suggest toggle targets based on current state
                    if (user.status === 'LOCKED') setStatusDialogTarget('ACTIVE');else if (user.status === 'ACTIVE') setStatusDialogTarget('INACTIVE');else setStatusDialogTarget('ACTIVE');
                  }} data-api-unique-id='usermanagementview-skeleton-with-logic-r9cbc5b9f145c4d44-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Toggle Activation
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem onClick={() => setPwdDialogUser(user)} data-api-unique-id='usermanagementview-skeleton-with-logic-r7ff96ba0d0c3e018-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Force Password Change
                        </DropdownMenuItem>
                        
                        <DropdownMenuItem onClick={() => AuditLogs.navigateToWithUserId(router, {
                    userId: user.user_id
                  })} data-api-unique-id='usermanagementview-skeleton-with-logic-r087b2d0e9ead6612-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          View Audit Logs
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}
      </section>

      {/* Pagination Footer */}
      <footer data-api-unique-id='usermanagementview-skeleton-with-logic-r03a139a2aec19193-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <Button variant="outline" disabled={page <= 1 || listLoading} onClick={() => handlePageChange(page - 1)} data-api-unique-id='usermanagementview-skeleton-with-logic-r268fc87296b5bfcc-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          Previous
        </Button>
        <span data-api-unique-id='usermanagementview-skeleton-with-logic-r5287ceecb73cfe3d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Page {page} of {totalPages} (Total: {total})</span>
        <Button variant="outline" disabled={page >= totalPages || listLoading} onClick={() => handlePageChange(page + 1)} data-api-unique-id='usermanagementview-skeleton-with-logic-rc0b8433c5f95e05f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          Next
        </Button>
        <Select value={String(pageSize)} onValueChange={handlePageSizeChange} data-api-unique-id='usermanagementview-skeleton-with-logic-rc2a2d5b728422522-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-r6035b75d853ec660-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectValue placeholder="Rows per page" data-api-unique-id='usermanagementview-skeleton-with-logic-r379d015aae3ddbad-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='usermanagementview-skeleton-with-logic-r8e171df55156a449-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <SelectItem value="10" data-api-unique-id='usermanagementview-skeleton-with-logic-r9cce2a2e9a1c9649-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>10 Rows</SelectItem>
            <SelectItem value="20" data-api-unique-id='usermanagementview-skeleton-with-logic-r8d45862e65e9264c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>20 Rows</SelectItem>
            <SelectItem value="50" data-api-unique-id='usermanagementview-skeleton-with-logic-rde26c5547e8b25e8-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>50 Rows</SelectItem>
          </SelectContent>
        </Select>
      </footer>

      {/* Modals */}
      
      {/* Role Modification Modal */}
      <Dialog open={!!roleDialogUser} onOpenChange={open => !open && setRoleDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-r242cab600d531d01-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='usermanagementview-skeleton-with-logic-r208d366a4fa130fb-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r98395a02f9cb2160-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='usermanagementview-skeleton-with-logic-r25c70d12d9aee772-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Change User Role</DialogTitle>
          </DialogHeader>
          {roleDialogUser && <div data-api-unique-id='usermanagementview-skeleton-with-logic-rbad3a72718618e4d-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-r53910bdb22138dc2-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Target User: {roleDialogUser.full_name}</p>
              <Select value={roleDialogValue} onValueChange={v => setRoleDialogValue(v as ManagementUserRole)} data-api-unique-id='usermanagementview-skeleton-with-logic-rcac497b8a4d60678-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-rf1815cf304fd4b27-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Select a role" data-api-unique-id='usermanagementview-skeleton-with-logic-r226b681bb5c39f19-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='usermanagementview-skeleton-with-logic-r4ae81243a77af533-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  {(Object.keys(ROLE_LABELS) as ManagementUserRole[]).map((r, index) => <SelectItem key={r} value={r} data-api-unique-id='usermanagementview-skeleton-with-logic-rc20750d0519970d0-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{ROLE_LABELS[r]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>}
          <DialogFooter data-api-unique-id='usermanagementview-skeleton-with-logic-r931426d0aed5654e-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setRoleDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-rea1d1269bec5fac9-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Cancel</Button>
            <Button variant="default" onClick={submitRoleChange} disabled={!roleDialogValue || roleDialogValue === roleDialogUser?.role} data-api-unique-id='usermanagementview-skeleton-with-logic-r6762420fea03af03-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Status Toggle Modal */}
      <Dialog open={!!statusDialogUser} onOpenChange={open => !open && setStatusDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-r9941c832f8ca4d18-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='usermanagementview-skeleton-with-logic-rd807deb4d0427b19-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='usermanagementview-skeleton-with-logic-rb0f996b85654ccea-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='usermanagementview-skeleton-with-logic-r2faf65515cb39c8b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Change User Status</DialogTitle>
          </DialogHeader>
          {statusDialogUser && <div data-api-unique-id='usermanagementview-skeleton-with-logic-rac128eb9979f1814-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-r7cb05cda57c340d2-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Target User: {statusDialogUser.full_name}</p>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-r1513ecd38e833144-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Current Status: {STATUS_LABELS[statusDialogUser.status]}</p>
              <Select value={statusDialogTarget} onValueChange={v => setStatusDialogTarget(v as ManagementUserStatus)} data-api-unique-id='usermanagementview-skeleton-with-logic-r516e0933f99214b7-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='usermanagementview-skeleton-with-logic-rd05aed3e1bc1928f-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Select target status" data-api-unique-id='usermanagementview-skeleton-with-logic-r507e78820886286c-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='usermanagementview-skeleton-with-logic-r1bea1a04ac044adc-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
                  {(Object.keys(STATUS_LABELS) as ManagementUserStatus[]).map((s, index) => <SelectItem key={s} value={s} data-api-unique-id='usermanagementview-skeleton-with-logic-r82be5e5ceec8be90-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[s]}</SelectItem>)}
                </SelectContent>
              </Select>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-rc7f9bd38e0856bc7-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Note: Modifying account status (e.g., locking or deactivating) may revoke active sessions immediately.</p>
            </div>}
          <DialogFooter data-api-unique-id='usermanagementview-skeleton-with-logic-r83a03379e5d362e1-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setStatusDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-r9c1e03d435555001-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Cancel</Button>
            <Button variant="default" onClick={submitStatusChange} disabled={!statusDialogTarget || statusDialogTarget === statusDialogUser?.status} data-api-unique-id='usermanagementview-skeleton-with-logic-rc15e1f92d7c244ec-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Force Password Change Modal */}
      <Dialog open={!!pwdDialogUser} onOpenChange={open => !open && setPwdDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-r9e4952de3841488a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='usermanagementview-skeleton-with-logic-r20f32fc1eee7978b-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='usermanagementview-skeleton-with-logic-r8c3c08d08a2de193-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='usermanagementview-skeleton-with-logic-r3abf706daaf1e055-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Force Password Change</DialogTitle>
          </DialogHeader>
          {pwdDialogUser && <div data-api-unique-id='usermanagementview-skeleton-with-logic-r15ee4e748e053a98-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-rbf0e5e7c01ae718a-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Are you sure you want to force {pwdDialogUser.full_name} to change their password on the next login?</p>
              <p data-api-unique-id='usermanagementview-skeleton-with-logic-r0f36145674a593eb-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Warning: This action will immediately revoke all of their active sessions and block access until the password is updated.</p>
            </div>}
          <DialogFooter data-api-unique-id='usermanagementview-skeleton-with-logic-r74d3355ca6a44d82-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setPwdDialogUser(null)} data-api-unique-id='usermanagementview-skeleton-with-logic-r872ef17c920dd079-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Cancel</Button>
            <Button variant="default" onClick={submitPasswordChange} data-api-unique-id='usermanagementview-skeleton-with-logic-r1508f212e0675886-s2440153395' data-api-unique-page-name='src/backend/components/UserManagementView_skeleton_with_logic'>Confirm Change</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}