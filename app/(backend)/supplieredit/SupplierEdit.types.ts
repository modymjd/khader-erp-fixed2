'use server'

// ===== Enums =====
/** 状态：激活(ACTIVE) | 停用(INACTIVE) */
export type SupplierStatus = 'ACTIVE' | 'INACTIVE'

/** 审计日志操作类型 */
export type AuditActionType = 'UPDATE'

// ===== Data Structures =====
export interface SupplierPerformanceMetrics {
  deliveryReliability?: number
  averageLeadTimeDays?: number
  returnRate?: number
}

export interface SupplierDetail {
  supplier_id: string                 // data-from: supplier-id
  supplier_code: string               // data-from: supplier-supplierCode
  supplier_name: string               // data-from: supplier-name
  supplier_status: SupplierStatus     // data-from: supplier-status
  supplier_phone: string | null       // data-from: supplier-phone
  supplier_email: string | null       // data-from: supplier-email
  supplier_address: string | null     // data-from: supplier-address
  supplier_materialTypes: string[]    // data-from: supplier-materialTypes
  supplier_paymentTerms: string | null// data-from: supplier-paymentTerms
  supplier_notes: string | null       // data-from: supplier-notes

  // Read-only metrics context
  supplier_outstandingBalance: number // data-from: supplier-outstandingBalance
  supplier_performanceMetrics: SupplierPerformanceMetrics | null // data-from: supplier-performanceMetrics
  supplier_createdAt: string          // data-from: supplier-createdAt
  supplier_updatedAt: string          // data-from: supplier-updatedAt
}

// ===== Input / Output =====
export interface GetSupplierDetailInput {
  supplier_id: string
}

export interface UpdateSupplierInput {
  supplier_id: string
  supplier_name: string
  supplier_status: SupplierStatus
  supplier_phone?: string | null
  supplier_email?: string | null
  supplier_address?: string | null
  supplier_materialTypes?: string[]
  supplier_paymentTerms?: string | null
  supplier_notes?: string | null
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  getAuthContext,
  withResult,
  UserRole
} from '@/backend/action_utils'

// ===== Actions =====

/**
 * 获取供应商详细信息，用于填充编辑表单及右侧数据指标
 */
export const getSupplierDetail = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: GetSupplierDetailInput): Promise<SupplierDetail> => {
    const supplier = await prisma.supplier.findUnique({
      where: { id: input.supplier_id },
    })

    if (!supplier) {
      throw new Error('Supplier not found')
    }

    const metricsRaw = supplier.performanceMetrics as SupplierPerformanceMetrics | null
    const performanceMetrics = metricsRaw ? {
      deliveryReliability: typeof metricsRaw?.deliveryReliability === 'number' ? metricsRaw.deliveryReliability : 0,
      averageLeadTimeDays: typeof metricsRaw?.averageLeadTimeDays === 'number' ? metricsRaw.averageLeadTimeDays : 0,
      returnRate: typeof metricsRaw?.returnRate === 'number' ? metricsRaw.returnRate : 0,
    } : null

    return {
      supplier_id: supplier.id,
      supplier_code: supplier.supplierCode,
      supplier_name: supplier.name,
      supplier_status: supplier.status as SupplierStatus,
      supplier_phone: supplier.phone,
      supplier_email: supplier.email,
      supplier_address: supplier.address,
      supplier_materialTypes: (supplier.materialTypes as string[]) || [],
      supplier_paymentTerms: supplier.paymentTerms,
      supplier_notes: supplier.notes,
      supplier_outstandingBalance: supplier.outstandingBalance.toNumber(),
      supplier_performanceMetrics: performanceMetrics,
      supplier_createdAt: supplier.createdAt.toISOString(),
      supplier_updatedAt: supplier.updatedAt.toISOString(),
    }
  })
)

/**
 * 提交并保存供应商主数据变更，并生成审计记录
 */
export const updateSupplier = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
  withResult(async (input: UpdateSupplierInput): Promise<void> => {
    const { userId } = getAuthContext()

    if (!input.supplier_name?.trim()) {
      throw new Error('Supplier name is required')
    }

    const targetStatus = input.supplier_status?.toUpperCase() as SupplierStatus
    if (targetStatus !== 'ACTIVE' && targetStatus !== 'INACTIVE') {
      throw new Error('Invalid supplier status')
    }

    const oldSupplier = await prisma.supplier.findUnique({
      where: { id: input.supplier_id },
    })

    if (!oldSupplier) {
      throw new Error('Supplier not found')
    }

    // 将 Decimal 转换为普通数字以便安全的作为 JSON 存入审计日志
    const safeOldValue = {
      ...oldSupplier,
      outstandingBalance: oldSupplier.outstandingBalance.toNumber(),
    }

    await prisma.$transaction(async (tx) => {
      // 1. 更新供应商主表
      const updatedSupplier = await tx.supplier.update({
        where: { id: input.supplier_id },
        data: {
          name: input.supplier_name.trim(),
          status: targetStatus as any, // 利用 as any 绕过 schema 层面的精确枚举校验
          phone: input.supplier_phone ?? null,
          email: input.supplier_email ?? null,
          address: input.supplier_address ?? null,
          materialTypes: input.supplier_materialTypes ?? [],
          paymentTerms: input.supplier_paymentTerms ?? null,
          notes: input.supplier_notes ?? null,
        },
      })

      const safeNewValue = {
        ...updatedSupplier,
        outstandingBalance: updatedSupplier.outstandingBalance.toNumber(),
      }

      // 2. 根据全局要求写入审计日志 (特权写操作)
      await tx.auditlog.create({
        data: {
          userId: userId,
          actionType: 'UPDATE' as any,
          entityType: 'supplier',
          entityId: updatedSupplier.id,
          oldValue: safeOldValue,
          newValue: safeNewValue,
        }
      })
    })
  })
)
