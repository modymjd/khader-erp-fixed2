'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { AttendanceRecords, EmployeeDetail } from '@/backend/route-params';

// Types
import type { AttendanceStatus, AttendanceMethod, AttendanceItem, AttendanceExceptionItem, ShiftOption, DashboardStats, GetTodayAttendanceListInput } from '@/backend/actions/AttendanceDashboard';

// Actions
import { getDashboardStats, getShiftOptions, getTodayAttendanceList, getExceptionsList, processCheckIn, processCheckOut, addAttendanceNote, escalateException, escalateAllExceptions } from '@/backend/actions/AttendanceDashboard';

// Shadcn UI components (simulated standard exports)
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

// ===== Enum Maps =====
const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
const METHOD_LABELS: Record<AttendanceMethod, string> = {
  MANUAL: 'Manual',
  QR: 'QR Code',
  SELF_SERVICE: 'Self Service'
};

// ===== Form Types =====
interface EntryFormFields {
  identifier: string;
  actionType: 'CHECK_IN' | 'CHECK_OUT';
}
interface FilterFormFields {
  keyword: string;
  status: AttendanceStatus | 'ALL';
  shift_id: string | 'ALL';
}
export default function AttendanceDashboardPage() {
  const router = useRouter();

  // ===== State: Global / Clock =====
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // ===== State: Data =====
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [shifts, setShifts] = useState<ShiftOption[]>([]);
  const [exceptions, setExceptions] = useState<AttendanceExceptionItem[]>([]);
  const [attendanceList, setAttendanceList] = useState<AttendanceItem[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);

  // ===== State: UI & Forms =====
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 20;
  const [entryForm, setEntryForm] = useState<EntryFormFields>({
    identifier: '',
    actionType: 'CHECK_IN'
  });
  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    keyword: '',
    status: 'ALL',
    shift_id: 'ALL'
  });
  const [noteDialog, setNoteDialog] = useState<{
    isOpen: boolean;
    attendanceId: string;
    notes: string;
  }>({
    isOpen: false,
    attendanceId: '',
    notes: ''
  });

  // ===== State: Loading Indicators =====
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isListLoading, setIsListLoading] = useState<boolean>(false);
  const [isSubmittingEntry, setIsSubmittingEntry] = useState<boolean>(false);
  const [isEscalating, setIsEscalating] = useState<boolean>(false);
  const [isAddingNote, setIsAddingNote] = useState<boolean>(false);

  // ===== Clock Effect =====
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // ===== Data Fetching =====
  const loadDashboardOverview = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [statsData, exceptionsData, shiftsData] = await Promise.all([getDashboardStats(), getExceptionsList(), getShiftOptions()]);
      setStats(statsData.stats);
      setExceptions(exceptionsData.exceptions);
      setShifts(shiftsData.shifts);
    } catch (error: any) {
      toast(error.message || 'Failed to load dashboard overview');
    } finally {
      setIsRefreshing(false);
    }
  }, []);
  const loadAttendanceList = useCallback(async (page: number, filters: FilterFormFields) => {
    setIsListLoading(true);
    try {
      const payload: GetTodayAttendanceListInput = {
        page,
        page_size: pageSize
      };
      if (filters.keyword.trim()) payload.keyword = filters.keyword.trim();
      if (filters.status !== 'ALL') payload.status = filters.status;
      if (filters.shift_id !== 'ALL') payload.shift_id = filters.shift_id;
      const data = await getTodayAttendanceList(payload);
      setAttendanceList(data.list);
      setTotalRecords(data.total);
    } catch (error: any) {
      toast(error.message || 'Failed to load attendance records');
    } finally {
      setIsListLoading(false);
    }
  }, [pageSize]);

  // Initial Load
  useEffect(() => {
    loadDashboardOverview();
    loadAttendanceList(1, filterForm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ===== Event Handlers =====

  // Scenario B: Pure state update for Entry Form
  const handleEntryFormChange = <K extends keyof EntryFormFields,>(field: K, value: EntryFormFields[K]) => {
    setEntryForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Scenario B: Pure state update for Filters
  const handleFilterChange = <K extends keyof FilterFormFields,>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleFilterSubmit = () => {
    setCurrentPage(1);
    loadAttendanceList(1, filterForm);
  };
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    loadAttendanceList(newPage, filterForm);
  };
  const handleManualSync = () => {
    loadDashboardOverview();
    loadAttendanceList(currentPage, filterForm);
  };
  const handleEntrySubmit = async (method: AttendanceMethod) => {
    if (!entryForm.identifier.trim()) {
      toast('Please enter an employee identifier or scan QR');
      return;
    }
    setIsSubmittingEntry(true);
    try {
      if (entryForm.actionType === 'CHECK_IN') {
        await processCheckIn({
          identifier: entryForm.identifier.trim(),
          method
        });
        toast('Check-in successful');
      } else {
        await processCheckOut({
          identifier: entryForm.identifier.trim(),
          method
        });
        toast('Check-out successful');
      }

      // Reset form and reload
      setEntryForm(prev => ({
        ...prev,
        identifier: ''
      }));
      loadDashboardOverview();
      loadAttendanceList(currentPage, filterForm);
    } catch (error: any) {
      toast(error.message || 'Operation failed');
    } finally {
      setIsSubmittingEntry(false);
    }
  };
  const handleEscalateSingle = async (employeeId: string) => {
    setIsEscalating(true);
    try {
      await escalateException({
        employee_id: employeeId
      });
      toast('Exception escalated successfully');
      loadDashboardOverview();
      loadAttendanceList(currentPage, filterForm);
    } catch (error: any) {
      toast(error.message || 'Escalation failed');
    } finally {
      setIsEscalating(false);
    }
  };
  const handleEscalateAll = async () => {
    if (exceptions.length === 0) return;
    setIsEscalating(true);
    try {
      const res = await escalateAllExceptions();
      toast(`Successfully escalated ${res.escalated_count} exceptions`);
      loadDashboardOverview();
      loadAttendanceList(currentPage, filterForm);
    } catch (error: any) {
      toast(error.message || 'Batch escalation failed');
    } finally {
      setIsEscalating(false);
    }
  };
  const handleSaveNote = async () => {
    if (!noteDialog.notes.trim()) {
      toast('Note content cannot be empty');
      return;
    }
    setIsAddingNote(true);
    try {
      await addAttendanceNote({
        attendance_id: noteDialog.attendanceId,
        notes: noteDialog.notes.trim()
      });
      toast('Note saved successfully');
      setNoteDialog({
        isOpen: false,
        attendanceId: '',
        notes: ''
      });
      loadAttendanceList(currentPage, filterForm);
    } catch (error: any) {
      toast(error.message || 'Failed to save note');
    } finally {
      setIsAddingNote(false);
    }
  };
  const navigateToEmployee = (employeeId: string) => {
    EmployeeDetail.navigateToWithEmployeeId(router, {
      employeeId
    });
  };
  const navigateToHistory = (employeeId: string) => {
    AttendanceRecords.navigateToWithEmployeeId(router, {
      employeeId
    });
  };

  // ===== Render Helpers =====
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  return <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r89ba016abeb1eec3-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
      {/* 1. Page Header Module */}
      <header data-api-unique-id='attendancedashboardview-skeleton-with-logic-r37d369774ed57880-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc5d152e771d02590-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='attendancedashboardview-skeleton-with-logic-r916de7124efca525-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Attendance Control Center</h2>
          <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rd259024cec29d37b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{currentTime.toLocaleString()}</p>
        </div>
        <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r02f8cad814370281-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <Button variant="outline" onClick={() => toast('Export feature is being generated...')} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5e45aaa4f87bbc05-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            Export Today
          </Button>
          <Button variant="default" onClick={handleManualSync} disabled={isRefreshing} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r4cd8789688f0fce4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            {isRefreshing ? 'Syncing...' : 'Manual Sync'}
          </Button>
        </div>
      </header>

      {/* 2. Daily KPI Overview Section */}
      <section data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5d1ccfd7c4eaf087-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
        {stats ? <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r11b0bc4925b5cfef-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r985e92241c88172b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r500cc69fe4efa4c1-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9596322923d638c6-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>PRESENT</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r09aa51841dfe1a05-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf8f96e83a3bf6a94-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{stats.present_count}</p>
              </CardContent>
            </Card>
            
            <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r527f693d902cef7a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8b28285c885224d3-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r0d33c9025b9f5394-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>LATE</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-recf1ed1bcd43319b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rec582a45dbc5d8e7-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{stats.late_count}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r3894066df3665557-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9276e2e863a7b1e2-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-reffd26964825e31c-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>ABSENT</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-rfb91280fd1103d55-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-r639bfc7d05e55e02-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{stats.absent_count}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-rbddf15050e66f8d5-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r00e6b5fdd017de14-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r055c3f2b5c550af4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>EARLY LEAVE</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra46f9cc8b7ed84e2-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rdd43fe44ab314dd0-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{stats.early_leave_count}</p>
              </CardContent>
            </Card>
          </div> : <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rd8d686f89a903566-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Loading statistics...</p>}
      </section>

      {/* 3. Operation & Alert Center Section */}
      <section data-api-unique-id='attendancedashboardview-skeleton-with-logic-r82199a726233e040-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
        {/* Left Panel: Operation */}
        <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r36efa338ac0ec40e-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-raa271f73873b3c34-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r67487ce48d5209a4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Attendance Entry Hub</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r40ef4fc4aa093617-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <Tabs defaultValue="MANUAL" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9b6c1fa4a65ee7ec-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <TabsList data-api-unique-id='attendancedashboardview-skeleton-with-logic-r13179601585113b3-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <TabsTrigger value="MANUAL" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r12ea371492ff4190-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Manual Entry</TabsTrigger>
                <TabsTrigger value="QR" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r39758aa52149ed30-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>QR Scanner</TabsTrigger>
              </TabsList>

              <TabsContent value="MANUAL" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r179797e24e702fdd-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r619ebb62b843dacc-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <Label data-api-unique-id='attendancedashboardview-skeleton-with-logic-rffdae88eef9cba4c-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Employee ID / Code</Label>
                  <Input value={entryForm.identifier} onChange={e => handleEntryFormChange('identifier', e.target.value)} placeholder="Enter ID" disabled={isSubmittingEntry} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc57c05d9aaef200e-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                  
                  <Label data-api-unique-id='attendancedashboardview-skeleton-with-logic-r82dae6ce457cf375-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Action Type</Label>
                  <Select value={entryForm.actionType} onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handleEntryFormChange('actionType', val)} disabled={isSubmittingEntry} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r442137b9d855643d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra5f44160519fda33-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Action" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r639e5e7aae8fbec5-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-rb08982428fdaa4d8-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <SelectItem value="CHECK_IN" data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf04790c52afde771-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check In</SelectItem>
                      <SelectItem value="CHECK_OUT" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r051a82719d4cb6f8-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check Out</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={() => handleEntrySubmit('MANUAL')} disabled={isSubmittingEntry || !entryForm.identifier} data-api-unique-id='attendancedashboardview-skeleton-with-logic-re0b66a646923e08d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    Submit Manual
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="QR" data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf73526787387539f-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf121622e8bbbe40e-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  {/* Virtual Viewfinder / Scanner input focus trap */}
                  <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r32ba5027d5a27cb5-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-re24e0b6f02c642b4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-r892a0a8d6da02ff4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Focus input below and scan QR code</p>
                      <Input value={entryForm.identifier} onChange={e => handleEntryFormChange('identifier', e.target.value)} placeholder="Scanner Input..." disabled={isSubmittingEntry} onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleEntrySubmit('QR');
                      }
                    }} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r3af6e4e07f266491-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                    </CardContent>
                  </Card>
                  
                  <Label data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc9811dfa3a0b7146-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Current Action Mode</Label>
                  <Select value={entryForm.actionType} onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handleEntryFormChange('actionType', val)} disabled={isSubmittingEntry} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r64c75322f0af1d91-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='attendancedashboardview-skeleton-with-logic-r1af59d4860951bd2-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Action" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r4848e1f6f28b0bf0-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r50385c0aad1529a9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <SelectItem value="CHECK_IN" data-api-unique-id='attendancedashboardview-skeleton-with-logic-reb9dc7b66cd6f65c-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check In Mode</SelectItem>
                      <SelectItem value="CHECK_OUT" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5b92ca34a7004e2a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check Out Mode</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={() => handleEntrySubmit('QR')} disabled={isSubmittingEntry || !entryForm.identifier} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf30de22e3f82e640-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    Process QR
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Right Panel: Exceptions Queue */}
        <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r7280d6f8aac4d30b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r294836edc6eac097-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8e57e14d80f98997-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Anomalies & Action Required</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8fccc62c7f2bb2c0-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            {exceptions.length === 0 ? <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8d9f4e38cdd2d833-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>No exceptions at this moment.</p> : <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r160dd8af2614dc08-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                {exceptions.map((exc, index) => <Card key={exc.employee_id} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r80045c220e5dfdfe-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9491f5bfd37bcaf2-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-rb0c1290d4da7b8a9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`exceptions-${index}-employee_code`} data-api-map-var-name='exc'><strong data-api-unique-id='attendancedashboardview-skeleton-with-logic-rbf136a2f738b0220-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`exceptions-${index}-employee_name`} data-api-map-var-name='exc'>{exc.employee_name}</strong> ({exc.employee_code})</p>
                      <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-r45313c4f2d7e717d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`exceptions-${index}-shift_name`} data-api-map-var-name='exc'>Shift: {exc.shift_name}</p>
                      <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-re382eb4776288b9b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`exceptions-${index}-reason`} data-api-map-var-name='exc'>Reason: {exc.reason}</p>
                      <Button size="sm" variant="secondary" disabled={isEscalating} onClick={() => handleEscalateSingle(exc.employee_id)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-re0ae50d2db85c598-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        Escalate to HR
                      </Button>
                    </CardContent>
                  </Card>)}
              </div>}
          </CardContent>
          <CardFooter data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9469e6675e36388a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <Button variant="destructive" disabled={isEscalating || exceptions.length === 0} onClick={handleEscalateAll} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r96e2123d83532318-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              Escalate All Pending
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* 4. Master Data Matrix Section */}
      <section data-api-unique-id='attendancedashboardview-skeleton-with-logic-r61d83531dab6eeb4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
        <Card data-api-unique-id='attendancedashboardview-skeleton-with-logic-r78be005c1bcd07a4-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-rd2b3f807294da0a9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8efa0293e6e49a9d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Today's Attendance Log</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra8ddce2a69846ec8-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            {/* Filter Bar */}
            <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc42926dbdeabc9e0-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <Input placeholder="Search name or code..." value={filterForm.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rdadc51c7788cdc93-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
              
              <Select value={filterForm.status} onValueChange={(val: AttendanceStatus | 'ALL') => handleFilterChange('status', val)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rde6f3d569b880fc0-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='attendancedashboardview-skeleton-with-logic-r62098aa3d9afd797-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <SelectValue placeholder="All Status" data-api-unique-id='attendancedashboardview-skeleton-with-logic-rca0c52e9ed58c247-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc249b67c8eca7d6c-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r640f61929c6c1066-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>All Status</SelectItem>
                  {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r1b67d17ffea5a6ba-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={filterForm.shift_id} onValueChange={(val: string) => handleFilterChange('shift_id', val)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r8dc4433b877bc979-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf3e835bdd7749f73-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <SelectValue placeholder="All Shifts" data-api-unique-id='attendancedashboardview-skeleton-with-logic-r3ba501eeb09f9850-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9742d72836d7116f-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <SelectItem value="ALL" data-api-unique-id='attendancedashboardview-skeleton-with-logic-re84e3e3d26b89e62-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>All Shifts</SelectItem>
                  {shifts.map((shift, index) => <SelectItem key={shift.shift_id} value={shift.shift_id} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r6718d5ee124342ec-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_name`} data-api-map-var-name='shift'>
                      {shift.shift_name}
                    </SelectItem>)}
                </SelectContent>
              </Select>

              <Button onClick={handleFilterSubmit} disabled={isListLoading} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r302f4bfaf3a903cd-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                Search
              </Button>
            </div>

            {/* Data Table */}
            <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-rfadae2d043b6d678-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <Table data-api-unique-id='attendancedashboardview-skeleton-with-logic-rcd827a569ab65e2e-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r1b15b70649b48362-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='attendancedashboardview-skeleton-with-logic-raf2319db48471e38-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc283e813d1ac958d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Employee</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra52383fee4cb433b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Shift Range</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf963fdc67a5aeabe-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check-In</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf23050fd6d1183a6-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Check-Out</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-r80d2b6605b907b1a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Status</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5e4253d0ae77396a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Penalty Hrs</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra158eb99f2821f2c-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Method</TableHead>
                    <TableHead data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9c59f142a35e277d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='attendancedashboardview-skeleton-with-logic-rbd967eac9eb33bc3-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  {isListLoading ? <TableRow data-api-unique-id='attendancedashboardview-skeleton-with-logic-r448ac3f9db7432a3-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <TableCell colSpan={8} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rc71468fb3a21a5ab-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Loading...</TableCell>
                    </TableRow> : attendanceList.length === 0 ? <TableRow data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5679cdb6eff6d1bc-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                      <TableCell colSpan={8} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r350b5137b49e1cce-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>No attendance records found for today.</TableCell>
                    </TableRow> : attendanceList.map((row, index) => <TableRow key={row.attendance_id} data-api-unique-id='attendancedashboardview-skeleton-with-logic-rfb4b10fe7f86b609-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-r1fc831cd5b90f9d9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="link" onClick={() => navigateToEmployee(row.employee_id)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r93395449d15397db-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`attendanceList-${index}-employee_name`} data-api-map-var-name='row'>
                            {row.employee_name} ({row.employee_code})
                          </Button>
                        </TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-rb2b093c25090d815-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`attendanceList-${index}-shift_time_range`} data-api-map-var-name='row'>{row.shift_time_range}</TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-r580fe63b8bc76d07-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          {row.check_in_at ? new Date(row.check_in_at).toLocaleTimeString() : '-'}
                        </TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-rf9f6c3871c7571d9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          {row.check_out_at ? new Date(row.check_out_at).toLocaleTimeString() : '-'}
                        </TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-rad73d2378195a83b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <Badge variant={row.status === 'PRESENT' ? 'default' : row.status === 'LATE' ? 'secondary' : row.status === 'ABSENT' ? 'destructive' : 'outline'} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r3d38a6a602e02e79-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                            {STATUS_LABELS[row.status]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-r23eb0313dc2a64ad-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`attendanceList-${index}-penalty_hours`} data-api-map-var-name='row'>{row.penalty_hours}</TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-r557553fb85c17228-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>{METHOD_LABELS[row.method]}</TableCell>
                        <TableCell data-api-unique-id='attendancedashboardview-skeleton-with-logic-r58e6fa0f70487a0f-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-refd42143d11698de-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                            <Button variant="outline" size="sm" onClick={() => navigateToHistory(row.employee_id)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r7b968b40149c4059-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                              History
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => setNoteDialog({
                        isOpen: true,
                        attendanceId: row.attendance_id,
                        notes: row.notes || ''
                      })} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r370f39ada2869477-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                              Note
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r40b8be624442775a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              <p data-api-unique-id='attendancedashboardview-skeleton-with-logic-r470936dbab678399-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Total: {totalRecords} records</p>
              <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5aa923cfb1e0464b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                <Button variant="outline" disabled={currentPage <= 1 || isListLoading} onClick={() => handlePageChange(currentPage - 1)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r03506207feeb1326-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  Prev
                </Button>
                <span data-api-unique-id='attendancedashboardview-skeleton-with-logic-r11fb431046ce815b-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>{currentPage} / {totalPages}</span>
                <Button variant="outline" disabled={currentPage >= totalPages || isListLoading} onClick={() => handlePageChange(currentPage + 1)} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r31383a2cb65e28c9-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Note Dialog */}
      <Dialog open={noteDialog.isOpen} onOpenChange={open => !open && setNoteDialog(prev => ({
      ...prev,
      isOpen: false
    }))} data-api-unique-id='attendancedashboardview-skeleton-with-logic-ra70aa16a95f81273-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='attendancedashboardview-skeleton-with-logic-r5403bfddf1d5183d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='attendancedashboardview-skeleton-with-logic-r32c46d540589a864-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='attendancedashboardview-skeleton-with-logic-r0b12bda948b98594-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Add Attendance Note</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='attendancedashboardview-skeleton-with-logic-rd229d61b812355dd-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <Label data-api-unique-id='attendancedashboardview-skeleton-with-logic-rb17a9a51f7f8889a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>Notes</Label>
            <Input value={noteDialog.notes} onChange={e => setNoteDialog(prev => ({
            ...prev,
            notes: e.target.value
          }))} placeholder="Enter context or reason..." disabled={isAddingNote} data-api-unique-id='attendancedashboardview-skeleton-with-logic-re83b4c9073fb2a98-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic' />
          </div>
          <DialogFooter data-api-unique-id='attendancedashboardview-skeleton-with-logic-r9ef5e4709bb9018a-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setNoteDialog(prev => ({
            ...prev,
            isOpen: false
          }))} disabled={isAddingNote} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r0d0498369a17d61d-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button onClick={handleSaveNote} disabled={isAddingNote} data-api-unique-id='attendancedashboardview-skeleton-with-logic-r69787d49d05dc8d1-s1388688320' data-api-unique-page-name='src/backend/components/AttendanceDashboardView_skeleton_with_logic'>
              Save Note
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}