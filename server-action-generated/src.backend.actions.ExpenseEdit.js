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

// src/backend/actions/ExpenseEdit.ts
var ExpenseEdit_exports = {};
__export(ExpenseEdit_exports, {
  getExpenseDetail: () => getExpenseDetail,
  updateExpense: () => updateExpense
});
module.exports = __toCommonJS(ExpenseEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getExpenseDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const expense = await import_prisma.default.expense.findUnique({
      where: { id: input.expenseId },
      include: {
        createdBy: true
      }
    });
    if (!expense) {
      throw new Error("Expense not found.");
    }
    return {
      expense_id: expense.id,
      expense_code: expense.expenseCode,
      expense_category: expense.category,
      expense_subCategory: expense.subCategory,
      expense_description: expense.description,
      expense_amount: expense.amount.toNumber(),
      expense_sourceType: expense.sourceType,
      expense_purchaseId: expense.purchaseId,
      expense_salaryPaymentId: expense.salaryPaymentId,
      expense_paymentMethod: expense.paymentMethod,
      expense_date: expense.expenseDate.toISOString(),
      expense_notes: expense.notes,
      created_by_name: expense.createdBy?.fullName || null,
      created_at: expense.createdAt.toISOString(),
      updated_at: expense.updatedAt.toISOString()
    };
  })
);
var updateExpense = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const existingExpense = await import_prisma.default.expense.findUnique({
      where: { id: input.expense_id }
    });
    if (!existingExpense) {
      throw new Error("Expense not found.");
    }
    if (existingExpense.sourceType !== "MANUAL") {
      throw new Error("This expense is system-generated and read-only. Modifications must be made at the source.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const updatedExpense = await tx.expense.update({
        where: { id: input.expense_id },
        data: {
          category: input.expense_category,
          subCategory: input.expense_subCategory,
          amount: input.expense_amount,
          paymentMethod: input.expense_paymentMethod,
          expenseDate: new Date(input.expense_date),
          description: input.expense_description,
          notes: input.expense_notes
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "expense",
          entityId: input.expense_id,
          userId,
          oldValue: {
            category: existingExpense.category,
            subCategory: existingExpense.subCategory,
            amount: existingExpense.amount.toNumber(),
            paymentMethod: existingExpense.paymentMethod,
            expenseDate: existingExpense.expenseDate.toISOString(),
            description: existingExpense.description,
            notes: existingExpense.notes
          },
          newValue: {
            category: updatedExpense.category,
            subCategory: updatedExpense.subCategory,
            amount: updatedExpense.amount.toNumber(),
            paymentMethod: updatedExpense.paymentMethod,
            expenseDate: updatedExpense.expenseDate.toISOString(),
            description: updatedExpense.description,
            notes: updatedExpense.notes
          }
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getExpenseDetail,
  updateExpense
});
