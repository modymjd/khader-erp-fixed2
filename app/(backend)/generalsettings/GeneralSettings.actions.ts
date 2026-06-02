'use server'

import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Enums =====
/** 系统支持语言：英文(en) | 阿拉伯文(ar) */
export type SystemLanguage = 'en' | 'ar'

// ===== Data Structures =====
export interface GeneralSettingsData {
  factory_logo: string                     // data-from: systemsetting-settingValue
  factory_name: string                     // data-from: systemsetting-settingValue
  factory_phone: string                    // data-from: systemsetting-settingValue
  factory_email: string                    // data-from: systemsetting-settingValue
  factory_address: string                  // data-from: systemsetting-settingValue
  default_language: SystemLanguage         // data-from: systemsetting-settingValue
  base_currency: string                    // data-from: systemsetting-settingValue
  number_format: string                    // data-from: systemsetting-settingValue
  date_time_format: string                 // data-from: systemsetting-settingValue
  
  shift_id: string                         // data-from: shift-id
  shift_name: string                       // data-from: shift-name
  shift_code: string                       // data-from: shift-code
  shift_start_time: string                 // data-from: shift-startTime
  shift_end_time: string                   // data-from: shift-endTime
  shift_working_hours: number              // data-from: shift-workingHours
  shift_late_grace_period: number          // data-from: shift-lateGraceMinutes
  shift_early_leave_allowance: number      // data-from: shift-earlyLeaveMinutes

  default_low_stock_raw_material: number   // data-from: systemsetting-settingValue
  default_low_stock_final_product: number  // data-from: systemsetting-settingValue
}

// ===== Input / Output =====
export interface GetGeneralSettingsOutput {
  settings: GeneralSettingsData
}

export interface SaveGeneralSettingsInput {
  factory_logo?: string
  factory_name: string
  factory_phone?: string
  factory_email?: string
  factory_address?: string
  default_language: SystemLanguage
  base_currency: string
  number_format: string
  date_time_format: string
  
  shift_name: string
  shift_code: string
  shift_start_time: string
  shift_end_time: string
  shift_late_grace_period: number
  shift_early_leave_allowance: number

  default_low_stock_raw_material: number
  default_low_stock_final_product: number
}

// ===== Utility Methods =====
function calculateWorkingHours(start: string, end: string): number {
  const [startH, startM] = start.split(':').map(Number)
  const [endH, endM] = end.split(':').map(Number)
  let diffH = endH - startH
  let diffM = endM - startM
  
  if (diffM < 0) {
    diffH -= 1
    diffM += 60
  }
  
  let hours = diffH + diffM / 60
  if (hours < 0) hours += 24 // Handle night shift crossing midnight
  
  return Number(hours.toFixed(2))
}

// ===== Actions =====
export const getGeneralSettings = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetGeneralSettingsOutput> => {
    const settingsRecords = await prisma.systemsetting.findMany()

    const getSettingValue = (key: string, defaultValue: any) => {
      const record = settingsRecords.find(s => s.settingKey === key)
      if (!record) return defaultValue
      const jsonVal = record.settingValue as { value?: any }
      return jsonVal?.value !== undefined ? jsonVal.value : defaultValue
    }

    const defaultShift = await prisma.shift.findFirst({
      where: { isDefault: true }
    })

    const data: GeneralSettingsData = {
      factory_logo: getSettingValue('FACTORY_LOGO', ''),
      factory_name: getSettingValue('FACTORY_NAME', ''),
      factory_phone: getSettingValue('FACTORY_PHONE', ''),
      factory_email: getSettingValue('FACTORY_EMAIL', ''),
      factory_address: getSettingValue('FACTORY_ADDRESS', ''),
      default_language: getSettingValue('DEFAULT_LANGUAGE', 'en'),
      base_currency: getSettingValue('BASE_CURRENCY', 'USD'),
      number_format: getSettingValue('NUMBER_FORMAT', '1,000.00'),
      date_time_format: getSettingValue('DATE_TIME_FORMAT', 'YYYY-MM-DD HH:mm'),
      default_low_stock_raw_material: Number(getSettingValue('DEFAULT_LOW_STOCK_RAW_MATERIAL', 100)),
      default_low_stock_final_product: Number(getSettingValue('DEFAULT_LOW_STOCK_FINAL_PRODUCT', 50)),
      
      shift_id: defaultShift?.id || '',
      shift_name: defaultShift?.name || 'Standard Day Shift',
      shift_code: defaultShift?.code || 'DS-01',
      shift_start_time: defaultShift?.startTime || '08:00',
      shift_end_time: defaultShift?.endTime || '17:00',
      shift_working_hours: defaultShift ? defaultShift.workingHours.toNumber() : 9,
      shift_late_grace_period: defaultShift?.lateGraceMinutes || 15,
      shift_early_leave_allowance: defaultShift?.earlyLeaveMinutes || 15,
    }

    return { settings: data }
  })
)

export const saveGeneralSettings = requireRole([UserRole.ADMIN])(
  withResult(async (input: SaveGeneralSettingsInput): Promise<void> => {
    const { userId } = getAuthContext()

    await prisma.$transaction(async (tx) => {
      // 1. Check for shift code conflicts
      const existingCodeShift = await tx.shift.findFirst({
        where: { code: input.shift_code, isDefault: false }
      })

      if (existingCodeShift) {
        throw new Error('Shift code is already used by another shift.')
      }

      // 2. Save system settings key-value pairs
      const settingsMap = {
        FACTORY_LOGO: input.factory_logo || '',
        FACTORY_NAME: input.factory_name,
        FACTORY_PHONE: input.factory_phone || '',
        FACTORY_EMAIL: input.factory_email || '',
        FACTORY_ADDRESS: input.factory_address || '',
        DEFAULT_LANGUAGE: input.default_language,
        BASE_CURRENCY: input.base_currency,
        NUMBER_FORMAT: input.number_format,
        DATE_TIME_FORMAT: input.date_time_format,
        DEFAULT_LOW_STOCK_RAW_MATERIAL: input.default_low_stock_raw_material,
        DEFAULT_LOW_STOCK_FINAL_PRODUCT: input.default_low_stock_final_product,
      }

      for (const [key, value] of Object.entries(settingsMap)) {
        const jsonValue = { type: typeof value, value }
        
        const existingSetting = await tx.systemsetting.findUnique({
          where: { settingKey: key }
        })

        if (existingSetting) {
          await tx.systemsetting.update({
            where: { id: existingSetting.id },
            data: { settingValue: jsonValue }
          })
        } else {
          await tx.systemsetting.create({
            data: {
              settingKey: key,
              settingValue: jsonValue
            }
          })
        }
      }

      // 3. Update or create the default shift
      const defaultShift = await tx.shift.findFirst({
        where: { isDefault: true }
      })

      const calculatedWorkingHours = calculateWorkingHours(input.shift_start_time, input.shift_end_time)

      if (defaultShift) {
        await tx.shift.update({
          where: { id: defaultShift.id },
          data: {
            name: input.shift_name,
            code: input.shift_code,
            startTime: input.shift_start_time,
            endTime: input.shift_end_time,
            workingHours: calculatedWorkingHours,
            lateGraceMinutes: input.shift_late_grace_period,
            earlyLeaveMinutes: input.shift_early_leave_allowance
          }
        })
      } else {
        await tx.shift.create({
          data: {
            name: input.shift_name,
            code: input.shift_code,
            startTime: input.shift_start_time,
            endTime: input.shift_end_time,
            workingHours: calculatedWorkingHours,
            lateGraceMinutes: input.shift_late_grace_period,
            earlyLeaveMinutes: input.shift_early_leave_allowance,
            isDefault: true
          }
        })
      }

      // 4. Record audit log
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'UPDATE',
          entityType: 'SystemSettings',
          entityId: 'GLOBAL'
        }
      })
    })
  })
)
