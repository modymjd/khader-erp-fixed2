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

// src/backend/actions/PayrollReports.ts
var PayrollReports_exports = {};
__export(PayrollReports_exports, {
  getPayrollDashboardData: () => getPayrollDashboardData,
  getPendingPayrollList: () => getPendingPayrollList
});
module.exports = __toCommonJS(PayrollReports_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getPayrollDashboardData = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const payrolls = await import_prisma.default.payroll.findMany({
      where: {
        periodYear: input.period_year,
        periodMonth: input.period_month
      },
      select: {
        finalSalary: true,
        paymentStatus: true,
        totalDeductions: true,
        absenceDeductions: true,
        lateDeductions: true,
        baseSalary: true,
        allowances: true,
        employee: {
          select: {
            department: true
          }
        }
      }
    });
    let totalNetPayroll = 0;
    let totalPaidAmount = 0;
    let pendingPaymentsAmount = 0;
    let totalAbsenceDeductions = 0;
    let totalLateDeductions = 0;
    let totalOverallDeductions = 0;
    const deptMap = /* @__PURE__ */ new Map();
    for (const record of payrolls) {
      const finalSalary = record.finalSalary.toNumber();
      const totalDed = record.totalDeductions.toNumber();
      const baseSal = record.baseSalary.toNumber();
      const allow = record.allowances.toNumber();
      const absDed = record.absenceDeductions.toNumber();
      const lateDed = record.lateDeductions.toNumber();
      const deptName = record.employee.department || "Unknown";
      totalNetPayroll += finalSalary;
      if (record.paymentStatus === "PAID") {
        totalPaidAmount += finalSalary;
      } else if (record.paymentStatus === "UNPAID") {
        pendingPaymentsAmount += finalSalary;
      }
      totalAbsenceDeductions += absDed;
      totalLateDeductions += lateDed;
      totalOverallDeductions += totalDed;
      if (!deptMap.has(deptName)) {
        deptMap.set(deptName, {
          department_name: deptName,
          total_base_salary: 0,
          total_allowances: 0,
          total_deductions: 0,
          final_net_salary: 0
        });
      }
      const deptStat = deptMap.get(deptName);
      deptStat.total_base_salary += baseSal;
      deptStat.total_allowances += allow;
      deptStat.total_deductions += totalDed;
      deptStat.final_net_salary += finalSalary;
    }
    let absencePercentage = 0;
    let latePercentage = 0;
    if (totalOverallDeductions > 0) {
      absencePercentage = totalAbsenceDeductions / totalOverallDeductions * 100;
      latePercentage = totalLateDeductions / totalOverallDeductions * 100;
    }
    return {
      kpis: {
        total_net_payroll: Number(totalNetPayroll.toFixed(2)),
        total_paid_amount: Number(totalPaidAmount.toFixed(2)),
        pending_payments_amount: Number(pendingPaymentsAmount.toFixed(2)),
        total_deductions: Number(totalOverallDeductions.toFixed(2))
      },
      deduction_analytics: {
        absence_deductions: Number(totalAbsenceDeductions.toFixed(2)),
        absence_percentage: Number(absencePercentage.toFixed(2)),
        late_deductions: Number(totalLateDeductions.toFixed(2)),
        late_percentage: Number(latePercentage.toFixed(2))
      },
      department_summary: Array.from(deptMap.values()).map((dept) => ({
        ...dept,
        total_base_salary: Number(dept.total_base_salary.toFixed(2)),
        total_allowances: Number(dept.total_allowances.toFixed(2)),
        total_deductions: Number(dept.total_deductions.toFixed(2)),
        final_net_salary: Number(dept.final_net_salary.toFixed(2))
      })).sort((a, b) => b.final_net_salary - a.final_net_salary)
      // Sort by highest expenditure
    };
  })
);
var getPendingPayrollList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const page = input.page && input.page > 0 ? input.page : 1;
    const pageSize = input.page_size && input.page_size > 0 ? input.page_size : 20;
    const skip = (page - 1) * pageSize;
    const whereCondition = {
      periodYear: input.period_year,
      periodMonth: input.period_month,
      paymentStatus: "UNPAID"
    };
    const [total, records] = await Promise.all([
      import_prisma.default.payroll.count({ where: whereCondition }),
      import_prisma.default.payroll.findMany({
        where: whereCondition,
        skip,
        take: pageSize,
        orderBy: {
          employee: {
            employeeCode: "asc"
          }
        },
        select: {
          id: true,
          baseSalary: true,
          finalSalary: true,
          paymentStatus: true,
          employee: {
            select: {
              employeeCode: true,
              fullName: true,
              department: true
            }
          }
        }
      })
    ]);
    const list = records.map((record) => ({
      payroll_id: record.id,
      employee_code: record.employee.employeeCode,
      employee_name: record.employee.fullName,
      department: record.employee.department,
      base_salary: record.baseSalary.toNumber(),
      final_salary: record.finalSalary.toNumber(),
      payment_status: record.paymentStatus
    }));
    return {
      list,
      total
    };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getPayrollDashboardData,
  getPendingPayrollList
});
