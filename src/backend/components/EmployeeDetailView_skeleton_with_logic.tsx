'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EmployeeDetail, EmployeeEdit, AttendanceRecords, PayrollDetail } from '@/backend/route-params';
import { getEmployeeDetail, getEmployeeMonthlyKpi, getEmployeeRecentAttendance, getEmployeePayrollHistory, updateEmployeeStatus } from '@/backend/actions/EmployeeDetail';
import type { EmployeeStatus, AttendanceStatus, AttendanceMethod, PayrollPaymentStatus, EmployeeProfile, EmployeeMonthlyKpiOutput, AttendanceRecordItem, PayrollHistoryItem } from '@/backend/actions/EmployeeDetail';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
  const { employeeId } = EmployeeDetail.getParams(searchParams);

  const [detail, setDetail] = useState<EmployeeProfile | null>(null);
  const [kpi, setKpi] = useState<EmployeeMonthlyKpiOutput | null>(null);
  const [attendanceData, setAttendanceData] = useState<{ list: AttendanceRecordItem[]; total: number; } | null>(null);
  const [payrollData, setPayrollData] = useState<{ list: PayrollHistoryItem[]; total: number; } | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(true);
  const [loadingKpi, setLoadingKpi] = useState(true);
  const [loadingAttendance, setLoadingAttendance] = useState(true);
  const [loadingPayroll, setLoadingPayroll] = useState(true);
  const [attendancePage, setAttendancePage] = useState(1);
  const [payrollPage, setPayrollPage] = useState(1);
  const pageSize = 10;
  const [showSensitive, setShowSensitive] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [targetStatus, setTargetStatus] = useState<EmployeeStatus | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loadDetail = useCallback(async () => {
    if (!employeeId) return;
    try {
      setLoadingDetail(true);
      const data = await getEmployeeDetail({ employeeId });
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
      const data = await getEmployeeMonthlyKpi({ employeeId });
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
      const data = await getEmployeeRecentAttendance({ employeeId, page: attendancePage, pageSize });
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
      const data = await getEmployeePayrollHistory({ employeeId, page: payrollPage, pageSize });
      setPayrollData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load payroll history");
    } finally {
      setLoadingPayroll(false);
    }
  }, [employeeId, payrollPage]);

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

  const handleEditProfile = useCallback(() => {
    if (employeeId) {
      EmployeeEdit.navigateToWithEmployeeId(router, { employeeId });
    }
  }, [employeeId, router]);

  const handleDownloadQr = useCallback(() => {
    if (!detail?.employee_qrCode) return;
    const svg = document.getElementById("employee-qr-code");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR_${detail.employee_code}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
    toast.success("QR Code download initiated");
  }, [detail]);

  const handleOpenStatusDialog = useCallback((status: EmployeeStatus) => {
    setTargetStatus(status);
    setStatusDialogOpen(true);
  }, []);

  const handleConfirmStatusUpdate = useCallback(async () => {
    if (!employeeId || !targetStatus) return;
    try {
      setUpdatingStatus(true);
      await updateEmployeeStatus({ employeeId, status: targetStatus });
      toast.success("Status updated successfully");
      setStatusDialogOpen(false);
      loadDetail();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  }, [employeeId, targetStatus, loadDetail]);

  const formatCurrency = useCallback((amount: number | undefined | null) => {
    if (amount === undefined || amount === null) return '-';
    return showSensitive ? amount.toFixed(2) : '***';
  }, [showSensitive]);

  const extractDate = useCallback((isoString: string | null | undefined) => {
    if (!isoString) return '-';
    return isoString.substring(0, 10);
  }, []);

  if (loadingDetail && !detail) return <div>Loading employee profile...</div>;
  if (!detail) return <div>Employee profile not found.</div>;

  const isInactiveOrTerminated = detail.employee_status === 'INACTIVE' || detail.employee_status === 'TERMINATED';

  return (
    <div className="space-y-6 p-6">
      {isInactiveOrTerminated && (
        <Alert variant="destructive">
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>
            This employee is currently {EMPLOYEE_STATUS_LABELS[detail.employee_status]}. 
            Attendance check-ins and new payroll generation are locked.
          </AlertDescription>
        </Alert>
      )}

      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold">{detail.employee_fullName}</h1>
          <Badge variant={detail.employee_status === 'ACTIVE' ? 'default' : 'secondary'}>
            {EMPLOYEE_STATUS_LABELS[detail.employee_status]}
          </Badge>
        </div>
        <div className="flex space-x-2">
          <Button onClick={handleEditProfile}>Edit Profile</Button>
          <Button variant="outline" onClick={handleDownloadQr}>Download QR</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">More Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('ACTIVE')} disabled={detail.employee_status === 'TERMINATED'}>Mark as Active</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('ON_LEAVE')} disabled={detail.employee_status === 'TERMINATED'}>Mark as On Leave</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('INACTIVE')} disabled={detail.employee_status === 'TERMINATED'}>Suspend / Inactive</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpenStatusDialog('TERMINATED')} disabled={detail.employee_status === 'TERMINATED'}>Terminate</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={detail.employee_profileImageUrl || undefined} />
                <AvatarFallback>{detail.employee_fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{detail.employee_fullName}</CardTitle>
                <CardDescription>{detail.employee_position} | {detail.employee_department}</CardDescription>
                <p className="text-sm text-muted-foreground">Code: {detail.employee_code}</p>
              </div>
            </div>
            <div className="bg-white p-2 rounded-lg shadow-sm border">
              <QRCode id="employee-qr-code" value={detail.employee_qrCode || ""} size={100} level="H" />
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 pt-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">National ID</p>
              <p>{detail.employee_nationalId}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Hire Date</p>
              <p>{extractDate(detail.employee_hireDate)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Base Salary</p>
              <div className="flex items-center space-x-2">
                <p>{formatCurrency(detail.employee_baseSalary)}</p>
                <Button variant="ghost" size="sm" onClick={() => setShowSensitive(!showSensitive)}>
                  {showSensitive ? 'Hide' : 'Show'}
                </Button>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Shift</p>
              <p>{detail.shift_name} ({detail.shift_startTime} - {detail.shift_endTime})</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Stats (This Month)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Present Days</span>
              <Badge>{kpi?.present_days || 0}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Late Days</span>
              <Badge variant="destructive">{kpi?.late_days || 0}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Absent Days</span>
              <Badge variant="outline">{kpi?.absent_days || 0}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="attendance">
        <TabsList>
          <TabsTrigger value="attendance">Recent Attendance</TabsTrigger>
          <TabsTrigger value="payroll">Payroll History</TabsTrigger>
        </TabsList>
        <TabsContent value="attendance">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceData?.list.map((item) => (
                    <TableRow key={item.attendance_id}>
                      <TableCell>{extractDate(item.attendance_date)}</TableCell>
                      <TableCell>{item.check_in_at ? new Date(item.check_in_at).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell>{item.check_out_at ? new Date(item.check_out_at).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell>
                        <Badge variant={item.status === 'PRESENT' ? 'default' : 'destructive'}>
                          {ATTENDANCE_STATUS_LABELS[item.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>{ATTENDANCE_METHOD_LABELS[item.method]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Employee Status</DialogTitle>
            <DialogDescription>
              Are you sure you want to change the status to {targetStatus ? EMPLOYEE_STATUS_LABELS[targetStatus] : ''}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleConfirmStatusUpdate} disabled={updatingStatus}>
              {updatingStatus ? 'Updating...' : 'Confirm'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
