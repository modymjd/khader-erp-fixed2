'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { PayrollGenerate, PayrollList } from '@/backend/route-params'
import type { 
  PayrollScopeType, 
  DepartmentOption, 
  EmployeeOption, 
  PreviewPayrollOutput, 
  PayrollPreviewItem 
} from '@/backend/actions/PayrollGenerate'
import { 
  getGenerateOptions, 
  previewPayroll, 
  generatePayroll 
} from '@/backend/actions/PayrollGenerate'
import { toast } from 'sonner'

export interface PayrollGenerateState {
  /** 选项数据加载状态 */
  optionsLoading: boolean
  /** 部门选项列表 */
  departments: DepartmentOption[]
  /** 员工选项列表 */
  employees: EmployeeOption[]
  /** 薪资年度 */
  periodYear: number
  /** 薪资月份 */
  periodMonth: number
  /** 生成范围类型 */
  scopeType: PayrollScopeType
  /** 选中的部门名称 */
  selectedDepartment: string
  /** 选中的员工 ID 列表 */
  selectedEmployees: string[]
  /** 预览计算加载状态 */
  previewLoading: boolean
  /** 预览数据结果 */
  previewData: PreviewPayrollOutput | null
  /** 搜索关键字 */
  searchKeyword: string
  /** 是否正在生成薪资记录 */
  generating: boolean
  /** 年度选项 */
  yearOptions: number[]
  /** 月份选项 */
  monthOptions: number[]
  /** 过滤后的预览列表 */
  filteredPreviewList: PayrollPreviewItem[]
}

export interface PayrollGenerateHandlers {
  /** 设置年份 */
  setPeriodYear: (year: number) => void
  /** 设置月份 */
  setPeriodMonth: (month: number) => void
  /** 设置范围类型 */
  setScopeType: (type: PayrollScopeType) => void
  /** 设置选中部门 */
  setSelectedDepartment: (dept: string) => void
  /** 重置表单 */
  handleReset: () => void
  /** 运行预览计算 */
  handlePreview: () => Promise<void>
  /** 执行生成薪资 */
  handleGenerate: () => Promise<void>
  /** 切换员工选择状态 */
  handleEmployeeToggle: (employeeId: string, checked: boolean) => void
  /** 搜索输入变更 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** 导出 CSV */
  handleExportCSV: () => void
}

export const usePayrollGenerate = (): {
  state: PayrollGenerateState
  handlers: PayrollGenerateHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const params = PayrollGenerate.getParams(searchParams)

  // ===== State =====
  const [optionsLoading, setOptionsLoading] = useState<boolean>(true)
  const [departments, setDepartments] = useState<DepartmentOption[]>([])
  const [employees, setEmployees] = useState<EmployeeOption[]>([])

  const [periodYear, setPeriodYear] = useState<number>(new Date().getFullYear())
  const [periodMonth, setPeriodMonth] = useState<number>(new Date().getMonth() + 1 || 12)
  const [scopeType, setScopeType] = useState<PayrollScopeType>('ALL')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])

  const [previewLoading, setPreviewLoading] = useState<boolean>(false)
  const [previewData, setPreviewData] = useState<PreviewPayrollOutput | null>(null)
  const [searchKeyword, setSearchKeyword] = useState<string>('')

  const [generating, setGenerating] = useState<boolean>(false)

  // ===== Select Options Data =====
  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear()
    return [currentYear - 2, currentYear - 1, currentYear, currentYear + 1]
  }, [])

  const monthOptions = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => i + 1)
  }, [])

  // ===== Effects =====
  useEffect(() => {
    let mounted = true
    setOptionsLoading(true)
    getGenerateOptions()
      .then((data) => {
        if (mounted) {
          setDepartments(data.departments)
          setEmployees(data.employees)
        }
      })
      .catch((err) => {
        if (mounted) {
          toast.error(err.message || 'Failed to load options')
        }
      })
      .finally(() => {
        if (mounted) {
          setOptionsLoading(false)
        }
      })

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (params.periodYear) {
      const year = parseInt(params.periodYear, 10)
      if (!isNaN(year)) setPeriodYear(year)
    }
    if (params.periodMonth) {
      const month = parseInt(params.periodMonth, 10)
      if (!isNaN(month)) setPeriodMonth(month)
    }
    if (params.department) {
      setScopeType('DEPARTMENT')
      setSelectedDepartment(params.department)
    }
  }, [params])

  // ===== Handlers =====
  const handleReset = useCallback(() => {
    setPreviewData(null)
    setScopeType('ALL')
    setSelectedDepartment('')
    setSelectedEmployees([])
    setSearchKeyword('')
    const date = new Date()
    setPeriodYear(date.getFullYear())
    setPeriodMonth(date.getMonth() + 1 || 12)
    toast.info('Form has been reset')
  }, [])

  const handlePreview = async () => {
    if (scopeType === 'DEPARTMENT' && !selectedDepartment) {
      toast.error('Please select a department')
      return
    }
    if (scopeType === 'CUSTOM' && selectedEmployees.length === 0) {
      toast.error('Please select at least one employee')
      return
    }

    setPreviewLoading(true)
    try {
      const data = await previewPayroll({
        period_year: periodYear,
        period_month: periodMonth,
        scope_type: scopeType,
        department: scopeType === 'DEPARTMENT' ? selectedDepartment : undefined,
        employee_ids: scopeType === 'CUSTOM' ? selectedEmployees : undefined
      })
      setPreviewData(data)
      toast.success('Preview calculation completed')
    } catch (err: any) {
      toast.error(err.message || 'Failed to calculate preview')
    } finally {
      setPreviewLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!previewData) {
      toast.error('Please run the calculation preview first')
      return
    }

    setGenerating(true)
    try {
      const data = await generatePayroll({
        period_year: periodYear,
        period_month: periodMonth,
        scope_type: scopeType,
        department: scopeType === 'DEPARTMENT' ? selectedDepartment : undefined,
        employee_ids: scopeType === 'CUSTOM' ? selectedEmployees : undefined
      })
      toast.success(`Successfully generated ${data.generated_count} payroll records`)
      PayrollList.navigateToWithPeriodYearAndPeriodMonth(router, {
        periodYear: String(periodYear),
        periodMonth: String(periodMonth)
      })
    } catch (err: any) {
      toast.error(err.message || 'Failed to generate payroll')
      setGenerating(false)
    }
  }

  const handleEmployeeToggle = (employeeId: string, checked: boolean) => {
    setSelectedEmployees((prev) => {
      if (checked) {
        return [...prev, employeeId]
      }
      return prev.filter((id) => id !== employeeId)
    })
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(e.target.value)
  }

  const handleExportCSV = () => {
    toast.info('Export to CSV is not implemented yet')
  }

  // ===== Computed Data =====
  const filteredPreviewList = useMemo(() => {
    if (!previewData?.preview_list) return []
    const lowerKey = searchKeyword.toLowerCase()
    if (!lowerKey) return previewData.preview_list

    return previewData.preview_list.filter(
      (item) =>
        item.employee_name.toLowerCase().includes(lowerKey) ||
        item.employee_code.toLowerCase().includes(lowerKey)
    )
  }, [previewData, searchKeyword])

  const state: PayrollGenerateState = {
    optionsLoading,
    departments,
    employees,
    periodYear,
    periodMonth,
    scopeType,
    selectedDepartment,
    selectedEmployees,
    previewLoading,
    previewData,
    searchKeyword,
    generating,
    yearOptions,
    monthOptions,
    filteredPreviewList
  }

  const handlers: PayrollGenerateHandlers = {
    setPeriodYear,
    setPeriodMonth,
    setScopeType,
    setSelectedDepartment,
    handleReset,
    handlePreview,
    handleGenerate,
    handleEmployeeToggle,
    handleSearchChange,
    handleExportCSV
  }

  return { state, handlers }
}
