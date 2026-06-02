'use server'

// ===== Enums =====
// (No specific enums needed to be exported for this page's input/output)

// ===== Data Structures =====
export interface ShiftOption {
  shift_id: string    // data-from: shift-id
  shift_name: string  // data-from: shift-name
  shift_time: string  // aggregated
  is_default: boolean // data-from: shift-isDefault
}

// ===== Input / Output =====
export interface GetShiftOptionsOutput {
  options: ShiftOption[]
}

export interface GetDepartmentOptionsOutput {
  options: string[]
}

export interface CreateEmployeeInput {
  fullName: string
  nationalId: string
  profileImageUrl?: string | null
  department: string
  position: string
  hireDate: string // Format: 'YYYY-MM-DD'
  shiftId?: string | null
  baseSalary: number
  allowances?: number | null
  phoneNumber?: string | null
  emergencyContactName?: string | null
  emergencyContactPhone?: string | null
  address?: string | null

  // System Access Linking
  enableSystemAccess?: boolean
  accountEmail?: string | null
  initialPassword?: string | null
}

export interface CreateEmployeeOutput {
  employee_id: string
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  hashPassword,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取可用的班次选项列表
 */
export const getShiftOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetShiftOptionsOutput> => {
    const shifts = await prisma.shift.findMany({
      orderBy: { name: 'asc' }
    })
    return {
      options: shifts.map(s => ({
        shift_id: s.id,
        shift_name: s.name,
        shift_time: `${s.startTime} - ${s.endTime}`,
        is_default: s.isDefault
      }))
    }
  })
)

/**
 * 获取现有的部门列表作为自动完成/下拉建议选项
 */
export const getDepartmentOptions = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (): Promise<GetDepartmentOptionsOutput> => {
    const deps = await prisma.employee.findMany({
      select: { department: true },
      where: { status: 'ACTIVE' },
      distinct: ['department']
    })
    return { 
      options: deps.map(d => d.department).filter(Boolean) 
    }
  })
)

/**
 * 创建新员工并可选择生成其系统账号
 */
export const createEmployee = requireRole([UserRole.ADMIN, UserRole.HR_MANAGER])(
  withResult(async (input: CreateEmployeeInput): Promise<CreateEmployeeOutput> => {
    const { userId } = getAuthContext()

    // 校验和解析入职日期 (防止 JS 本地时区偏移)
    if (!input.hireDate || !input.hireDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      throw new Error('Invalid hire date format, expected YYYY-MM-DD')
    }
    const [year, month, day] = input.hireDate.split('-').map(Number)
    const hireDate = new Date(Date.UTC(year, month - 1, day))
    if (isNaN(hireDate.getTime())) {
      throw new Error('Invalid hire date')
    }

    if (input.baseSalary < 0) {
      throw new Error('Base salary cannot be negative')
    }

    return await prisma.$transaction(async (tx) => {
      // 1. 查重：验证 National ID
      const existingEmployee = await tx.employee.findUnique({
        where: { nationalId: input.nationalId }
      })
      if (existingEmployee) {
        throw new Error('An employee with this National ID already exists')
      }

      // 2. 如果开启了系统账号访问，需验证前置条件和 Email 重复
      if (input.enableSystemAccess) {
        if (!input.accountEmail || !input.initialPassword) {
          throw new Error('Account email and initial password are required to enable system access')
        }
        const existingAccount = await tx.accountuser.findUnique({
          where: { email: input.accountEmail }
        })
        if (existingAccount) {
          throw new Error('This email is already registered to an existing account')
        }
      }

      // 3. 生成员工系统编码与考勤令牌
      const timestamp = Date.now()
      const employeeCode = `EMP-${timestamp}`
      const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase()
      const qrCode = `QR-${timestamp}-${randomStr}`

      // 4. 创建员工主记录
      const employee = await tx.employee.create({
        data: {
          employeeCode,
          fullName: input.fullName,
          phoneNumber: input.phoneNumber || null,
          nationalId: input.nationalId,
          position: input.position,
          department: input.department,
          baseSalary: input.baseSalary,
          allowances: input.allowances || 0,
          hireDate,
          status: 'ACTIVE',
          qrCode,
          emergencyContactName: input.emergencyContactName || null,
          emergencyContactPhone: input.emergencyContactPhone || null,
          address: input.address || null,
          profileImageUrl: input.profileImageUrl || null,
          shiftId: input.shiftId || null
        }
      })

      // 5. 创建绑定的员工后台账号
      if (input.enableSystemAccess && input.accountEmail && input.initialPassword) {
        await tx.accountuser.create({
          data: {
            account: employeeCode, // 使用员工编号作为唯一登录名
            password: hashPassword(input.initialPassword),
            email: input.accountEmail,
            role: 'EMPLOYEE',
            status: 'ACTIVE',
            fullName: input.fullName,
            phone: input.phoneNumber || null,
            avatarUrl: input.profileImageUrl || null,
            employeeId: employee.id,
            preferredLanguage: 'ar' // 中东区域默认首选阿语，按需求后续可在个人设置修改
          }
        })
      }

      // 6. 录入审计日志 (包含在同一个事务中)
      await tx.auditlog.create({
        data: {
          userId,
          actionType: 'CREATE',
          entityType: 'employee',
          entityId: employee.id,
          newValue: {
            employeeCode: employee.employeeCode,
            fullName: employee.fullName,
            hasAccount: input.enableSystemAccess || false
          }
        }
      })

      return { employee_id: employee.id }
    })
  })
)
