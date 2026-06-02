'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) | 终止(TERMINATED) | 休假(ON_LEAVE) */
export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'TERMINATED' | 'ON_LEAVE'

// ===== Data Structures =====
export interface EmployeeEditDetail {
  employee_id: string               // data-from: employee-id
  employee_fullName: string         // data-from: employee-fullName
  employee_nationalId: string       // data-from: employee-nationalId
  employee_phoneNumber: string | null // data-from: employee-phoneNumber
  employee_address: string | null   // data-from: employee-address
  employee_profileImageUrl: string | null // data-from: employee-profileImageUrl
  
  employee_employeeCode: string     // data-from: employee-employeeCode
  employee_department: string       // data-from: employee-department
  employee_position: string         // data-from: employee-position
  employee_hireDate: string         // data-from: employee-hireDate
  
  employee_baseSalary: number       // data-from: employee-baseSalary
  employee_allowances: number       // data-from: employee-allowances
  
  employee_emergencyContactName: string | null // data-from: employee-emergencyContactName
  employee_emergencyContactPhone: string | null // data-from: employee-emergencyContactPhone
  
  employee_status: EmployeeStatus   // data-from: employee-status
  
  employee_shiftId: string | null   // data-from: employee-shiftId
  
  employee_qrCode: string           // data-from: employee-qrCode
  has_linked_user: boolean          // aggregated
  
  employee_createdAt: string        // data-from: employee-createdAt
  employee_updatedAt: string        // data-from: employee-updatedAt
}

export interface ShiftOption {
  shift_id: string                  // data-from: shift-id
  shift_name: string                // data-from: shift-name
  shift_startTime: string           // data-from: shift-startTime
  shift_endTime: string             // data-from: shift-endTime
  shift_workingHours: number        // data-from: shift-workingHours
}

// ===== Input / Output =====
export interface GetEmployeeEditDetailInput {
  employeeId: string
}

export interface GetEmployeeEditDetailOutput {
  employee: EmployeeEditDetail
}

export interface UpdateEmployeeInput {
  employee_id: string
  employee_fullName: string
  employee_nationalId: string
  employee_phoneNumber?: string | null
  employee_address?: string | null
  employee_profileImageUrl?: string | null
  
  employee_employeeCode: string
  employee_department: string
  employee_position: string
  employee_hireDate: string
  
  employee_baseSalary: number
  employee_allowances: number
  salary_effectiveDate?: string | null
  
  employee_emergencyContactName?: string | null
  employee_emergencyContactPhone?: string | null
  
  employee_status: EmployeeStatus
  
  employee_shiftId?: string | null
  shift_effectiveDate?: string | null
}

export interface UpdateEmployeeOutput {
  success: boolean
}

export interface GetShiftOptionsOutput {
  shifts: ShiftOption[]
}

export interface GetDepartmentOptionsOutput {
  departments: string[]
}

export interface GetPositionOptionsOutput {
  positions: string[]
}

export interface CheckUniqueInput {
  value: string
  excludeEmployeeId: string
}

export interface CheckUniqueOutput {
  isUnique: boolean
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole, getAuthContext,
  withResult, UserRole
} from '@/backend/action_utils'

// ===== Actions =====

export const getEmployeeEditDetail = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: GetEmployeeEditDetailInput): Promise<GetEmployeeEditDetailOutput> => {
    const emp = await prisma.employee.findUnique({
      where: { id: input.employeeId },
      include: { user: true }
    })
    
    if (!emp) {
      throw new Error('Employee record not found.')
    }
    
    return {
      employee: {
        employee_id: emp.id,
        employee_fullName: emp.fullName,
        employee_nationalId: emp.nationalId,
        employee_phoneNumber: emp.phoneNumber,
        employee_address: emp.address,
        employee_profileImageUrl: emp.profileImageUrl,
        employee_employeeCode: emp.employeeCode,
        employee_department: emp.department,
        employee_position: emp.position,
        employee_hireDate: emp.hireDate.toISOString(),
        employee_baseSalary: emp.baseSalary.toNumber(),
        employee_allowances: emp.allowances.toNumber(),
        employee_emergencyContactName: emp.emergencyContactName,
        employee_emergencyContactPhone: emp.emergencyContactPhone,
        employee_status: emp.status as EmployeeStatus,
        employee_shiftId: emp.shiftId,
        employee_qrCode: emp.qrCode,
        has_linked_user: !!emp.user,
        employee_createdAt: emp.createdAt.toISOString(),
        employee_updatedAt: emp.updatedAt.toISOString(),
      }
    }
  })
)

export const updateEmployee = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: UpdateEmployeeInput): Promise<UpdateEmployeeOutput> => {
    const { userId } = getAuthContext()
    
    const oldEmp = await prisma.employee.findUnique({
      where: { id: input.employee_id }
    })
    
    if (!oldEmp) {
      throw new Error('Employee record not found.')
    }
    
    // Domain constraint: TERMINATED status cannot be reversed
    if (oldEmp.status === 'TERMINATED' && input.employee_status !== 'TERMINATED') {
      throw new Error('An employee with TERMINATED status cannot be reactivated.')
    }
    
    // Check uniqueness
    const existingCode = await prisma.employee.findFirst({
      where: { employeeCode: input.employee_employeeCode, id: { not: input.employee_id } }
    })
    if (existingCode) {
      throw new Error('The Employee Code provided is already in use.')
    }
    
    const existingNid = await prisma.employee.findFirst({
      where: { nationalId: input.employee_nationalId, id: { not: input.employee_id } }
    })
    if (existingNid) {
      throw new Error('The National ID provided is already in use.')
    }
    
    await prisma.$transaction(async (tx) => {
      const updatedEmp = await tx.employee.update({
        where: { id: input.employee_id },
        data: {
          fullName: input.employee_fullName,
          nationalId: input.employee_nationalId,
          phoneNumber: input.employee_phoneNumber ?? null,
          address: input.employee_address ?? null,
          profileImageUrl: input.employee_profileImageUrl ?? null,
          employeeCode: input.employee_employeeCode,
          department: input.employee_department,
          position: input.employee_position,
          hireDate: new Date(input.employee_hireDate),
          baseSalary: input.employee_baseSalary,
          allowances: input.employee_allowances,
          emergencyContactName: input.employee_emergencyContactName ?? null,
          emergencyContactPhone: input.employee_emergencyContactPhone ?? null,
          status: input.employee_status,
          shiftId: input.employee_shiftId ?? null,
        }
      })
      
      // Constructing detailed audit log payload including contextual effective dates
      const auditNewValue = {
        ...updatedEmp,
        _salaryEffectiveDate: input.salary_effectiveDate ?? null,
        _shiftEffectiveDate: input.shift_effectiveDate ?? null,
      }
      
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'UPDATE',
          entityType: 'employee',
          entityId: updatedEmp.id,
          oldValue: JSON.parse(JSON.stringify(oldEmp)),
          newValue: JSON.parse(JSON.stringify(auditNewValue))
        }
      })
    })
    
    return { success: true }
  })
)

export const getShiftOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetShiftOptionsOutput> => {
    const shifts = await prisma.shift.findMany({
      orderBy: { name: 'asc' }
    })
    
    return {
      shifts: shifts.map(s => ({
        shift_id: s.id,
        shift_name: s.name,
        shift_startTime: s.startTime,
        shift_endTime: s.endTime,
        shift_workingHours: s.workingHours.toNumber()
      }))
    }
  })
)

export const getDepartmentOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetDepartmentOptionsOutput> => {
    const deps = await prisma.employee.findMany({
      select: { department: true },
      distinct: ['department'],
      where: { department: { not: '' } }
    })
    
    return { departments: deps.map(d => d.department).filter(Boolean) }
  })
)

export const getPositionOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetPositionOptionsOutput> => {
    const pos = await prisma.employee.findMany({
      select: { position: true },
      distinct: ['position'],
      where: { position: { not: '' } }
    })
    
    return { positions: pos.map(p => p.position).filter(Boolean) }
  })
)

export const checkEmployeeCodeUnique = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: CheckUniqueInput): Promise<CheckUniqueOutput> => {
    const existing = await prisma.employee.findFirst({
      where: { employeeCode: input.value, id: { not: input.excludeEmployeeId } }
    })
    return { isUnique: !existing }
  })
)

export const checkNationalIdUnique = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: CheckUniqueInput): Promise<CheckUniqueOutput> => {
    const existing = await prisma.employee.findFirst({
      where: { nationalId: input.value, id: { not: input.excludeEmployeeId } }
    })
    return { isUnique: !existing }
  })
)
