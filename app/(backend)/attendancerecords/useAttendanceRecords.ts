'use client'
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AttendanceRecords, EmployeeDetail } from '@/backend/route-params';
import type {
  AttendanceStatus,
  AttendanceItem,
  AttendanceSummary,
  GetAttendanceListInput,
  CorrectAttendanceInput,
  GetFilterOptionsOutput
} from '@/backend/actions/AttendanceRecords';
import {
  getAttendanceList,
  correctAttendance,
  getFilterOptions
} from '@/backend/actions/AttendanceRecords';
import { toast } from "sonner";

// Internal Types
type CorrectionFormFields = {
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus | '';
  notes: string;
  reason: string;
};

// Inner Constants
const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};

// Export States
export interface AttendanceRecordsState {
  /** 筛选选项（部门、班次、员工） */
  filterOptions: GetFilterOptionsOutput;
  /** 本地筛选表单状态 */
  localFilters: {
    employee_id: string;
    department: string;
    shift_id: string;
    status: AttendanceStatus | '';
    start_date: string;
    end_date: string;
  };
  /** 考勤列表数据 */
  listData: AttendanceItem[];
  /** 考勤统计数据 */
  summaryData: AttendanceSummary | null;
  /** 数据总条数 */
  total: number;
  /** 加载状态 */
  loading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 修正弹窗开启状态 */
  correctionModalOpen: boolean;
  /** 当前选中的待修正记录 */
  selectedRecord: AttendanceItem | null;
  /** 修正表单字段 */
  correctionForm: CorrectionFormFields;
  /** 状态标签映射枚举 */
  STATUS_LABELS: Record<AttendanceStatus, string>;
}

// Export Handlers
export interface AttendanceRecordsHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: (field: string, value: string) => void;
  /** 应用当前筛选条件并搜索 */
  handleApplyFilters: () => void;
  /** 清空筛选条件 */
  handleClearFilters: () => void;
  /** 处理分页切换 */
  handlePageChange: (newPage: number) => void;
  /** 点击员工跳转详情 */
  handleEmployeeClick: (employeeId: string) => void;
  /** 打开修正弹窗并初始化数据 */
  handleOpenCorrect: (record: AttendanceItem) => void;
  /** 关闭修正弹窗 */
  handleCloseCorrect: () => void;
  /** 处理修正表单字段变更 */
  handleCorrectionFormChange: <K extends keyof CorrectionFormFields>(field: K, value: CorrectionFormFields[K]) => void;
  /** 提交考勤修正请求 */
  submitCorrection: () => Promise<void>;
}

export const useAttendanceRecords = (): {
  state: AttendanceRecordsState;
  handlers: AttendanceRecordsHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = AttendanceRecords.getParams(searchParams);

  const [filterOptions, setFilterOptions] = useState<GetFilterOptionsOutput>({
    departments: [],
    shifts: [],
    employees: []
  });

  const [localFilters, setLocalFilters] = useState<{
    employee_id: string;
    department: string;
    shift_id: string;
    status: AttendanceStatus | '';
    start_date: string;
    end_date: string;
  }>({
    employee_id: urlParams.employeeId || '',
    department: '',
    shift_id: '',
    status: (urlParams.status as AttendanceStatus | '') || '',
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

  // Effects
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
        page_size: pageSize,
      };
      if (appliedFilters.employee_id) input.employee_id = appliedFilters.employee_id;
      if (appliedFilters.department) input.department = appliedFilters.department;
      if (appliedFilters.shift_id) input.shift_id = appliedFilters.shift_id;
      if (appliedFilters.status) input.status = [appliedFilters.status as AttendanceStatus];
      if (appliedFilters.start_date) input.start_date = appliedFilters.start_date;
      if (appliedFilters.end_date) input.end_date = appliedFilters.end_date;

      const result = await getAttendanceList(input);
      setListData(result.list);
      setSummaryData(result.summary);
      setTotal(result.total);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, appliedFilters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handlers Implementations
  const handleFilterChange = (field: string, value: string) => {
    setLocalFilters(prev => ({ ...prev, [field]: value }));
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
      status: ('' as AttendanceStatus | ''),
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
    EmployeeDetail.navigateToWithEmployeeId(router, { employeeId });
  };

  const handleOpenCorrect = (record: AttendanceItem) => {
    setSelectedRecord(record);
    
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

  const handleCorrectionFormChange = <K extends keyof CorrectionFormFields>(field: K, value: CorrectionFormFields[K]) => {
    setCorrectionForm(prev => ({ ...prev, [field]: value }));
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

  return {
    state: {
      filterOptions,
      localFilters,
      listData,
      summaryData,
      total,
      loading,
      page,
      pageSize,
      correctionModalOpen,
      selectedRecord,
      correctionForm,
      STATUS_LABELS
    },
    handlers: {
      handleFilterChange,
      handleApplyFilters,
      handleClearFilters,
      handlePageChange,
      handleEmployeeClick,
      handleOpenCorrect,
      handleCloseCorrect,
      handleCorrectionFormChange,
      submitCorrection
    }
  };
};
