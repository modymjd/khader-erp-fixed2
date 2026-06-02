'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { PayrollDetail as PayrollDetailRoute, EmployeeDetail } from '@/backend/route-params'
import { getPayrollDetail, markPayrollAsPaid } from '@/backend/actions/PayrollDetail'
import type { 
  PayrollDetail, 
  PayrollPaymentStatus, 
  PaymentMethod,
  MarkPayrollAsPaidInput 
} from '@/backend/actions/PayrollDetail'
import { toast } from 'sonner'

// ===== Form Types =====
interface PayFormFields {
  payment_method: PaymentMethod
  payment_date: string
  reference: string
  notes: string
}

// Export States
export interface PayrollDetailState {
  /** 加载状态 */
  loading: boolean
  /** 工资单详情数据 */
  detail: PayrollDetail | null
  /** 支付弹窗开启状态 */
  payDialogOpen: boolean
  /** 支付提交中状态 */
  submittingPay: boolean
  /** 支付表单数据 */
  payForm: PayFormFields
  /** 工资单 ID */
  payrollId: string | undefined
  /** 总收入（基本工资 + 津贴） */
  grossEarnings: number
  /** 总扣款（缺勤 + 迟到） */
  totalDeductions: number
  /** 出勤摘要快照 */
  attendanceSummary: any
  /** 支付状态映射表 */
  PAY_STATUS_MAP: Record<PayrollPaymentStatus, string>
  /** 支付方式映射表 */
  PAY_METHOD_MAP: Record<PaymentMethod, string>
}

// Export Handlers
export interface PayrollDetailHandlers {
  /** 设置弹窗状态 */
  setPayDialogOpen: (open: boolean) => void
  /** 处理支付表单字段变更 */
  handlePayFormChange: <K extends keyof PayFormFields>(field: K, value: PayFormFields[K]) => void
  /** 打开支付弹窗并初始化数据 */
  handleOpenPayDialog: () => void
  /** 提交支付确认 */
  handlePaySubmit: () => Promise<void>
  /** 导出 PDF */
  handleExport: () => void
  /** 跳转至员工详情 */
  handleViewEmployee: () => void
}

export const usePayrollDetail = (): {
  state: PayrollDetailState
  handlers: PayrollDetailHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { payrollId } = PayrollDetailRoute.getParams(searchParams)

  // ===== Constants =====
  const PAY_STATUS_MAP: Record<PayrollPaymentStatus, string> = {
    UNPAID: 'Unpaid',
    PAID: 'Paid',
  }

  const PAY_METHOD_MAP: Record<PaymentMethod, string> = {
    CASH: 'Cash',
    BANK_TRANSFER: 'Bank Transfer',
    CARD: 'Card',
    CHEQUE: 'Cheque',
    MOBILE_WALLET: 'Mobile Wallet',
    OTHER: 'Other',
  }

  // ===== State =====
  const [loading, setLoading] = useState(true)
  const [detail, setDetail] = useState<PayrollDetail | null>(null)
  
  const [payDialogOpen, setPayDialogOpen] = useState(false)
  const [submittingPay, setSubmittingPay] = useState(false)
  const [payForm, setPayForm] = useState<PayFormFields>({
    payment_method: 'CASH',
    payment_date: '',
    reference: '',
    notes: ''
  })

  // ===== Handlers =====
  const loadData = useCallback(async () => {
    if (!payrollId) return
    try {
      setLoading(true)
      const data = await getPayrollDetail({ payroll_id: payrollId })
      setDetail(data.detail)
    } catch (error: any) {
      toast.error(error.message || 'Failed to load payroll details')
    } finally {
      setLoading(false)
    }
  }, [payrollId])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handlePayFormChange = <K extends keyof PayFormFields>(field: K, value: PayFormFields[K]) => {
    setPayForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleOpenPayDialog = useCallback(() => {
    const today = new Date().toISOString().split('T')[0]
    setPayForm({
      payment_method: 'CASH',
      payment_date: today,
      reference: '',
      notes: ''
    })
    setPayDialogOpen(true)
  }, [])

  const handlePaySubmit = async () => {
    if (!payForm.payment_date) {
      toast.error('Payment date is required')
      return
    }
    if (!payrollId) return

    try {
      setSubmittingPay(true)
      const input: MarkPayrollAsPaidInput = {
        payroll_id: payrollId,
        payment_method: payForm.payment_method,
        payment_date: payForm.payment_date,
        reference: payForm.reference || undefined,
        notes: payForm.notes || undefined,
      }
      await markPayrollAsPaid(input)
      toast.success('Payroll marked as paid successfully')
      setPayDialogOpen(false)
      loadData()
    } catch (error: any) {
      toast.error(error.message || 'Failed to mark payroll as paid')
    } finally {
      setSubmittingPay(false)
    }
  }

  const handleExport = useCallback(() => {
    toast.info('Export to PDF not implemented yet')
  }, [])

  const handleViewEmployee = useCallback(() => {
    if (detail?.employee_id) {
      EmployeeDetail.navigateToWithEmployeeId(router, { employeeId: detail.employee_id })
    }
  }, [router, detail?.employee_id])

  // ===== Computed =====
  const grossEarnings = useMemo(() => {
    if (!detail) return 0
    return detail.base_salary + detail.allowances
  }, [detail])

  const totalDeductions = useMemo(() => {
    if (!detail) return 0
    return detail.absence_deductions + detail.late_deductions
  }, [detail])

  const attendanceSummary = detail?.calculation_snapshot?.attendanceSummary

  const state: PayrollDetailState = {
    loading,
    detail,
    payDialogOpen,
    submittingPay,
    payForm,
    payrollId,
    grossEarnings,
    totalDeductions,
    attendanceSummary,
    PAY_STATUS_MAP,
    PAY_METHOD_MAP
  }

  const handlers: PayrollDetailHandlers = {
    setPayDialogOpen,
    handlePayFormChange,
    handleOpenPayDialog,
    handlePaySubmit,
    handleExport,
    handleViewEmployee
  }

  return { state, handlers }
}
