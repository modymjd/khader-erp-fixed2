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

// src/backend/actions/CustomerCreate.ts
var CustomerCreate_exports = {};
__export(CustomerCreate_exports, {
  createCustomer: () => createCustomer,
  getCustomerCategories: () => getCustomerCategories
});
module.exports = __toCommonJS(CustomerCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var createCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.name?.trim()) {
      throw new Error("Customer name is required.");
    }
    const openingBalance = input.openingBalance && input.openingBalance > 0 ? input.openingBalance : 0;
    const paymentStatus = openingBalance > 0 ? "UNPAID" : "FULLY_PAID";
    const result = await import_prisma.default.$transaction(async (tx) => {
      const customerCode = `CUS-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
      const newCustomer = await tx.customer.create({
        data: {
          customerCode,
          name: input.name.trim(),
          phone: input.phone?.trim() || null,
          email: input.email?.trim() || null,
          address: input.address?.trim() || null,
          category: input.category?.trim() || null,
          status: input.status,
          notes: input.notes?.trim() || null,
          openingBalance,
          remainingBalance: openingBalance,
          paymentStatus
          // Other financial fields (totalPurchasedQuantity, totalSalesValue, totalPaid) 
          // default to 0 as defined in Prisma schema
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "customer",
          entityId: newCustomer.id,
          newValue: JSON.parse(JSON.stringify(newCustomer))
        }
      });
      return newCustomer;
    });
    return { customer_id: result.id };
  })
);
var getCustomerCategories = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const records = await import_prisma.default.customer.findMany({
      select: { category: true },
      where: { category: { not: null } },
      distinct: ["category"]
    });
    const categories = records.map((r) => r.category).filter((c) => Boolean(c)).sort();
    return { categories };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createCustomer,
  getCustomerCategories
});
