'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { EmployeeList, EmployeeCreate, EmployeeDetail, EmployeeEdit, AttendanceRecords, PayrollList } from '@/backend/route-params';
import type { EmployeeListItem, EmployeeStatus, AccountUserStatus, ShiftInfo, GetEmployeeFilterOptionsOutput } from '@/backend/actions/EmployeeList';
import { getEmployeeList, getEmployeeFilterOptions, updateEmployeeStatus, regenerateEmployeeQr } from '@/backend/actions/EmployeeList';
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/backend/components/ui'; // 假设的标准 shadcn 组件路径

// ===== 枚举映射 =====
const EMPLOYEE_STATUS_LABELS: Record<EmployeeStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  TERMINATED: 'Terminated',
  ON_LEAVE: 'On Leave'
};
const ACCOUNT_STATUS_LABELS: Record<AccountUserStatus, string> = {
  PENDING_APPROVAL: 'Pending Approval',
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  LOCKED: 'Locked'
};

// ===== 内部接口 =====
interface FilterFields {
  keyword: string;
  department: string;
  position: string;
  shiftId: string;
  status: string;
  missingQrCode: boolean;
  unlinkedAccount: boolean;
}
export default function EmployeeListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 稳定获取路由参数
  const urlParams = useMemo(() => EmployeeList.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filterState, setFilterState] = useState<FilterFields>({
    keyword: '',
    department: urlParams.department,
    position: urlParams.position,
    shiftId: urlParams.shiftId,
    status: urlParams.status,
    missingQrCode: false,
    unlinkedAccount: false
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState<EmployeeListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [filterOptions, setFilterOptions] = useState<GetEmployeeFilterOptionsOutput>({
    departments: [],
    positions: [],
    shifts: []
  });

  // 薪资展示遮罩状态，key 为 employeeId
  const [salaryVisible, setSalaryVisible] = useState<Record<string, boolean>>({});

  // 状态修改弹窗状态
  const [statusDialogVisible, setStatusDialogVisible] = useState(false);
  const [targetEmployeeId, setTargetEmployeeId] = useState<string>('');
  const [newStatus, setNewStatus] = useState<EmployeeStatus | ''>('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  // ===== Handlers =====
  const handleFilterChange = <K extends keyof FilterFields,>(field: K, value: FilterFields[K]) => {
    setFilterState(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const toggleSalaryVisibility = (id: string) => {
    setSalaryVisible(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  const handleApplyFilters = () => {
    setPage(1);
    EmployeeList.navigateToWithFilters(router, {
      department: filterState.department,
      position: filterState.position,
      shiftId: filterState.shiftId,
      status: filterState.status
    });
    // Note: URL changes will trigger useEffect dependency or we fetch directly here.
    // However, function_note states we should use the built-in navigateTo. 
    // We will let the URL change trigger the list update if it matched the effect dependency, 
    // but to cover all non-URL local filters, we fetch explicitly.
    fetchList(1, pageSize);
  };
  const handleClearFilters = () => {
    setFilterState({
      keyword: '',
      department: '',
      position: '',
      shiftId: '',
      status: '',
      missingQrCode: false,
      unlinkedAccount: false
    });
    setPage(1);
    EmployeeList.navigateToWithFilters(router, {
      department: '',
      position: '',
      shiftId: '',
      status: ''
    });
    // Will naturally refetch via state/URL updates or we can call explicitly
  };
  const handleRegenerateQr = async (employeeId: string) => {
    try {
      await regenerateEmployeeQr({
        employeeId
      });
      toast.success('QR Code regenerated successfully');
      fetchList(page, pageSize);
    } catch (error: any) {
      toast.error(error.message || 'Failed to regenerate QR code');
    }
  };
  const openStatusDialog = (employeeId: string, currentStatus: EmployeeStatus) => {
    setTargetEmployeeId(employeeId);
    setNewStatus(currentStatus);
    setStatusDialogVisible(true);
  };
  const handleUpdateStatusConfirm = async () => {
    if (!targetEmployeeId || !newStatus) return;
    setIsUpdatingStatus(true);
    try {
      await updateEmployeeStatus({
        employeeId: targetEmployeeId,
        status: newStatus as EmployeeStatus
      });
      toast.success('Employee status updated');
      setStatusDialogVisible(false);
      fetchList(page, pageSize);
    } catch (error: any) {
      toast.error(error.message || 'Failed to update status');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // ===== API Calls =====
  const fetchOptions = useCallback(async () => {
    try {
      const data = await getEmployeeFilterOptions();
      setFilterOptions(data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load filter options');
    }
  }, []);
  const fetchList = useCallback(async (currentPage: number, currPageSize: number) => {
    setLoading(true);
    try {
      const statusArr = filterState.status ? [filterState.status as EmployeeStatus] : undefined;
      const data = await getEmployeeList({
        keyword: filterState.keyword,
        department: filterState.department,
        position: filterState.position,
        shiftId: filterState.shiftId,
        status: statusArr,
        missingQrCode: filterState.missingQrCode,
        unlinkedAccount: filterState.unlinkedAccount,
        page: currentPage,
        pageSize: currPageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch employee list');
    } finally {
      setLoading(false);
    }
  }, [filterState]);

  // ===== Effects =====
  useEffect(() => {
    fetchOptions();
  }, [fetchOptions]);
  useEffect(() => {
    fetchList(page, pageSize);
  }, [page, pageSize, fetchList]);

  // ===== Render =====
  return <main data-api-unique-id='employeelistview-skeleton-with-logic-r296afd7a39a11f51-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
      <header data-api-unique-id='employeelistview-skeleton-with-logic-rd6b96376907c3903-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
        <div data-api-unique-id='employeelistview-skeleton-with-logic-r2329990a0a475fcd-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <h1 data-api-unique-id='employeelistview-skeleton-with-logic-r2455e07ce516ab62-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Employee Directory</h1>
          <span data-api-unique-id='employeelistview-skeleton-with-logic-r631763f4e21f2c38-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Total Employees: {total}</span>
        </div>
        <div data-api-unique-id='employeelistview-skeleton-with-logic-r4419e42d537da8a1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <Button onClick={() => EmployeeCreate.navigateTo(router)} data-api-unique-id='employeelistview-skeleton-with-logic-r9883096d871a7699-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Register New Employee</Button>
          <Button variant="secondary" onClick={() => toast.info('Export functionality placeholder')} data-api-unique-id='employeelistview-skeleton-with-logic-r053dbc65c6eeaa8e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Export Data</Button>
          <Button variant="secondary" onClick={() => toast.info('Batch Print functionality placeholder')} data-api-unique-id='employeelistview-skeleton-with-logic-r4dc864146daf5a9e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Batch Print QR Codes</Button>
        </div>
      </header>

      <section data-api-unique-id='employeelistview-skeleton-with-logic-r8f6b80c0835f3fbf-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
        <div data-api-unique-id='employeelistview-skeleton-with-logic-r3991d961a3ecf8c5-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <Input placeholder="Search by Employee Code, Name, or National ID" value={filterState.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} data-api-unique-id='employeelistview-skeleton-with-logic-r88fed84c2bafdab0-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
        </div>

        <div data-api-unique-id='employeelistview-skeleton-with-logic-r12ed12d9d39e83d8-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <Select value={filterState.department} onValueChange={val => handleFilterChange('department', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-skeleton-with-logic-rfd88c1fb1657ce2d-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-r9beed34687a4859a-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectValue placeholder="All Departments" data-api-unique-id='employeelistview-skeleton-with-logic-r5af219112315f338-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-r0700f79e79c82ce5-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectItem value="_all" data-api-unique-id='employeelistview-skeleton-with-logic-rbad5753fa827f3f2-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>All Departments</SelectItem>
              {filterOptions.departments.map((dept, index) => <SelectItem key={dept} value={dept} data-api-unique-id='employeelistview-skeleton-with-logic-r2cd48df4be20fe39-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.departments-${index}-$item`} data-api-map-var-name='dept'>{dept}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterState.position} onValueChange={val => handleFilterChange('position', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-skeleton-with-logic-r9148282ada512d14-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-r5bda38da69957965-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectValue placeholder="All Positions" data-api-unique-id='employeelistview-skeleton-with-logic-r36ac872e5bf44126-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-r9cceac8323a0146c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectItem value="_all" data-api-unique-id='employeelistview-skeleton-with-logic-r6c52df260db86eb3-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>All Positions</SelectItem>
              {filterOptions.positions.map((pos, index) => <SelectItem key={pos} value={pos} data-api-unique-id='employeelistview-skeleton-with-logic-rac3f1b865ce593be-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.positions-${index}-$item`} data-api-map-var-name='pos'>{pos}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterState.shiftId} onValueChange={val => handleFilterChange('shiftId', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-skeleton-with-logic-r39951998c85f9557-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-r6a39d74a56c9c94c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectValue placeholder="All Shifts" data-api-unique-id='employeelistview-skeleton-with-logic-rd5787471a6000ebf-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-r36d116acfd76dc66-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectItem value="_all" data-api-unique-id='employeelistview-skeleton-with-logic-r15cfd02a07c09d53-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>All Shifts</SelectItem>
              {filterOptions.shifts.map((shift, index) => <SelectItem key={shift.id} value={shift.id} data-api-unique-id='employeelistview-skeleton-with-logic-r19ef535ede9e5ea6-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.shifts-${index}-name`} data-api-map-var-name='shift'>{shift.name} ({shift.code})</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={filterState.status} onValueChange={val => handleFilterChange('status', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-skeleton-with-logic-ra2a754bba3de8d05-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-rbdb05b07abd12041-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectValue placeholder="All Statuses" data-api-unique-id='employeelistview-skeleton-with-logic-r87a599065a9651e7-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-r44f9ffed5f203f79-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectItem value="_all" data-api-unique-id='employeelistview-skeleton-with-logic-rf959c527242f0e71-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>All Statuses</SelectItem>
              {Object.entries(EMPLOYEE_STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='employeelistview-skeleton-with-logic-rf7c511bb083b7fe6-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='employeelistview-skeleton-with-logic-r41b160d934b76347-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <label data-api-unique-id='employeelistview-skeleton-with-logic-r6d941e0b889ae0a1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <input type="checkbox" checked={filterState.missingQrCode} onChange={e => handleFilterChange('missingQrCode', e.target.checked)} data-api-unique-id='employeelistview-skeleton-with-logic-rc890ed3b0af91c10-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            Missing QR Code
          </label>

          <label data-api-unique-id='employeelistview-skeleton-with-logic-r6042d9dce47f7f1e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <input type="checkbox" checked={filterState.unlinkedAccount} onChange={e => handleFilterChange('unlinkedAccount', e.target.checked)} data-api-unique-id='employeelistview-skeleton-with-logic-rf6d2ad6076cc7e63-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            Unlinked System Account
          </label>
        </div>

        <div data-api-unique-id='employeelistview-skeleton-with-logic-r0f0e7dfb4cc9d0ed-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <Button onClick={handleApplyFilters} data-api-unique-id='employeelistview-skeleton-with-logic-r3ae811680d2d4660-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Apply Filters</Button>
          <Button variant="ghost" onClick={handleClearFilters} data-api-unique-id='employeelistview-skeleton-with-logic-r0673cc57f4e82c82-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Clear Filters</Button>
        </div>
      </section>

      <section data-api-unique-id='employeelistview-skeleton-with-logic-r7778e4f3b30d4e3f-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
        {loading ? <div data-api-unique-id='employeelistview-skeleton-with-logic-rf8ffdd16e9ec0785-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Loading employees matrix...</div> : list.length === 0 ? <div data-api-unique-id='employeelistview-skeleton-with-logic-r756f75d2e3655126-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>No employees found.</div> : <table data-api-unique-id='employeelistview-skeleton-with-logic-r15349e83306b687f-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <thead data-api-unique-id='employeelistview-skeleton-with-logic-rb0ba4447d9a067d5-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <tr data-api-unique-id='employeelistview-skeleton-with-logic-rf67d84efdd02b1a3-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-r7a8ea028d3a29a06-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Profile & ID</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-rf4ed27d1485f2ee8-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>System Info</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-r1dbddc6bcfca0aac-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Organization</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-r59f9532b4fd91f44-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Operations</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-r1aa45cb25a53181e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Financials</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-r40cb8634be35efed-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>State</th>
                <th data-api-unique-id='employeelistview-skeleton-with-logic-rad256bbb8005083c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Actions</th>
              </tr>
            </thead>
            <tbody data-api-unique-id='employeelistview-skeleton-with-logic-r9fb6c4d702836432-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              {list.map((emp, index) => <tr key={emp.employeeId} data-api-unique-id='employeelistview-skeleton-with-logic-r25259469d3dd713f-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-rc51ad8262e574d8f-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='employeelistview-skeleton-with-logic-rc852c9c3b84a8666-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                      {emp.profileImageUrl ? <img src={emp.profileImageUrl} alt="Avatar" data-api-unique-id='employeelistview-skeleton-with-logic-re1b58473f004b95c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='employeelistview-skeleton-with-logic-r0495161ec0463b6e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>[No Avatar]</span>}
                    </div>
                    <div data-api-unique-id='employeelistview-skeleton-with-logic-r6d7fe51151a260cf-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                      <strong data-api-unique-id='employeelistview-skeleton-with-logic-rf59d1efe3366c4db-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-fullName`} data-api-map-var-name='emp'>{emp.fullName}</strong>
                      <p data-api-unique-id='employeelistview-skeleton-with-logic-rf9c1e227ed34a0b6-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-employeeCode`} data-api-map-var-name='emp'>{emp.employeeCode}</p>
                    </div>
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-r2eea21c3cd6a5197-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='employeelistview-skeleton-with-logic-r0b470eea475ddf3b-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                      Account: {emp.hasLinkedAccount ? <span data-api-unique-id='employeelistview-skeleton-with-logic-r694ae5e27f1a0798-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>{emp.accountStatus ? ACCOUNT_STATUS_LABELS[emp.accountStatus] : 'Linked'}</span> : <span data-api-unique-id='employeelistview-skeleton-with-logic-rf5624b040a2e27b2-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Unlinked</span>}
                    </div>
                    <div data-api-unique-id='employeelistview-skeleton-with-logic-rd434bafc055b943e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                      QR Code: {emp.hasQrCode ? 'Active' : 'Missing'}
                    </div>
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-r6ee96b2ca3060354-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <p data-api-unique-id='employeelistview-skeleton-with-logic-r3f92da600433aa38-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-department`} data-api-map-var-name='emp'>{emp.department}</p>
                    <p data-api-unique-id='employeelistview-skeleton-with-logic-r04bbe44cd9519aa7-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-position`} data-api-map-var-name='emp'>{emp.position}</p>
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-rdffbe2e7085d2b41-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    {emp.shift ? <p data-api-unique-id='employeelistview-skeleton-with-logic-rc26d2fd0df986c0d-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-shift.shiftName`} data-api-map-var-name='emp'>{emp.shift.shiftName} ({emp.shift.startTime} - {emp.shift.endTime})</p> : <p data-api-unique-id='employeelistview-skeleton-with-logic-rce32cb5d1de03e72-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Unassigned</p>}
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-r5f72fc1c04f57f82-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='employeelistview-skeleton-with-logic-r10ee08c98c9bd698-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                      {salaryVisible[emp.employeeId] ? emp.baseSalary.toFixed(2) : '****'}
                      <Button variant="ghost" size="sm" onClick={() => toggleSalaryVisibility(emp.employeeId)} data-api-unique-id='employeelistview-skeleton-with-logic-r06922378074a6dfa-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                        {salaryVisible[emp.employeeId] ? 'Hide' : 'Show'}
                      </Button>
                    </div>
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-r7ce68bffa7e0d8a4-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='employeelistview-skeleton-with-logic-r692923de9d6ca16b-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>{EMPLOYEE_STATUS_LABELS[emp.status]}</span>
                  </td>
                  <td data-api-unique-id='employeelistview-skeleton-with-logic-rcaf24fd46afd0ba6-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="ghost" size="sm" onClick={() => EmployeeDetail.navigateToWithEmployeeId(router, {
                employeeId: emp.employeeId
              })} data-api-unique-id='employeelistview-skeleton-with-logic-r7b9daf36037febe1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>View</Button>
                    <Button variant="ghost" size="sm" onClick={() => EmployeeEdit.navigateToWithEmployeeId(router, {
                employeeId: emp.employeeId
              })} data-api-unique-id='employeelistview-skeleton-with-logic-ra72b4400516f6d42-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Edit</Button>
                    <Button variant="ghost" size="sm" onClick={() => AttendanceRecords.navigateToWithEmployeeId(router, {
                employeeId: emp.employeeId
              })} data-api-unique-id='employeelistview-skeleton-with-logic-r09eb84f85c2fbc20-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Attendance</Button>
                    <Button variant="ghost" size="sm" onClick={() => PayrollList.navigateToWithEmployeeId(router, {
                employeeId: emp.employeeId
              })} data-api-unique-id='employeelistview-skeleton-with-logic-r15f26f6721a72dc1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Payroll</Button>
                    
                    <Button variant="secondary" size="sm" onClick={() => handleRegenerateQr(emp.employeeId)} data-api-unique-id='employeelistview-skeleton-with-logic-r9b19a80c629ca0dc-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Regen QR</Button>
                    <Button variant="secondary" size="sm" onClick={() => openStatusDialog(emp.employeeId, emp.status)} data-api-unique-id='employeelistview-skeleton-with-logic-r1536c19421ec20f1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>Change Status</Button>
                  </td>
                </tr>)}
            </tbody>
          </table>}
      </section>

      <footer data-api-unique-id='employeelistview-skeleton-with-logic-r648da634d687f72c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
        <div data-api-unique-id='employeelistview-skeleton-with-logic-r032c890d5e2f1421-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <span data-api-unique-id='employeelistview-skeleton-with-logic-r215d55d82749d2d3-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Showing {(page - 1) * pageSize + (list.length > 0 ? 1 : 0)} to {(page - 1) * pageSize + list.length} of {total} records</span>
        </div>
        <div data-api-unique-id='employeelistview-skeleton-with-logic-r216388947a5132c0-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <Select value={pageSize.toString()} onValueChange={val => {
          setPageSize(Number(val));
          setPage(1);
        }} data-api-unique-id='employeelistview-skeleton-with-logic-rffc8399a6f11b22d-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-rd90a667b2d09dc14-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectValue placeholder="Rows per page" data-api-unique-id='employeelistview-skeleton-with-logic-r1ad91e5467c76b2d-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-rf7db9b7862e2f18d-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectItem value="20" data-api-unique-id='employeelistview-skeleton-with-logic-r6f94b6c7e1ee669e-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>20</SelectItem>
              <SelectItem value="50" data-api-unique-id='employeelistview-skeleton-with-logic-re0689a32192a94e8-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>50</SelectItem>
              <SelectItem value="100" data-api-unique-id='employeelistview-skeleton-with-logic-rca39686cc850a32b-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>100</SelectItem>
            </SelectContent>
          </Select>
          
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='employeelistview-skeleton-with-logic-r24afb2519b9a00a1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Previous</Button>
          <span data-api-unique-id='employeelistview-skeleton-with-logic-r816d7f2827874fcb-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Page {page}</span>
          <Button disabled={page * pageSize >= total} onClick={() => setPage(p => p + 1)} data-api-unique-id='employeelistview-skeleton-with-logic-r124cf441a498af2a-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Next</Button>
        </div>
      </footer>

      <Dialog open={statusDialogVisible} onOpenChange={setStatusDialogVisible} data-api-unique-id='employeelistview-skeleton-with-logic-r4d3f824fcf0156fc-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='employeelistview-skeleton-with-logic-r56e7babe95aeb57a-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='employeelistview-skeleton-with-logic-r7d810899c22529cc-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='employeelistview-skeleton-with-logic-r986f9dc1364b43f8-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Change Employment Status</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='employeelistview-skeleton-with-logic-r858d4c74c64f68a1-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <Select value={newStatus} onValueChange={val => setNewStatus(val as EmployeeStatus)} data-api-unique-id='employeelistview-skeleton-with-logic-r8c33ee3260e51b9c-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='employeelistview-skeleton-with-logic-r8338583df1ad9bd4-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
                <SelectValue placeholder="Select new status" data-api-unique-id='employeelistview-skeleton-with-logic-rccbc981ce53b2986-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='employeelistview-skeleton-with-logic-r3cdb76802d3509f6-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
                {Object.entries(EMPLOYEE_STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='employeelistview-skeleton-with-logic-r241472c362be0147-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter data-api-unique-id='employeelistview-skeleton-with-logic-rd3f8fd8c84a93667-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>
            <Button variant="ghost" onClick={() => setStatusDialogVisible(false)} disabled={isUpdatingStatus} data-api-unique-id='employeelistview-skeleton-with-logic-rf40b34fa128dc5ab-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Cancel</Button>
            <Button onClick={handleUpdateStatusConfirm} disabled={!newStatus || isUpdatingStatus} data-api-unique-id='employeelistview-skeleton-with-logic-r755c6bb28a3844e7-s2199577055' data-api-unique-page-name='src/backend/components/EmployeeListView_skeleton_with_logic'>Confirm Change</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>;
}