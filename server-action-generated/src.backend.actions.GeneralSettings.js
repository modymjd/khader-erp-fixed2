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

// src/backend/actions/GeneralSettings.ts
var GeneralSettings_exports = {};
__export(GeneralSettings_exports, {
  getGeneralSettings: () => getGeneralSettings,
  saveGeneralSettings: () => saveGeneralSettings
});
module.exports = __toCommonJS(GeneralSettings_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
function calculateWorkingHours(start, end) {
  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);
  let diffH = endH - startH;
  let diffM = endM - startM;
  if (diffM < 0) {
    diffH -= 1;
    diffM += 60;
  }
  let hours = diffH + diffM / 60;
  if (hours < 0) hours += 24;
  return Number(hours.toFixed(2));
}
var getGeneralSettings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const settingsRecords = await import_prisma.default.systemsetting.findMany();
    const getSettingValue = (key, defaultValue) => {
      const record = settingsRecords.find((s) => s.settingKey === key);
      if (!record) return defaultValue;
      const jsonVal = record.settingValue;
      return jsonVal?.value !== void 0 ? jsonVal.value : defaultValue;
    };
    const defaultShift = await import_prisma.default.shift.findFirst({
      where: { isDefault: true }
    });
    const data = {
      factory_logo: getSettingValue("FACTORY_LOGO", ""),
      factory_name: getSettingValue("FACTORY_NAME", ""),
      factory_phone: getSettingValue("FACTORY_PHONE", ""),
      factory_email: getSettingValue("FACTORY_EMAIL", ""),
      factory_address: getSettingValue("FACTORY_ADDRESS", ""),
      default_language: getSettingValue("DEFAULT_LANGUAGE", "en"),
      base_currency: getSettingValue("BASE_CURRENCY", "USD"),
      number_format: getSettingValue("NUMBER_FORMAT", "1,000.00"),
      date_time_format: getSettingValue("DATE_TIME_FORMAT", "YYYY-MM-DD HH:mm"),
      default_low_stock_raw_material: Number(getSettingValue("DEFAULT_LOW_STOCK_RAW_MATERIAL", 100)),
      default_low_stock_final_product: Number(getSettingValue("DEFAULT_LOW_STOCK_FINAL_PRODUCT", 50)),
      shift_id: defaultShift?.id || "",
      shift_name: defaultShift?.name || "Standard Day Shift",
      shift_code: defaultShift?.code || "DS-01",
      shift_start_time: defaultShift?.startTime || "08:00",
      shift_end_time: defaultShift?.endTime || "17:00",
      shift_working_hours: defaultShift ? defaultShift.workingHours.toNumber() : 9,
      shift_late_grace_period: defaultShift?.lateGraceMinutes || 15,
      shift_early_leave_allowance: defaultShift?.earlyLeaveMinutes || 15
    };
    return { settings: data };
  })
);
var saveGeneralSettings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const { userId } = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const existingCodeShift = await tx.shift.findFirst({
        where: { code: input.shift_code, isDefault: false }
      });
      if (existingCodeShift) {
        throw new Error("Shift code is already used by another shift.");
      }
      const settingsMap = {
        FACTORY_LOGO: input.factory_logo || "",
        FACTORY_NAME: input.factory_name,
        FACTORY_PHONE: input.factory_phone || "",
        FACTORY_EMAIL: input.factory_email || "",
        FACTORY_ADDRESS: input.factory_address || "",
        DEFAULT_LANGUAGE: input.default_language,
        BASE_CURRENCY: input.base_currency,
        NUMBER_FORMAT: input.number_format,
        DATE_TIME_FORMAT: input.date_time_format,
        DEFAULT_LOW_STOCK_RAW_MATERIAL: input.default_low_stock_raw_material,
        DEFAULT_LOW_STOCK_FINAL_PRODUCT: input.default_low_stock_final_product
      };
      for (const [key, value] of Object.entries(settingsMap)) {
        const jsonValue = { type: typeof value, value };
        const existingSetting = await tx.systemsetting.findUnique({
          where: { settingKey: key }
        });
        if (existingSetting) {
          await tx.systemsetting.update({
            where: { id: existingSetting.id },
            data: { settingValue: jsonValue }
          });
        } else {
          await tx.systemsetting.create({
            data: {
              settingKey: key,
              settingValue: jsonValue
            }
          });
        }
      }
      const defaultShift = await tx.shift.findFirst({
        where: { isDefault: true }
      });
      const calculatedWorkingHours = calculateWorkingHours(input.shift_start_time, input.shift_end_time);
      if (defaultShift) {
        await tx.shift.update({
          where: { id: defaultShift.id },
          data: {
            name: input.shift_name,
            code: input.shift_code,
            startTime: input.shift_start_time,
            endTime: input.shift_end_time,
            workingHours: calculatedWorkingHours,
            lateGraceMinutes: input.shift_late_grace_period,
            earlyLeaveMinutes: input.shift_early_leave_allowance
          }
        });
      } else {
        await tx.shift.create({
          data: {
            name: input.shift_name,
            code: input.shift_code,
            startTime: input.shift_start_time,
            endTime: input.shift_end_time,
            workingHours: calculatedWorkingHours,
            lateGraceMinutes: input.shift_late_grace_period,
            earlyLeaveMinutes: input.shift_early_leave_allowance,
            isDefault: true
          }
        });
      }
      await tx.auditlog.create({
        data: {
          userId,
          actionType: "UPDATE",
          entityType: "SystemSettings",
          entityId: "GLOBAL"
        }
      });
    });
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getGeneralSettings,
  saveGeneralSettings
});
