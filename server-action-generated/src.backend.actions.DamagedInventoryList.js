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

// src/backend/actions/DamagedInventoryList.ts
var DamagedInventoryList_exports = {};
__export(DamagedInventoryList_exports, {
  getDamagedInventoryList: () => getDamagedInventoryList,
  getEmployeeOptions: () => getEmployeeOptions
});
module.exports = __toCommonJS(DamagedInventoryList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getDamagedInventoryList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      keyword,
      itemType,
      responsibleEmployeeId,
      startDate,
      endDate,
      page = 1,
      pageSize = 20
    } = input;
    const where = {};
    if (keyword) {
      where.OR = [
        { damageCode: { contains: keyword } },
        { rawMaterial: { name: { contains: keyword } } },
        { finalProduct: { name: { contains: keyword } } }
      ];
    }
    if (itemType) {
      where.itemType = itemType.toUpperCase();
    }
    if (responsibleEmployeeId) {
      where.responsibleEmployeeId = responsibleEmployeeId;
    }
    if (startDate || endDate) {
      where.damageDate = {};
      if (startDate) {
        where.damageDate.gte = new Date(startDate);
      }
      if (endDate) {
        where.damageDate.lte = new Date(endDate);
      }
    }
    const skip = (page - 1) * pageSize;
    const [records, total, aggregations] = await import_prisma.default.$transaction([
      import_prisma.default.damagedinventory.findMany({
        where,
        include: {
          rawMaterial: {
            select: { name: true, materialCode: true }
          },
          finalProduct: {
            select: { name: true, productCode: true }
          },
          responsibleEmployee: {
            select: { fullName: true }
          }
        },
        orderBy: {
          damageDate: "desc"
        },
        skip,
        take: pageSize
      }),
      import_prisma.default.damagedinventory.count({
        where
      }),
      import_prisma.default.damagedinventory.aggregate({
        where,
        _sum: {
          costImpact: true,
          quantityLost: true
        },
        _count: {
          id: true
        }
      })
    ]);
    const list = records.map((record) => {
      let itemName = "";
      let itemCode = "";
      if (record.itemType === "RAW_MATERIAL" && record.rawMaterial) {
        itemName = record.rawMaterial.name;
        itemCode = record.rawMaterial.materialCode;
      } else if (record.itemType === "FINAL_PRODUCT" && record.finalProduct) {
        itemName = record.finalProduct.name;
        itemCode = record.finalProduct.productCode;
      }
      return {
        id: record.id,
        damageCode: record.damageCode,
        damageDate: record.damageDate.toISOString(),
        itemType: record.itemType,
        itemName,
        itemCode,
        rawMaterialId: record.rawMaterialId,
        finalProductId: record.finalProductId,
        quantityLost: record.quantityLost.toNumber(),
        costImpact: record.costImpact.toNumber(),
        responsibleEmployeeId: record.responsibleEmployeeId,
        responsibleEmployeeName: record.responsibleEmployee?.fullName ?? null,
        reason: record.reason
      };
    });
    const kpis = {
      totalCostImpact: aggregations._sum.costImpact?.toNumber() ?? 0,
      totalQuantityLost: aggregations._sum.quantityLost?.toNumber() ?? 0,
      incidentCount: aggregations._count.id
    };
    return {
      list,
      total,
      kpis
    };
  })
);
var getEmployeeOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.INVENTORY_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const employees = await import_prisma.default.employee.findMany({
      select: {
        id: true,
        fullName: true,
        employeeCode: true
      },
      orderBy: {
        fullName: "asc"
      }
    });
    return {
      list: employees
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDamagedInventoryList,
  getEmployeeOptions
});
