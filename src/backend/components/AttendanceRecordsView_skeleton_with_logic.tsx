'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AttendanceRecords, EmployeeDetail } from '@/backend/route-params';
import type { AttendanceStatus, AttendanceItem, AttendanceSummary, OptionItem, GetAttendanceListInput, CorrectAttendanceInput, GetFilterOptionsOutput } from '@/backend/actions/AttendanceRecords';
import { getAttendanceList, correctAttendance, getFilterOptions } from '@/backend/actions/AttendanceRecords';
import { toast } from "sonner";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
type CorrectionFormFields = {
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus | '';
  notes: string;
  reason: string;
};
export default function AttendanceRecordsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = AttendanceRecords.getParams(searchParams);

  // ===== State =====
  const [filterOptions, setFilterOptions] = useState<GetFilterOptionsOutput>({
    departments: [],
    shifts: [],
    employees: []
  });
  const [localFilters, setLocalFilters] = useState({
    employee_id: urlParams.employeeId || '',
    department: '',
    shift_id: '',
    status: urlParams.status as AttendanceStatus | '' || '',
    start_date: urlParams.startDate || '',
    end_date: urlParams.endDate || ''
  });
  const [appliedFilters, setAppliedFilters] = useState(localFilters);
  const [listData, setListData] = useState<AttendanceItem[]>([]);
  const [summaryData, setSummaryData] = useState<AttendanceSummary | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [correctionModalOpen, setCorrectionModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<AttendanceItem | null>(null);
  const [correctionForm, setCorrectionForm] = useState<CorrectionFormFields>({
    checkIn: '',
    checkOut: '',
    status: '',
    notes: '',
    reason: ''
  });

  // ===== Deps Decomposition =====
  const appliedEmpId = appliedFilters.employee_id;
  const appliedDept = appliedFilters.department;
  const appliedShift = appliedFilters.shift_id;
  const appliedStatus = appliedFilters.status;
  const appliedStart = appliedFilters.start_date;
  const appliedEnd = appliedFilters.end_date;

  // ===== Effects =====
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const options = await getFilterOptions();
        setFilterOptions(options);
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Failed to load options');
      }
    };
    fetchOptions();
  }, []);
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const input: GetAttendanceListInput = {
        page,
        page_size: pageSize
      };
      if (appliedEmpId) input.employee_id = appliedEmpId;
      if (appliedDept) input.department = appliedDept;
      if (appliedShift) input.shift_id = appliedShift;
      if (appliedStatus) input.status = [appliedStatus as AttendanceStatus];
      if (appliedStart) input.start_date = appliedStart;
      if (appliedEnd) input.end_date = appliedEnd;
      const result = await getAttendanceList(input);
      setListData(result.list);
      setSummaryData(result.summary);
      setTotal(result.total);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, appliedEmpId, appliedDept, appliedShift, appliedStatus, appliedStart, appliedEnd]);
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Handlers =====
  const handleFilterChange = (field: string, value: string) => {
    setLocalFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleApplyFilters = () => {
    setPage(1);
    setAppliedFilters(localFilters);
  };
  const handleClearFilters = () => {
    const cleared = {
      employee_id: '',
      department: '',
      shift_id: '',
      status: '',
      start_date: '',
      end_date: ''
    };
    setLocalFilters(cleared);
    setAppliedFilters(cleared);
    setPage(1);
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const handleEmployeeClick = (employeeId: string) => {
    EmployeeDetail.navigateToWithEmployeeId(router, {
      employeeId
    });
  };
  const handleOpenCorrect = (record: AttendanceItem) => {
    setSelectedRecord(record);

    // Format ISO string to YYYY-MM-DDThh:mm for datetime-local input
    const formatDateTimeLocal = (isoString: string | null) => {
      if (!isoString) return '';
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return '';
      const pad = (n: number) => n.toString().padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };
    setCorrectionForm({
      checkIn: formatDateTimeLocal(record.check_in_at),
      checkOut: formatDateTimeLocal(record.check_out_at),
      status: record.status,
      notes: record.notes || '',
      reason: ''
    });
    setCorrectionModalOpen(true);
  };
  const handleCloseCorrect = () => {
    setCorrectionModalOpen(false);
    setSelectedRecord(null);
  };
  const handleCorrectionFormChange = <K extends keyof CorrectionFormFields,>(field: K, value: CorrectionFormFields[K]) => {
    setCorrectionForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const submitCorrection = async () => {
    if (!selectedRecord) return;
    if (!correctionForm.status) {
      toast.error("Status is mandatory");
      return;
    }
    if (!correctionForm.reason) {
      toast.error("Reason for correction is mandatory");
      return;
    }
    try {
      const toISO = (localString: string) => {
        if (!localString) return undefined;
        return new Date(localString).toISOString();
      };
      const input: CorrectAttendanceInput = {
        attendance_id: selectedRecord.attendance_id,
        check_in_at: toISO(correctionForm.checkIn),
        check_out_at: toISO(correctionForm.checkOut),
        status: correctionForm.status as AttendanceStatus,
        notes: correctionForm.notes,
        reason_for_correction: correctionForm.reason
      };
      await correctAttendance(input);
      toast.success("Record corrected successfully");
      handleCloseCorrect();
      loadData();
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to correct record');
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='attendancerecordsview-skeleton-with-logic-r3e511916a6523581-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
      <header data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc739fc76ca3b179c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
        <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-r6db4d76819127143-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
          <button data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb1b78917d3843759-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Export Data</button>
        </div>
      </header>

      <section data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb8cef8507d8dc714-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
        <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-r0bd6fb7d621280e3-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r38fb60bc6f833734-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Employee</label>
          <select value={localFilters.employee_id} onChange={e => handleFilterChange('employee_id', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-ra34b15277b98218a-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <option value="" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rcd6a86d992899074-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>All</option>
            {filterOptions.employees.map((opt, index) => <option key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rccb5e53c6a897efa-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.employees-${index}-label`} data-api-map-var-name='opt'>{opt.label}</option>)}
          </select>

          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r2aff22a96a918bba-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Department</label>
          <select value={localFilters.department} onChange={e => handleFilterChange('department', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r1d0e93e142f63dfb-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <option value="" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf5a81ca77addc13c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>All</option>
            {filterOptions.departments.map((opt, index) => <option key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r53e66bf86bff7089-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.departments-${index}-label`} data-api-map-var-name='opt'>{opt.label}</option>)}
          </select>

          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r114789c5a951d266-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Shift</label>
          <select value={localFilters.shift_id} onChange={e => handleFilterChange('shift_id', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf35f0d5e2629f6da-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <option value="" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rca55a30c64f329f0-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>All</option>
            {filterOptions.shifts.map((opt, index) => <option key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r02931f4d05afa753-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filterOptions.shifts-${index}-label`} data-api-map-var-name='opt'>{opt.label}</option>)}
          </select>

          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-rbc43f60428d3a89c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Status</label>
          <select value={localFilters.status} onChange={e => handleFilterChange('status', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r20ab005620ebe5e0-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <option value="" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r8249b8b85ecaa3ba-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>All</option>
            <option value="PRESENT" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r70b20d71c39255b4-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.PRESENT}</option>
            <option value="LATE" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rbcd9c5b2cfe8d40c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.LATE}</option>
            <option value="ABSENT" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r62481389e50b10a7-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.ABSENT}</option>
            <option value="EARLY_LEAVE" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb7c9cb3bd7bf969c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.EARLY_LEAVE}</option>
          </select>

          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r71b178ee01547546-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Start Date</label>
          <input type="date" value={localFilters.start_date} onChange={e => handleFilterChange('start_date', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r6ab28241c82c9a5f-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

          <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r1480d4ee876347e3-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>End Date</label>
          <input type="date" value={localFilters.end_date} onChange={e => handleFilterChange('end_date', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r21396c667844a806-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

          <button onClick={handleApplyFilters} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rd7ce33b57e0cf04f-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Apply Filters</button>
          <button onClick={handleClearFilters} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7919b0b91739f655-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Clear All</button>
        </div>
      </section>

      {summaryData && <section data-api-unique-id='attendancerecordsview-skeleton-with-logic-r95e44368dff6a85e-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
          <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc8f1051e345310c6-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r612dcec27d7a2287-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Total Records: {summaryData.total_records}</span>
            <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rffa56195c2169238-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Total Present: {summaryData.total_present}</span>
            <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r09991dc48e231d9b-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Total Absent: {summaryData.total_absent}</span>
            <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r4a4b948e893de4ab-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Late Hours: {summaryData.total_late_hours}</span>
            <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rd726a3395d1a03b5-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Early Leave Hours: {summaryData.total_early_leave_hours}</span>
          </div>
        </section>}

      <section data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf30e7d728a52a6a0-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
        {loading ? <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-r5489911f29740600-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Loading attendance records...</div> : listData.length === 0 ? <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-r52f1090b86b4eea4-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>No records found based on current filters.</div> : <table data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc2964ac2c1226c07-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <thead data-api-unique-id='attendancerecordsview-skeleton-with-logic-r3c94c0444758f430-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              <tr data-api-unique-id='attendancerecordsview-skeleton-with-logic-r5f5343c368a175e0-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf2e78675c46a653e-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Employee</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-r1029423e11e807ce-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Shift Date / Name</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-r293b77e8bade9894-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Check-in / Check-out</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-re8950ca94dfa7180-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Variance (Hours)</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-rfbd968943875e0da-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Status</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-rca03a1c785ed3398-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Notes</th>
                <th data-api-unique-id='attendancerecordsview-skeleton-with-logic-r32354492b9bf0345-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Actions</th>
              </tr>
            </thead>
            <tbody data-api-unique-id='attendancerecordsview-skeleton-with-logic-re6ac20828ce48fc0-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              {listData.map((record, index) => <tr key={record.attendance_id} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r63a25c01f109f9c8-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r36ba6698aecf2c43-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <button onClick={() => handleEmployeeClick(record.employee_id)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb19b5fdcb7e590ea-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                      {record.employee_avatar && <img src={record.employee_avatar} alt="avatar" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7cbd87f3f5a71b5c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' />}
                      <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rbb699215db39c66a-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-employee_name`} data-api-map-var-name='record'>{record.employee_name} ({record.employee_code})</span>
                    </button>
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r66e7a11f0439ba71-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rad2df9d2277796e3-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>{record.attendance_date.split('T')[0]}</span>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r97193eb4c44934f2-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-shift_name`} data-api-map-var-name='record'>{record.shift_name}</span>
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r2281689c10e63b0b-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r409df450191ff717-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>{record.check_in_at ? new Date(record.check_in_at).toLocaleString() : '-'}</span>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf71da18500f05f60-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>{record.check_out_at ? new Date(record.check_out_at).toLocaleString() : '-'}</span>
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r4f8ed7b16957ec6d-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r58dd57199c2838bb-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-late_hours`} data-api-map-var-name='record'>Late: {record.late_hours}</span>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r03b9913669cdd6c8-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-early_leave_hours`} data-api-map-var-name='record'>Early: {record.early_leave_hours}</span>
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb2787ae9343ca9b7-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc96492346c99b199-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[record.status]}</span>
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r6349d837cb72d85c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r46b2b6f8f76ec5d7-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-notes`} data-api-map-var-name='record'>{record.notes}</span>
                    {record.is_modified && <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7ae90ea790db1f3b-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>(Modified)</span>}
                  </td>
                  <td data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7475ac826837cdf1-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>
                    <button onClick={() => handleOpenCorrect(record)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r3d946bc76e630b6d-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' data-api-in-loop='1'>Correct Record</button>
                  </td>
                </tr>)}
            </tbody>
          </table>}
      </section>

      <footer data-api-unique-id='attendancerecordsview-skeleton-with-logic-re0f5a32aef1729ae-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
        <button disabled={page <= 1} onClick={() => handlePageChange(page - 1)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r2e637753da75b866-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Previous</button>
        <span data-api-unique-id='attendancerecordsview-skeleton-with-logic-raaef56b19b925870-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Page {page}</span>
        <button disabled={page * pageSize >= total} onClick={() => handlePageChange(page + 1)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-raebba40f46483b00-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Next</button>
      </footer>

      {correctionModalOpen && selectedRecord && <dialog open data-api-unique-id='attendancerecordsview-skeleton-with-logic-r1b5d4751f5b9de62-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
          <article data-api-unique-id='attendancerecordsview-skeleton-with-logic-r9c484df1ebc89b89-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
            <header data-api-unique-id='attendancerecordsview-skeleton-with-logic-r658fc3fb8c1a124a-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              <h2 data-api-unique-id='attendancerecordsview-skeleton-with-logic-r13675259a37ee033-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Modify Attendance Record</h2>
            </header>
            
            <section data-api-unique-id='attendancerecordsview-skeleton-with-logic-rd9e6e7c0d5e45adf-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              <p data-api-unique-id='attendancerecordsview-skeleton-with-logic-r05fd6d15c3b2f035-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Employee: {selectedRecord.employee_name} ({selectedRecord.employee_code})</p>
              <p data-api-unique-id='attendancerecordsview-skeleton-with-logic-r54d1b6f5a1c0c59d-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Date: {selectedRecord.attendance_date.split('T')[0]}</p>
              <p data-api-unique-id='attendancerecordsview-skeleton-with-logic-r52aa82de7f6c5fa9-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Shift: {selectedRecord.shift_name}</p>
            </section>

            <section data-api-unique-id='attendancerecordsview-skeleton-with-logic-rf6f08b19ad636117-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-re2dcaa5541fb754c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Check-In Time Override</label>
              <input type="datetime-local" value={correctionForm.checkIn} onChange={e => handleCorrectionFormChange('checkIn', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-ree41f13a01af02ae-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

              <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-r2bb407f1420b46f9-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Check-Out Time Override</label>
              <input type="datetime-local" value={correctionForm.checkOut} onChange={e => handleCorrectionFormChange('checkOut', e.target.value)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rdfb4443e97e77c87-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

              <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-rfdd9052d528485fe-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Status Override</label>
              <select value={correctionForm.status} onChange={e => handleCorrectionFormChange('status', e.target.value as AttendanceStatus)} data-api-unique-id='attendancerecordsview-skeleton-with-logic-re09b3dd34b8ccb19-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
                <option value="" disabled data-api-unique-id='attendancerecordsview-skeleton-with-logic-r9be9eca12f3241ec-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Select Status</option>
                <option value="PRESENT" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r40dc09b3edc0704e-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.PRESENT}</option>
                <option value="LATE" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7ac2d2de60c2c0a9-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.LATE}</option>
                <option value="ABSENT" data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc86135cae6a06ec6-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.ABSENT}</option>
                <option value="EARLY_LEAVE" data-api-unique-id='attendancerecordsview-skeleton-with-logic-r91d30463f1e934f6-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>{STATUS_LABELS.EARLY_LEAVE}</option>
              </select>

              <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-rdde95de40c5ae480-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Notes</label>
              <textarea value={correctionForm.notes} onChange={e => handleCorrectionFormChange('notes', e.target.value)} placeholder="Optional notes" data-api-unique-id='attendancerecordsview-skeleton-with-logic-re8ee2334caaa43b8-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

              <label data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb254090485ac035c-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Reason for Correction (Mandatory for Audit)</label>
              <textarea value={correctionForm.reason} onChange={e => handleCorrectionFormChange('reason', e.target.value)} placeholder="Provide a reason..." data-api-unique-id='attendancerecordsview-skeleton-with-logic-r0d6393c692341451-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic' />

              <div data-api-unique-id='attendancerecordsview-skeleton-with-logic-rfcdbfd160b1feb56-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
                <strong data-api-unique-id='attendancerecordsview-skeleton-with-logic-rb14bb48e4b35a3d8-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Warning:</strong> This change will automatically recalculate inputs for the associated payroll period.
              </div>
            </section>

            <footer data-api-unique-id='attendancerecordsview-skeleton-with-logic-r7a7a88adf10b5cfd-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>
              <button onClick={handleCloseCorrect} data-api-unique-id='attendancerecordsview-skeleton-with-logic-rc694b644d3efd776-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Cancel</button>
              <button onClick={submitCorrection} data-api-unique-id='attendancerecordsview-skeleton-with-logic-r994b0f716453fae2-s2641793610' data-api-unique-page-name='src/backend/components/AttendanceRecordsView_skeleton_with_logic'>Save & Recalculate Payroll</button>
            </footer>
          </article>
        </dialog>}
    </main>;
}