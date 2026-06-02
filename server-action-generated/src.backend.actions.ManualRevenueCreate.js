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

// src/backend/actions/ManualRevenueCreate.ts
var ManualRevenueCreate_exports = {};
__export(ManualRevenueCreate_exports, {
  createManualRevenue: () => createManualRevenue
});
module.exports = __toCommonJS(ManualRevenueCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var createManualRevenue = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.revenue_description?.trim()) {
      throw new Error("Revenue description is required.");
    }
    if (input.revenue_amount <= 0) {
      throw new Error("Revenue amount must be greater than zero.");
    }
    if (!input.revenue_paymentMethod) {
      throw new Error("Payment method is required.");
    }
    if (!input.revenue_date) {
      throw new Error("Revenue date is required.");
    }
    const normalizedDate = new Date(input.revenue_date);
    if (isNaN(normalizedDate.getTime())) {
      throw new Error("Invalid revenue date format.");
    }
    normalizedDate.setUTCHours(0, 0, 0, 0);
    const revenueCode = `MREV-${Date.now()}`;
    const result = await import_prisma.default.$transaction(async (tx) => {
      const newRevenue = await tx.revenue.create({
        data: {
          revenueCode,
          sourceType: "MANUAL_REVENUE",
          // Enforced domain rule
          description: input.revenue_description.trim(),
          amount: input.revenue_amount,
          paymentMethod: input.revenue_paymentMethod,
          revenueDate: normalizedDate,
          notes: input.revenue_notes?.trim() || null,
          createdById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "revenue",
          entityId: newRevenue.id,
          newValue: JSON.stringify({
            revenueCode: newRevenue.revenueCode,
            amount: newRevenue.amount.toNumber(),
            sourceType: newRevenue.sourceType,
            date: newRevenue.revenueDate
          })
        }
      });
      return newRevenue;
    });
    return {
      revenue_id: result.id
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createManualRevenue
});
