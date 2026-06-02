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

// src/backend/actions/PayrollGenerate.ts
var PayrollGenerate_exports = {};
__export(PayrollGenerate_exports, {
  generatePayroll: () => generatePayroll,
  getGenerateOptions: () => getGenerateOptions,
  previewPayroll: () => previewPayroll
});
module.exports = __toCommonJS(PayrollGenerate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getGenerateOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const deptRows = await import_prisma.default.employee.findMany({
      where: { status: "ACTIVE" },
      select: { department: true },
      distinct: ["department"]
    });
    const empRows = await import_prisma.default.employee.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, employeeCode: true, fullName: true, department: true },
      orderBy: { employeeCode: "asc" }
    });
    return {
      departments: deptRows.map((r) => ({ department_name: r.department })),
      employees: empRows.map((r) => ({
        employee_id: r.id,
        employee_code: r.employeeCode,
        employee_name: r.fullName,
        department: r.department
      }))
    };
  })
);
var previewPayroll = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const startDate = new Date(Date.UTC(input.period_year, input.period_month - 1, 1));
    const endDate = new Date(Date.UTC(input.period_year, input.period_month, 1));
    const whereClause = {
      status: "ACTIVE",
      payrolls: {
        none: {
          periodYear: input.period_year,
          periodMonth: input.period_month
        }
      }
    };
    if (input.scope_type === "DEPARTMENT" && input.department) {
      whereClause.department = input.department;
    } else if (input.scope_type === "CUSTOM" && input.employee_ids && input.employee_ids.length > 0) {
      whereClause.id = { in: input.employee_ids };
    }
    const defaultShift = await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    const employees = await import_prisma.default.employee.findMany({
      where: whereClause,
      include: {
        shift: true,
        attendanceRecords: {
          where: {
            attendanceDate: {
              gte: startDate,
              lt: endDate
            }
          }
        }
      },
      orderBy: { employeeCode: "asc" }
    });
    const previewList = [];
    let totalBase = 0;
    let totalAllowances = 0;
    let totalDeds = 0;
    let totalPayout = 0;
    for (const emp of employees) {
      const baseSalary = emp.baseSalary.toNumber();
      const allowances = emp.allowances.toNumber();
      const workingHours = emp.shift?.workingHours.toNumber() ?? defaultShift?.workingHours.toNumber() ?? 8;
      const safeWorkingHours = Math.max(workingHours, 1);
      const absenceDays = emp.attendanceRecords.filter((a) => a.status === "ABSENT").length;
      const lateHours = emp.attendanceRecords.reduce((sum, a) => sum + a.lateHours.toNumber(), 0);
      const absenceDeductions = Number((absenceDays * (baseSalary / 30)).toFixed(2));
      const lateDeductions = Number((lateHours * (baseSalary / (30 * safeWorkingHours))).toFixed(2));
      const totalDeductions = Number((absenceDeductions + lateDeductions).toFixed(2));
      const finalSalary = Number((baseSalary + allowances - totalDeductions).toFixed(2));
      previewList.push({
        employee_id: emp.id,
        employee_code: emp.employeeCode,
        employee_name: emp.fullName,
        department: emp.department,
        base_salary: baseSalary,
        allowances,
        absence_days: absenceDays,
        absence_deductions: absenceDeductions,
        late_hours: lateHours,
        late_deductions: lateDeductions,
        total_deductions: totalDeductions,
        final_salary: finalSalary
      });
      totalBase += baseSalary;
      totalAllowances += allowances;
      totalDeds += totalDeductions;
      totalPayout += finalSalary;
    }
    return {
      preview_list: previewList,
      total_base_salary: Number(totalBase.toFixed(2)),
      total_allowances: Number(totalAllowances.toFixed(2)),
      total_deductions: Number(totalDeds.toFixed(2)),
      total_expected_payout: Number(totalPayout.toFixed(2))
    };
  })
);
var generatePayroll = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const startDate = new Date(Date.UTC(input.period_year, input.period_month - 1, 1));
    const endDate = new Date(Date.UTC(input.period_year, input.period_month, 1));
    const whereClause = {
      status: "ACTIVE",
      payrolls: {
        none: {
          periodYear: input.period_year,
          periodMonth: input.period_month
        }
      }
    };
    if (input.scope_type === "DEPARTMENT" && input.department) {
      whereClause.department = input.department;
    } else if (input.scope_type === "CUSTOM" && input.employee_ids && input.employee_ids.length > 0) {
      whereClause.id = { in: input.employee_ids };
    }
    const defaultShift = await import_prisma.default.shift.findFirst({ where: { isDefault: true } });
    const employees = await import_prisma.default.employee.findMany({
      where: whereClause,
      include: {
        shift: true,
        attendanceRecords: {
          where: {
            attendanceDate: {
              gte: startDate,
              lt: endDate
            }
          }
        }
      }
    });
    if (employees.length === 0) {
      return { generated_count: 0 };
    }
    await import_prisma.default.$transaction(async (tx) => {
      for (const emp of employees) {
        const baseSalary = emp.baseSalary.toNumber();
        const allowances = emp.allowances.toNumber();
        const workingHours = emp.shift?.workingHours.toNumber() ?? defaultShift?.workingHours.toNumber() ?? 8;
        const safeWorkingHours = Math.max(workingHours, 1);
        const presentDays = emp.attendanceRecords.filter((a) => a.status === "PRESENT").length;
        const lateDays = emp.attendanceRecords.filter((a) => a.status === "LATE").length;
        const absenceDays = emp.attendanceRecords.filter((a) => a.status === "ABSENT").length;
        const earlyLeaveDays = emp.attendanceRecords.filter((a) => a.status === "EARLY_LEAVE").length;
        const lateHours = emp.attendanceRecords.reduce((sum, a) => sum + a.lateHours.toNumber(), 0);
        const absenceDeductions = Number((absenceDays * (baseSalary / 30)).toFixed(2));
        const lateDeductions = Number((lateHours * (baseSalary / (30 * safeWorkingHours))).toFixed(2));
        const totalDeductions = Number((absenceDeductions + lateDeductions).toFixed(2));
        const finalSalary = Number((baseSalary + allowances - totalDeductions).toFixed(2));
        const calculationSnapshot = {
          workingHours: safeWorkingHours,
          formula: {
            late: "Late Hours \xD7 (Base Salary \xF7 (30 \xD7 Working Hours))",
            absence: "Absence Days \xD7 (Base Salary \xF7 30)",
            final: "Base + Allowances - Absence Deductions - Late Deductions"
          },
          attendanceSummary: {
            presentDays,
            lateDays,
            absenceDays,
            earlyLeaveDays
          }
        };
        const uniquePayrollCode = `PR-${input.period_year}${String(input.period_month).padStart(2, "0")}-${emp.employeeCode}-${Date.now().toString().slice(-4)}`;
        const payroll = await tx.payroll.create({
          data: {
            payrollCode: uniquePayrollCode,
            employeeId: emp.id,
            periodYear: input.period_year,
            periodMonth: input.period_month,
            baseSalary,
            allowances,
            absenceDays,
            lateHours,
            absenceDeductions,
            lateDeductions,
            totalDeductions,
            finalSalary,
            paymentStatus: "UNPAID",
            calculationSnapshot,
            generatedById: userId
          }
        });
        await tx.auditlog.create({
          data: {
            userId,
            actionType: "CREATE",
            entityType: "payroll",
            entityId: payroll.id,
            newValue: {
              periodYear: input.period_year,
              periodMonth: input.period_month,
              employeeCode: emp.employeeCode,
              finalSalary
            }
          }
        });
      }
    });
    return { generated_count: employees.length };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  generatePayroll,
  getGenerateOptions,
  previewPayroll
});
