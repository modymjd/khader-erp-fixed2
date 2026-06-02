'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EmployeeDetail, EmployeeEdit, AttendanceRecords, PayrollDetail } from '@/backend/route-params';
import { getEmployeeDetail, getEmployeeMonthlyKpi, getEmployeeRecentAttendance, getEmployeePayrollHistory, updateEmployeeStatus } from '@/backend/actions/EmployeeDetail';
import type { EmployeeStatus, AttendanceStatus, AttendanceMethod, PayrollPaymentStatus, EmployeeProfile, EmployeeMonthlyKpiOutput, AttendanceRecordItem, PayrollHistoryItem } from '@/backend/actions/EmployeeDetail';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// ===== Enumeration Mappings =====
const EMPLOYEE_STATUS_LABELS: Record<EmployeeStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  TERMINATED: 'Terminated',
  ON_LEAVE: 'On Leave'
};
const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
const ATTENDANCE_METHOD_LABELS: Record<AttendanceMethod, string> = {
  MANUAL: 'Manual',
  QR: 'QR Scan',
  SELF_SERVICE: 'Self Service'
};
const PAYROLL_STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PAID: 'Paid'
};
export default function EmployeeDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    employeeId
  } = EmployeeDetail.getParams(searchParams);

  // ===== State =====
  const [detail, setDetail] = useState<EmployeeProfile | null>(null);
  const [kpi, setKpi] = useState<EmployeeMonthlyKpiOutput | null>(null);
  const [attendanceData, setAttendanceData] = useState<{
    list: AttendanceRecordItem[];
    total: number;
  } | null>(null);
  const [payrollData, setPayrollData] = useState<{
    list: PayrollHistoryItem[];
    total: number;
  } | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(true);
  const [loadingKpi, setLoadingKpi] = useState(true);
  const [loadingAttendance, setLoadingAttendance] = useState(true);
  const [loadingPayroll, setLoadingPayroll] = useState(true);
  const [attendancePage, setAttendancePage] = useState(1);
  const [payrollPage, setPayrollPage] = useState(1);
  const pageSize = 10;
  const [showSensitive, setShowSensitive] = useState(false);

  // Status Change Dialog State
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [targetStatus, setTargetStatus] = useState<EmployeeStatus | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // ===== Data Fetching Methods =====
  const loadDetail = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingDetail(true);
      const data = await getEmployeeDetail({
        employeeId
      });
      setDetail(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load employee details");
    } finally {
      setLoadingDetail(false);
    }
  }, [employeeId]);
  const loadKpi = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingKpi(true);
      const data = await getEmployeeMonthlyKpi({
        employeeId
      });
      setKpi(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load monthly KPI");
    } finally {
      setLoadingKpi(false);
    }
  }, [employeeId]);
  const loadAttendance = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingAttendance(true);
      const data = await getEmployeeRecentAttendance({
        employeeId,
        page: attendancePage,
        pageSize
      });
      setAttendanceData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load attendance records");
    } finally {
      setLoadingAttendance(false);
    }
  }, [employeeId, attendancePage]);
  const loadPayroll = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingPayroll(true);
      const data = await getEmployeePayrollHistory({
        employeeId,
        page: payrollPage,
        pageSize
      });
      setPayrollData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load payroll history");
    } finally {
      setLoadingPayroll(false);
    }
  }, [employeeId, payrollPage]);

  // ===== Effects =====
  useEffect(() => {
    loadDetail();
    loadKpi();
  }, [loadDetail, loadKpi]);
  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);
  useEffect(() => {
    loadPayroll();
  }, [loadPayroll]);

  // ===== Handlers =====
  const handleEditProfile = useCallback(() => {
    if (employeeId) {
      EmployeeEdit.navigateToWithEmployeeId(router, {
        employeeId
      });
    }
  }, [employeeId, router]);
  const handleDownloadQr = useCallback(() => {
    toast.success("QR Code download initiated");
  }, []);
  const handleOpenStatusDialog = useCallback((status: EmployeeStatus) => {
    setTargetStatus(status);
    setStatusDialogOpen(true);
  }, []);
  const handleConfirmStatusUpdate = useCallback(async () => {
    if (!employeeId || !targetStatus) return;
    try {
      setUpdatingStatus(true);
      await updateEmployeeStatus({
        employeeId,
        status: targetStatus
      });
      toast.success("Status updated successfully");
      setStatusDialogOpen(false);
      loadDetail(); // Refresh detail to get latest status
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  }, [employeeId, targetStatus, loadDetail]);
  const handleToggleSensitiveData = useCallback(() => {
    setShowSensitive(prev => !prev);
  }, []);
  const handleViewFullAttendance = useCallback(() => {
    if (employeeId) {
      AttendanceRecords.navigateToWithEmployeeId(router, {
        employeeId
      });
    }
  }, [employeeId, router]);
  const handleViewPayrollDetail = useCallback((payrollId: string) => {
    PayrollDetail.navigateToWithPayrollId(router, {
      payrollId
    });
  }, [router]);

  // ===== Render Helpers =====
  const formatCurrency = useCallback((amount: number | undefined | null) => {
    if (amount === undefined || amount === null) return '-';
    return showSensitive ? amount.toFixed(2) : '***';
  }, [showSensitive]);
  const extractDate = useCallback((isoString: string | null | undefined) => {
    if (!isoString) return '-';
    return isoString.substring(0, 10);
  }, []);
  const extractTime = useCallback((isoString: string | null | undefined) => {
    if (!isoString) return '-';
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return '-';
    return date.toISOString().substring(11, 16);
  }, []);

  // ===== Loading State =====
  if (loadingDetail && !detail) {
    return <div data-api-unique-id='employeedetailview-skeleton-with-logic-re65003e506a62aef-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Loading employee profile...</div>;
  }
  if (!detail) {
    return <div data-api-unique-id='employeedetailview-skeleton-with-logic-rb3b4d5753af845b5-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Employee profile not found or empty.</div>;
  }
  const isInactiveOrTerminated = detail.employee_status === 'INACTIVE' || detail.employee_status === 'TERMINATED';
  return <div data-api-unique-id='employeedetailview-skeleton-with-logic-r90b6eab6dbb37730-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
      {/* Warning Banner */}
      {isInactiveOrTerminated && <Alert variant="destructive" data-api-unique-id='employeedetailview-skeleton-with-logic-r53699bd7364799c8-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          <AlertTitle data-api-unique-id='employeedetailview-skeleton-with-logic-r5ccf4cf4cdf90e77-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Warning</AlertTitle>
          <AlertDescription data-api-unique-id='employeedetailview-skeleton-with-logic-r65f03d8b403426c4-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            This employee is currently {EMPLOYEE_STATUS_LABELS[detail.employee_status]}. 
            Attendance check-ins and new payroll generation are locked.
          </AlertDescription>
        </Alert>}

      {/* Page Header Area */}
      <header data-api-unique-id='employeedetailview-skeleton-with-logic-rd279172193b95d60-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
        <div data-api-unique-id='employeedetailview-skeleton-with-logic-r268c369e013fa31a-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          <span data-api-unique-id='employeedetailview-skeleton-with-logic-r811587943a827769-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{detail.employee_code}</span>
          <span data-api-unique-id='employeedetailview-skeleton-with-logic-r1e6bdec5e72cfe9c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'> - </span>
          <span data-api-unique-id='employeedetailview-skeleton-with-logic-rb7c03221e8bdc56c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{detail.employee_fullName}</span>
          <Badge variant={detail.employee_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='employeedetailview-skeleton-with-logic-r15f8a856363d9871-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            {EMPLOYEE_STATUS_LABELS[detail.employee_status]}
          </Badge>
        </div>
        <div data-api-unique-id='employeedetailview-skeleton-with-logic-r58f4df86b80779be-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          <Button onClick={handleEditProfile} data-api-unique-id='employeedetailview-skeleton-with-logic-r0aeea0814f8f5a76-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Edit Profile</Button>
          <Button variant="outline" onClick={handleDownloadQr} data-api-unique-id='employeedetailview-skeleton-with-logic-r3a951e4c3e0a8368-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Download QR</Button>
          <DropdownMenu data-api-unique-id='employeedetailview-skeleton-with-logic-rceefe0d8a2605407-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <DropdownMenuTrigger asChild data-api-unique-id='employeedetailview-skeleton-with-logic-rbf5210e080f5f0d3-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <Button variant="outline" data-api-unique-id='employeedetailview-skeleton-with-logic-r4f8ed7a83492424f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>More Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent data-api-unique-id='employeedetailview-skeleton-with-logic-rb58a7fc8d6cd456b-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('ACTIVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-skeleton-with-logic-r7ab4f346829abfbc-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                Mark as Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('ON_LEAVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-skeleton-with-logic-rbb5ea70a6be698b6-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                Mark as On Leave
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('INACTIVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-skeleton-with-logic-r569e7ad74ea07d5a-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                Suspend / Inactive
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('TERMINATED')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-skeleton-with-logic-re930b6ab53480f6d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                Terminate
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Layout Architecture */}
      <main data-api-unique-id='employeedetailview-skeleton-with-logic-rccd924fa22dca582-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
        {/* Left Column: Core Identity & HR Records */}
        <section data-api-unique-id='employeedetailview-skeleton-with-logic-r0db762a64a4ed370-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          {/* Identity Card */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-r9b3edd90c195fe30-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r1ea4111286fdb5e2-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <Avatar data-api-unique-id='employeedetailview-skeleton-with-logic-rc032ca3f502baa0f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                <AvatarImage src={detail.employee_profileImageUrl || undefined} data-api-unique-id='employeedetailview-skeleton-with-logic-r8ddda04c12922d84-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic' />
                <AvatarFallback data-api-unique-id='employeedetailview-skeleton-with-logic-r34153df7fbbdb455-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{detail.employee_fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-r5c3f897b4df8d7df-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{detail.employee_fullName}</CardTitle>
              <CardDescription data-api-unique-id='employeedetailview-skeleton-with-logic-r8dcead4592bd0e20-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{detail.employee_position}</CardDescription>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-rece31d57cda9b599-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r9395905d828660da-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Department: {detail.employee_department}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-ra29d954d92745a63-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>National ID: {detail.employee_nationalId}</p>
            </CardContent>
          </Card>

          {/* QR Check-in Card */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-r769b5bc3a5cc7877-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r74004813e3c8251d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-rb3e4b3ad03103d5c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Attendance QR Code</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r0b7d850b1d8cd990-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              {/* Dummy QR visualization since we can't use real image without specific library or simple string display */}
              <div data-api-unique-id='employeedetailview-skeleton-with-logic-r8017df91e80fa419-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>[ QR Data: {detail.employee_qrCode} ]</div>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r08566035a963a4de-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Employee Code: {detail.employee_code}</p>
            </CardContent>
          </Card>

          {/* Employment & Compensation Card */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-r2ea3b048835aaa02-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-rc75d95f688e36d77-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-r58fd6f0a219748fd-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                Employment & Compensation
                <Button variant="ghost" size="icon" onClick={handleToggleSensitiveData} data-api-unique-id='employeedetailview-skeleton-with-logic-rc36d867ee33d7c9d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                  {showSensitive ? 'Hide' : 'Show'}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-rded2c700cd948f6a-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-rf17397ae7023d511-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Hire Date: {extractDate(detail.employee_hireDate)}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r15a0cce8b8f5805e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Base Salary: {formatCurrency(detail.employee_baseSalary)}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r1856aef37575d0a5-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Allowances: {formatCurrency(detail.employee_allowances)}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r46181b422e5a322e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Target Compensation: {formatCurrency(detail.employee_totalTargetCompensation)}</p>
            </CardContent>
          </Card>

          {/* Contact & Emergency Block */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-rbe92e6edaaee518d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r3b4597da5bfd7d4f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-r86a83c430d0b8e31-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Contact Information</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r3f6bf111694960ac-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-rc7a947f9e3368b62-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Phone: {detail.employee_phoneNumber || '-'}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-rbf5d74c2ce35be03-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Address: {detail.employee_address || '-'}</p>
              <hr data-api-unique-id='employeedetailview-skeleton-with-logic-r3bdc92d8cfdb4497-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic' />
              <h4 data-api-unique-id='employeedetailview-skeleton-with-logic-r60f6611cfc24663f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Emergency Contact</h4>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-rd6dede44f59668ef-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Name: {detail.employee_emergencyContactName || '-'}</p>
              <p data-api-unique-id='employeedetailview-skeleton-with-logic-r613481c93874a92a-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Phone: {detail.employee_emergencyContactPhone || '-'}</p>
            </CardContent>
          </Card>
        </section>

        {/* Right Column: Operational Overview & History */}
        <section data-api-unique-id='employeedetailview-skeleton-with-logic-r9d981cc063eefd74-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          {/* Section 4A: Shift & Schedule Overview */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-r3dadd055eaa3a88c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r9ef3fb6d20ab7203-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-ra4d7115f7cc19390-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Shift Assignment</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r93d969186299f5f8-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              {detail.shift_name ? <>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-ref48b0ad02ef81a0-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Shift: {detail.shift_name} ({detail.shift_code})</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r4189b75b6fee749e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Time: {detail.shift_startTime} - {detail.shift_endTime}</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r9884806c8e6bd03d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Working Hours: {detail.shift_workingHours}h</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r5fb3dc3034645a69-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Late Grace: {detail.shift_lateGraceMinutes} min | Early Leave: {detail.shift_earlyLeaveMinutes} min</p>
                </> : <p data-api-unique-id='employeedetailview-skeleton-with-logic-r21fe6bd20866cc52-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>No explicit shift assigned. Default factory shift applies.</p>}
            </CardContent>
          </Card>

          {/* Section 4B: Current Month Attendance KPIs */}
          <Card data-api-unique-id='employeedetailview-skeleton-with-logic-rf13c6432b4d65aa3-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-rd71d9bba4cd73fa1-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-reb5f5d7cf05e99e6-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Current Month Attendance KPI</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r7e1c373562024a1c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              {loadingKpi ? <p data-api-unique-id='employeedetailview-skeleton-with-logic-r93235f65a2e336f8-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Loading KPIs...</p> : kpi ? <>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r42147e7fb8cd1a49-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Present Days: {kpi.kpi_presentDays} (vs Prev: {kpi.kpi_prevPresentDays})</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r66dd80bf5cc94f50-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Absent Days: {kpi.kpi_absentDays} (vs Prev: {kpi.kpi_prevAbsentDays})</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-rf29c3014cd49eb02-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Late Hours: {kpi.kpi_lateHours} (vs Prev: {kpi.kpi_prevLateHours})</p>
                  <p data-api-unique-id='employeedetailview-skeleton-with-logic-r505e8a65dfd3bb5c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Early Leave Hours: {kpi.kpi_earlyLeaveHours} (vs Prev: {kpi.kpi_prevEarlyLeaveHours})</p>
                </> : <p data-api-unique-id='employeedetailview-skeleton-with-logic-ra03fb8e3efc0a5be-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>No KPI data available.</p>}
            </CardContent>
          </Card>

          {/* Section 4C: Tabbed Data Matrix */}
          <Tabs defaultValue="attendance" data-api-unique-id='employeedetailview-skeleton-with-logic-reedd0e287d4325a0-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <TabsList data-api-unique-id='employeedetailview-skeleton-with-logic-r143c21b77f9cb270-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <TabsTrigger value="attendance" data-api-unique-id='employeedetailview-skeleton-with-logic-rcbe8f0ff309c4527-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Recent Attendance</TabsTrigger>
              <TabsTrigger value="payroll" data-api-unique-id='employeedetailview-skeleton-with-logic-rc262dc58d51c9785-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Payroll History</TabsTrigger>
            </TabsList>

            {/* Tab 1 Panel: Recent Attendance */}
            <TabsContent value="attendance" data-api-unique-id='employeedetailview-skeleton-with-logic-r6e6b7ea10f19d299-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <Card data-api-unique-id='employeedetailview-skeleton-with-logic-rf8efbada26688152-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-rc860781e0cf9ccb9-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-r8dcce40a08811549-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Recent Attendance Records</CardTitle>
                  <Button variant="outline" onClick={handleViewFullAttendance} data-api-unique-id='employeedetailview-skeleton-with-logic-rac154ff0a0938905-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>View Full Attendance Log</Button>
                </CardHeader>
                <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r460b3594f63c2b0f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                  {loadingAttendance && !attendanceData ? <p data-api-unique-id='employeedetailview-skeleton-with-logic-rd5d417629415a6e7-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Loading attendance records...</p> : attendanceData?.list.length === 0 ? <p data-api-unique-id='employeedetailview-skeleton-with-logic-r740c655bca9c3c6f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>No attendance records found.</p> : <>
                      <Table data-api-unique-id='employeedetailview-skeleton-with-logic-r0f9228abf2648e2e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                        <TableHeader data-api-unique-id='employeedetailview-skeleton-with-logic-ra006337aab865143-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          <TableRow data-api-unique-id='employeedetailview-skeleton-with-logic-re884adfda1c1a4b0-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rad72bdb8ef2cbbb6-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Date</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-r9bdae147e9af2887-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Check-in</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rcdfcbd9c2bdb643d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Check-out</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-re086bb4ddad625f4-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Status</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-r3a3ba26144a5ed11-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Method</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rc24f77233388941f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Variances</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='employeedetailview-skeleton-with-logic-rf156dac01d381237-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          {attendanceData?.list.map(record => <TableRow key={record.attendance_id} data-api-unique-id='employeedetailview-skeleton-with-logic-r2deb13db10a6d897-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-rd7303b81b2469dea-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{extractDate(record.attendance_date)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-ra3eedbbf9b72a929-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{extractTime(record.attendance_checkInAt)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-rdd16eea6b32bf39e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{extractTime(record.attendance_checkOutAt)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-rd38593bfa3a6084e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                <Badge variant="outline" data-api-unique-id='employeedetailview-skeleton-with-logic-ra51499acc81a7a52-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{ATTENDANCE_STATUS_LABELS[record.attendance_status]}</Badge>
                              </TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-rdf44ed6ba83d0961-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{ATTENDANCE_METHOD_LABELS[record.attendance_method]}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r12f4b7655303a9e6-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                Late: {record.attendance_lateHours}h, Early: {record.attendance_earlyLeaveHours}h
                              </TableCell>
                            </TableRow>)}
                        </TableBody>
                      </Table>
                      <CardFooter data-api-unique-id='employeedetailview-skeleton-with-logic-r07399609f7f9ef2c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                        <Button variant="outline" disabled={attendancePage <= 1} onClick={() => setAttendancePage(p => p - 1)} data-api-unique-id='employeedetailview-skeleton-with-logic-r24f395fc69c2f5bf-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          Previous
                        </Button>
                        <span data-api-unique-id='employeedetailview-skeleton-with-logic-r2ee1d244de3e63ec-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Page {attendancePage}</span>
                        <Button variant="outline" disabled={!attendanceData || attendancePage * pageSize >= attendanceData.total} onClick={() => setAttendancePage(p => p + 1)} data-api-unique-id='employeedetailview-skeleton-with-logic-r8ddc0021ce42363d-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          Next
                        </Button>
                      </CardFooter>
                    </>}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2 Panel: Payroll History */}
            <TabsContent value="payroll" data-api-unique-id='employeedetailview-skeleton-with-logic-r8284c0f0d8f5ba06-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              <Card data-api-unique-id='employeedetailview-skeleton-with-logic-r480937b3c6aba610-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r1dfd84ed5704cf01-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='employeedetailview-skeleton-with-logic-rcc724f7f5beebafd-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Payroll History</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='employeedetailview-skeleton-with-logic-r092be77bc955c253-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                  {loadingPayroll && !payrollData ? <p data-api-unique-id='employeedetailview-skeleton-with-logic-r75a8b831c7845439-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Loading payroll history...</p> : payrollData?.list.length === 0 ? <p data-api-unique-id='employeedetailview-skeleton-with-logic-r0432c1ae60ab5190-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>No payroll history found.</p> : <>
                      <Table data-api-unique-id='employeedetailview-skeleton-with-logic-rafcb09ee9d4ecec4-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                        <TableHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r375757b98f12d66c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          <TableRow data-api-unique-id='employeedetailview-skeleton-with-logic-r4dc14cd4978fe570-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-r7b338b464ac3d827-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Period</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-r8ab4fdd866fc6521-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Base+Allowances</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rcd7e7d96f243cb8c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Deductions</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rab98bdaddb74c741-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Final Salary</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-rf60fcb3cf67807c6-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Status</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-red456894b81023db-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Payment Date</TableHead>
                            <TableHead data-api-unique-id='employeedetailview-skeleton-with-logic-r5db72b3bd012af64-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='employeedetailview-skeleton-with-logic-r2206a8ff356d5bf0-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          {payrollData?.list.map(record => <TableRow key={record.payroll_id} data-api-unique-id='employeedetailview-skeleton-with-logic-r6f1714490e54b0e9-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r10211bf45aaf8ab2-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{record.payroll_periodYear}/{record.payroll_periodMonth}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r76e0f314b8952659-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{formatCurrency(record.payroll_totalEarnings)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r997556ef533a04af-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{formatCurrency(record.payroll_totalDeductions)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r7e7aa5d31e0f921e-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{formatCurrency(record.payroll_finalSalary)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r748793d5265c52d3-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                <Badge variant={record.payroll_paymentStatus === 'PAID' ? 'default' : 'secondary'} data-api-unique-id='employeedetailview-skeleton-with-logic-rdff21e2659e64e88-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                  {PAYROLL_STATUS_LABELS[record.payroll_paymentStatus]}
                                </Badge>
                              </TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r230e336d8f6fb426-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>{extractDate(record.payroll_paymentDate)}</TableCell>
                              <TableCell data-api-unique-id='employeedetailview-skeleton-with-logic-r2cbdd657a83ce58c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                <Button variant="ghost" onClick={() => handleViewPayrollDetail(record.payroll_id)} data-api-unique-id='employeedetailview-skeleton-with-logic-ra79dbed15c445f52-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                                  View Details
                                </Button>
                              </TableCell>
                            </TableRow>)}
                        </TableBody>
                      </Table>
                      <CardFooter data-api-unique-id='employeedetailview-skeleton-with-logic-r8194b438b83c2546-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                        <Button variant="outline" disabled={payrollPage <= 1} onClick={() => setPayrollPage(p => p - 1)} data-api-unique-id='employeedetailview-skeleton-with-logic-r03339cbee6fb0af5-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          Previous
                        </Button>
                        <span data-api-unique-id='employeedetailview-skeleton-with-logic-r270fed2886ff7019-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Page {payrollPage}</span>
                        <Button variant="outline" disabled={!payrollData || payrollPage * pageSize >= payrollData.total} onClick={() => setPayrollPage(p => p + 1)} data-api-unique-id='employeedetailview-skeleton-with-logic-rad77bdd901080520-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
                          Next
                        </Button>
                      </CardFooter>
                    </>}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      {/* Modals & Overlays */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen} data-api-unique-id='employeedetailview-skeleton-with-logic-ra10f2eb52935d012-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='employeedetailview-skeleton-with-logic-r461d771d3d418191-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='employeedetailview-skeleton-with-logic-r56d5b2082176142c-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='employeedetailview-skeleton-with-logic-rd15e7d4d0a253137-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>Confirm Status Change</DialogTitle>
            <DialogDescription data-api-unique-id='employeedetailview-skeleton-with-logic-r4d9b71031c9c2549-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              Are you sure you want to change this employee&apos;s status to {targetStatus && EMPLOYEE_STATUS_LABELS[targetStatus]}?
              Changing to Inactive or Terminated will lock future attendances and payrolls.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='employeedetailview-skeleton-with-logic-r614642b62011bfc9-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setStatusDialogOpen(false)} disabled={updatingStatus} data-api-unique-id='employeedetailview-skeleton-with-logic-r9edabccdf1efad42-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button onClick={handleConfirmStatusUpdate} disabled={updatingStatus} data-api-unique-id='employeedetailview-skeleton-with-logic-r959c3c673f1ce96f-s14338823' data-api-unique-page-name='src/backend/components/EmployeeDetailView_skeleton_with_logic'>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>;
}