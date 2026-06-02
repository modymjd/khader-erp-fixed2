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

// src/backend/actions/EmployeeList.ts
var EmployeeList_exports = {};
__export(EmployeeList_exports, {
  getEmployeeFilterOptions: () => getEmployeeFilterOptions,
  getEmployeeList: () => getEmployeeList,
  regenerateEmployeeQr: () => regenerateEmployeeQr,
  updateEmployeeStatus: () => updateEmployeeStatus
});
module.exports = __toCommonJS(EmployeeList_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var getEmployeeList = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const {
      keyword,
      department,
      position,
      shiftId,
      status,
      missingQrCode,
      unlinkedAccount,
      page = 1,
      pageSize = 20
    } = input;
    const skip = (Math.max(1, page) - 1) * Math.max(1, pageSize);
    const take = Math.max(1, pageSize);
    const where = {
      ...keyword ? {
        OR: [
          { employeeCode: { contains: keyword } },
          { fullName: { contains: keyword } },
          { nationalId: { contains: keyword } }
        ]
      } : {},
      ...department ? { department } : {},
      ...position ? { position } : {},
      ...shiftId ? { shiftId } : {},
      ...status && status.length > 0 ? { status: { in: status } } : {}
    };
    if (missingQrCode) {
      where.qrCode = { equals: "" };
    }
    if (unlinkedAccount) {
      where.user = { is: null };
    }
    const [total, rawEmployees] = await Promise.all([
      import_prisma.default.employee.count({ where }),
      import_prisma.default.employee.findMany({
        where,
        include: {
          shift: true,
          user: true
        },
        orderBy: {
          createdAt: "desc"
        },
        skip,
        take
      })
    ]);
    const list = rawEmployees.map((emp) => {
      const baseSalaryNum = emp.baseSalary ? emp.baseSalary.toNumber() : 0;
      let shiftInfo = null;
      if (emp.shift) {
        shiftInfo = {
          shiftId: emp.shift.id,
          shiftCode: emp.shift.code,
          shiftName: emp.shift.name,
          startTime: emp.shift.startTime,
          endTime: emp.shift.endTime
        };
      }
      return {
        employeeId: emp.id,
        employeeCode: emp.employeeCode,
        fullName: emp.fullName,
        profileImageUrl: emp.profileImageUrl,
        department: emp.department,
        position: emp.position,
        baseSalary: baseSalaryNum,
        status: emp.status,
        shift: shiftInfo,
        hasLinkedAccount: !!emp.user,
        accountStatus: emp.user ? emp.user.status : null,
        hasQrCode: !!emp.qrCode && emp.qrCode.trim() !== ""
      };
    });
    return { list, total };
  })
);
var getEmployeeFilterOptions = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async () => {
    const [departmentsData, positionsData, shiftsData] = await Promise.all([
      import_prisma.default.employee.findMany({
        select: { department: true },
        distinct: ["department"],
        orderBy: { department: "asc" }
      }),
      import_prisma.default.employee.findMany({
        select: { position: true },
        distinct: ["position"],
        orderBy: { position: "asc" }
      }),
      import_prisma.default.shift.findMany({
        select: { id: true, name: true, code: true },
        orderBy: { name: "asc" }
      })
    ]);
    return {
      departments: departmentsData.map((d) => d.department).filter(Boolean),
      positions: positionsData.map((p) => p.position).filter(Boolean),
      shifts: shiftsData
    };
  })
);
var updateEmployeeStatus = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { employeeId, status } = input;
    const auth = (0, import_action_utils.getAuthContext)();
    const currentEmployee = await import_prisma.default.employee.findUnique({
      where: { id: employeeId }
    });
    if (!currentEmployee) {
      throw new Error("Employee not found");
    }
    if (currentEmployee.status === "TERMINATED" && status !== "TERMINATED") {
      throw new Error("Terminated employees cannot be reactivated or changed to other statuses");
    }
    await import_prisma.default.$transaction(async (tx) => {
      const updated = await tx.employee.update({
        where: { id: employeeId },
        data: { status }
      });
      await tx.auditlog.create({
        data: {
          userId: auth.userId,
          actionType: "UPDATE",
          entityType: "employee",
          entityId: employeeId,
          oldValue: { status: currentEmployee.status },
          newValue: { status: updated.status }
        }
      });
    });
  })
);
var regenerateEmployeeQr = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN, import_action_utils.UserRole.HR_MANAGER])(
  (0, import_action_utils.withResult)(async (input) => {
    const { employeeId } = input;
    const auth = (0, import_action_utils.getAuthContext)();
    const currentEmployee = await import_prisma.default.employee.findUnique({
      where: { id: employeeId }
    });
    if (!currentEmployee) {
      throw new Error("Employee not found");
    }
    const newQrCode = `QR-${currentEmployee.employeeCode}-${Date.now()}-${Math.floor(Math.random() * 1e4)}`;
    await import_prisma.default.$transaction(async (tx) => {
      await tx.employee.update({
        where: { id: employeeId },
        data: { qrCode: newQrCode }
      });
      await tx.auditlog.create({
        data: {
          userId: auth.userId,
          actionType: "UPDATE",
          entityType: "employee",
          entityId: employeeId,
          oldValue: { qrCode: currentEmployee.qrCode },
          newValue: { qrCode: newQrCode }
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getEmployeeFilterOptions,
  getEmployeeList,
  regenerateEmployeeQr,
  updateEmployeeStatus
});
