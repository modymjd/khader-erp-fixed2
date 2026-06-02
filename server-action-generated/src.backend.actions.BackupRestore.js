"use server";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// common-redirect:@/tools/prisma
var require_prisma = __commonJS({
  "common-redirect:@/tools/prisma"(exports2, module2) {
    module2.exports = require("./_common").prisma;
  }
});

// common-redirect:@/backend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/backend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").backendAuth;
  }
});

// src/backend/actions/BackupRestore.ts
var BackupRestore_exports = {};
__export(BackupRestore_exports, {
  createSnapshot: () => createSnapshot,
  getBackupDashboardStats: () => getBackupDashboardStats,
  getSnapshotDetail: () => getSnapshotDetail,
  getSnapshotsList: () => getSnapshotsList,
  restoreSnapshot: () => restoreSnapshot
});
module.exports = __toCommonJS(BackupRestore_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSnapshotsList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const where = {};
    if (input.keyword) {
      where.snapshotCode = { contains: input.keyword };
    }
    if (input.status) {
      where.status = input.status;
    }
    if (input.start_date || input.end_date) {
      where.createdAt = {};
      if (input.start_date) {
        where.createdAt.gte = new Date(input.start_date);
      }
      if (input.end_date) {
        where.createdAt.lte = new Date(input.end_date);
      }
    }
    const [total, records] = await Promise.all([
      import_prisma.default.backupsnapshot.count({ where }),
      import_prisma.default.backupsnapshot.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          createdBy: {
            select: { fullName: true, avatarUrl: true }
          }
        }
      })
    ]);
    return {
      total,
      list: records.map((r) => ({
        snapshot_id: r.id,
        snapshot_code: r.snapshotCode,
        snapshot_status: r.status,
        snapshot_file_name: r.fileName,
        snapshot_file_size: r.fileSize ? r.fileSize.toNumber() : null,
        snapshot_notes: r.notes,
        created_at: r.createdAt.toISOString(),
        created_by_id: r.createdById,
        created_by_name: r.createdBy?.fullName || null,
        created_by_avatar: r.createdBy?.avatarUrl || null
      }))
    };
  })
);
var getSnapshotDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const snapshot = await import_prisma.default.backupsnapshot.findUnique({
      where: { id: input.snapshot_id },
      include: {
        createdBy: {
          select: { fullName: true, avatarUrl: true }
        }
      }
    });
    if (!snapshot) {
      throw new Error("Snapshot not found");
    }
    return {
      snapshot: {
        snapshot_id: snapshot.id,
        snapshot_code: snapshot.snapshotCode,
        snapshot_status: snapshot.status,
        snapshot_file_name: snapshot.fileName,
        snapshot_file_size: snapshot.fileSize ? snapshot.fileSize.toNumber() : null,
        snapshot_notes: snapshot.notes,
        created_at: snapshot.createdAt.toISOString(),
        created_by_id: snapshot.createdById,
        created_by_name: snapshot.createdBy?.fullName || null,
        created_by_avatar: snapshot.createdBy?.avatarUrl || null
      }
    };
  })
);
var getBackupDashboardStats = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const total = await import_prisma.default.backupsnapshot.count();
    const lastSuccess = await import_prisma.default.backupsnapshot.findFirst({
      where: { status: "SUCCESS" },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true }
    });
    return {
      total_snapshots: total,
      last_successful_backup_at: lastSuccess ? lastSuccess.createdAt.toISOString() : null
    };
  })
);
var createSnapshot = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const snapshotCode = `SNAP-${Date.now()}`;
    const fileName = `${snapshotCode}.bak`;
    const fileSize = Math.floor(Math.random() * 500) + 100;
    const snapshot = await import_prisma.default.$transaction(async (tx) => {
      const snap = await tx.backupsnapshot.create({
        data: {
          snapshotCode,
          fileName,
          fileSize,
          notes: input.notes,
          status: "SUCCESS",
          // Assume it succeeds immediately for mockup completeness
          createdById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "BACKUP",
          entityType: "backupsnapshot",
          entityId: snap.id,
          userId,
          newValue: { snapshotCode: snap.snapshotCode, status: snap.status }
        }
      });
      return snap;
    });
    return { snapshot_id: snapshot.id };
  })
);
var restoreSnapshot = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const snapshot = await import_prisma.default.backupsnapshot.findUnique({
      where: { id: input.snapshot_id }
    });
    if (!snapshot) {
      throw new Error("Snapshot not found");
    }
    if (snapshot.status !== "SUCCESS") {
      throw new Error("Only successful snapshots can be restored");
    }
    if (snapshot.snapshotCode !== input.confirmation_code) {
      throw new Error("Confirmation code does not match snapshot code");
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.auditlog.create({
        data: {
          actionType: "RESTORE",
          entityType: "backupsnapshot",
          entityId: snapshot.id,
          userId,
          newValue: { restoredSnapshotCode: snapshot.snapshotCode }
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createSnapshot,
  getBackupDashboardStats,
  getSnapshotDetail,
  getSnapshotsList,
  restoreSnapshot
});
