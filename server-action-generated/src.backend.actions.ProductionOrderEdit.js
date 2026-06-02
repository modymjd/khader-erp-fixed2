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

// src/backend/actions/ProductionOrderEdit.ts
var ProductionOrderEdit_exports = {};
__export(ProductionOrderEdit_exports, {
  getEmployeeOptions: () => getEmployeeOptions,
  getFinalProductOptions: () => getFinalProductOptions,
  getProductionOrder: () => getProductionOrder,
  getRawMaterialOptions: () => getRawMaterialOptions,
  updateProductionOrder: () => updateProductionOrder
});
module.exports = __toCommonJS(ProductionOrderEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getProductionOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const order = await import_prisma.default.productionorder.findUnique({
      where: { id: input.production_order_id },
      include: {
        product: true,
        materials: {
          include: { rawMaterial: true }
        },
        employees: {
          include: { employee: true }
        }
      }
    });
    if (!order) {
      throw new Error("Production order not found.");
    }
    return {
      production_order_id: order.id,
      production_code: order.productionCode,
      status: order.status,
      product_id: order.productId,
      product_code: order.product.productCode,
      product_name: order.product.name,
      planned_quantity: order.plannedQuantity.toNumber(),
      produced_quantity: order.producedQuantity.toNumber(),
      waste_quantity: order.wasteQuantity.toNumber(),
      production_date: order.productionDate.toISOString(),
      completion_date: order.completionDate?.toISOString() ?? null,
      notes: order.notes,
      materials: order.materials.map((m) => ({
        production_material_id: m.id,
        raw_material_id: m.rawMaterialId,
        material_code: m.rawMaterial.materialCode,
        material_name: m.rawMaterial.name,
        measurement_unit: m.rawMaterial.measurementUnit,
        planned_quantity: m.plannedQuantity.toNumber(),
        consumed_quantity: m.consumedQuantity.toNumber()
      })),
      employees: order.employees.map((e) => ({
        production_employee_id: e.id,
        employee_id: e.employeeId,
        employee_code: e.employee.employeeCode,
        employee_name: e.employee.fullName,
        department: e.employee.department,
        position: e.employee.position,
        profile_image_url: e.employee.profileImageUrl
      }))
    };
  })
);
var getFinalProductOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const products = await import_prisma.default.finalproduct.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        productCode: true,
        name: true
      },
      orderBy: { productCode: "asc" }
    });
    return products.map((p) => ({
      product_id: p.id,
      product_code: p.productCode,
      product_name: p.name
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
        measurementUnit: true
      },
      orderBy: { materialCode: "asc" }
    });
    return materials.map((m) => ({
      raw_material_id: m.id,
      material_code: m.materialCode,
      material_name: m.name,
      measurement_unit: m.measurementUnit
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
        department: true,
        position: true,
        profileImageUrl: true
      },
      orderBy: { employeeCode: "asc" }
    });
    return employees.map((e) => ({
      employee_id: e.id,
      employee_code: e.employeeCode,
      employee_name: e.fullName,
      department: e.department,
      position: e.position,
      profile_image_url: e.profileImageUrl
    }));
  })
);
var updateProductionOrder = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const order = await import_prisma.default.productionorder.findUnique({
      where: { id: input.production_order_id },
      include: {
        materials: true,
        employees: true
      }
    });
    if (!order) {
      throw new Error("Production order not found.");
    }
    if (order.status === "COMPLETED" || order.status === "CANCELLED") {
      throw new Error("Cannot edit a completed or cancelled production order.");
    }
    if (order.status === "IN_PROGRESS" && order.productId !== input.product_id) {
      throw new Error("Cannot change the final product of a production order in progress.");
    }
    const txOps = [];
    const updateData = {
      plannedQuantity: input.planned_quantity,
      productionDate: new Date(input.production_date),
      completionDate: input.completion_date ? new Date(input.completion_date) : null,
      notes: input.notes
    };
    if (order.status === "PLANNED") {
      updateData.productId = input.product_id;
    }
    txOps.push(import_prisma.default.productionorder.update({
      where: { id: input.production_order_id },
      data: updateData
    }));
    const existingMaterials = order.materials;
    const inputMaterialIds = input.materials.map((m) => m.raw_material_id);
    const materialsToDelete = existingMaterials.filter((m) => !inputMaterialIds.includes(m.rawMaterialId));
    for (const m of materialsToDelete) {
      if (m.consumedQuantity.toNumber() > 0) {
        throw new Error("Cannot remove a planned material that has already been consumed.");
      }
    }
    if (materialsToDelete.length > 0) {
      txOps.push(import_prisma.default.productionmaterial.deleteMany({
        where: { id: { in: materialsToDelete.map((m) => m.id) } }
      }));
    }
    for (const mat of input.materials) {
      const existing = existingMaterials.find((m) => m.rawMaterialId === mat.raw_material_id);
      if (existing) {
        txOps.push(import_prisma.default.productionmaterial.update({
          where: { id: existing.id },
          data: { plannedQuantity: mat.planned_quantity }
        }));
      } else {
        txOps.push(import_prisma.default.productionmaterial.create({
          data: {
            productionOrderId: input.production_order_id,
            rawMaterialId: mat.raw_material_id,
            plannedQuantity: mat.planned_quantity,
            consumedQuantity: 0
          }
        }));
      }
    }
    const existingEmployeeIds = order.employees.map((e) => e.employeeId);
    const inputEmployeeIds = input.employees;
    const employeesToDelete = existingEmployeeIds.filter((id) => !inputEmployeeIds.includes(id));
    const employeesToCreate = inputEmployeeIds.filter((id) => !existingEmployeeIds.includes(id));
    if (employeesToDelete.length > 0) {
      txOps.push(import_prisma.default.productionemployee.deleteMany({
        where: {
          productionOrderId: input.production_order_id,
          employeeId: { in: employeesToDelete }
        }
      }));
    }
    if (employeesToCreate.length > 0) {
      txOps.push(import_prisma.default.productionemployee.createMany({
        data: employeesToCreate.map((empId) => ({
          productionOrderId: input.production_order_id,
          employeeId: empId
        }))
      }));
    }
    txOps.push(import_prisma.default.auditlog.create({
      data: {
        actionType: "UPDATE",
        entityType: "productionorder",
        entityId: input.production_order_id,
        userId
      }
    }));
    await import_prisma.default.$transaction(txOps);
    return {};
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getEmployeeOptions,
  getFinalProductOptions,
  getProductionOrder,
  getRawMaterialOptions,
  updateProductionOrder
});
