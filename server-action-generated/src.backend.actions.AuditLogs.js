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

// src/backend/actions/AuditLogs.ts
var AuditLogs_exports = {};
__export(AuditLogs_exports, {
  getAuditLogDetail: () => getAuditLogDetail,
  getAuditLogFilterOptions: () => getAuditLogFilterOptions,
  getAuditLogList: () => getAuditLogList
});
module.exports = __toCommonJS(AuditLogs_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAuditLogList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      keyword,
      userId,
      actionType,
      entityType,
      startDate,
      endDate,
      page = 1,
      page_size = 20
    } = input;
    const where = {};
    if (userId) {
      where.userId = userId;
    }
    if (actionType) {
      where.actionType = actionType;
    }
    if (entityType) {
      where.entityType = entityType;
    }
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }
    if (keyword) {
      where.OR = [
        { entityId: { contains: keyword } },
        { browser: { contains: keyword } },
        { ipAddress: { contains: keyword } }
      ];
    }
    const skip = (page - 1) * page_size;
    const take = page_size;
    const [total, logs] = await Promise.all([
      import_prisma.default.auditlog.count({ where }),
      import_prisma.default.auditlog.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              role: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        },
        skip,
        take
      })
    ]);
    return {
      list: logs.map((log) => ({
        log_id: log.id,
        created_at: log.createdAt.toISOString(),
        actor: log.user ? {
          user_id: log.user.id,
          user_name: log.user.fullName,
          user_role: log.user.role
        } : null,
        action_type: log.actionType,
        entity_type: log.entityType,
        entity_id: log.entityId,
        ip_address: log.ipAddress,
        browser: log.browser
      })),
      total
    };
  })
);
var getAuditLogDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const log = await import_prisma.default.auditlog.findUnique({
      where: { id: input.log_id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            role: true
          }
        }
      }
    });
    if (!log) {
      throw new Error("Audit log not found.");
    }
    return {
      log_id: log.id,
      created_at: log.createdAt.toISOString(),
      actor: log.user ? {
        user_id: log.user.id,
        user_name: log.user.fullName,
        user_role: log.user.role
      } : null,
      action_type: log.actionType,
      entity_type: log.entityType,
      entity_id: log.entityId,
      ip_address: log.ipAddress,
      browser: log.browser,
      old_value: log.oldValue ? log.oldValue : null,
      new_value: log.newValue ? log.newValue : null
    };
  })
);
var getAuditLogFilterOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const users = await import_prisma.default.accountuser.findMany({
      select: {
        id: true,
        fullName: true,
        account: true
      },
      orderBy: {
        fullName: "asc"
      }
    });
    const distinctEntities = await import_prisma.default.auditlog.findMany({
      select: {
        entityType: true
      },
      distinct: ["entityType"],
      orderBy: {
        entityType: "asc"
      }
    });
    return {
      users: users.map((u) => ({
        user_id: u.id,
        user_name: u.fullName,
        account: u.account
      })),
      entity_types: distinctEntities.map((e) => e.entityType)
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAuditLogDetail,
  getAuditLogFilterOptions,
  getAuditLogList
});
