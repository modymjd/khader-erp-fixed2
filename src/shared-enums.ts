/**
 * 枚举中心 — 从 prisma/schema.prisma 自动生成
 * 运行: npx tsx scripts/generate-schema-meta.ts
 * ⚠️ 请勿手动修改，schema 变更后重新生成
 */

export const user_role = {
  ADMIN: 'ADMIN',
  SALES_MANAGER: 'SALES_MANAGER',
  INVENTORY_MANAGER: 'INVENTORY_MANAGER',
  HR_MANAGER: 'HR_MANAGER',
  EMPLOYEE: 'EMPLOYEE',
} as const
export type user_roleType = typeof user_role[keyof typeof user_role]

export const user_status = {
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  LOCKED: 'LOCKED',
} as const
export type user_statusType = typeof user_status[keyof typeof user_status]

export const access_request_type = {
  FRONTEND_REGISTER: 'FRONTEND_REGISTER',
  BACKEND_REGISTER: 'BACKEND_REGISTER',
  PASSWORD_RESET: 'PASSWORD_RESET',
} as const
export type access_request_typeType = typeof access_request_type[keyof typeof access_request_type]

export const access_request_status = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const
export type access_request_statusType = typeof access_request_status[keyof typeof access_request_status]

export const employee_status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  TERMINATED: 'TERMINATED',
  ON_LEAVE: 'ON_LEAVE',
} as const
export type employee_statusType = typeof employee_status[keyof typeof employee_status]

export const attendance_status = {
  PRESENT: 'PRESENT',
  LATE: 'LATE',
  ABSENT: 'ABSENT',
  EARLY_LEAVE: 'EARLY_LEAVE',
} as const
export type attendance_statusType = typeof attendance_status[keyof typeof attendance_status]

export const attendance_method = {
  MANUAL: 'MANUAL',
  QR: 'QR',
  SELF_SERVICE: 'SELF_SERVICE',
} as const
export type attendance_methodType = typeof attendance_method[keyof typeof attendance_method]

export const payroll_payment_status = {
  UNPAID: 'UNPAID',
  PAID: 'PAID',
} as const
export type payroll_payment_statusType = typeof payroll_payment_status[keyof typeof payroll_payment_status]

export const customer_status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type customer_statusType = typeof customer_status[keyof typeof customer_status]

export const customer_payment_status = {
  FULLY_PAID: 'FULLY_PAID',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  UNPAID: 'UNPAID',
} as const
export type customer_payment_statusType = typeof customer_payment_status[keyof typeof customer_payment_status]

export const supplier_status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
} as const
export type supplier_statusType = typeof supplier_status[keyof typeof supplier_status]

export const purchase_payment_status = {
  UNPAID: 'UNPAID',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  FULLY_PAID: 'FULLY_PAID',
} as const
export type purchase_payment_statusType = typeof purchase_payment_status[keyof typeof purchase_payment_status]

export const order_status = {
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  IN_PRODUCTION: 'IN_PRODUCTION',
  READY: 'READY',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  RETURNED: 'RETURNED',
} as const
export type order_statusType = typeof order_status[keyof typeof order_status]

export const order_payment_status = {
  UNPAID: 'UNPAID',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  FULLY_PAID: 'FULLY_PAID',
} as const
export type order_payment_statusType = typeof order_payment_status[keyof typeof order_payment_status]

export const product_status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  DISCONTINUED: 'DISCONTINUED',
} as const
export type product_statusType = typeof product_status[keyof typeof product_status]

export const production_status = {
  PLANNED: 'PLANNED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const
export type production_statusType = typeof production_status[keyof typeof production_status]

export const inventory_item_type = {
  RAW_MATERIAL: 'RAW_MATERIAL',
  FINAL_PRODUCT: 'FINAL_PRODUCT',
} as const
export type inventory_item_typeType = typeof inventory_item_type[keyof typeof inventory_item_type]

export const inventory_movement_type = {
  OPENING_BALANCE: 'OPENING_BALANCE',
  PURCHASE: 'PURCHASE',
  PRODUCTION_CONSUMPTION: 'PRODUCTION_CONSUMPTION',
  PRODUCTION_OUTPUT: 'PRODUCTION_OUTPUT',
  SALE: 'SALE',
  CUSTOMER_RETURN: 'CUSTOMER_RETURN',
  SUPPLIER_RETURN: 'SUPPLIER_RETURN',
  DAMAGE: 'DAMAGE',
  ADJUSTMENT: 'ADJUSTMENT',
} as const
export type inventory_movement_typeType = typeof inventory_movement_type[keyof typeof inventory_movement_type]

export const return_type = {
  CUSTOMER_RETURN: 'CUSTOMER_RETURN',
  SUPPLIER_RETURN: 'SUPPLIER_RETURN',
  INTERNAL_RETURN: 'INTERNAL_RETURN',
} as const
export type return_typeType = typeof return_type[keyof typeof return_type]

export const return_status = {
  DRAFT: 'DRAFT',
  PROCESSED: 'PROCESSED',
  CANCELLED: 'CANCELLED',
} as const
export type return_statusType = typeof return_status[keyof typeof return_status]

export const expense_category = {
  RAW_MATERIAL: 'RAW_MATERIAL',
  PAYROLL: 'PAYROLL',
  EXTERNAL: 'EXTERNAL',
} as const
export type expense_categoryType = typeof expense_category[keyof typeof expense_category]

export const expense_source_type = {
  MANUAL: 'MANUAL',
  MATERIAL_PURCHASE: 'MATERIAL_PURCHASE',
  SALARY_PAYMENT: 'SALARY_PAYMENT',
} as const
export type expense_source_typeType = typeof expense_source_type[keyof typeof expense_source_type]

export const revenue_source_type = {
  ORDER_PAYMENT: 'ORDER_PAYMENT',
  MANUAL_REVENUE: 'MANUAL_REVENUE',
} as const
export type revenue_source_typeType = typeof revenue_source_type[keyof typeof revenue_source_type]

export const payment_method = {
  CASH: 'CASH',
  BANK_TRANSFER: 'BANK_TRANSFER',
  CARD: 'CARD',
  CHEQUE: 'CHEQUE',
  MOBILE_WALLET: 'MOBILE_WALLET',
  OTHER: 'OTHER',
} as const
export type payment_methodType = typeof payment_method[keyof typeof payment_method]

export const notification_type = {
  LOW_STOCK: 'LOW_STOCK',
  PAYMENT_DUE: 'PAYMENT_DUE',
  ATTENDANCE_EXCEPTION: 'ATTENDANCE_EXCEPTION',
  SECURITY_ALERT: 'SECURITY_ALERT',
  GENERAL: 'GENERAL',
} as const
export type notification_typeType = typeof notification_type[keyof typeof notification_type]

export const notification_target = {
  FRONTEND: 'FRONTEND',
  BACKEND: 'BACKEND',
} as const
export type notification_targetType = typeof notification_target[keyof typeof notification_target]

export const notification_read_status = {
  UNREAD: 'UNREAD',
  READ: 'READ',
} as const
export type notification_read_statusType = typeof notification_read_status[keyof typeof notification_read_status]

export const audit_action_type = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  APPROVE: 'APPROVE',
  REJECT: 'REJECT',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  PASSWORD_RESET: 'PASSWORD_RESET',
  SECURITY_EVENT: 'SECURITY_EVENT',
  RESTORE: 'RESTORE',
  BACKUP: 'BACKUP',
} as const
export type audit_action_typeType = typeof audit_action_type[keyof typeof audit_action_type]

export const backup_status = {
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
} as const
export type backup_statusType = typeof backup_status[keyof typeof backup_status]

/** 所有枚举名称列表 */
export const ALL_ENUMS = ['user_role', 'user_status', 'access_request_type', 'access_request_status', 'employee_status', 'attendance_status', 'attendance_method', 'payroll_payment_status', 'customer_status', 'customer_payment_status', 'supplier_status', 'purchase_payment_status', 'order_status', 'order_payment_status', 'product_status', 'production_status', 'inventory_item_type', 'inventory_movement_type', 'return_type', 'return_status', 'expense_category', 'expense_source_type', 'revenue_source_type', 'payment_method', 'notification_type', 'notification_target', 'notification_read_status', 'audit_action_type', 'backup_status'] as const
