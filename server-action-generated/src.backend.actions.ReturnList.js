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

// src/backend/actions/ReturnList.ts
var ReturnList_exports = {};
__export(ReturnList_exports, {
  getReturnList: () => getReturnList
});
module.exports = __toCommonJS(ReturnList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getReturnList = (0, import_action_utils.requireRole)([
  import_action_utils.UserRole.ADMIN,
  import_action_utils.UserRole.SALES_MANAGER,
  import_action_utils.UserRole.INVENTORY_MANAGER
])(
  (0, import_action_utils.withResult)(async (input) => {
    const { role } = (0, import_action_utils.getAuthContext)();
    const { keyword, type, status, startDate, endDate, page = 1, page_size = 20 } = input;
    const andConditions = [];
    if (role === import_action_utils.UserRole.SALES_MANAGER) {
      andConditions.push({ type: "CUSTOMER_RETURN" });
    } else if (role === import_action_utils.UserRole.INVENTORY_MANAGER) {
      andConditions.push({ type: { in: ["SUPPLIER_RETURN", "INTERNAL_RETURN"] } });
    }
    if (type) {
      andConditions.push({ type });
    }
    if (status) {
      andConditions.push({ status });
    }
    if (startDate) {
      andConditions.push({ returnDate: { gte: new Date(startDate) } });
    }
    if (endDate) {
      andConditions.push({ returnDate: { lte: new Date(endDate) } });
    }
    if (keyword) {
      andConditions.push({
        OR: [
          { returnCode: { contains: keyword } },
          { order: { orderCode: { contains: keyword } } },
          { purchase: { purchaseCode: { contains: keyword } } }
        ]
      });
    }
    const where = andConditions.length > 0 ? { AND: andConditions } : {};
    const skip = Math.max(0, (page - 1) * page_size);
    const [total, returndocs] = await Promise.all([
      import_prisma.default.returndoc.count({ where }),
      import_prisma.default.returndoc.findMany({
        where,
        skip,
        take: page_size,
        orderBy: { returnDate: "desc" },
        include: {
          order: { select: { orderCode: true } },
          purchase: { select: { purchaseCode: true } },
          items: {
            include: {
              rawMaterial: { select: { name: true } },
              finalProduct: { select: { name: true } }
            }
          }
        }
      })
    ]);
    const list = returndocs.map((doc) => {
      let sourceReference = "-";
      if (doc.type === "CUSTOMER_RETURN" && doc.order) {
        sourceReference = doc.order.orderCode;
      } else if (doc.type === "SUPPLIER_RETURN" && doc.purchase) {
        sourceReference = doc.purchase.purchaseCode;
      }
      let itemsDescription = "No Items";
      let totalQuantity = 0;
      if (doc.items && doc.items.length > 0) {
        totalQuantity = doc.items.reduce((sum, item) => sum + item.quantity.toNumber(), 0);
        const firstItem = doc.items[0];
        const firstItemName = firstItem.finalProduct?.name || firstItem.rawMaterial?.name || "Unknown Item";
        if (doc.items.length > 1) {
          itemsDescription = `${firstItemName} + ${doc.items.length - 1} items`;
        } else {
          itemsDescription = firstItemName;
        }
      }
      return {
        returndoc_id: doc.id,
        returndoc_returnCode: doc.returnCode,
        returndoc_type: doc.type,
        returndoc_status: doc.status,
        returndoc_returnDate: doc.returnDate.toISOString(),
        returndoc_financialImpact: doc.financialImpact.toNumber(),
        returndoc_sourceReference: sourceReference,
        returndoc_itemsDescription: itemsDescription,
        returndoc_totalQuantity: totalQuantity,
        salesorder_id: doc.orderId,
        materialpurchase_id: doc.purchaseId
      };
    });
    return {
      list,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getReturnList
});
