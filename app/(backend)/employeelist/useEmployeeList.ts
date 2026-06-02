'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from "sonner"

import {
  EmployeeList,
  EmployeeCreate,
  EmployeeDetail,
  EmployeeEdit,
  AttendanceRecords,
  PayrollList
} from '@/backend/route-params'

import type {
  EmployeeListItem,
  EmployeeStatus,
  AccountUserStatus,
  GetEmployeeFilterOptionsOutput
} from '@/backend/actions/EmployeeList'

import {
  getEmployeeList,
  getEmployeeFilterOptions,
  updateEmployeeStatus,
  regenerateEmployeeQr
} from '@/backend/actions/EmployeeList'

// Inner Interface
interface FilterFields {
  keyword: string
  department: string
  position: string
  shiftId: string
  status: string
  missingQrCode: boolean
  unlinkedAccount: boolean
}

// Export States
export interface EmployeeListState {
  /** 筛选表单字段 */
  filterState: FilterFields
  /** 当前页码 */
  page: number
  /** 每页条数 */
  pageSize: number
  /** 加载状态 */
  loading: boolean
  /** 员工列表数据 */
  list: EmployeeListItem[]
  /** 总条数 */
  total: number
  /** 筛选器下拉选项 */
  filterOptions: GetEmployeeFilterOptionsOutput
  /** 薪资字段可见性记录 */
  salaryVisible: Record<string, boolean>
  /** 状态修改弹窗显隐 */
  statusDialogVisible: boolean
  /** 正在操作的员工ID */
  targetEmployeeId: string
  /** 准备变更的新状态 */
  newStatus: EmployeeStatus | ''
  /** 状态更新提交中 */
  isUpdatingStatus: boolean
  /** 员工状态枚举映射 */
  employeeStatusLabels: Record<EmployeeStatus, string>
  /** 账号状态枚举映射 */
  accountStatusLabels: Record<AccountUserStatus, string>
}

// Export Handlers
export interface EmployeeListHandlers {
  /** 处理筛选字段变更 */
  handleFilterChange: <K extends keyof FilterFields>(field: K, value: FilterFields[K]) => void
  /** 切换薪资显示/隐藏 */
  toggleSalaryVisibility: (id: string) => void
  /** 执行搜索筛选 */
  handleApplyFilters: () => void
  /** 清空筛选条件 */
  handleClearFilters: () => void
  /** 重新生成二维码 */
  handleRegenerateQr: (employeeId: string) => Promise<void>
  /** 打开修改状态弹窗 */
  openStatusDialog: (employeeId: string, currentStatus: EmployeeStatus) => void
  /** 确认更新员工状态 */
  handleUpdateStatusConfirm: () => Promise<void>
  /** 设置弹窗显示状态 */
  setStatusDialogVisible: (visible: boolean) => void
  /** 设置新状态值 */
  setNewStatus: (status: EmployeeStatus | '') => void
  /** 设置页码 */
  setPage: (page: number | ((p: number) => number)) => void
  /** 设置每页条数 */
  setPageSize: (size: number) => void
  /** 跳转至创建页面 */
  navigateToCreate: () => void
  /** 跳转至详情页面 */
  navigateToDetail: (employeeId: string) => void
  /** 跳转至编辑页面 */
  navigateToEdit: (employeeId: string) => void
  /** 跳转至出勤记录页面 */
  navigateToAttendance: (employeeId: string) => void
  /** 跳转至工资单页面 */
  navigateToPayroll: (employeeId: string) => void
}

export const useEmployeeList = (): {
  state: EmployeeListState
  handlers: EmployeeListHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const EMPLOYEE_STATUS_LABELS: Record<EmployeeStatus, string> = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    TERMINATED: 'Terminated',
    ON_LEAVE: 'On Leave'
  }

  const ACCOUNT_STATUS_LABELS: Record<AccountUserStatus, string> = {
    PENDING_APPROVAL: 'Pending Approval',
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    LOCKED: 'Locked'
  }

  const urlParams = useMemo(() => EmployeeList.getParams(searchParams), [searchParams])

  const [filterState, setFilterState] = useState<FilterFields>({
    keyword: '',
    department: urlParams.department,
    position: urlParams.position,
    shiftId: urlParams.shiftId,
    status: urlParams.status,
    missingQrCode: false,
    unlinkedAccount: false,
  })

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [loading, setLoading] = useState(true)
  const [list, setList] = useState<EmployeeListItem[]>([])
  const [total, setTotal] = useState(0)
  const [filterOptions, setFilterOptions] = useState<GetEmployeeFilterOptionsOutput>({
    departments: [],
    positions: [],
    shifts: []
  })
  const [salaryVisible, setSalaryVisible] = useState<Record<string, boolean>>({})
  const [statusDialogVisible, setStatusDialogVisible] = useState(false)
  const [targetEmployeeId, setTargetEmployeeId] = useState<string>('')
  const [newStatus, setNewStatus] = useState<EmployeeStatus | ''>('')
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)

  const fetchList = useCallback(async (currentPage: number, currPageSize: number) => {
    setLoading(true)
    try {
      const statusArr = filterState.status ? [filterState.status as EmployeeStatus] : undefined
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
      })
      setList(data.list)
      setTotal(data.total)
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch employee list')
    } finally {
      setLoading(false)
    }
  }, [filterState])

  const fetchOptions = useCallback(async () => {
    try {
      const data = await getEmployeeFilterOptions()
      setFilterOptions(data)
    } catch (error: any) {
      toast.error(error.message || 'Failed to load filter options')
    }
  }, [])

  useEffect(() => {
    fetchOptions()
  }, [fetchOptions])

  useEffect(() => {
    fetchList(page, pageSize)
  }, [page, pageSize, fetchList])

  const handlers: EmployeeListHandlers = {
    handleFilterChange: (field, value) => {
      setFilterState(prev => ({ ...prev, [field]: value }))
    },
    toggleSalaryVisibility: (id) => {
      setSalaryVisible(prev => ({ ...prev, [id]: !prev[id] }))
    },
    handleApplyFilters: () => {
      setPage(1)
      EmployeeList.navigateToWithFilters(router, {
        department: filterState.department,
        position: filterState.position,
        shiftId: filterState.shiftId,
        status: filterState.status
      })
      fetchList(1, pageSize)
    },
    handleClearFilters: () => {
      setFilterState({
        keyword: '',
        department: '',
        position: '',
        shiftId: '',
        status: '',
        missingQrCode: false,
        unlinkedAccount: false
      })
      setPage(1)
      EmployeeList.navigateToWithFilters(router, { department: '', position: '', shiftId: '', status: '' })
    },
    handleRegenerateQr: async (employeeId: string) => {
      try {
        await regenerateEmployeeQr({ employeeId })
        toast.success('QR Code regenerated successfully')
        fetchList(page, pageSize)
      } catch (error: any) {
        toast.error(error.message || 'Failed to regenerate QR code')
      }
    },
    openStatusDialog: (employeeId: string, currentStatus: EmployeeStatus) => {
      setTargetEmployeeId(employeeId)
      setNewStatus(currentStatus)
      setStatusDialogVisible(true)
    },
    handleUpdateStatusConfirm: async () => {
      if (!targetEmployeeId || !newStatus) return
      setIsUpdatingStatus(true)
      try {
        await updateEmployeeStatus({
          employeeId: targetEmployeeId,
          status: newStatus as EmployeeStatus
        })
        toast.success('Employee status updated')
        setStatusDialogVisible(false)
        fetchList(page, pageSize)
      } catch (error: any) {
        toast.error(error.message || 'Failed to update status')
      } finally {
        setIsUpdatingStatus(false)
      }
    },
    setStatusDialogVisible,
    setNewStatus,
    setPage,
    setPageSize,
    navigateToCreate: () => EmployeeCreate.navigateTo(router),
    navigateToDetail: (employeeId) => EmployeeDetail.navigateToWithEmployeeId(router, { employeeId }),
    navigateToEdit: (employeeId) => EmployeeEdit.navigateToWithEmployeeId(router, { employeeId }),
    navigateToAttendance: (employeeId) => AttendanceRecords.navigateToWithEmployeeId(router, { employeeId }),
    navigateToPayroll: (employeeId) => PayrollList.navigateToWithEmployeeId(router, { employeeId })
  }

  const state: EmployeeListState = {
    filterState,
    page,
    pageSize,
    loading,
    list,
    total,
    filterOptions,
    salaryVisible,
    statusDialogVisible,
    targetEmployeeId,
    newStatus,
    isUpdatingStatus,
    employeeStatusLabels: EMPLOYEE_STATUS_LABELS,
    accountStatusLabels: ACCOUNT_STATUS_LABELS
  }

  return { state, handlers }
}
