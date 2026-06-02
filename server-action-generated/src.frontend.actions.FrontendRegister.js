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

// src/frontend/actions/FrontendRegister.ts
var FrontendRegister_exports = {};
__export(FrontendRegister_exports, {
  submitRegistrationRequest: () => submitRegistrationRequest
});
module.exports = __toCommonJS(FrontendRegister_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var submitRegistrationRequest = (0, import_action_utils.withResult)(
  async (input) => {
    const existingUser = await import_prisma.default.accountuser.findFirst({
      where: {
        OR: [
          { account: input.account_designation },
          { email: input.email_address }
        ]
      }
    });
    if (existingUser) {
      throw new Error("An account with this designation or email already exists.");
    }
    const existingRequest = await import_prisma.default.accessrequest.findFirst({
      where: {
        status: "PENDING",
        OR: [
          { account: input.account_designation },
          { email: input.email_address }
        ]
      }
    });
    if (existingRequest) {
      throw new Error("An access request for this account or email is already pending approval.");
    }
    const result = await import_prisma.default.$transaction(async (tx) => {
      if (input.employee_code) {
        const emp = await tx.employee.findUnique({
          where: { employeeCode: input.employee_code }
        });
        if (emp && emp.status !== "ACTIVE") {
          throw new Error("The matched employee record is not active. Authorization request denied.");
        }
      }
      const hashedPassword = (0, import_action_utils.hashPassword)(input.access_key);
      const newRequest = await tx.accessrequest.create({
        data: {
          requestType: "FRONTEND_REGISTER",
          requestedRole: "EMPLOYEE",
          status: "PENDING",
          account: input.account_designation,
          email: input.email_address,
          passwordHash: hashedPassword,
          employeeCode: input.employee_code || null
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "accessrequest",
          entityId: newRequest.id,
          newValue: {
            account: input.account_designation,
            email: input.email_address,
            employeeCode: input.employee_code,
            requestType: "FRONTEND_REGISTER",
            requestedRole: "EMPLOYEE"
          }
          // IP and browser information could be added here if available in context
        }
      });
      return newRequest;
    });
    return {
      result: {
        request_id: result.id,
        status: result.status
      },
      message: "Authorization request submitted successfully and is pending administrator clearance."
    };
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  submitRegistrationRequest
});
