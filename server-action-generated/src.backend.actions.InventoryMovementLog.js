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

// src/backend/actions/InventoryMovementLog.ts
var InventoryMovementLog_exports = {};
__export(InventoryMovementLog_exports, {
  getFinalProductOptions: () => getFinalProductOptions,
  getInventoryMovementLogList: () => getInventoryMovementLogList,
  getRawMaterialOptions: () => getRawMaterialOptions,
  getUserOptions: () => getUserOptions
});
module.exports = __toCommonJS(InventoryMovementLog_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getInventoryMovementLogList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      keyword,
      startDate,
      endDate,
      itemType,
      movementTypes,
      rawMaterialId,
      finalProductId,
      userId,
      page = 1,
      pageSize = 50
    } = input;
    const whereClause = {};
    if (itemType) {
      whereClause.itemType = itemType;
    }
    if (movementTypes && movementTypes.length > 0) {
      whereClause.movementType = { in: movementTypes };
    }
    if (rawMaterialId) {
      whereClause.rawMaterialId = rawMaterialId;
    }
    if (finalProductId) {
      whereClause.finalProductId = finalProductId;
    }
    if (userId) {
      whereClause.createdById = userId;
    }
    if (startDate || endDate) {
      whereClause.createdAt = {};
      if (startDate) {
        whereClause.createdAt.gte = /* @__PURE__ */ new Date(`${startDate}T00:00:00.000Z`);
      }
      if (endDate) {
        const end = /* @__PURE__ */ new Date(`${endDate}T00:00:00.000Z`);
        end.setDate(end.getDate() + 1);
        whereClause.createdAt.lt = end;
      }
    }
    if (keyword) {
      const kw = keyword.trim();
      const matchPurchases = await import_prisma.default.materialpurchase.findMany({ where: { purchaseCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchOrders = await import_prisma.default.salesorder.findMany({ where: { orderCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchProds = await import_prisma.default.productionorder.findMany({ where: { productionCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchDamages = await import_prisma.default.damagedinventory.findMany({ where: { damageCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchReturns = await import_prisma.default.returndoc.findMany({ where: { returnCode: { contains: kw } }, select: { id: true }, take: 100 });
      const matchingSourceIds = [
        ...matchPurchases.map((p) => p.id),
        ...matchOrders.map((o) => o.id),
        ...matchProds.map((p) => p.id),
        ...matchDamages.map((d) => d.id),
        ...matchReturns.map((r) => r.id)
      ];
      whereClause.OR = [
        { id: { contains: kw } },
        { sourceId: { contains: kw } },
        { notes: { contains: kw } }
      ];
      if (matchingSourceIds.length > 0) {
        whereClause.OR.push({ sourceId: { in: matchingSourceIds } });
      }
    }
    const total = await import_prisma.default.inventorymovement.count({ where: whereClause });
    const skip = (page - 1) * pageSize;
    const movements = await import_prisma.default.inventorymovement.findMany({
      where: whereClause,
      include: {
        rawMaterial: {
          select: { id: true, name: true, materialCode: true, measurementUnit: true }
        },
        finalProduct: {
          select: { id: true, name: true, productCode: true }
        },
        createdBy: {
          select: { id: true, fullName: true, avatarUrl: true }
        }
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize
    });
    const purchaseIds = [];
    const orderIds = [];
    const prodIds = [];
    const damageIds = [];
    const returnIds = [];
    for (const m of movements) {
      if (!m.sourceId) continue;
      switch (m.movementType) {
        case "PURCHASE":
          purchaseIds.push(m.sourceId);
          break;
        case "SALE":
          orderIds.push(m.sourceId);
          break;
        case "PRODUCTION_CONSUMPTION":
        case "PRODUCTION_OUTPUT":
          prodIds.push(m.sourceId);
          break;
        case "DAMAGE":
          damageIds.push(m.sourceId);
          break;
        case "CUSTOMER_RETURN":
        case "SUPPLIER_RETURN":
          returnIds.push(m.sourceId);
          break;
      }
    }
    const codeMap = {};
    if (purchaseIds.length) {
      const docs = await import_prisma.default.materialpurchase.findMany({ where: { id: { in: purchaseIds } }, select: { id: true, purchaseCode: true } });
      docs.forEach((d) => codeMap[d.id] = d.purchaseCode);
    }
    if (orderIds.length) {
      const docs = await import_prisma.default.salesorder.findMany({ where: { id: { in: orderIds } }, select: { id: true, orderCode: true } });
      docs.forEach((d) => codeMap[d.id] = d.orderCode);
    }
    if (prodIds.length) {
      const docs = await import_prisma.default.productionorder.findMany({ where: { id: { in: prodIds } }, select: { id: true, productionCode: true } });
      docs.forEach((d) => codeMap[d.id] = d.productionCode);
    }
    if (damageIds.length) {
      const docs = await import_prisma.default.damagedinventory.findMany({ where: { id: { in: damageIds } }, select: { id: true, damageCode: true } });
      docs.forEach((d) => codeMap[d.id] = d.damageCode);
    }
    if (returnIds.length) {
      const docs = await import_prisma.default.returndoc.findMany({ where: { id: { in: returnIds } }, select: { id: true, returnCode: true } });
      docs.forEach((d) => codeMap[d.id] = d.returnCode);
    }
    const list = movements.map((m) => ({
      inventorymovement_id: m.id,
      inventorymovement_createdAt: m.createdAt.toISOString(),
      inventorymovement_itemType: m.itemType,
      inventorymovement_movementType: m.movementType,
      inventorymovement_quantity: m.quantity.toNumber(),
      inventorymovement_quantityBefore: m.quantityBefore.toNumber(),
      inventorymovement_quantityAfter: m.quantityAfter.toNumber(),
      inventorymovement_sourceType: m.sourceType,
      inventorymovement_sourceId: m.sourceId,
      inventorymovement_sourceCode: m.sourceId ? codeMap[m.sourceId] || null : null,
      inventorymovement_notes: m.notes,
      rawMaterial_id: m.rawMaterial?.id || null,
      rawMaterial_name: m.rawMaterial?.name || null,
      rawMaterial_materialCode: m.rawMaterial?.materialCode || null,
      rawMaterial_measurementUnit: m.rawMaterial?.measurementUnit || null,
      finalProduct_id: m.finalProduct?.id || null,
      finalProduct_name: m.finalProduct?.name || null,
      finalProduct_productCode: m.finalProduct?.productCode || null,
      createdBy_id: m.createdBy?.id || null,
      createdBy_fullName: m.createdBy?.fullName || null,
      createdBy_avatarUrl: m.createdBy?.avatarUrl || null
    }));
    const groups = await import_prisma.default.inventorymovement.groupBy({
      by: ["movementType"],
      _sum: { quantity: true },
      where: whereClause
    });
    let totalInboundVolume = 0;
    let totalOutboundVolume = 0;
    for (const g of groups) {
      const val = g._sum.quantity?.toNumber() || 0;
      if (["OPENING_BALANCE", "PURCHASE", "PRODUCTION_OUTPUT", "CUSTOMER_RETURN"].includes(g.movementType)) {
        totalInboundVolume += val;
      } else if (["PRODUCTION_CONSUMPTION", "SALE", "SUPPLIER_RETURN", "DAMAGE"].includes(g.movementType)) {
        totalOutboundVolume += val;
      }
    }
    const adjustments = await import_prisma.default.inventorymovement.findMany({
      where: { ...whereClause, movementType: "ADJUSTMENT" },
      select: { quantityBefore: true, quantityAfter: true }
    });
    for (const adj of adjustments) {
      const diff = adj.quantityAfter.toNumber() - adj.quantityBefore.toNumber();
      if (diff > 0) {
        totalInboundVolume += diff;
      } else {
        totalOutboundVolume += Math.abs(diff);
      }
    }
    return {
      list,
      total,
      summary: {
        totalTransactions: total,
        totalInboundVolume,
        totalOutboundVolume
      }
    };
  })
);
var getRawMaterialOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword } = input;
    const where = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { materialCode: { contains: kw } },
        { name: { contains: kw } }
      ];
    }
    const materials = await import_prisma.default.rawmaterial.findMany({
      where,
      select: { id: true, materialCode: true, name: true },
      take: 50,
      orderBy: { name: "asc" }
    });
    return materials.map((m) => ({
      value: m.id,
      label: m.name,
      code: m.materialCode
    }));
  })
);
var getFinalProductOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword } = input;
    const where = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { productCode: { contains: kw } },
        { name: { contains: kw } }
      ];
    }
    const products = await import_prisma.default.finalproduct.findMany({
      where,
      select: { id: true, productCode: true, name: true },
      take: 50,
      orderBy: { name: "asc" }
    });
    return products.map((m) => ({
      value: m.id,
      label: m.name,
      code: m.productCode
    }));
  })
);
var getUserOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { keyword } = input;
    const where = {};
    if (keyword) {
      const kw = keyword.trim();
      where.OR = [
        { fullName: { contains: kw } },
        { account: { contains: kw } }
      ];
    }
    const users = await import_prisma.default.accountuser.findMany({
      where,
      select: { id: true, fullName: true, account: true },
      take: 50,
      orderBy: { fullName: "asc" }
    });
    return users.map((u) => ({
      value: u.id,
      label: u.fullName,
      code: u.account
    }));
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getFinalProductOptions,
  getInventoryMovementLogList,
  getRawMaterialOptions,
  getUserOptions
});
