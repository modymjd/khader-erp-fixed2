'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole,
  getAuthContext,
} from '@/backend/action_utils'

// ===== Enums =====

/** 
 * 员工状态：
 * 激活(ACTIVE) | 停用(INACTIVE) | 解雇(TERMINATED) | 休假(ON_LEAVE) 
 */
export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'TERMINATED' | 'ON_LEAVE'

/** 
 * 账户状态：
 * 待审批(PENDING_APPROVAL) | 激活(ACTIVE) | 停用(INACTIVE) | 锁定(LOCKED) 
 */
export type AccountUserStatus = 'PENDING_APPROVAL' | 'ACTIVE' | 'INACTIVE' | 'LOCKED'


// ===== Data Structures =====

export interface ShiftInfo {
  shiftId: string          // data-from: shift-id
  shiftCode: string        // data-from: shift-code
  shiftName: string        // data-from: shift-name
  startTime: string        // data-from: shift-startTime
  endTime: string          // data-from: shift-endTime
}

export interface EmployeeListItem {
  employeeId: string            // data-from: employee-id
  employeeCode: string          // data-from: employee-employeeCode
  fullName: string              // data-from: employee-fullName
  profileImageUrl: string | null// data-from: employee-profileImageUrl
  department: string            // data-from: employee-department
  position: string              // data-from: employee-position
  baseSalary: number            // data-from: employee-baseSalary (Decimal to number)
  status: EmployeeStatus        // data-from: employee-status
  shift: ShiftInfo | null       // aggregated from shift relation
  
  // System Status Indicators
  hasLinkedAccount: boolean     // aggregated: true if accountuser exists
  accountStatus: AccountUserStatus | null // data-from: accountuser-status
  hasQrCode: boolean            // aggregated: true if qrCode exists and is not empty placeholder
}

// ===== Input / Output =====

export interface GetEmployeeListInput {
  keyword?: string
  department?: string
  position?: string
  shiftId?: string
  status?: EmployeeStatus[]
  missingQrCode?: boolean
  unlinkedAccount?: boolean
  page?: number
  pageSize?: number
}

export interface GetEmployeeListOutput {
  list: EmployeeListItem[]
  total: number
}

export interface GetEmployeeFilterOptionsOutput {
  departments: string[]
  positions: string[]
  shifts: {
    id: string
    name: string
    code: string
  }[]
}

export interface UpdateEmployeeStatusInput {
  employeeId: string
  status: EmployeeStatus
}

export interface RegenerateQrInput {
  employeeId: string
}

// ===== Actions =====

/**
 * 获取员工列表（供 B30 页面主表格使用）
 */
export const getEmployeeList = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeeListInput): Promise<GetEmployeeListOutput> => {
    const {
      keyword,
      department,
      position,
      shiftId,
      status,
      missingQrCode,
      unlinkedAccount,
      page = 1,
      pageSize = 20
    } = input

    const skip = (Math.max(1, page) - 1) * Math.max(1, pageSize)
    const take = Math.max(1, pageSize)

    // Build Where clause
    const where: any = {
      ...(keyword ? {
        OR: [
          { employeeCode: { contains: keyword } },
          { fullName: { contains: keyword } },
          { nationalId: { contains: keyword } }
        ]
      } : {}),
      ...(department ? { department } : {}),
      ...(position ? { position } : {}),
      ...(shiftId ? { shiftId } : {}),
      ...(status && status.length > 0 ? { status: { in: status } } : {}),
    }

    // QR Code missing filter (assuming 'MISSING' or empty string is used for ungenerated QR codes, 
    // since schema marks it unique we might use a specific prefix if it wasn't generated properly)
    if (missingQrCode) {
      where.qrCode = { equals: '' } // As a fallback assumption
    }

    // Unlinked Account filter
    if (unlinkedAccount) {
      where.user = { is: null }
    }

    const [total, rawEmployees] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        include: {
          shift: true,
          user: true
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take
      })
    ])

    const list: EmployeeListItem[] = rawEmployees.map(emp => {
      // Handle Decimal conversion safely
      const baseSalaryNum = emp.baseSalary ? emp.baseSalary.toNumber() : 0

      // Map Shift info if exists
      let shiftInfo: ShiftInfo | null = null
      if (emp.shift) {
        shiftInfo = {
          shiftId: emp.shift.id,
          shiftCode: emp.shift.code,
          shiftName: emp.shift.name,
          startTime: emp.shift.startTime,
          endTime: emp.shift.endTime
        }
      }

      return {
        employeeId: emp.id,
        employeeCode: emp.employeeCode,
        fullName: emp.fullName,
        profileImageUrl: emp.profileImageUrl,
        department: emp.department,
        position: emp.position,
        baseSalary: baseSalaryNum,
        status: emp.status as EmployeeStatus,
        shift: shiftInfo,
        hasLinkedAccount: !!emp.user,
        accountStatus: emp.user ? (emp.user.status as AccountUserStatus) : null,
        hasQrCode: !!emp.qrCode && emp.qrCode.trim() !== ''
      }
    })

    return { list, total }
  })
)

/**
 * 获取筛选栏所需的选项数据 (部门、职位、班次)
 */
export const getEmployeeFilterOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetEmployeeFilterOptionsOutput> => {
    // Fetch unique departments and positions from the employee table
    const [departmentsData, positionsData, shiftsData] = await Promise.all([
      prisma.employee.findMany({
        select: { department: true },
        distinct: ['department'],
        orderBy: { department: 'asc' }
      }),
      prisma.employee.findMany({
        select: { position: true },
        distinct: ['position'],
        orderBy: { position: 'asc' }
      }),
      prisma.shift.findMany({
        select: { id: true, name: true, code: true },
        orderBy: { name: 'asc' }
      })
    ])

    return {
      departments: departmentsData.map(d => d.department).filter(Boolean),
      positions: positionsData.map(p => p.position).filter(Boolean),
      shifts: shiftsData
    }
  })
)

/**
 * 快速操作：更新员工状态
 */
export const updateEmployeeStatus = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: UpdateEmployeeStatusInput): Promise<void> => {
    const { employeeId, status } = input
    const auth = getAuthContext()

    const currentEmployee = await prisma.employee.findUnique({
      where: { id: employeeId }
    })

    if (!currentEmployee) {
      throw new Error('Employee not found')
    }

    // Domain constraint: TERMINATED cannot be reversed
    if (currentEmployee.status === 'TERMINATED' && status !== 'TERMINATED') {
      throw new Error('Terminated employees cannot be reactivated or changed to other statuses')
    }

    // Perform update and audit log in a transaction
    await prisma.$transaction(async (tx) => {
      const updated = await tx.employee.update({
        where: { id: employeeId },
        data: { status }
      })

      // If terminated or inactive, we might also want to lock the linked account 
      // as a domain best practice, though not explicitly requested, auditing is required.
      await tx.auditlog.create({
        data: {
          userId: auth.userId,
          actionType: 'UPDATE',
          entityType: 'employee',
          entityId: employeeId,
          oldValue: { status: currentEmployee.status },
          newValue: { status: updated.status }
        }
      })
    })
  })
)

/**
 * 快速操作：重新生成员工二维码
 */
export const regenerateEmployeeQr = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: RegenerateQrInput): Promise<void> => {
    const { employeeId } = input
    const auth = getAuthContext()

    const currentEmployee = await prisma.employee.findUnique({
      where: { id: employeeId }
    })

    if (!currentEmployee) {
      throw new Error('Employee not found')
    }

    // Generate a new unique QR code identifier
    const newQrCode = `QR-${currentEmployee.employeeCode}-${Date.now()}-${Math.floor(Math.random() * 10000)}`

    await prisma.$transaction(async (tx) => {
      await tx.employee.update({
        where: { id: employeeId },
        data: { qrCode: newQrCode }
      })

      await tx.auditlog.create({
        data: {
          userId: auth.userId,
          actionType: 'UPDATE',
          entityType: 'employee',
          entityId: employeeId,
          oldValue: { qrCode: currentEmployee.qrCode },
          newValue: { qrCode: newQrCode }
        }
      })
    })
  })
)
