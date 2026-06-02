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

// src/backend/actions/AccessRequests.ts
var AccessRequests_exports = {};
__export(AccessRequests_exports, {
  approveRequest: () => approveRequest,
  getAccessRequestDetail: () => getAccessRequestDetail,
  getAccessRequestKPIs: () => getAccessRequestKPIs,
  getAccessRequests: () => getAccessRequests,
  rejectRequest: () => rejectRequest
});
module.exports = __toCommonJS(AccessRequests_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getAccessRequestKPIs = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const todayStart = /* @__PURE__ */ new Date();
    todayStart.setHours(0, 0, 0, 0);
    const [
      totalPending,
      pendingRegistrations,
      pendingPasswordResets,
      processedToday
    ] = await Promise.all([
      import_prisma.default.accessrequest.count({ where: { status: "PENDING" } }),
      import_prisma.default.accessrequest.count({
        where: {
          status: "PENDING",
          requestType: { in: ["FRONTEND_REGISTER", "BACKEND_REGISTER"] }
        }
      }),
      import_prisma.default.accessrequest.count({
        where: {
          status: "PENDING",
          requestType: "PASSWORD_RESET"
        }
      }),
      import_prisma.default.accessrequest.count({
        where: {
          status: { in: ["APPROVED", "REJECTED"] },
          reviewedAt: { gte: todayStart }
        }
      })
    ]);
    return {
      kpis: {
        total_pending: totalPending,
        pending_registrations: pendingRegistrations,
        pending_password_resets: pendingPasswordResets,
        processed_today: processedToday
      }
    };
  })
);
var getAccessRequests = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const skip = ((input.page || 1) - 1) * (input.page_size || 20);
    const take = input.page_size || 20;
    const whereClause = {};
    if (input.status) {
      whereClause.status = input.status;
    }
    if (input.request_type) {
      whereClause.requestType = input.request_type;
    }
    if (input.requested_role) {
      whereClause.requestedRole = input.requested_role;
    }
    if (input.keyword) {
      whereClause.OR = [
        { account: { contains: input.keyword } },
        { email: { contains: input.keyword } },
        { employeeCode: { contains: input.keyword } }
      ];
    }
    const [records, total] = await Promise.all([
      import_prisma.default.accessrequest.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
        skip,
        take
      }),
      import_prisma.default.accessrequest.count({ where: whereClause })
    ]);
    const list = records.map((record) => ({
      request_id: record.id,
      submitted_at: record.createdAt.toISOString(),
      request_type: record.requestType,
      account: record.account,
      email: record.email,
      requested_role: record.requestedRole,
      status: record.status
    }));
    return { list, total };
  })
);
var getAccessRequestDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const record = await import_prisma.default.accessrequest.findUnique({
      where: { id: input.request_id },
      include: {
        reviewedBy: { select: { fullName: true } }
      }
    });
    if (!record) {
      throw new Error("Access request not found.");
    }
    let matchStatus = "NOT_APPLICABLE";
    if (record.requestType === "FRONTEND_REGISTER" && record.employeeCode) {
      const employee = await import_prisma.default.employee.findUnique({
        where: { employeeCode: record.employeeCode }
      });
      matchStatus = employee ? "MATCH_FOUND" : "NO_MATCH";
    }
    return {
      detail: {
        request_id: record.id,
        status: record.status,
        submitted_at: record.createdAt.toISOString(),
        account: record.account,
        email: record.email,
        employee_code: record.employeeCode,
        staff_identifier: record.staffIdentifier,
        employee_match_status: matchStatus,
        request_type: record.requestType,
        requested_role: record.requestedRole,
        reason: record.reason,
        reviewed_by_name: record.reviewedBy?.fullName || null,
        reviewed_at: record.reviewedAt ? record.reviewedAt.toISOString() : null,
        decision_reason: record.decisionReason
      }
    };
  })
);
var approveRequest = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const authContext = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const request = await tx.accessrequest.findUnique({
        where: { id: input.request_id }
      });
      if (!request) throw new Error("Access request not found.");
      if (request.status !== "PENDING") throw new Error("Only PENDING requests can be approved.");
      const now = /* @__PURE__ */ new Date();
      if (request.requestType === "PASSWORD_RESET") {
        if (!input.temporary_password) {
          throw new Error("Temporary password is required for password reset approvals.");
        }
        const user = await tx.accountuser.findFirst({
          where: {
            OR: [
              { account: request.account },
              { email: request.email }
            ]
          }
        });
        if (!user) throw new Error("Target user account not found for password reset.");
        const hashedPassword = (0, import_action_utils.hashPassword)(input.temporary_password);
        await tx.accountuser.update({
          where: { id: user.id },
          data: {
            password: hashedPassword,
            forcePasswordChange: input.force_password_change ?? true
          }
        });
        await tx.usersession.deleteMany({
          where: { userId: user.id }
        });
        await tx.auditlog.create({
          data: {
            actionType: "PASSWORD_RESET",
            entityType: "accountuser",
            entityId: user.id,
            userId: authContext.userId
          }
        });
      } else {
        let matchedEmployeeId = null;
        if (request.requestType === "FRONTEND_REGISTER" && request.employeeCode) {
          const emp = await tx.employee.findUnique({
            where: { employeeCode: request.employeeCode }
          });
          if (!emp || emp.status !== "ACTIVE") {
            throw new Error("Valid active employee not found for the provided code. Cannot approve.");
          }
          matchedEmployeeId = emp.id;
        }
        const existingUser = await tx.accountuser.findFirst({
          where: {
            OR: [
              { account: request.account },
              { email: request.email }
            ]
          }
        });
        if (existingUser) {
          await tx.accountuser.update({
            where: { id: existingUser.id },
            data: {
              status: "ACTIVE",
              role: request.requestedRole,
              employeeId: matchedEmployeeId || existingUser.employeeId
            }
          });
          await tx.auditlog.create({
            data: {
              actionType: "APPROVE",
              entityType: "accountuser",
              entityId: existingUser.id,
              userId: authContext.userId
            }
          });
        } else {
          const fallbackPassword = (0, import_action_utils.hashPassword)(request.account + "TEMP123!");
          const newUser = await tx.accountuser.create({
            data: {
              account: request.account,
              email: request.email,
              password: request.passwordHash || fallbackPassword,
              role: request.requestedRole,
              status: "ACTIVE",
              fullName: request.account,
              employeeId: matchedEmployeeId
            }
          });
          await tx.auditlog.create({
            data: {
              actionType: "APPROVE",
              entityType: "accountuser",
              entityId: newUser.id,
              userId: authContext.userId
            }
          });
        }
      }
      await tx.accessrequest.update({
        where: { id: input.request_id },
        data: {
          status: "APPROVED",
          reviewedById: authContext.userId,
          reviewedAt: now
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "APPROVE",
          entityType: "accessrequest",
          entityId: request.id,
          userId: authContext.userId
        }
      });
    });
    return { success: true };
  })
);
var rejectRequest = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const authContext = (0, import_action_utils.getAuthContext)();
    if (!input.decision_reason || input.decision_reason.trim() === "") {
      throw new Error("A decision reason is required when rejecting a request.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const request = await tx.accessrequest.findUnique({
        where: { id: input.request_id }
      });
      if (!request) throw new Error("Access request not found.");
      if (request.status !== "PENDING") throw new Error("Only PENDING requests can be rejected.");
      await tx.accessrequest.update({
        where: { id: input.request_id },
        data: {
          status: "REJECTED",
          decisionReason: input.decision_reason,
          reviewedById: authContext.userId,
          reviewedAt: /* @__PURE__ */ new Date()
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "REJECT",
          entityType: "accessrequest",
          entityId: request.id,
          userId: authContext.userId,
          newValue: { decisionReason: input.decision_reason }
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  approveRequest,
  getAccessRequestDetail,
  getAccessRequestKPIs,
  getAccessRequests,
  rejectRequest
});
