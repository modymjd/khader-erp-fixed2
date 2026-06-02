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

// src/backend/actions/ExpenseCreate.ts
var ExpenseCreate_exports = {};
__export(ExpenseCreate_exports, {
  createExpense: () => createExpense,
  getExpenseSubCategoryOptions: () => getExpenseSubCategoryOptions
});
module.exports = __toCommonJS(ExpenseCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getExpenseSubCategoryOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const list = await import_prisma.default.expense.findMany({
      where: {
        category: input.expense_category,
        subCategory: { not: null }
      },
      select: { subCategory: true },
      distinct: ["subCategory"]
    });
    return {
      expense_subCategories: list.map((item) => item.subCategory).filter((val) => val.trim() !== "")
    };
  })
);
var createExpense = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const user = (0, import_action_utils.getAuthContext)();
    if (input.expense_amount <= 0) {
      throw new Error("Expense amount must be greater than 0");
    }
    if (!input.expense_description || input.expense_description.trim() === "") {
      throw new Error("Description is required");
    }
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(input.expense_expenseDate)) {
      throw new Error("Invalid expense date format, expected YYYY-MM-DD");
    }
    const expenseDate = /* @__PURE__ */ new Date(`${input.expense_expenseDate}T00:00:00.000Z`);
    const newExpenseId = await import_prisma.default.$transaction(async (tx) => {
      const expenseCode = `EXP-${Date.now()}-${Math.floor(Math.random() * 1e3)}`;
      const expense = await tx.expense.create({
        data: {
          expenseCode,
          category: input.expense_category,
          subCategory: input.expense_subCategory || null,
          description: input.expense_description,
          amount: input.expense_amount,
          sourceType: "MANUAL",
          paymentMethod: input.expense_paymentMethod || null,
          expenseDate,
          notes: input.expense_notes || null,
          createdById: user.userId
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "CREATE",
          entityType: "expense",
          entityId: expense.id,
          userId: user.userId,
          newValue: {
            id: expense.id,
            expenseCode: expense.expenseCode,
            category: expense.category,
            subCategory: expense.subCategory,
            amount: expense.amount.toNumber(),
            paymentMethod: expense.paymentMethod,
            expenseDate: expense.expenseDate.toISOString(),
            sourceType: expense.sourceType
          }
        }
      });
      return expense.id;
    });
    return { expense_id: newExpenseId };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createExpense,
  getExpenseSubCategoryOptions
});
