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

// src/backend/actions/SupplierEdit.ts
var SupplierEdit_exports = {};
__export(SupplierEdit_exports, {
  getSupplierDetail: () => getSupplierDetail,
  updateSupplier: () => updateSupplier
});
module.exports = __toCommonJS(SupplierEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getSupplierDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const supplier = await import_prisma.default.supplier.findUnique({
      where: { id: input.supplier_id }
    });
    if (!supplier) {
      throw new Error("Supplier not found");
    }
    const metricsRaw = supplier.performanceMetrics;
    const performanceMetrics = metricsRaw ? {
      deliveryReliability: typeof metricsRaw?.deliveryReliability === "number" ? metricsRaw.deliveryReliability : 0,
      averageLeadTimeDays: typeof metricsRaw?.averageLeadTimeDays === "number" ? metricsRaw.averageLeadTimeDays : 0,
      returnRate: typeof metricsRaw?.returnRate === "number" ? metricsRaw.returnRate : 0
    } : null;
    return {
      supplier_id: supplier.id,
      supplier_code: supplier.supplierCode,
      supplier_name: supplier.name,
      supplier_status: supplier.status,
      supplier_phone: supplier.phone,
      supplier_email: supplier.email,
      supplier_address: supplier.address,
      supplier_materialTypes: supplier.materialTypes || [],
      supplier_paymentTerms: supplier.paymentTerms,
      supplier_notes: supplier.notes,
      supplier_outstandingBalance: supplier.outstandingBalance.toNumber(),
      supplier_performanceMetrics: performanceMetrics,
      supplier_createdAt: supplier.createdAt.toISOString(),
      supplier_updatedAt: supplier.updatedAt.toISOString()
    };
  })
);
var updateSupplier = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.supplier_name?.trim()) {
      throw new Error("Supplier name is required");
    }
    const targetStatus = input.supplier_status?.toUpperCase();
    if (targetStatus !== "ACTIVE" && targetStatus !== "INACTIVE") {
      throw new Error("Invalid supplier status");
    }
    const oldSupplier = await import_prisma.default.supplier.findUnique({
      where: { id: input.supplier_id }
    });
    if (!oldSupplier) {
      throw new Error("Supplier not found");
    }
    const safeOldValue = {
      ...oldSupplier,
      outstandingBalance: oldSupplier.outstandingBalance.toNumber()
    };
    await import_prisma.default.$transaction(async (tx) => {
      const updatedSupplier = await tx.supplier.update({
        where: { id: input.supplier_id },
        data: {
          name: input.supplier_name.trim(),
          status: targetStatus,
          // 利用 as any 绕过 schema 层面的精确枚举校验
          phone: input.supplier_phone ?? null,
          email: input.supplier_email ?? null,
          address: input.supplier_address ?? null,
          materialTypes: input.supplier_materialTypes ?? [],
          paymentTerms: input.supplier_paymentTerms ?? null,
          notes: input.supplier_notes ?? null
        }
      });
      const safeNewValue = {
        ...updatedSupplier,
        outstandingBalance: updatedSupplier.outstandingBalance.toNumber()
      };
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "supplier",
          entityId: updatedSupplier.id,
          oldValue: safeOldValue,
          newValue: safeNewValue
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getSupplierDetail,
  updateSupplier
});
