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

// src/backend/actions/PayrollDetail.ts
var PayrollDetail_exports = {};
__export(PayrollDetail_exports, {
  getPayrollDetail: () => getPayrollDetail,
  markPayrollAsPaid: () => markPayrollAsPaid
});
module.exports = __toCommonJS(PayrollDetail_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getPayrollDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const payroll = await import_prisma.default.payroll.findUnique({
      where: { id: input.payroll_id },
      include: {
        generatedBy: {
          select: { fullName: true }
        },
        employee: {
          select: {
            id: true,
            fullName: true,
            employeeCode: true,
            department: true,
            position: true,
            profileImageUrl: true
          }
        },
        salaryPayments: {
          include: {
            createdBy: {
              select: { fullName: true }
            },
            expenses: {
              select: {
                expenseCode: true,
                category: true,
                sourceType: true
              }
            }
          },
          orderBy: { createdAt: "desc" }
        }
      }
    });
    if (!payroll) {
      throw new Error("Payroll record not found");
    }
    const linked_expenses = [];
    const salary_payments = payroll.salaryPayments.map((sp) => {
      sp.expenses.forEach((exp) => {
        linked_expenses.push({
          expense_code: exp.expenseCode,
          expense_category: exp.category,
          expense_source_type: exp.sourceType
        });
      });
      return {
        salary_payment_id: sp.id,
        payment_code: sp.paymentCode,
        payment_date: sp.paymentDate.toISOString(),
        payment_method: sp.paymentMethod,
        reference: sp.reference,
        amount: sp.amount.toNumber(),
        processed_by_name: sp.createdBy?.fullName || null
      };
    });
    return {
      detail: {
        payroll_id: payroll.id,
        payroll_code: payroll.payrollCode,
        period_year: payroll.periodYear,
        period_month: payroll.periodMonth,
        base_salary: payroll.baseSalary.toNumber(),
        allowances: payroll.allowances.toNumber(),
        absence_days: payroll.absenceDays.toNumber(),
        late_hours: payroll.lateHours.toNumber(),
        absence_deductions: payroll.absenceDeductions.toNumber(),
        late_deductions: payroll.lateDeductions.toNumber(),
        total_deductions: payroll.totalDeductions.toNumber(),
        final_salary: payroll.finalSalary.toNumber(),
        payment_status: payroll.paymentStatus,
        payment_date: payroll.paymentDate ? payroll.paymentDate.toISOString() : null,
        calculation_snapshot: payroll.calculationSnapshot || null,
        created_at: payroll.createdAt.toISOString(),
        generated_by_name: payroll.generatedBy?.fullName || null,
        employee_id: payroll.employee.id,
        employee_name: payroll.employee.fullName,
        employee_code: payroll.employee.employeeCode,
        employee_department: payroll.employee.department,
        employee_position: payroll.employee.position,
        employee_avatar: payroll.employee.profileImageUrl,
        salary_payments,
        linked_expenses
      }
    };
  })
);
var markPayrollAsPaid = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const payroll = await import_prisma.default.payroll.findUnique({
      where: { id: input.payroll_id }
    });
    if (!payroll) {
      throw new Error("Payroll record not found");
    }
    if (payroll.paymentStatus === "PAID") {
      throw new Error("Payroll has already been marked as PAID");
    }
    const paymentDate = new Date(input.payment_date);
    if (isNaN(paymentDate.getTime())) {
      throw new Error("Invalid payment date");
    }
    const paymentCode = `SP-${Date.now()}-${Math.floor(Math.random() * 1e3)}`;
    const expenseCode = `EXP-${Date.now()}-${Math.floor(Math.random() * 1e3)}`;
    await import_prisma.default.$transaction(async (tx) => {
      await tx.payroll.update({
        where: { id: input.payroll_id },
        data: {
          paymentStatus: "PAID",
          paymentDate
        }
      });
      const salaryPayment = await tx.salarypayment.create({
        data: {
          paymentCode,
          payrollId: input.payroll_id,
          employeeId: payroll.employeeId,
          amount: payroll.finalSalary,
          paymentMethod: input.payment_method,
          paymentDate,
          reference: input.reference || null,
          notes: input.notes || null,
          createdById: userId
        }
      });
      await tx.expense.create({
        data: {
          expenseCode,
          category: "PAYROLL",
          description: `Salary Payment for Payroll ${payroll.payrollCode}`,
          amount: payroll.finalSalary,
          sourceType: "SALARY_PAYMENT",
          salaryPaymentId: salaryPayment.id,
          paymentMethod: input.payment_method,
          expenseDate: paymentDate,
          createdById: userId
        }
      });
      await tx.auditlog.create({
        data: {
          actionType: "UPDATE",
          entityType: "payroll",
          entityId: payroll.id,
          userId,
          oldValue: { paymentStatus: "UNPAID" },
          newValue: { paymentStatus: "PAID", paymentDate: paymentDate.toISOString() }
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getPayrollDetail,
  markPayrollAsPaid
});
