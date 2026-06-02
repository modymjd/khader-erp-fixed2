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

// src/backend/actions/ProductionOrderCreate.ts
var ProductionOrderCreate_exports = {};
__export(ProductionOrderCreate_exports, {
  createProductionOrder: () => createProductionOrder,
  getEmployeeOptions: () => getEmployeeOptions,
  getFinalProductOptions: () => getFinalProductOptions,
  getRawMaterialOptions: () => getRawMaterialOptions
});
module.exports = __toCommonJS(ProductionOrderCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getFinalProductOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const products = await import_prisma.default.finalproduct.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        productCode: true,
        name: true,
        quantity: true
      },
      orderBy: { name: "asc" }
    });
    return products.map((p) => ({
      finalproduct_id: p.id,
      finalproduct_code: p.productCode,
      finalproduct_name: p.name,
      finalproduct_quantity: p.quantity.toNumber()
    }));
  })
);
var getRawMaterialOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const materials = await import_prisma.default.rawmaterial.findMany({
      select: {
        id: true,
        materialCode: true,
        name: true,
        measurementUnit: true,
        quantity: true
      },
      orderBy: { name: "asc" }
    });
    return materials.map((m) => ({
      rawmaterial_id: m.id,
      rawmaterial_code: m.materialCode,
      rawmaterial_name: m.name,
      rawmaterial_unit: m.measurementUnit,
      rawmaterial_quantity: m.quantity.toNumber()
    }));
  })
);
var getEmployeeOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const employees = await import_prisma.default.employee.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        employeeCode: true,
        fullName: true,
        position: true,
        department: true
      },
      orderBy: { fullName: "asc" }
    });
    return employees.map((e) => ({
      employee_id: e.id,
      employee_code: e.employeeCode,
      employee_name: e.fullName,
      employee_position: e.position,
      employee_department: e.department
    }));
  })
);
var createProductionOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (input.production_plannedQuantity <= 0) {
      throw new Error("Planned quantity must be greater than 0.");
    }
    if (input.production_materials.length === 0) {
      throw new Error("At least one raw material requirement must be specified.");
    }
    if (input.production_materials.some((m) => m.material_plannedQuantity <= 0)) {
      throw new Error("Material planned quantity must be greater than 0.");
    }
    const result = await import_prisma.default.$transaction(async (tx) => {
      const product = await tx.finalproduct.findUnique({
        where: { id: input.finalproduct_id }
      });
      if (!product || product.status !== "ACTIVE") {
        throw new Error("Selected final product is invalid or not active.");
      }
      if (input.production_employeeIds.length > 0) {
        const emps = await tx.employee.findMany({
          where: {
            id: { in: input.production_employeeIds },
            status: "ACTIVE"
          }
        });
        if (emps.length !== input.production_employeeIds.length) {
          throw new Error("One or more selected employees are invalid or not active.");
        }
      }
      const productionCode = `PO-${Date.now()}`;
      const order = await tx.productionorder.create({
        data: {
          productionCode,
          productionDate: new Date(input.production_date),
          plannedQuantity: input.production_plannedQuantity,
          status: "PLANNED",
          notes: input.production_notes,
          product: { connect: { id: input.finalproduct_id } },
          createdBy: { connect: { id: userId } },
          materials: {
            create: input.production_materials.map((m) => ({
              rawMaterialId: m.rawmaterial_id,
              plannedQuantity: m.material_plannedQuantity
            }))
          },
          employees: {
            create: input.production_employeeIds.map((empId) => ({
              employeeId: empId
            }))
          }
        }
      });
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "productionorder",
          entityId: order.id,
          newValue: {
            productionCode,
            status: "PLANNED",
            plannedQuantity: input.production_plannedQuantity
          }
        }
      });
      return order;
    });
    return { productionorder_id: result.id };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createProductionOrder,
  getEmployeeOptions,
  getFinalProductOptions,
  getRawMaterialOptions
});
