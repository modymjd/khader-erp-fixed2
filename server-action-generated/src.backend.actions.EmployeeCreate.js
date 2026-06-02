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

// src/backend/actions/EmployeeCreate.ts
var EmployeeCreate_exports = {};
__export(EmployeeCreate_exports, {
  createEmployee: () => createEmployee,
  getDepartmentOptions: () => getDepartmentOptions,
  getShiftOptions: () => getShiftOptions
});
module.exports = __toCommonJS(EmployeeCreate_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getShiftOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const shifts = await import_prisma.default.shift.findMany({
      orderBy: { name: "asc" }
    });
    return {
      options: shifts.map((s) => ({
        shift_id: s.id,
        shift_name: s.name,
        shift_time: `${s.startTime} - ${s.endTime}`,
        is_default: s.isDefault
      }))
    };
  })
);
var getDepartmentOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const deps = await import_prisma.default.employee.findMany({
      select: { department: true },
      where: { status: "ACTIVE" },
      distinct: ["department"]
    });
    return {
      options: deps.map((d) => d.department).filter(Boolean)
    };
  })
);
var createEmployee = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    if (!input.hireDate || !input.hireDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      throw new Error("Invalid hire date format, expected YYYY-MM-DD");
    }
    const [year, month, day] = input.hireDate.split("-").map(Number);
    const hireDate = new Date(Date.UTC(year, month - 1, day));
    if (isNaN(hireDate.getTime())) {
      throw new Error("Invalid hire date");
    }
    if (input.baseSalary < 0) {
      throw new Error("Base salary cannot be negative");
    }
    return await import_prisma.default.$transaction(async (tx) => {
      const existingEmployee = await tx.employee.findUnique({
        where: { nationalId: input.nationalId }
      });
      if (existingEmployee) {
        throw new Error("An employee with this National ID already exists");
      }
      if (input.enableSystemAccess) {
        if (!input.accountEmail || !input.initialPassword) {
          throw new Error("Account email and initial password are required to enable system access");
        }
        const existingAccount = await tx.accountuser.findUnique({
          where: { email: input.accountEmail }
        });
        if (existingAccount) {
          throw new Error("This email is already registered to an existing account");
        }
      }
      const timestamp = Date.now();
      const employeeCode = `EMP-${timestamp}`;
      const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
      const qrCode = `QR-${timestamp}-${randomStr}`;
      const employee = await tx.employee.create({
        data: {
          employeeCode,
          fullName: input.fullName,
          phoneNumber: input.phoneNumber || null,
          nationalId: input.nationalId,
          position: input.position,
          department: input.department,
          baseSalary: input.baseSalary,
          allowances: input.allowances || 0,
          hireDate,
          status: "ACTIVE",
          qrCode,
          emergencyContactName: input.emergencyContactName || null,
          emergencyContactPhone: input.emergencyContactPhone || null,
          address: input.address || null,
          profileImageUrl: input.profileImageUrl || null,
          shiftId: input.shiftId || null
        }
      });
      if (input.enableSystemAccess && input.accountEmail && input.initialPassword) {
        await tx.accountuser.create({
          data: {
            account: employeeCode,
            // 使用员工编号作为唯一登录名
            password: (0, import_action_utils.hashPassword)(input.initialPassword),
            email: input.accountEmail,
            role: "EMPLOYEE",
            status: "ACTIVE",
            fullName: input.fullName,
            phone: input.phoneNumber || null,
            avatarUrl: input.profileImageUrl || null,
            employeeId: employee.id,
            preferredLanguage: "ar"
            // 中东区域默认首选阿语，按需求后续可在个人设置修改
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "CREATE",
          entityType: "employee",
          entityId: employee.id,
          newValue: {
            employeeCode: employee.employeeCode,
            fullName: employee.fullName,
            hasAccount: input.enableSystemAccess || false
          }
        }
      });
      return { employee_id: employee.id };
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createEmployee,
  getDepartmentOptions,
  getShiftOptions
});
