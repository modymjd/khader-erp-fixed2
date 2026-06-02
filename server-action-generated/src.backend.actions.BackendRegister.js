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

// src/backend/actions/BackendRegister.ts
var BackendRegister_exports = {};
__export(BackendRegister_exports, {
  submitBackendRegisterRequest: () => submitBackendRegisterRequest
});
module.exports = __toCommonJS(BackendRegister_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var submitBackendRegisterRequest = (0, import_action_utils.withResult)(
  async (input) => {
    (0, import_action_utils.tryGetAuthContext)();
    const account = input.account?.trim();
    const email = input.email?.trim();
    const password = input.password;
    const requestedRole = input.requestedRole?.toUpperCase();
    const staffIdentifier = input.staffIdentifier?.trim() || null;
    if (!account || !email || !password || !requestedRole) {
      throw new Error("Please fill in all required fields.");
    }
    const validRoles = ["ADMIN", "SALES_MANAGER", "INVENTORY_MANAGER", "HR_MANAGER"];
    if (!validRoles.includes(requestedRole)) {
      throw new Error("Invalid requested role. Must be a management role.");
    }
    const existingUser = await import_prisma.default.accountuser.findFirst({
      where: {
        OR: [
          { account },
          { email }
        ]
      }
    });
    if (existingUser) {
      throw new Error("This account or email is already registered.");
    }
    const existingRequest = await import_prisma.default.accessrequest.findFirst({
      where: {
        status: "PENDING",
        OR: [
          { account },
          { email }
        ]
      }
    });
    if (existingRequest) {
      throw new Error("A pending registration request for this account or email already exists.");
    }
    const passwordHash = (0, import_action_utils.hashPassword)(password);
    await import_prisma.default.accessrequest.create({
      data: {
        requestType: "BACKEND_REGISTER",
        requestedRole,
        status: "PENDING",
        account,
        email,
        passwordHash,
        staffIdentifier
      }
    });
    return { success: true };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  submitBackendRegisterRequest
});
