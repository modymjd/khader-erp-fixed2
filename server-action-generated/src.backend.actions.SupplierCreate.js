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

// src/backend/actions/SupplierCreate.ts
var SupplierCreate_exports = {};
__export(SupplierCreate_exports, {
  createSupplier: () => createSupplier
});
module.exports = __toCommonJS(SupplierCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var createSupplier = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.supplier_name || input.supplier_name.trim() === "") {
      throw new Error("Supplier name is required.");
    }
    const supplierCode = `SUP-${Date.now()}-${Math.floor(Math.random() * 1e3)}`;
    const newSupplier = await import_prisma.default.$transaction(async (tx) => {
      const supplier = await tx.supplier.create({
        data: {
          supplierCode,
          name: input.supplier_name.trim(),
          phone: input.supplier_phone?.trim() || null,
          email: input.supplier_email?.trim() || null,
          address: input.supplier_address?.trim() || null,
          // Handle Prisma Json? field safely
          materialTypes: input.supplier_materialTypes && input.supplier_materialTypes.length > 0 ? input.supplier_materialTypes : void 0,
          paymentTerms: input.supplier_paymentTerms?.trim() || null,
          status: input.supplier_status,
          notes: input.supplier_notes?.trim() || null,
          outstandingBalance: 0
          // Explicitly initialize financial field to 0
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "supplier",
          entityId: supplier.id,
          newValue: {
            supplierCode: supplier.supplierCode,
            name: supplier.name,
            status: supplier.status,
            materialTypes: supplier.materialTypes
          }
        }
      });
      return supplier;
    });
    return {
      supplier_id: newSupplier.id
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createSupplier
});
