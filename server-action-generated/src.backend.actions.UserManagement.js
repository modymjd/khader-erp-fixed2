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

// src/backend/actions/UserManagement.ts
var UserManagement_exports = {};
__export(UserManagement_exports, {
  changeUserRole: () => changeUserRole,
  forceUserPasswordChange: () => forceUserPasswordChange,
  getUserList: () => getUserList,
  getUserManagementSummary: () => getUserManagementSummary,
  updateUserStatus: () => updateUserStatus
});
module.exports = __toCommonJS(UserManagement_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var checkLastAdmin = async (userIdToChange) => {
  const targetUser = await import_prisma.default.accountuser.findUnique({
    where: { id: userIdToChange },
    select: { role: true, status: true }
  });
  if (targetUser?.role === "ADMIN" && targetUser?.status === "ACTIVE") {
    const activeAdminsCount = await import_prisma.default.accountuser.count({
      where: { role: "ADMIN", status: "ACTIVE" }
    });
    if (activeAdminsCount <= 1) {
      throw new Error("Operation denied: Cannot modify the last active ADMIN account to maintain system access.");
    }
  }
};
var getUserManagementSummary = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const [
      totalActive,
      totalInactive,
      lockedAccounts,
      twoFactorDisabled,
      pendingApprovals,
      roleGrouping
    ] = await Promise.all([
      import_prisma.default.accountuser.count({ where: { status: "ACTIVE" } }),
      import_prisma.default.accountuser.count({ where: { status: "INACTIVE" } }),
      import_prisma.default.accountuser.count({ where: { status: "LOCKED" } }),
      import_prisma.default.accountuser.count({ where: { status: "ACTIVE", twoFactorEnabled: false } }),
      import_prisma.default.accessrequest.count({ where: { status: "PENDING" } }),
      // 结合领域知识：后台审批入口规则
      import_prisma.default.accountuser.groupBy({
        by: ["role"],
        _count: { role: true }
      })
    ]);
    const roles = ["ADMIN", "SALES_MANAGER", "INVENTORY_MANAGER", "HR_MANAGER", "EMPLOYEE"];
    const roleDistribution = roles.map((r) => ({
      role: r,
      count: roleGrouping.find((g) => g.role === r)?._count.role || 0
    }));
    return {
      summary: {
        total_active: totalActive,
        total_inactive: totalInactive,
        pending_approvals: pendingApprovals,
        locked_accounts: lockedAccounts,
        two_factor_disabled: twoFactorDisabled,
        role_distribution: roleDistribution
      }
    };
  })
);
var getUserList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword, role, status, page = 1, page_size = 20 } = input;
    const skip = (page - 1) * page_size;
    const take = page_size;
    const where = {};
    if (role) where.role = role;
    if (status) where.status = status;
    if (keyword) {
      where.OR = [
        { account: { contains: keyword } },
        { email: { contains: keyword } },
        { fullName: { contains: keyword } }
      ];
    }
    const [total, users] = await Promise.all([
      import_prisma.default.accountuser.count({ where }),
      import_prisma.default.accountuser.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          account: true,
          email: true,
          fullName: true,
          avatarUrl: true,
          role: true,
          status: true,
          twoFactorEnabled: true,
          forcePasswordChange: true,
          loginAttemptCount: true,
          lockedUntil: true,
          lastLoginAt: true,
          lastLoginIp: true,
          employeeId: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true
            }
          }
        }
      })
    ]);
    const list = users.map((u) => ({
      user_id: u.id,
      account: u.account,
      email: u.email,
      full_name: u.fullName,
      avatar_url: u.avatarUrl,
      role: u.role,
      status: u.status,
      two_factor_enabled: u.twoFactorEnabled,
      force_password_change: u.forcePasswordChange,
      login_attempt_count: u.loginAttemptCount,
      locked_until: u.lockedUntil ? u.lockedUntil.toISOString() : null,
      last_login_at: u.lastLoginAt ? u.lastLoginAt.toISOString() : null,
      last_login_ip: u.lastLoginIp,
      employee_id: u.employeeId,
      employee_code: u.employee?.employeeCode || null,
      employee_name: u.employee?.fullName || null
    }));
    return { list, total };
  })
);
var changeUserRole = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.new_role !== "ADMIN") {
      await checkLastAdmin(input.user_id);
    }
    const oldUser = await import_prisma.default.accountuser.findUnique({ where: { id: input.user_id } });
    if (!oldUser) throw new Error("User not found.");
    await import_prisma.default.$transaction([
      import_prisma.default.accountuser.update({
        where: { id: input.user_id },
        data: { role: input.new_role }
      }),
      import_prisma.default.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "accountuser",
          entityId: input.user_id,
          oldValue: { role: oldUser.role },
          newValue: { role: input.new_role },
          userId
        }
      })
    ]);
    return { success: true };
  })
);
var updateUserStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.new_status === "INACTIVE" || input.new_status === "LOCKED") {
      await checkLastAdmin(input.user_id);
    }
    const oldUser = await import_prisma.default.accountuser.findUnique({ where: { id: input.user_id } });
    if (!oldUser) throw new Error("User not found.");
    const updates = { status: input.new_status };
    if (input.new_status === "ACTIVE" && oldUser.status === "LOCKED") {
      updates.lockedUntil = null;
      updates.loginAttemptCount = 0;
    }
    const tx = [
      import_prisma.default.accountuser.update({
        where: { id: input.user_id },
        data: updates
      }),
      import_prisma.default.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "accountuser",
          entityId: input.user_id,
          oldValue: { status: oldUser.status },
          newValue: { status: input.new_status },
          userId
        }
      })
    ];
    if (input.new_status === "INACTIVE" || input.new_status === "LOCKED") {
      tx.push(
        import_prisma.default.usersession.deleteMany({
          where: { userId: input.user_id }
        })
      );
    }
    await import_prisma.default.$transaction(tx);
    return { success: true };
  })
);
var forceUserPasswordChange = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const oldUser = await import_prisma.default.accountuser.findUnique({ where: { id: input.user_id } });
    if (!oldUser) throw new Error("User not found.");
    await import_prisma.default.$transaction([
      import_prisma.default.accountuser.update({
        where: { id: input.user_id },
        data: { forcePasswordChange: true }
      }),
      import_prisma.default.usersession.deleteMany({
        where: { userId: input.user_id }
      }),
      import_prisma.default.auditlog.create({
        data: {
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: input.user_id,
          oldValue: { forcePasswordChange: oldUser.forcePasswordChange },
          newValue: { forcePasswordChange: true },
          userId
        }
      })
    ]);
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  changeUserRole,
  forceUserPasswordChange,
  getUserList,
  getUserManagementSummary,
  updateUserStatus
});
