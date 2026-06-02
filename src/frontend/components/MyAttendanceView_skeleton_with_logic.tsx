'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { MyAttendance } from '@/frontend/route-params';
import type { GetMyAttendanceDashboardOutput, GetMyAttendanceHistoryOutput, AttendanceStatus, AttendanceMethod } from '@/frontend/actions/MyAttendance';
import { getMyAttendanceDashboard, getMyAttendanceHistory, checkIn, checkOut } from '@/frontend/actions/MyAttendance';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
const METHOD_LABELS: Record<AttendanceMethod, string> = {
  MANUAL: 'Manual Entry',
  QR: 'QR Scan',
  SELF_SERVICE: 'Self Service'
};

// ===== 页面入参 =====
const getParams = MyAttendance.getParams;
type FilterFormFields = {
  month: string;
  startDate: string;
  endDate: string;
};
export default function MyAttendancePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = getParams(searchParams);

  // ===== State =====
  const [dashboardData, setDashboardData] = useState<GetMyAttendanceDashboardOutput | null>(null);
  const [historyData, setHistoryData] = useState<GetMyAttendanceHistoryOutput | null>(null);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    month: params.month || '',
    startDate: params.startDate || '',
    endDate: params.endDate || ''
  });
  const isComposingRef = useRef(false);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FilterFormFields,>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const loadDashboard = useCallback(async () => {
    setIsDashboardLoading(true);
    try {
      const data = await getMyAttendanceDashboard();
      setDashboardData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load dashboard');
    } finally {
      setIsDashboardLoading(false);
    }
  }, []);
  const loadHistory = useCallback(async () => {
    setIsHistoryLoading(true);
    try {
      const data = await getMyAttendanceHistory({
        month: params.month || undefined,
        startDate: params.startDate || undefined,
        endDate: params.endDate || undefined
      });
      setHistoryData(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load history');
    } finally {
      setIsHistoryLoading(false);
    }
  }, [params.month, params.startDate, params.endDate]);
  const handleCheckIn = async () => {
    setIsActionLoading(true);
    try {
      await checkIn();
      toast.success('Checked in successfully.');
      loadDashboard();
      loadHistory();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Check-in failed');
    } finally {
      setIsActionLoading(false);
    }
  };
  const handleCheckOut = async () => {
    setIsActionLoading(true);
    try {
      await checkOut();
      toast.success('Checked out successfully.');
      loadDashboard();
      loadHistory();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Check-out failed');
    } finally {
      setIsActionLoading(false);
    }
  };
  const applyMonthFilter = () => {
    if (filterForm.month) {
      MyAttendance.navigateToWithMonth(router, {
        month: filterForm.month
      });
    } else {
      MyAttendance.navigateToDefault(router);
    }
  };
  const applyDateRangeFilter = () => {
    if (filterForm.startDate && filterForm.endDate) {
      MyAttendance.navigateToWithDateRange(router, {
        startDate: filterForm.startDate,
        endDate: filterForm.endDate
      });
    } else {
      toast.error('Please select both start and end dates.');
    }
  };
  const clearFilters = () => {
    setFilterForm({
      month: '',
      startDate: '',
      endDate: ''
    });
    MyAttendance.navigateToDefault(router);
  };

  // ===== Effects =====
  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);
  useEffect(() => {
    setFilterForm({
      month: params.month || '',
      startDate: params.startDate || '',
      endDate: params.endDate || ''
    });
  }, [params.month, params.startDate, params.endDate]);

  // ===== Derived State =====
  const canCheckIn = dashboardData?.todayStatus.attendance_id === null;
  const canCheckOut = dashboardData?.todayStatus.attendance_id !== null && dashboardData?.todayStatus.attendance_checkOutAt === null;

  // ===== Render =====
  if (isDashboardLoading && !dashboardData) {
    return <main data-api-unique-id='myattendanceview-skeleton-with-logic-r2625ddd75c68d567-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <p data-api-unique-id='myattendanceview-skeleton-with-logic-rd7ee226b8ec84485-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Loading Personal Telemetry Data...</p>
      </main>;
  }
  if (!dashboardData) {
    return <main data-api-unique-id='myattendanceview-skeleton-with-logic-r19cc2d8a78dc49a4-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <p data-api-unique-id='myattendanceview-skeleton-with-logic-r40709596ad3b56cd-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Failed to initialize matrix. Please contact administration.</p>
        <Button onClick={loadDashboard} data-api-unique-id='myattendanceview-skeleton-with-logic-rdf33d4a5841f4f9b-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Retry</Button>
      </main>;
  }
  return <main data-api-unique-id='myattendanceview-skeleton-with-logic-rd70f2c5a83d3acc9-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
      {/* 1. Hero Section */}
      <header data-api-unique-id='myattendanceview-skeleton-with-logic-rdc087e321d7a79cb-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <h1 data-api-unique-id='myattendanceview-skeleton-with-logic-rc983f5c444658ad2-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Personal Telemetry & Attendance Matrix</h1>
        <p data-api-unique-id='myattendanceview-skeleton-with-logic-r8bafaa3414f90696-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Monitor shift compliance, log physical presence, and review temporal analytics securely within the central factory grid.</p>
        <hr data-api-unique-id='myattendanceview-skeleton-with-logic-r70d17c428929177c-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' />
      </header>

      {/* 2. Top Bento Row: Live Command Center */}
      <section data-api-unique-id='myattendanceview-skeleton-with-logic-r9150df053c5724b0-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <Card data-api-unique-id='myattendanceview-skeleton-with-logic-r17d4d865a462a31a-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myattendanceview-skeleton-with-logic-r1ded81cfa87b5d3e-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myattendanceview-skeleton-with-logic-r7cbbb913002a3213-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Current Cycle Status</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myattendanceview-skeleton-with-logic-r12fc21e0e4cac56d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <div data-api-unique-id='myattendanceview-skeleton-with-logic-raeeb842e9cfe2055-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
              <h3 data-api-unique-id='myattendanceview-skeleton-with-logic-r707a536225a45469-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Shift Telemetry</h3>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r0a3f95813a5c8212-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Shift Code: {dashboardData.shift.shift_code}</p>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r9e4b9b2fd9203c59-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Shift Name: {dashboardData.shift.shift_name}</p>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-rf7285357d35fcce9-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Scheduled Window: {dashboardData.shift.shift_startTime} - {dashboardData.shift.shift_endTime}</p>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r48444cc618937afe-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Working Hours: {dashboardData.shift.shift_workingHours}</p>
              <div data-api-unique-id='myattendanceview-skeleton-with-logic-r9ead42b0893fc082-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <Badge variant="outline" data-api-unique-id='myattendanceview-skeleton-with-logic-rc99758d3a38eb077-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Late Grace: {dashboardData.shift.shift_lateGraceMinutes} min</Badge>
                <Badge variant="outline" data-api-unique-id='myattendanceview-skeleton-with-logic-r627dfcfeaa2849b0-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Early Leave: {dashboardData.shift.shift_earlyLeaveMinutes} min</Badge>
              </div>
            </div>

            <div data-api-unique-id='myattendanceview-skeleton-with-logic-r69c8f02648b1a65e-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
              <h3 data-api-unique-id='myattendanceview-skeleton-with-logic-r2b7b5876882050e4-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Live Status Indicator</h3>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r189296c4fa0e4908-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                Status: {dashboardData.todayStatus.attendance_status ? STATUS_LABELS[dashboardData.todayStatus.attendance_status] : 'PENDING CHECK-IN'}
              </p>
              {dashboardData.todayStatus.attendance_checkInAt && <p data-api-unique-id='myattendanceview-skeleton-with-logic-rbc9ab188fbb0407f-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Checked In At: {new Date(dashboardData.todayStatus.attendance_checkInAt).toLocaleTimeString()}</p>}
              {dashboardData.todayStatus.attendance_checkOutAt && <p data-api-unique-id='myattendanceview-skeleton-with-logic-r456518d6248d589d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Checked Out At: {new Date(dashboardData.todayStatus.attendance_checkOutAt).toLocaleTimeString()}</p>}
            </div>

            <div data-api-unique-id='myattendanceview-skeleton-with-logic-r143684ca6c9a80fe-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
              <Button onClick={handleCheckIn} disabled={!canCheckIn || isActionLoading} data-api-unique-id='myattendanceview-skeleton-with-logic-rdedc8ae749f457df-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                CHECK IN
              </Button>
              <Button variant="outline" onClick={handleCheckOut} disabled={!canCheckOut || isActionLoading} data-api-unique-id='myattendanceview-skeleton-with-logic-r1c9f781daec9cbf6-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                CHECK OUT
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card data-api-unique-id='myattendanceview-skeleton-with-logic-r517fddabdac08a16-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myattendanceview-skeleton-with-logic-r8e35294358d8544b-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myattendanceview-skeleton-with-logic-r903c5616c5bab7a0-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Access Credential</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myattendanceview-skeleton-with-logic-re1e1b1dd2b5b7ad8-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <img src={dashboardData.identity.employee_qrCode || ''} alt={`QR Code for ${dashboardData.identity.employee_fullName}`} data-api-unique-id='myattendanceview-skeleton-with-logic-r0d0eaa1563e89588-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' />
            <footer data-api-unique-id='myattendanceview-skeleton-with-logic-r13fd29dc7d30e701-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r09b677305ed7b565-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>ID: {dashboardData.identity.employee_code}</p>
              <p data-api-unique-id='myattendanceview-skeleton-with-logic-r0e27d7fb3af32230-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Name: {dashboardData.identity.employee_fullName}</p>
            </footer>
          </CardContent>
        </Card>
      </section>

      {/* 3. Middle Bento Row: Temporal Analytics */}
      <section data-api-unique-id='myattendanceview-skeleton-with-logic-r519b261376fd0ccc-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <Card data-api-unique-id='myattendanceview-skeleton-with-logic-rf287b2bb9a6c317a-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myattendanceview-skeleton-with-logic-rc19614186b078809-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myattendanceview-skeleton-with-logic-r91ce61cff469eed4-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Temporal Analytics & Controls</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myattendanceview-skeleton-with-logic-rad4eba4c9c223e8f-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <Tabs defaultValue="month" data-api-unique-id='myattendanceview-skeleton-with-logic-r4bbc8db4286ddbf3-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
              <TabsList data-api-unique-id='myattendanceview-skeleton-with-logic-rd3b7cfceaa7af023-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <TabsTrigger value="month" data-api-unique-id='myattendanceview-skeleton-with-logic-r85dcb3d7f5db3888-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Month Filter</TabsTrigger>
                <TabsTrigger value="range" data-api-unique-id='myattendanceview-skeleton-with-logic-rcae9fe8f4a555a6e-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Custom Range Filter</TabsTrigger>
              </TabsList>
              
              <TabsContent value="month" data-api-unique-id='myattendanceview-skeleton-with-logic-r0de3bf569da17e5d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <div data-api-unique-id='myattendanceview-skeleton-with-logic-r1ee271bae9978b08-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  <Label data-api-unique-id='myattendanceview-skeleton-with-logic-rbbe145be807cc6fd-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Select Month</Label>
                  <Input type="month" value={filterForm.month} onChange={e => handleFormFieldChange('month', e.target.value)} data-api-unique-id='myattendanceview-skeleton-with-logic-rf4f6609ed46cfc63-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' />
                  <Button onClick={applyMonthFilter} data-api-unique-id='myattendanceview-skeleton-with-logic-rddfe0afbc98d2184-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Apply Filter</Button>
                  <Button variant="ghost" onClick={clearFilters} data-api-unique-id='myattendanceview-skeleton-with-logic-r71b760686f8d71a0-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Clear</Button>
                </div>
              </TabsContent>
              
              <TabsContent value="range" data-api-unique-id='myattendanceview-skeleton-with-logic-r00182b8a64fca14d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <div data-api-unique-id='myattendanceview-skeleton-with-logic-rc8846720869aaf30-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  <Label data-api-unique-id='myattendanceview-skeleton-with-logic-r8d350a6598f84c91-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Start Date</Label>
                  <Input type="date" value={filterForm.startDate} onChange={e => handleFormFieldChange('startDate', e.target.value)} data-api-unique-id='myattendanceview-skeleton-with-logic-ra006662bdcc7a48b-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' />
                  <Label data-api-unique-id='myattendanceview-skeleton-with-logic-r77eeb0ec50b308ee-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>End Date</Label>
                  <Input type="date" value={filterForm.endDate} onChange={e => handleFormFieldChange('endDate', e.target.value)} data-api-unique-id='myattendanceview-skeleton-with-logic-r57769977016f0912-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' />
                  <Button onClick={applyDateRangeFilter} data-api-unique-id='myattendanceview-skeleton-with-logic-r075a5d4fac5b4dac-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Apply Filter</Button>
                  <Button variant="ghost" onClick={clearFilters} data-api-unique-id='myattendanceview-skeleton-with-logic-r788b56a67db69fc3-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Clear</Button>
                </div>
              </TabsContent>
            </Tabs>

            {isHistoryLoading ? <p data-api-unique-id='myattendanceview-skeleton-with-logic-rd52695a2cc5c5bee-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Loading analytics data...</p> : historyData ? <div data-api-unique-id='myattendanceview-skeleton-with-logic-rfba04a5944ca537d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <div data-api-unique-id='myattendanceview-skeleton-with-logic-r16d67ed75c2407c1-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  <h3 data-api-unique-id='myattendanceview-skeleton-with-logic-re3e4e6c37e2cac2b-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Quick Stats</h3>
                  <Badge data-api-unique-id='myattendanceview-skeleton-with-logic-r6930a94fae253d58-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Present: {historyData.stats.stat_totalPresent}</Badge>
                  <Badge variant="destructive" data-api-unique-id='myattendanceview-skeleton-with-logic-rc6f823b52bc0094f-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Late: {historyData.stats.stat_totalLate}</Badge>
                  <Badge variant="secondary" data-api-unique-id='myattendanceview-skeleton-with-logic-rac64a4c449f96349-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Absent: {historyData.stats.stat_totalAbsent}</Badge>
                  <Badge variant="outline" data-api-unique-id='myattendanceview-skeleton-with-logic-rf88b445c6f85e78c-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Early Leave: {historyData.stats.stat_totalEarlyLeave}</Badge>
                </div>

                <div data-api-unique-id='myattendanceview-skeleton-with-logic-r6ffa0fdb8485494d-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  <h3 data-api-unique-id='myattendanceview-skeleton-with-logic-rcb9b6747a1f759c3-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Calendar Grid</h3>
                  {historyData.records.length === 0 ? <p data-api-unique-id='myattendanceview-skeleton-with-logic-r0d6ea2ee481e34cf-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>No telemetry data recorded for this sequence.</p> : <div data-api-unique-id='myattendanceview-skeleton-with-logic-r3ea957f15e8e4f9a-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                      {historyData.records.map((record, index) => <Card key={record.attendance_id} data-api-unique-id='myattendanceview-skeleton-with-logic-r74e0f676bbecb7ca-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                          <CardHeader data-api-unique-id='myattendanceview-skeleton-with-logic-refad6fb5aa7f6170-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                            <CardDescription data-api-unique-id='myattendanceview-skeleton-with-logic-r871ad6111ee927ca-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyData.records-${index}-attendance_date`} data-api-map-var-name='record'>{record.attendance_date}</CardDescription>
                          </CardHeader>
                          <CardContent data-api-unique-id='myattendanceview-skeleton-with-logic-r6cc797248b46e99c-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                            <p data-api-unique-id='myattendanceview-skeleton-with-logic-rdbb3f3eb54a884ad-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>Status: {STATUS_LABELS[record.attendance_status]}</p>
                            {record.attendance_checkInAt && <p data-api-unique-id='myattendanceview-skeleton-with-logic-rc438381bb42056c2-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>In: {new Date(record.attendance_checkInAt).toLocaleTimeString()}</p>}
                            {record.attendance_checkOutAt && <p data-api-unique-id='myattendanceview-skeleton-with-logic-rbd740a78c7841910-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>Out: {new Date(record.attendance_checkOutAt).toLocaleTimeString()}</p>}
                          </CardContent>
                        </Card>)}
                    </div>}
                </div>
              </div> : null}
          </CardContent>
        </Card>
      </section>

      {/* 4. Bottom Bento Row: Raw Telemetry Ledger */}
      <section data-api-unique-id='myattendanceview-skeleton-with-logic-rc4c29dd5e0be2b73-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
        <Card data-api-unique-id='myattendanceview-skeleton-with-logic-r19eafa6857738bf1-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myattendanceview-skeleton-with-logic-r5f16896dde1c4ceb-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myattendanceview-skeleton-with-logic-r6c8e4cb33580b69a-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Attendance History Ledger</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myattendanceview-skeleton-with-logic-ra80ff52a34efb943-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
            {isHistoryLoading ? <p data-api-unique-id='myattendanceview-skeleton-with-logic-re30e72e6b3c56770-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Loading ledger...</p> : historyData && historyData.records.length > 0 ? <Table data-api-unique-id='myattendanceview-skeleton-with-logic-r1ddc02a32f6a945f-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='myattendanceview-skeleton-with-logic-r0027c65d05fe7be2-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='myattendanceview-skeleton-with-logic-r3144004bd784f7ab-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='myattendanceview-skeleton-with-logic-r52cadbf8252b9cbf-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Date</TableHead>
                    <TableHead data-api-unique-id='myattendanceview-skeleton-with-logic-rb04d9fb404c8faa9-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Check-in Timestamp</TableHead>
                    <TableHead data-api-unique-id='myattendanceview-skeleton-with-logic-r24f632d436cb03bc-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Check-out Timestamp</TableHead>
                    <TableHead data-api-unique-id='myattendanceview-skeleton-with-logic-r3130e80034c0a1b1-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Variance</TableHead>
                    <TableHead data-api-unique-id='myattendanceview-skeleton-with-logic-r6731331d27811670-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>Final Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='myattendanceview-skeleton-with-logic-rbec1e2c7361ddef4-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>
                  {historyData.records.map((record, index) => <TableRow key={record.attendance_id} data-api-unique-id='myattendanceview-skeleton-with-logic-r37cb84a991076f22-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='myattendanceview-skeleton-with-logic-r78542c085705f131-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyData.records-${index}-attendance_date`} data-api-map-var-name='record'>{record.attendance_date}</TableCell>
                      <TableCell data-api-unique-id='myattendanceview-skeleton-with-logic-rd03ec685f3b5bae6-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>{record.attendance_checkInAt ? new Date(record.attendance_checkInAt).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell data-api-unique-id='myattendanceview-skeleton-with-logic-rf66c14fb4f72bda2-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>{record.attendance_checkOutAt ? new Date(record.attendance_checkOutAt).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell data-api-unique-id='myattendanceview-skeleton-with-logic-r2ea9659801111164-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                        {record.attendance_lateHours > 0 && <p data-api-unique-id='myattendanceview-skeleton-with-logic-ra3ae87863e1a3325-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyData.records-${index}-attendance_lateHours`} data-api-map-var-name='record'>Late: {record.attendance_lateHours}h</p>}
                        {record.attendance_earlyLeaveHours > 0 && <p data-api-unique-id='myattendanceview-skeleton-with-logic-r94e631ddb9dc39a3-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`historyData.records-${index}-attendance_earlyLeaveHours`} data-api-map-var-name='record'>Early: {record.attendance_earlyLeaveHours}h</p>}
                        {record.attendance_lateHours === 0 && record.attendance_earlyLeaveHours === 0 && '-'}
                      </TableCell>
                      <TableCell data-api-unique-id='myattendanceview-skeleton-with-logic-r6e186a1796adf953-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge data-api-unique-id='myattendanceview-skeleton-with-logic-r4d12ae0df40fe271-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[record.attendance_status]}</Badge>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table> : <p data-api-unique-id='myattendanceview-skeleton-with-logic-rc1b18603c5fe39e0-s2045946672' data-api-unique-page-name='src/frontend/components/MyAttendanceView_skeleton_with_logic'>No telemetry data recorded for this sequence.</p>}
          </CardContent>
        </Card>
      </section>
    </main>;
}