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

// src/backend/actions/ProductionOrderDetail.ts
var ProductionOrderDetail_exports = {};
__export(ProductionOrderDetail_exports, {
  cancelProduction: () => cancelProduction,
  completeProduction: () => completeProduction,
  getProductionOrderDetail: () => getProductionOrderDetail,
  getProductionWasteOptions: () => getProductionWasteOptions,
  logProductionWaste: () => logProductionWaste,
  startProduction: () => startProduction
});
module.exports = __toCommonJS(ProductionOrderDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getProductionOrderDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (productionOrderId) => {
    const order = await import_prisma.default.productionorder.findUnique({
      where: { id: productionOrderId },
      include: {
        product: true,
        materials: { include: { rawMaterial: true } },
        employees: { include: { employee: true } },
        createdBy: true
      }
    });
    if (!order) {
      throw new Error("Production order not found");
    }
    const damages = await import_prisma.default.damagedinventory.findMany({
      where: { notes: { contains: order.productionCode } },
      include: { rawMaterial: true, finalProduct: true, responsibleEmployee: true },
      orderBy: { damageDate: "desc" }
    });
    const damageIds = damages.map((d) => d.id);
    const movements = await import_prisma.default.inventorymovement.findMany({
      where: {
        OR: [
          { sourceType: "productionorder", sourceId: order.id },
          { sourceType: "damagedinventory", sourceId: { in: damageIds.length > 0 ? damageIds : ["__empty__"] } }
        ]
      },
      orderBy: { createdAt: "desc" },
      include: { rawMaterial: true, finalProduct: true }
    });
    return {
      production_order_id: order.id,
      production_code: order.productionCode,
      product_id: order.productId,
      product_name: order.product.name,
      status: order.status,
      planned_quantity: order.plannedQuantity.toNumber(),
      produced_quantity: order.producedQuantity.toNumber(),
      waste_quantity: order.wasteQuantity.toNumber(),
      production_date: order.productionDate.toISOString(),
      target_completion_date: null,
      actual_completion_date: order.completionDate ? order.completionDate.toISOString() : null,
      created_by_name: order.createdBy?.fullName || null,
      created_at: order.createdAt.toISOString(),
      notes: order.notes,
      materials: order.materials.map((m) => ({
        material_id: m.rawMaterial.id,
        material_code: m.rawMaterial.materialCode,
        material_name: m.rawMaterial.name,
        planned_quantity: m.plannedQuantity.toNumber(),
        consumed_quantity: m.consumedQuantity.toNumber(),
        global_stock_quantity: m.rawMaterial.quantity.toNumber(),
        variance: m.consumedQuantity.toNumber() - m.plannedQuantity.toNumber()
      })),
      waste_records: damages.map((d) => ({
        damage_id: d.id,
        damage_code: d.damageCode,
        item_details: d.itemType === "RAW_MATERIAL" ? `RM - ${d.rawMaterial?.name}` : `FP - ${d.finalProduct?.name}`,
        quantity_lost: d.quantityLost.toNumber(),
        reason: d.reason,
        responsible_employee_name: d.responsibleEmployee?.fullName || null,
        responsible_employee_id: d.responsibleEmployeeId,
        item_type: d.itemType
      })),
      movements: movements.map((m) => ({
        movement_id: m.id,
        timestamp: m.createdAt.toISOString(),
        movement_type: m.movementType,
        item_details: m.itemType === "RAW_MATERIAL" ? m.rawMaterial?.name || "" : m.finalProduct?.name || "",
        quantity_change: m.quantity.toNumber(),
        raw_material_id: m.rawMaterialId,
        final_product_id: m.finalProductId
      })),
      crew: order.employees.map((e) => ({
        employee_id: e.employee.id,
        employee_code: e.employee.employeeCode,
        employee_name: e.employee.fullName,
        position: e.employee.position,
        profile_image_url: e.employee.profileImageUrl
      }))
    };
  })
);
var startProduction = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id },
        include: { materials: { include: { rawMaterial: true } } }
      });
      if (!order) throw new Error("Production order not found");
      if (order.status !== "PLANNED") throw new Error("Order must be PLANNED to start");
      for (const m of order.materials) {
        if (m.rawMaterial.quantity.toNumber() < m.plannedQuantity.toNumber()) {
          throw new Error(`Insufficient stock for material: ${m.rawMaterial.name}`);
        }
      }
      for (const m of order.materials) {
        const plannedQty = m.plannedQuantity.toNumber();
        const currentQty = m.rawMaterial.quantity.toNumber();
        const unitPrice = m.rawMaterial.unitPrice.toNumber();
        await tx.productionmaterial.update({
          where: { id: m.id },
          data: { consumedQuantity: plannedQty }
        });
        const updatedRm = await tx.rawmaterial.update({
          where: { id: m.rawMaterialId },
          data: {
            quantity: { decrement: plannedQty },
            totalValue: { decrement: plannedQty * unitPrice }
          }
        });
        await tx.inventorymovement.create({
          data: {
            itemType: "RAW_MATERIAL",
            movementType: "PRODUCTION_CONSUMPTION",
            rawMaterialId: m.rawMaterialId,
            quantity: plannedQty,
            quantityBefore: currentQty,
            quantityAfter: updatedRm.quantity.toNumber(),
            sourceType: "productionorder",
            sourceId: order.id,
            createdById: userId
          }
        });
        if (updatedRm.quantity.toNumber() < updatedRm.lowStockThreshold.toNumber()) {
          await tx.notification.create({
            data: {
              type: "LOW_STOCK",
              target: "BACKEND",
              title: "Low Stock Alert",
              message: `Raw material ${updatedRm.name} is below the minimum threshold.`,
              relatedType: "rawmaterial",
              relatedId: updatedRm.id
            }
          });
        }
      }
      await tx.productionorder.update({
        where: { id: order.id },
        data: { status: "IN_PROGRESS" }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "productionorder",
          entityId: order.id,
          userId
        }
      });
      return { success: true };
    });
  })
);
var completeProduction = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      });
      if (!order) throw new Error("Production order not found");
      if (order.status !== "IN_PROGRESS") throw new Error("Order must be IN_PROGRESS to complete");
      if (input.produced_quantity <= 0) throw new Error("Produced quantity must be greater than 0");
      const product = await tx.finalproduct.findUnique({ where: { id: order.productId } });
      if (!product) throw new Error("Final product not found");
      const totalOutput = input.produced_quantity + input.waste_quantity;
      const currentStock = product.quantity.toNumber();
      const unitPrice = product.unitPrice.toNumber();
      const productAfterOutput = await tx.finalproduct.update({
        where: { id: product.id },
        data: {
          quantity: { increment: totalOutput },
          totalValue: { increment: totalOutput * unitPrice }
        }
      });
      await tx.inventorymovement.create({
        data: {
          itemType: "FINAL_PRODUCT",
          movementType: "PRODUCTION_OUTPUT",
          finalProductId: product.id,
          quantity: totalOutput,
          quantityBefore: currentStock,
          quantityAfter: productAfterOutput.quantity.toNumber(),
          sourceType: "productionorder",
          sourceId: order.id,
          createdById: userId
        }
      });
      if (input.waste_quantity > 0) {
        const today2 = /* @__PURE__ */ new Date();
        today2.setUTCHours(0, 0, 0, 0);
        const damage = await tx.damagedinventory.create({
          data: {
            damageCode: `DMG-${Date.now()}`,
            itemType: "FINAL_PRODUCT",
            finalProductId: product.id,
            quantityLost: input.waste_quantity,
            costImpact: input.waste_quantity * unitPrice,
            reason: input.waste_reason || "Production waste",
            damageDate: today2,
            notes: `Production Order: ${order.productionCode}`,
            responsibleEmployeeId: input.responsible_employee_id,
            createdById: userId
          }
        });
        const stockBeforeDamage = productAfterOutput.quantity.toNumber();
        const productAfterDamage = await tx.finalproduct.update({
          where: { id: product.id },
          data: {
            quantity: { decrement: input.waste_quantity },
            totalValue: { decrement: input.waste_quantity * unitPrice }
          }
        });
        await tx.inventorymovement.create({
          data: {
            itemType: "FINAL_PRODUCT",
            movementType: "DAMAGE",
            finalProductId: product.id,
            quantity: input.waste_quantity,
            quantityBefore: stockBeforeDamage,
            quantityAfter: productAfterDamage.quantity.toNumber(),
            sourceType: "damagedinventory",
            sourceId: damage.id,
            createdById: userId
          }
        });
        if (productAfterDamage.quantity.toNumber() < productAfterDamage.lowStockThreshold.toNumber()) {
          await tx.notification.create({
            data: {
              type: "LOW_STOCK",
              target: "BACKEND",
              title: "Low Stock Alert",
              message: `Final product ${productAfterDamage.name} is below the minimum threshold.`,
              relatedType: "finalproduct",
              relatedId: productAfterDamage.id
            }
          });
        }
      }
      const today = /* @__PURE__ */ new Date();
      today.setUTCHours(0, 0, 0, 0);
      await tx.productionorder.update({
        where: { id: order.id },
        data: {
          status: "COMPLETED",
          completionDate: today,
          producedQuantity: input.produced_quantity,
          wasteQuantity: input.waste_quantity
        }
      });
      await tx.auditlog.create({
        data: { actionType: "UPDATE", entityType: "productionorder", entityId: order.id, userId }
      });
      return { success: true };
    });
  })
);
var cancelProduction = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      });
      if (!order) throw new Error("Order not found");
      if (order.status === "COMPLETED" || order.status === "CANCELLED") {
        throw new Error("Cannot cancel an order in this status");
      }
      await tx.productionorder.update({
        where: { id: order.id },
        data: { status: "CANCELLED" }
      });
      await tx.auditlog.create({
        data: { actionType: "UPDATE", entityType: "productionorder", entityId: order.id, userId }
      });
      return { success: true };
    });
  })
);
var getProductionWasteOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (productionOrderId) => {
    const order = await import_prisma.default.productionorder.findUnique({
      where: { id: productionOrderId },
      include: {
        product: true,
        materials: { include: { rawMaterial: true } }
      }
    });
    if (!order) throw new Error("Order not found");
    const employees = await import_prisma.default.employee.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, fullName: true, employeeCode: true }
    });
    return {
      raw_materials: order.materials.map((m) => ({
        id: m.rawMaterial.id,
        name: `${m.rawMaterial.materialCode} - ${m.rawMaterial.name}`
      })),
      final_product: {
        id: order.product.id,
        name: `${order.product.productCode} - ${order.product.name}`
      },
      employees: employees.map((e) => ({
        id: e.id,
        name: `${e.employeeCode} - ${e.fullName}`
      }))
    };
  })
);
var logProductionWaste = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    return await import_prisma.default.$transaction(async (tx) => {
      const order = await tx.productionorder.findUnique({
        where: { id: input.production_order_id }
      });
      if (!order) throw new Error("Production order not found");
      let unitPrice = 0;
      let currentStock = 0;
      let threshold = 0;
      let itemName = "";
      if (input.item_type === "RAW_MATERIAL") {
        if (!input.raw_material_id) throw new Error("Raw material ID is required");
        const rm = await tx.rawmaterial.findUnique({ where: { id: input.raw_material_id } });
        if (!rm) throw new Error("Raw material not found");
        unitPrice = rm.unitPrice.toNumber();
        currentStock = rm.quantity.toNumber();
        threshold = rm.lowStockThreshold.toNumber();
        itemName = rm.name;
      } else {
        if (!input.final_product_id) throw new Error("Final product ID is required");
        const fp = await tx.finalproduct.findUnique({ where: { id: input.final_product_id } });
        if (!fp) throw new Error("Final product not found");
        unitPrice = fp.unitPrice.toNumber();
        currentStock = fp.quantity.toNumber();
        threshold = fp.lowStockThreshold.toNumber();
        itemName = fp.name;
      }
      if (currentStock < input.quantity_lost) {
        throw new Error("Insufficient stock for waste deduction");
      }
      const today = /* @__PURE__ */ new Date();
      today.setUTCHours(0, 0, 0, 0);
      const damage = await tx.damagedinventory.create({
        data: {
          damageCode: `DMG-${Date.now()}`,
          itemType: input.item_type,
          rawMaterialId: input.item_type === "RAW_MATERIAL" ? input.raw_material_id : null,
          finalProductId: input.item_type === "FINAL_PRODUCT" ? input.final_product_id : null,
          quantityLost: input.quantity_lost,
          costImpact: input.quantity_lost * unitPrice,
          reason: input.reason,
          damageDate: today,
          notes: `Production Order: ${order.productionCode}`,
          responsibleEmployeeId: input.responsible_employee_id,
          createdById: userId
        }
      });
      if (input.item_type === "RAW_MATERIAL") {
        const rm = await tx.rawmaterial.update({
          where: { id: input.raw_material_id },
          data: {
            quantity: { decrement: input.quantity_lost },
            totalValue: { decrement: input.quantity_lost * unitPrice }
          }
        });
        await tx.inventorymovement.create({
          data: {
            itemType: "RAW_MATERIAL",
            movementType: "DAMAGE",
            rawMaterialId: input.raw_material_id,
            quantity: input.quantity_lost,
            quantityBefore: currentStock,
            quantityAfter: rm.quantity.toNumber(),
            sourceType: "damagedinventory",
            sourceId: damage.id,
            createdById: userId
          }
        });
      } else {
        const fp = await tx.finalproduct.update({
          where: { id: input.final_product_id },
          data: {
            quantity: { decrement: input.quantity_lost },
            totalValue: { decrement: input.quantity_lost * unitPrice }
          }
        });
        await tx.inventorymovement.create({
          data: {
            itemType: "FINAL_PRODUCT",
            movementType: "DAMAGE",
            finalProductId: input.final_product_id,
            quantity: input.quantity_lost,
            quantityBefore: currentStock,
            quantityAfter: fp.quantity.toNumber(),
            sourceType: "damagedinventory",
            sourceId: damage.id,
            createdById: userId
          }
        });
      }
      if (currentStock - input.quantity_lost < threshold) {
        await tx.notification.create({
          data: {
            type: "LOW_STOCK",
            target: "BACKEND",
            title: "Low Stock Alert",
            message: `${input.item_type === "RAW_MATERIAL" ? "Raw material" : "Final product"} ${itemName} is below the minimum threshold.`,
            relatedType: input.item_type === "RAW_MATERIAL" ? "rawmaterial" : "finalproduct",
            relatedId: input.item_type === "RAW_MATERIAL" ? input.raw_material_id : input.final_product_id
          }
        });
      }
      await tx.auditlog.create({
        data: { actionType: "CREATE", entityType: "damagedinventory", entityId: damage.id, userId }
      });
      return { success: true };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  cancelProduction,
  completeProduction,
  getProductionOrderDetail,
  getProductionWasteOptions,
  logProductionWaste,
  startProduction
});
