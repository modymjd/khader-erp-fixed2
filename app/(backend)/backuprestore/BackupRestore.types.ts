'use server'

// ===== Enums =====
/** Backup Status: Pending (PENDING) | Success (SUCCESS) | Failed (FAILED) */
export type BackupStatus = 'PENDING' | 'SUCCESS' | 'FAILED'

// ===== Data Structures =====
export interface BackupSnapshotItem {
  snapshot_id: string               // data-from: backupsnapshot-id
  snapshot_code: string             // data-from: backupsnapshot-snapshotCode
  snapshot_status: BackupStatus     // data-from: backupsnapshot-status
  snapshot_file_name: string | null // data-from: backupsnapshot-fileName
  snapshot_file_size: number | null // data-from: backupsnapshot-fileSize
  snapshot_notes: string | null     // data-from: backupsnapshot-notes
  created_at: string                // data-from: backupsnapshot-createdAt
  created_by_id: string | null      // data-from: backupsnapshot-createdById
  created_by_name: string | null    // data-from: accountuser-fullName
  created_by_avatar: string | null  // data-from: accountuser-avatarUrl
}

// ===== Input / Output =====
export interface GetSnapshotsInput {
  keyword?: string
  start_date?: string
  end_date?: string
  status?: BackupStatus
  page: number
  page_size: number
}

export interface GetSnapshotsOutput {
  list: BackupSnapshotItem[]
  total: number
}

export interface GetSnapshotDetailInput {
  snapshot_id: string
}

export interface GetSnapshotDetailOutput {
  snapshot: BackupSnapshotItem
}

export interface GetBackupDashboardStatsOutput {
  total_snapshots: number
  last_successful_backup_at: string | null
}

export interface CreateSnapshotInput {
  notes?: string
}

export interface CreateSnapshotOutput {
  snapshot_id: string
}

export interface RestoreSnapshotInput {
  snapshot_id: string
  confirmation_code: string
}

export interface RestoreSnapshotOutput {
  success: boolean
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

export const getSnapshotsList = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetSnapshotsInput): Promise<GetSnapshotsOutput> => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20)
    const take = input.page_size || 20

    const where: any = {}
    
    if (input.keyword) {
      where.snapshotCode = { contains: input.keyword }
    }
    
    if (input.status) {
      where.status = input.status
    }
    
    if (input.start_date || input.end_date) {
      where.createdAt = {}
      if (input.start_date) {
        where.createdAt.gte = new Date(input.start_date)
      }
      if (input.end_date) {
        where.createdAt.lte = new Date(input.end_date)
      }
    }

    const [total, records] = await Promise.all([
      prisma.backupsnapshot.count({ where }),
      prisma.backupsnapshot.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          createdBy: {
            select: { fullName: true, avatarUrl: true }
          }
        }
      })
    ])

    return {
      total,
      list: records.map(r => ({
        snapshot_id: r.id,
        snapshot_code: r.snapshotCode,
        snapshot_status: r.status as BackupStatus,
        snapshot_file_name: r.fileName,
        snapshot_file_size: r.fileSize ? r.fileSize.toNumber() : null,
        snapshot_notes: r.notes,
        created_at: r.createdAt.toISOString(),
        created_by_id: r.createdById,
        created_by_name: r.createdBy?.fullName || null,
        created_by_avatar: r.createdBy?.avatarUrl || null,
      }))
    }
  })
)

export const getSnapshotDetail = requireRole([UserRole.ADMIN])(
  withResult(async (input: GetSnapshotDetailInput): Promise<GetSnapshotDetailOutput> => {
    const snapshot = await prisma.backupsnapshot.findUnique({
      where: { id: input.snapshot_id },
      include: {
        createdBy: {
          select: { fullName: true, avatarUrl: true }
        }
      }
    })
    
    if (!snapshot) {
      throw new Error('Snapshot not found')
    }
    
    return {
      snapshot: {
        snapshot_id: snapshot.id,
        snapshot_code: snapshot.snapshotCode,
        snapshot_status: snapshot.status as BackupStatus,
        snapshot_file_name: snapshot.fileName,
        snapshot_file_size: snapshot.fileSize ? snapshot.fileSize.toNumber() : null,
        snapshot_notes: snapshot.notes,
        created_at: snapshot.createdAt.toISOString(),
        created_by_id: snapshot.createdById,
        created_by_name: snapshot.createdBy?.fullName || null,
        created_by_avatar: snapshot.createdBy?.avatarUrl || null,
      }
    }
  })
)

export const getBackupDashboardStats = requireRole([UserRole.ADMIN])(
  withResult(async (): Promise<GetBackupDashboardStatsOutput> => {
    const total = await prisma.backupsnapshot.count()
    const lastSuccess = await prisma.backupsnapshot.findFirst({
      where: { status: 'SUCCESS' },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true }
    })
    
    return {
      total_snapshots: total,
      last_successful_backup_at: lastSuccess ? lastSuccess.createdAt.toISOString() : null
    }
  })
)

export const createSnapshot = requireRole([UserRole.ADMIN])(
  withResult(async (input: CreateSnapshotInput): Promise<CreateSnapshotOutput> => {
    const { userId } = getAuthContext()
    
    // Simulating the manual backup process creation locally
    const snapshotCode = `SNAP-${Date.now()}`
    const fileName = `${snapshotCode}.bak`
    const fileSize = Math.floor(Math.random() * 500) + 100 // Mock 100MB to 600MB
    
    const snapshot = await prisma.$transaction(async (tx) => {
      const snap = await tx.backupsnapshot.create({
        data: {
          snapshotCode,
          fileName,
          fileSize, 
          notes: input.notes,
          status: 'SUCCESS', // Assume it succeeds immediately for mockup completeness
          createdById: userId
        }
      })
      
      // Domain Constraint: Audit log must be written alongside the operation
      await tx.auditlog.create({
        data: {
          actionType: 'BACKUP' as any,
          entityType: 'backupsnapshot',
          entityId: snap.id,
          userId,
          newValue: { snapshotCode: snap.snapshotCode, status: snap.status }
        }
      })
      
      return snap
    })
    
    return { snapshot_id: snapshot.id }
  })
)

export const restoreSnapshot = requireRole([UserRole.ADMIN])(
  withResult(async (input: RestoreSnapshotInput): Promise<RestoreSnapshotOutput> => {
    const { userId } = getAuthContext()
    
    const snapshot = await prisma.backupsnapshot.findUnique({
      where: { id: input.snapshot_id }
    })
    
    if (!snapshot) {
      throw new Error('Snapshot not found')
    }
    
    if (snapshot.status !== 'SUCCESS') {
      throw new Error('Only successful snapshots can be restored')
    }
    
    if (snapshot.snapshotCode !== input.confirmation_code) {
      throw new Error('Confirmation code does not match snapshot code')
    }
    
    // Domain Constraint: Audit log must be written before actual execution
    await prisma.$transaction(async (tx) => {
      await tx.auditlog.create({
        data: {
          actionType: 'RESTORE' as any,
          entityType: 'backupsnapshot',
          entityId: snapshot.id,
          userId,
          newValue: { restoredSnapshotCode: snapshot.snapshotCode }
        }
      })
      
      // The actual DB restore procedure would be triggered here.
      // E.g., invoking a background shell worker or cloud function.
    })
    
    return { success: true }
  })
)
