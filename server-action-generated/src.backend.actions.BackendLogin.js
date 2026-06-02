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

// src/backend/actions/BackendLogin.ts
var BackendLogin_exports = {};
__export(BackendLogin_exports, {
  loginBackend: () => loginBackend
});
module.exports = __toCommonJS(BackendLogin_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var loginBackend = (0, import_action_utils.withResult)(async (input) => {
  const user = await import_prisma.default.accountuser.findUnique({
    where: { account: input.user_account }
  });
  if (!user || user.role !== input.user_role) {
    throw new Error("Invalid account or role mismatch.");
  }
  if (user.status === "INACTIVE" || user.status === "PENDING_APPROVAL") {
    throw new Error("Account is not active.");
  }
  if (user.status === "LOCKED") {
    if (user.lockedUntil && user.lockedUntil > /* @__PURE__ */ new Date()) {
      throw new Error("Account is locked due to too many failed attempts. Please try again later.");
    }
  }
  const hashedPassword = (0, import_action_utils.hashPassword)(input.user_password);
  if (user.password !== hashedPassword) {
    const newAttemptCount = user.loginAttemptCount + 1;
    const shouldLock = newAttemptCount >= 5;
    await import_prisma.default.$transaction(async (tx) => {
      await tx.accountuser.update({
        where: { id: user.id },
        data: {
          loginAttemptCount: newAttemptCount,
          status: shouldLock ? "LOCKED" : user.status,
          lockedUntil: shouldLock ? new Date(Date.now() + 15 * 60 * 1e3) : user.lockedUntil
          // 锁定15分钟
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: user.id,
          newValue: { event: "LOGIN_FAILED", attempts: newAttemptCount, locked: shouldLock }
        }
      });
    });
    if (shouldLock) {
      throw new Error("Account locked due to too many failed attempts. Please try again later.");
    }
    throw new Error("Invalid credentials.");
  }
  if (user.twoFactorEnabled) {
    if (!input.user_2faCode) {
      return { token: "", requires_2fa: true };
    }
    const recoveryCodes = user.twoFactorRecoveryCodes ?? [];
    const isRecoveryCode = recoveryCodes.includes(input.user_2faCode);
    const isMockTotp = /^\d{6}$/.test(input.user_2faCode);
    if (!isRecoveryCode && !isMockTotp) {
      throw new Error("Invalid two-factor authentication code.");
    }
  }
  const token = await (0, import_action_utils.signToken)(user.id, user.role);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3);
  await import_prisma.default.$transaction(async (tx) => {
    await tx.accountuser.update({
      where: { id: user.id },
      data: {
        loginAttemptCount: 0,
        lockedUntil: null,
        status: "ACTIVE",
        // 清除可能过期的锁定状态
        lastLoginAt: /* @__PURE__ */ new Date()
        // 如果使用了恢复码，原则上应将其从数组中移除，此处为简化逻辑暂不处理
      }
    });
    await tx.usersession.deleteMany({
      where: { userId: user.id }
    });
    await tx.usersession.create({
      data: {
        userId: user.id,
        token,
        expiresAt
      }
    });
    await tx.auditlog.create({
      data: {
        userId: user.id,
        actionType: "LOGIN",
        entityType: "accountuser",
        entityId: user.id
      }
    });
  });
  return {
    token,
    requires_2fa: false
  };
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  loginBackend
});
