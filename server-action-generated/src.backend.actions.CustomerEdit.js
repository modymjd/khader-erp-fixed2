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

// src/backend/actions/CustomerEdit.ts
var CustomerEdit_exports = {};
__export(CustomerEdit_exports, {
  getCustomerCategories: () => getCustomerCategories,
  getCustomerEditInfo: () => getCustomerEditInfo,
  updateCustomer: () => updateCustomer
});
module.exports = __toCommonJS(CustomerEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getCustomerEditInfo = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const customer = await import_prisma.default.customer.findUnique({
      where: { id: input.customer_id }
    });
    if (!customer) {
      throw new Error("Customer not found");
    }
    return {
      customer: {
        customer_id: customer.id,
        customer_code: customer.customerCode,
        customer_name: customer.name,
        customer_category: customer.category,
        customer_phone: customer.phone,
        customer_email: customer.email,
        customer_address: customer.address,
        customer_notes: customer.notes,
        customer_status: customer.status,
        customer_payment_status: customer.paymentStatus,
        customer_remaining_balance: customer.remainingBalance.toString(),
        customer_total_sales_value: customer.totalSalesValue.toString(),
        customer_total_paid: customer.totalPaid.toString(),
        customer_created_at: customer.createdAt.toISOString(),
        customer_updated_at: customer.updatedAt.toISOString()
      }
    };
  })
);
var updateCustomer = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.customer_name || input.customer_name.trim() === "") {
      throw new Error("Customer name is required");
    }
    const existingCustomer = await import_prisma.default.customer.findUnique({
      where: { id: input.customer_id }
    });
    if (!existingCustomer) {
      throw new Error("Customer not found");
    }
    await import_prisma.default.$transaction(async (tx) => {
      await tx.customer.update({
        where: { id: input.customer_id },
        data: {
          name: input.customer_name,
          category: input.customer_category ?? null,
          phone: input.customer_phone ?? null,
          email: input.customer_email ?? null,
          address: input.customer_address ?? null,
          notes: input.customer_notes ?? null,
          status: input.customer_status
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "customer",
          entityId: input.customer_id,
          oldValue: {
            name: existingCustomer.name,
            category: existingCustomer.category,
            phone: existingCustomer.phone,
            email: existingCustomer.email,
            address: existingCustomer.address,
            notes: existingCustomer.notes,
            status: existingCustomer.status
          },
          newValue: {
            name: input.customer_name,
            category: input.customer_category ?? null,
            phone: input.customer_phone ?? null,
            email: input.customer_email ?? null,
            address: input.customer_address ?? null,
            notes: input.customer_notes ?? null,
            status: input.customer_status
          }
        }
      });
    });
    return { success: true };
  })
);
var getCustomerCategories = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.SALES_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const categories = await import_prisma.default.customer.findMany({
      select: { category: true },
      distinct: ["category"],
      where: {
        category: { not: null }
      }
    });
    return {
      categories: categories.map((c) => c.category).filter((c) => c.trim() !== "")
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getCustomerCategories,
  getCustomerEditInfo,
  updateCustomer
});
