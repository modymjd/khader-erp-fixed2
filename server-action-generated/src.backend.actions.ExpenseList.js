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

// src/backend/actions/ExpenseList.ts
var ExpenseList_exports = {};
__export(ExpenseList_exports, {
  deleteExpense: () => deleteExpense,
  getExpenseList: () => getExpenseList
});
module.exports = __toCommonJS(ExpenseList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getExpenseList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      startDate,
      endDate,
      category,
      sourceType,
      subCategoryKeyword,
      page = 1,
      pageSize = 20
    } = input;
    const where = {};
    if (startDate) {
      where.expenseDate = { ...where.expenseDate, gte: new Date(startDate) };
    }
    if (endDate) {
      where.expenseDate = { ...where.expenseDate, lte: new Date(endDate) };
    }
    if (category) {
      where.category = category.toUpperCase();
    }
    if (sourceType) {
      where.sourceType = sourceType.toUpperCase();
    }
    if (subCategoryKeyword && subCategoryKeyword.trim() !== "") {
      where.subCategory = { contains: subCategoryKeyword.trim() };
    }
    const skip = (Math.max(1, page) - 1) * pageSize;
    const take = pageSize;
    const [records, total, groupTotals] = await Promise.all([
      import_prisma.default.expense.findMany({
        where,
        skip,
        take,
        orderBy: { expenseDate: "desc" }
      }),
      import_prisma.default.expense.count({ where }),
      import_prisma.default.expense.groupBy({
        by: ["sourceType"],
        where,
        _sum: { amount: true }
      })
    ]);
    let total_aggregated = 0;
    let total_system_generated = 0;
    let total_manual = 0;
    for (const group of groupTotals) {
      const amount = group._sum.amount?.toNumber() || 0;
      total_aggregated += amount;
      if (group.sourceType === "MANUAL") {
        total_manual += amount;
      } else {
        total_system_generated += amount;
      }
    }
    const list = records.map((record) => ({
      expense_id: record.id,
      expense_date: record.expenseDate.toISOString(),
      expense_category: record.category,
      expense_subCategory: record.subCategory,
      expense_description: record.description,
      expense_amount: record.amount.toNumber(),
      expense_sourceType: record.sourceType,
      expense_paymentMethod: record.paymentMethod
    }));
    return {
      list,
      summary: {
        total_aggregated,
        total_system_generated,
        total_manual
      },
      total
    };
  })
);
var deleteExpense = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { expense_id } = input;
    const { userId } = (0, import_action_utils.getAuthContext)();
    const expense = await import_prisma.default.expense.findUnique({
      where: { id: expense_id }
    });
    if (!expense) {
      throw new Error("Expense record not found.");
    }
    if (expense.sourceType !== "MANUAL") {
      throw new Error("Cannot delete system-generated expense. Only manual external expenses can be deleted.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const deletedExpense = await tx.expense.delete({
        where: { id: expense_id }
      });
      await tx.auditlog.create({
        data: {
          actionType: "DELETE",
          entityType: "expense",
          entityId: expense_id,
          userId,
          oldValue: deletedExpense
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteExpense,
  getExpenseList
});
