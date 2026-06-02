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

// src/frontend/actions/FrontendPasswordResetRequest.ts
var FrontendPasswordResetRequest_exports = {};
__export(FrontendPasswordResetRequest_exports, {
  submitPasswordResetRequest: () => submitPasswordResetRequest
});
module.exports = __toCommonJS(FrontendPasswordResetRequest_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var submitPasswordResetRequest = (0, import_action_utils.withResult)(
  async (input) => {
    const user = await import_prisma.default.accountuser.findFirst({
      where: {
        account: input.accountuser_account,
        email: input.accountuser_email,
        role: import_action_utils.UserRole.EMPLOYEE,
        employee: {
          employeeCode: input.employee_employeeCode
        }
      },
      include: {
        employee: true
      }
    });
    if (!user) {
      throw new Error("Invalid account, email, or employee code combination. Identity verification failed.");
    }
    const existingRequest = await import_prisma.default.accessrequest.findFirst({
      where: {
        account: input.accountuser_account,
        requestType: "PASSWORD_RESET",
        status: "PENDING"
      }
    });
    if (existingRequest) {
      throw new Error("A password reset request is already pending for this account. Please wait for Master Control review.");
    }
    const request = await import_prisma.default.accessrequest.create({
      data: {
        requestType: "PASSWORD_RESET",
        requestedRole: import_action_utils.UserRole.EMPLOYEE,
        status: "PENDING",
        account: input.accountuser_account,
        email: input.accountuser_email,
        employeeCode: input.employee_employeeCode,
        reason: "User initialized reset sequence from frontend terminal"
      }
    });
    return {
      accessrequest_id: request.id
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  submitPasswordResetRequest
});
