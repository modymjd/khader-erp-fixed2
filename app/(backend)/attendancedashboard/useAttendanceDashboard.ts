'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { AttendanceRecords, EmployeeDetail } from '@/backend/route-params'

// Types
import type {
  AttendanceStatus,
  AttendanceMethod,
  AttendanceItem,
  AttendanceExceptionItem,
  ShiftOption,
  DashboardStats,
  GetTodayAttendanceListInput
} from '@/backend/actions/AttendanceDashboard'

// Actions
import {
  getDashboardStats,
  getShiftOptions,
  getTodayAttendanceList,
  getExceptionsList,
  processCheckIn,
  processCheckOut,
  addAttendanceNote,
  escalateException,
  escalateAllExceptions
} from '@/backend/actions/AttendanceDashboard'

// Internal Types
interface EntryFormFields {
  identifier: string
  actionType: 'CHECK_IN' | 'CHECK_OUT'
}

interface FilterFormFields {
  keyword: string
  status: AttendanceStatus | 'ALL'
  shift_id: string | 'ALL'
}

// Export States
export interface AttendanceDashboardState {
  /** 当前系统时间 */
  currentTime: Date
  /** 仪表盘统计数据 */
  stats: DashboardStats | null
  /** 班次选项列表 */
  shifts: ShiftOption[]
  /** 异常考勤列表 */
  exceptions: AttendanceExceptionItem[]
  /** 今日考勤记录列表 */
  attendanceList: AttendanceItem[]
  /** 总记录数 */
  totalRecords: number
  /** 当前页码 */
  currentPage: number
  /** 每页条数 */
  pageSize: number
  /** 总页数 */
  totalPages: number
  /** 录入表单数据 */
  entryForm: EntryFormFields
  /** 筛选表单数据 */
  filterForm: FilterFormFields
  /** 备注弹窗状态 */
  noteDialog: {
    isOpen: boolean
    attendanceId: string
    notes: string
  }
  /** 是否正在刷新全局数据 */
  isRefreshing: boolean
  /** 是否正在加载列表数据 */
  isListLoading: boolean
  /** 是否正在提交考勤 */
  isSubmittingEntry: boolean
  /** 是否正在处理申诉/上报 */
  isEscalating: boolean
  /** 是否正在保存备注 */
  isAddingNote: boolean
  /** 状态标签映射 */
  STATUS_LABELS: Record<AttendanceStatus, string>
  /** 打卡方式标签映射 */
  METHOD_LABELS: Record<AttendanceMethod, string>
}

// Export Handlers
export interface AttendanceDashboardHandlers {
  /** 处理录入表单字段变更 */
  handleEntryFormChange: <K extends keyof EntryFormFields>(field: K, value: EntryFormFields[K]) => void
  /** 处理筛选表单字段变更 */
  handleFilterChange: <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => void
  /** 提交筛选搜索 */
  handleFilterSubmit: () => void
  /** 处理分页切换 */
  handlePageChange: (newPage: number) => void
  /** 手动同步/刷新数据 */
  handleManualSync: () => void
  /** 提交考勤录入（手动或扫码） */
  handleEntrySubmit: (method: AttendanceMethod) => Promise<void>
  /** 单个异常上报 */
  handleEscalateSingle: (employeeId: string) => Promise<void>
  /** 全部异常上报 */
  handleEscalateAll: () => Promise<void>
  /** 保存考勤备注 */
  handleSaveNote: () => Promise<void>
  /** 关闭备注弹窗 */
  closeNoteDialog: () => void
  /** 打开备注弹窗 */
  openNoteDialog: (attendanceId: string, notes: string) => void
  /** 跳转至员工详情 */
  navigateToEmployee: (employeeId: string) => void
  /** 跳转至考勤历史 */
  navigateToHistory: (employeeId: string) => void
}

export const useAttendanceDashboard = (): {
  state: AttendanceDashboardState
  handlers: AttendanceDashboardHandlers
} => {
  const router = useRouter()

  // Constants
  const STATUS_LABELS: Record<AttendanceStatus, string> = {
    PRESENT: 'Present',
    LATE: 'Late',
    ABSENT: 'Absent',
    EARLY_LEAVE: 'Early Leave'
  }

  const METHOD_LABELS: Record<AttendanceMethod, string> = {
    MANUAL: 'Manual',
    QR: 'QR Code',
    SELF_SERVICE: 'Self Service'
  }

  // States
  const [currentTime, setCurrentTime] = useState<Date>(new Date())
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [shifts, setShifts] = useState<ShiftOption[]>([])
  const [exceptions, setExceptions] = useState<AttendanceExceptionItem[]>([])
  const [attendanceList, setAttendanceList] = useState<AttendanceItem[]>([])
  const [totalRecords, setTotalRecords] = useState<number>(0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const pageSize = 20

  const [entryForm, setEntryForm] = useState<EntryFormFields>({
    identifier: '',
    actionType: 'CHECK_IN'
  })

  const [filterForm, setFilterForm] = useState<FilterFormFields>({
    keyword: '',
    status: 'ALL',
    shift_id: 'ALL'
  })

  const [noteDialog, setNoteDialog] = useState<{
    isOpen: boolean
    attendanceId: string
    notes: string
  }>({
    isOpen: false,
    attendanceId: '',
    notes: ''
  })

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [isListLoading, setIsListLoading] = useState<boolean>(false)
  const [isSubmittingEntry, setIsSubmittingEntry] = useState<boolean>(false)
  const [isEscalating, setIsEscalating] = useState<boolean>(false)
  const [isAddingNote, setIsAddingNote] = useState<boolean>(false)

  // Clock Effect
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Data Fetching
  const loadDashboardOverview = useCallback(async () => {
    setIsRefreshing(true)
    try {
      const [statsData, exceptionsData, shiftsData] = await Promise.all([
        getDashboardStats(),
        getExceptionsList(),
        getShiftOptions()
      ])
      setStats(statsData.stats)
      setExceptions(exceptionsData.exceptions)
      setShifts(shiftsData.shifts)
    } catch (error: any) {
      toast(error.message || 'Failed to load dashboard overview')
    } finally {
      setIsRefreshing(false)
    }
  }, [])

  const loadAttendanceList = useCallback(async (page: number, filters: FilterFormFields) => {
    setIsListLoading(true)
    try {
      const payload: GetTodayAttendanceListInput = {
        page,
        page_size: pageSize
      }
      if (filters.keyword.trim()) payload.keyword = filters.keyword.trim()
      if (filters.status !== 'ALL') payload.status = filters.status
      if (filters.shift_id !== 'ALL') payload.shift_id = filters.shift_id

      const data = await getTodayAttendanceList(payload)
      setAttendanceList(data.list)
      setTotalRecords(data.total)
    } catch (error: any) {
      toast(error.message || 'Failed to load attendance records')
    } finally {
      setIsListLoading(false)
    }
  }, [pageSize])

  useEffect(() => {
    loadDashboardOverview()
    loadAttendanceList(1, filterForm)
  }, [loadDashboardOverview, loadAttendanceList, filterForm])

  // Handlers
  const handleEntryFormChange = <K extends keyof EntryFormFields>(field: K, value: EntryFormFields[K]) => {
    setEntryForm(prev => ({ ...prev, [field]: value }))
  }

  const handleFilterChange = <K extends keyof FilterFormFields>(field: K, value: FilterFormFields[K]) => {
    setFilterForm(prev => ({ ...prev, [field]: value }))
  }

  const handleFilterSubmit = () => {
    setCurrentPage(1)
    loadAttendanceList(1, filterForm)
  }

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
    loadAttendanceList(newPage, filterForm)
  }

  const handleManualSync = () => {
    loadDashboardOverview()
    loadAttendanceList(currentPage, filterForm)
  }

  const handleEntrySubmit = async (method: AttendanceMethod) => {
    if (!entryForm.identifier.trim()) {
      toast('Please enter an employee identifier or scan QR')
      return
    }

    setIsSubmittingEntry(true)
    try {
      if (entryForm.actionType === 'CHECK_IN') {
        await processCheckIn({ identifier: entryForm.identifier.trim(), method })
        toast('Check-in successful')
      } else {
        await processCheckOut({ identifier: entryForm.identifier.trim(), method })
        toast('Check-out successful')
      }
      setEntryForm(prev => ({ ...prev, identifier: '' }))
      loadDashboardOverview()
      loadAttendanceList(currentPage, filterForm)
    } catch (error: any) {
      toast(error.message || 'Operation failed')
    } finally {
      setIsSubmittingEntry(false)
    }
  }

  const handleEscalateSingle = async (employeeId: string) => {
    setIsEscalating(true)
    try {
      await escalateException({ employee_id: employeeId })
      toast('Exception escalated successfully')
      loadDashboardOverview()
      loadAttendanceList(currentPage, filterForm)
    } catch (error: any) {
      toast(error.message || 'Escalation failed')
    } finally {
      setIsEscalating(false)
    }
  }

  const handleEscalateAll = async () => {
    if (exceptions.length === 0) return
    setIsEscalating(true)
    try {
      const res = await escalateAllExceptions()
      toast(`Successfully escalated ${res.escalated_count} exceptions`)
      loadDashboardOverview()
      loadAttendanceList(currentPage, filterForm)
    } catch (error: any) {
      toast(error.message || 'Batch escalation failed')
    } finally {
      setIsEscalating(false)
    }
  }

  const handleSaveNote = async () => {
    if (!noteDialog.notes.trim()) {
      toast('Note content cannot be empty')
      return
    }
    setIsAddingNote(true)
    try {
      await addAttendanceNote({ 
        attendance_id: noteDialog.attendanceId, 
        notes: noteDialog.notes.trim() 
      })
      toast('Note saved successfully')
      setNoteDialog({ isOpen: false, attendanceId: '', notes: '' })
      loadAttendanceList(currentPage, filterForm)
    } catch (error: any) {
      toast(error.message || 'Failed to save note')
    } finally {
      setIsAddingNote(false)
    }
  }

  const openNoteDialog = (attendanceId: string, notes: string) => {
    setNoteDialog({ isOpen: true, attendanceId, notes })
  }

  const closeNoteDialog = () => {
    setNoteDialog(prev => ({ ...prev, isOpen: false }))
  }

  const navigateToEmployee = (employeeId: string) => {
    EmployeeDetail.navigateToWithEmployeeId(router, { employeeId })
  }

  const navigateToHistory = (employeeId: string) => {
    AttendanceRecords.navigateToWithEmployeeId(router, { employeeId })
  }

  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalRecords / pageSize)), [totalRecords, pageSize])

  return {
    state: {
      currentTime,
      stats,
      shifts,
      exceptions,
      attendanceList,
      totalRecords,
      currentPage,
      pageSize,
      totalPages,
      entryForm,
      filterForm,
      noteDialog,
      isRefreshing,
      isListLoading,
      isSubmittingEntry,
      isEscalating,
      isAddingNote,
      STATUS_LABELS,
      METHOD_LABELS
    },
    handlers: {
      handleEntryFormChange,
      handleFilterChange,
      handleFilterSubmit,
      handlePageChange,
      handleManualSync,
      handleEntrySubmit,
      handleEscalateSingle,
      handleEscalateAll,
      handleSaveNote,
      openNoteDialog,
      closeNoteDialog,
      navigateToEmployee,
      navigateToHistory
    }
  }
}
