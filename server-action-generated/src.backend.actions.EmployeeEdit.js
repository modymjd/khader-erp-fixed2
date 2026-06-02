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

// src/backend/actions/EmployeeEdit.ts
var EmployeeEdit_exports = {};
__export(EmployeeEdit_exports, {
  checkEmployeeCodeUnique: () => checkEmployeeCodeUnique,
  checkNationalIdUnique: () => checkNationalIdUnique,
  getDepartmentOptions: () => getDepartmentOptions,
  getEmployeeEditDetail: () => getEmployeeEditDetail,
  getPositionOptions: () => getPositionOptions,
  getShiftOptions: () => getShiftOptions,
  updateEmployee: () => updateEmployee
});
module.exports = __toCommonJS(EmployeeEdit_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getEmployeeEditDetail = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const emp = await import_prisma.default.employee.findUnique({
      where: { id: input.employeeId },
      include: { user: true }
    });
    if (!emp) {
      throw new Error("Employee record not found.");
    }
    return {
      employee: {
        employee_id: emp.id,
        employee_fullName: emp.fullName,
        employee_nationalId: emp.nationalId,
        employee_phoneNumber: emp.phoneNumber,
        employee_address: emp.address,
        employee_profileImageUrl: emp.profileImageUrl,
        employee_employeeCode: emp.employeeCode,
        employee_department: emp.department,
        employee_position: emp.position,
        employee_hireDate: emp.hireDate.toISOString(),
        employee_baseSalary: emp.baseSalary.toNumber(),
        employee_allowances: emp.allowances.toNumber(),
        employee_emergencyContactName: emp.emergencyContactName,
        employee_emergencyContactPhone: emp.emergencyContactPhone,
        employee_status: emp.status,
        employee_shiftId: emp.shiftId,
        employee_qrCode: emp.qrCode,
        has_linked_user: !!emp.user,
        employee_createdAt: emp.createdAt.toISOString(),
        employee_updatedAt: emp.updatedAt.toISOString()
      }
    };
  })
);
var updateEmployee = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    const oldEmp = await import_prisma.default.employee.findUnique({
      where: { id: input.employee_id }
    });
    if (!oldEmp) {
      throw new Error("Employee record not found.");
    }
    if (oldEmp.status === "TERMINATED" && input.employee_status !== "TERMINATED") {
      throw new Error("An employee with TERMINATED status cannot be reactivated.");
    }
    const existingCode = await import_prisma.default.employee.findFirst({
      where: { employeeCode: input.employee_employeeCode, id: { not: input.employee_id } }
    });
    if (existingCode) {
      throw new Error("The Employee Code provided is already in use.");
    }
    const existingNid = await import_prisma.default.employee.findFirst({
      where: { nationalId: input.employee_nationalId, id: { not: input.employee_id } }
    });
    if (existingNid) {
      throw new Error("The National ID provided is already in use.");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const updatedEmp = await tx.employee.update({
        where: { id: input.employee_id },
        data: {
          fullName: input.employee_fullName,
          nationalId: input.employee_nationalId,
          phoneNumber: input.employee_phoneNumber ?? null,
          address: input.employee_address ?? null,
          profileImageUrl: input.employee_profileImageUrl ?? null,
          employeeCode: input.employee_employeeCode,
          department: input.employee_department,
          position: input.employee_position,
          hireDate: new Date(input.employee_hireDate),
          baseSalary: input.employee_baseSalary,
          allowances: input.employee_allowances,
          emergencyContactName: input.employee_emergencyContactName ?? null,
          emergencyContactPhone: input.employee_emergencyContactPhone ?? null,
          status: input.employee_status,
          shiftId: input.employee_shiftId ?? null
        }
      });
      const auditNewValue = {
        ...updatedEmp,
        _salaryEffectiveDate: input.salary_effectiveDate ?? null,
        _shiftEffectiveDate: input.shift_effectiveDate ?? null
      };
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "employee",
          entityId: updatedEmp.id,
          oldValue: JSON.parse(JSON.stringify(oldEmp)),
          newValue: JSON.parse(JSON.stringify(auditNewValue))
        }
      });
    });
    return { success: true };
  })
);
var getShiftOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const shifts = await import_prisma.default.shift.findMany({
      orderBy: { name: "asc" }
    });
    return {
      shifts: shifts.map((s) => ({
        shift_id: s.id,
        shift_name: s.name,
        shift_startTime: s.startTime,
        shift_endTime: s.endTime,
        shift_workingHours: s.workingHours.toNumber()
      }))
    };
  })
);
var getDepartmentOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const deps = await import_prisma.default.employee.findMany({
      select: { department: true },
      distinct: ["department"],
      where: { department: { not: "" } }
    });
    return { departments: deps.map((d) => d.department).filter(Boolean) };
  })
);
var getPositionOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const pos = await import_prisma.default.employee.findMany({
      select: { position: true },
      distinct: ["position"],
      where: { position: { not: "" } }
    });
    return { positions: pos.map((p) => p.position).filter(Boolean) };
  })
);
var checkEmployeeCodeUnique = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const existing = await import_prisma.default.employee.findFirst({
      where: { employeeCode: input.value, id: { not: input.excludeEmployeeId } }
    });
    return { isUnique: !existing };
  })
);
var checkNationalIdUnique = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const existing = await import_prisma.default.employee.findFirst({
      where: { nationalId: input.value, id: { not: input.excludeEmployeeId } }
    });
    return { isUnique: !existing };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  checkEmployeeCodeUnique,
  checkNationalIdUnique,
  getDepartmentOptions,
  getEmployeeEditDetail,
  getPositionOptions,
  getShiftOptions,
  updateEmployee
});
