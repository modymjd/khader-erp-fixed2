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

// common-redirect:../prisma-generated/client
var require_client = __commonJS({
  "common-redirect:../prisma-generated/client"(exports2, module2) {
    module2.exports = require("./_common").PrismaClient;
  }
});

// common-redirect:@/frontend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/frontend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").frontendAuth;
  }
});

// src/frontend/actions/MyAccountSecurity.ts
var MyAccountSecurity_exports = {};
__export(MyAccountSecurity_exports, {
  generate2FARecoveryCodes: () => generate2FARecoveryCodes,
  getActiveSessions: () => getActiveSessions,
  getMyAccountProfile: () => getMyAccountProfile,
  revokeAllOtherSessions: () => revokeAllOtherSessions,
  revokeSession: () => revokeSession,
  toggle2FA: () => toggle2FA,
  updateLanguage: () => updateLanguage,
  updatePassword: () => updatePassword
});
module.exports = __toCommonJS(MyAccountSecurity_exports);
var import_prisma = __toESM(require_prisma());
var import_client = __toESM(require_client());
var import_action_utils = __toESM(require_action_utils());
var getMyAccountProfile = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const user = await import_prisma.default.accountuser.findUnique({
      where: { id: userId },
      include: { employee: true }
    });
    if (!user) {
      throw new Error("Account record not found.");
    }
    const recoveryCodes = user.twoFactorRecoveryCodes || [];
    return {
      profile: {
        account_id: user.id,
        full_name: user.fullName,
        account_username: user.account,
        email: user.email,
        employee_code: user.employee?.employeeCode || null,
        employee_position: user.employee?.position || null,
        status: user.status,
        preferred_language: user.preferredLanguage,
        two_factor_enabled: user.twoFactorEnabled,
        recovery_codes_count: recoveryCodes.length
      }
    };
  })
);
var updateLanguage = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.accountuser.update({
      where: { id: userId },
      data: { preferredLanguage: input.preferred_language }
    });
    return { success: true };
  })
);
var updatePassword = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const user = await import_prisma.default.accountuser.findUnique({
      where: { id: userId }
    });
    if (!user) {
      throw new Error("Account not found.");
    }
    if (user.password !== (0, import_action_utils.hashPassword)(input.current_password)) {
      throw new Error("The current password you entered is incorrect.");
    }
    const activeSessions = await import_prisma.default.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: "desc" },
      take: 1
    });
    const currentSessionId = activeSessions[0]?.id;
    await import_prisma.default.$transaction([
      import_prisma.default.accountuser.update({
        where: { id: userId },
        data: {
          password: (0, import_action_utils.hashPassword)(input.new_password)
        }
      }),
      // Revoke all OTHER sessions
      import_prisma.default.usersession.deleteMany({
        where: {
          userId,
          ...currentSessionId ? { id: { not: currentSessionId } } : {}
        }
      }),
      // Audit log as required by domain constraints
      import_prisma.default.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: "PASSWORD_RESET",
          entityType: "accountuser",
          entityId: userId,
          newValue: { action: "password_updated_by_user", sessions_revoked: true }
        }
      })
    ]);
    return { success: true };
  })
);
var getActiveSessions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const sessions = await import_prisma.default.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: "desc" }
    });
    return {
      sessions: sessions.map((session, index) => ({
        session_id: session.id,
        device_info: session.deviceInfo,
        ip_address: session.ipAddress,
        last_activity_at: session.lastActivityAt.toISOString(),
        is_current: index === 0
        // The most recently active session is considered current
      }))
    };
  })
);
var revokeSession = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const session = await import_prisma.default.usersession.findFirst({
      where: { id: input.session_id, userId }
    });
    if (!session) {
      throw new Error("Session not found or already terminated.");
    }
    await import_prisma.default.$transaction([
      import_prisma.default.usersession.delete({
        where: { id: input.session_id }
      }),
      import_prisma.default.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: userId,
          newValue: { action: "revoke_single_session", target_session: input.session_id }
        }
      })
    ]);
    return { success: true };
  })
);
var revokeAllOtherSessions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const activeSessions = await import_prisma.default.usersession.findMany({
      where: { userId },
      orderBy: { lastActivityAt: "desc" },
      take: 1
    });
    const currentSessionId = activeSessions[0]?.id;
    if (!currentSessionId) {
      throw new Error("No active sessions found to identify current context.");
    }
    await import_prisma.default.$transaction([
      import_prisma.default.usersession.deleteMany({
        where: { userId, id: { not: currentSessionId } }
      }),
      import_prisma.default.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: userId,
          newValue: { action: "revoke_all_other_sessions" }
        }
      })
    ]);
    return { success: true };
  })
);
var toggle2FA = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.enable) {
      const secret = `MOCK_TOTP_SECRET_${Date.now()}`;
      const recoveryCodes = Array.from(
        { length: 10 },
        () => Math.random().toString(36).substring(2, 10).toUpperCase()
      );
      await import_prisma.default.$transaction([
        import_prisma.default.accountuser.update({
          where: { id: userId },
          data: {
            twoFactorEnabled: true,
            twoFactorSecret: secret,
            twoFactorRecoveryCodes: recoveryCodes
          }
        }),
        import_prisma.default.auditlog.create({
          data: {
            user: { connect: { id: userId } },
            actionType: "SECURITY_EVENT",
            entityType: "accountuser",
            entityId: userId,
            newValue: { action: "enable_2fa" }
          }
        })
      ]);
    } else {
      await import_prisma.default.$transaction([
        import_prisma.default.accountuser.update({
          where: { id: userId },
          data: {
            twoFactorEnabled: false,
            twoFactorSecret: null,
            twoFactorRecoveryCodes: import_client.Prisma.DbNull
          }
        }),
        import_prisma.default.auditlog.create({
          data: {
            user: { connect: { id: userId } },
            actionType: "SECURITY_EVENT",
            entityType: "accountuser",
            entityId: userId,
            newValue: { action: "disable_2fa" }
          }
        })
      ]);
    }
    return { success: true };
  })
);
var generate2FARecoveryCodes = (0, import_action_utils.requireRole)([import_action_utils.UserRole.EMPLOYEE])(
  (0, import_action_utils.withResult)(async () => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const user = await import_prisma.default.accountuser.findUnique({
      where: { id: userId }
    });
    if (!user || !user.twoFactorEnabled) {
      throw new Error("Two-Factor Authentication is not enabled for this account.");
    }
    const newCodes = Array.from(
      { length: 10 },
      () => Math.random().toString(36).substring(2, 10).toUpperCase()
    );
    await import_prisma.default.$transaction([
      import_prisma.default.accountuser.update({
        where: { id: userId },
        data: { twoFactorRecoveryCodes: newCodes }
      }),
      import_prisma.default.auditlog.create({
        data: {
          user: { connect: { id: userId } },
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: userId,
          newValue: { action: "regenerate_2fa_recovery_codes" }
        }
      })
    ]);
    return { new_codes: newCodes };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  generate2FARecoveryCodes,
  getActiveSessions,
  getMyAccountProfile,
  revokeAllOtherSessions,
  revokeSession,
  toggle2FA,
  updateLanguage,
  updatePassword
});
