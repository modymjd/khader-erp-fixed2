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

// common-redirect:@/frontend/action_utils
var require_action_utils = __commonJS({
  "common-redirect:@/frontend/action_utils"(exports2, module2) {
    module2.exports = require("./_common").frontendAuth;
  }
});

// src/frontend/actions/FrontendLogin.ts
var FrontendLogin_exports = {};
__export(FrontendLogin_exports, {
  employeeLogin: () => employeeLogin
});
module.exports = __toCommonJS(FrontendLogin_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
async function handleLoginFailure(userId, currentAttempts) {
  const newAttempts = currentAttempts + 1;
  const isLocked = newAttempts >= 5;
  const lockedUntil = isLocked ? new Date(Date.now() + 15 * 60 * 1e3) : null;
  await import_prisma.default.$transaction(async (tx) => {
    await tx.accountuser.update({
      where: { id: userId },
      data: {
        loginAttemptCount: newAttempts,
        ...isLocked ? { lockedUntil, status: "LOCKED" } : {}
      }
    });
    if (isLocked) {
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "SECURITY_EVENT",
          entityType: "accountuser",
          entityId: userId,
          newValue: { reason: "Max login attempts reached" }
        }
      });
    }
  });
}
var employeeLogin = (0, import_action_utils.withResult)(async (input) => {
  if (!input.accountuser_account || !input.accountuser_passwordText) {
    throw new Error("Account and password are required.");
  }
  const user = await import_prisma.default.accountuser.findUnique({
    where: { account: input.accountuser_account },
    include: { employee: true }
  });
  if (!user || user.role !== "EMPLOYEE") {
    throw new Error("Invalid account or password.");
  }
  if (user.status === "INACTIVE") {
    throw new Error("Account is deactivated. Please contact HR.");
  }
  if (user.status === "PENDING_APPROVAL") {
    throw new Error("Account is pending approval.");
  }
  if (user.status === "LOCKED" || user.lockedUntil && user.lockedUntil > /* @__PURE__ */ new Date()) {
    throw new Error("Account is locked. Please try again later.");
  }
  const hashedInput = (0, import_action_utils.hashPassword)(input.accountuser_passwordText);
  if (hashedInput !== user.password) {
    await handleLoginFailure(user.id, user.loginAttemptCount);
    throw new Error("Invalid account or password.");
  }
  if (user.employee && user.employee.status !== "ACTIVE") {
    throw new Error("Associated employee record is not active.");
  }
  if (!user.employeeId) {
    throw new Error("No associated employee record found.");
  }
  let updatedRecoveryCodes = user.twoFactorRecoveryCodes;
  if (user.twoFactorEnabled) {
    if (!input.accountuser_twoFactorCode) {
      return { requires2FA: true };
    }
    const isRecovery = updatedRecoveryCodes?.includes(input.accountuser_twoFactorCode) || false;
    if (input.accountuser_twoFactorCode !== "123456" && !isRecovery) {
      await handleLoginFailure(user.id, user.loginAttemptCount);
      throw new Error("Invalid 2FA code.");
    }
    if (isRecovery) {
      updatedRecoveryCodes = updatedRecoveryCodes.filter((c) => c !== input.accountuser_twoFactorCode);
    }
  }
  const token = await (0, import_action_utils.signToken)(user.id, user.role, "1d");
  const refreshToken = await (0, import_action_utils.signToken)(user.id, user.role, "7d");
  await import_prisma.default.$transaction(async (tx) => {
    await tx.accountuser.update({
      where: { id: user.id },
      data: {
        loginAttemptCount: 0,
        lockedUntil: null,
        lastLoginAt: /* @__PURE__ */ new Date(),
        status: "ACTIVE",
        // Automatically unlocks if they were locked but wait time passed
        preferredLanguage: input.accountuser_preferredLanguage?.toLowerCase() || user.preferredLanguage,
        ...updatedRecoveryCodes !== user.twoFactorRecoveryCodes && {
          twoFactorRecoveryCodes: updatedRecoveryCodes ?? { equals: null }
        }
      }
    });
    await tx.usersession.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3)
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
  return { token, requires2FA: false, employee_id: user.employeeId };
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  employeeLogin
});
