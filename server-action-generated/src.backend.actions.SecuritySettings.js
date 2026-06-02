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

// src/backend/actions/SecuritySettings.ts
var SecuritySettings_exports = {};
__export(SecuritySettings_exports, {
  addIpRule: () => addIpRule,
  getIpAllowlist: () => getIpAllowlist,
  getSecuritySettings: () => getSecuritySettings,
  removeIpRule: () => removeIpRule,
  updateSecuritySettings: () => updateSecuritySettings
});
module.exports = __toCommonJS(SecuritySettings_exports);
var import_prisma = __toESM(require_prisma());
var import_action_utils = __toESM(require_action_utils());
var SETTING_KEY_PASSWORD = "SECURITY_PASSWORD_POLICY";
var SETTING_KEY_2FA = "SECURITY_2FA_ENFORCEMENT";
var SETTING_KEY_LOCKOUT = "SECURITY_LOCKOUT_POLICY";
var SETTING_KEY_SESSION = "SECURITY_SESSION_POLICY";
var SETTING_KEY_IP_ALLOWLIST = "SECURITY_IP_ALLOWLIST";
var getSecuritySettings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const settings = await import_prisma.default.systemsetting.findMany({
      where: {
        settingKey: {
          in: [SETTING_KEY_PASSWORD, SETTING_KEY_2FA, SETTING_KEY_LOCKOUT, SETTING_KEY_SESSION]
        }
      }
    });
    const settingsMap = settings.reduce((acc, curr) => {
      acc[curr.settingKey] = curr.settingValue;
      return acc;
    }, {});
    const pwd = settingsMap[SETTING_KEY_PASSWORD];
    const password_policy = {
      policy_min_length: pwd?.policy_min_length ?? 8,
      policy_require_uppercase: pwd?.policy_require_uppercase ?? true,
      policy_require_lowercase: pwd?.policy_require_lowercase ?? true,
      policy_require_numbers: pwd?.policy_require_numbers ?? true,
      policy_require_symbols: pwd?.policy_require_symbols ?? true,
      policy_expiration_days: pwd?.policy_expiration_days ?? 90,
      policy_history_retention: pwd?.policy_history_retention ?? 3
    };
    const loc = settingsMap[SETTING_KEY_LOCKOUT];
    const lockout_policy = {
      policy_attempt_threshold: loc?.policy_attempt_threshold ?? 5,
      policy_lockout_duration_minutes: loc?.policy_lockout_duration_minutes ?? 30,
      policy_require_manual_unlock: loc?.policy_require_manual_unlock ?? false
    };
    const sess = settingsMap[SETTING_KEY_SESSION];
    const session_policy = {
      policy_idle_timeout_minutes: sess?.policy_idle_timeout_minutes ?? 60,
      policy_absolute_lifespan_hours: sess?.policy_absolute_lifespan_hours ?? 24,
      policy_concurrency_control: sess?.policy_concurrency_control ?? "BLOCK_NEW"
    };
    const tfa = settingsMap[SETTING_KEY_2FA] || {};
    const activeCounts = await import_prisma.default.accountuser.groupBy({
      by: ["role"],
      where: { status: "ACTIVE" },
      _count: { _all: true }
    });
    const countMap = activeCounts.reduce((acc, curr) => {
      acc[curr.role] = curr._count._all;
      return acc;
    }, {});
    const allRoles = [
      import_action_utils.UserRole.ADMIN,
      import_action_utils.UserRole.SALES_MANAGER,
      import_action_utils.UserRole.INVENTORY_MANAGER,
      import_action_utils.UserRole.HR_MANAGER
    ];
    const two_factor_matrix = allRoles.map((role) => ({
      metric_role: role,
      metric_active_count: countMap[role] ?? 0,
      metric_is_enforced: tfa?.[role] ?? false
    }));
    return {
      password_policy,
      two_factor_matrix,
      lockout_policy,
      session_policy
    };
  })
);
var updateSecuritySettings = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const user = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const upsertSetting = async (key, value) => {
        await tx.systemsetting.upsert({
          where: { settingKey: key },
          update: { settingValue: value },
          create: {
            settingKey: key,
            settingValue: { type: "object", value },
            description: `Security Configuration: ${key}`
          }
        });
      };
      await upsertSetting(SETTING_KEY_PASSWORD, input.password_policy);
      await upsertSetting(SETTING_KEY_2FA, input.two_factor_enforcement);
      await upsertSetting(SETTING_KEY_LOCKOUT, input.lockout_policy);
      await upsertSetting(SETTING_KEY_SESSION, input.session_policy);
      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: "SECURITY_EVENT",
          entityType: "systemsetting",
          entityId: "global_security_policies",
          newValue: input,
          ipAddress: null
          // Ideally captured from request context if available
        }
      });
    });
    return { success: true };
  })
);
var getIpAllowlist = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async () => {
    const setting = await import_prisma.default.systemsetting.findUnique({
      where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
    });
    const rulesData = setting?.settingValue?.rules;
    const rules = Array.isArray(rulesData) ? rulesData.map((r) => ({
      rule_id: r?.rule_id ?? "",
      rule_ip_range: r?.rule_ip_range ?? "",
      rule_description: r?.rule_description ?? ""
    })) : [];
    return { rules };
  })
);
var addIpRule = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const user = (0, import_action_utils.getAuthContext)();
    if (!input.rule_ip_range || input.rule_ip_range.trim() === "") {
      throw new Error("IP range cannot be empty.");
    }
    const newRuleId = `iprule-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    await import_prisma.default.$transaction(async (tx) => {
      const setting = await tx.systemsetting.findUnique({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
      });
      const existingRules = Array.isArray(setting?.settingValue?.rules) ? (setting?.settingValue).rules : [];
      const newRule = {
        rule_id: newRuleId,
        rule_ip_range: input.rule_ip_range.trim(),
        rule_description: input.rule_description.trim()
      };
      const updatedRules = [...existingRules, newRule];
      await tx.systemsetting.upsert({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST },
        update: { settingValue: { rules: updatedRules } },
        create: {
          settingKey: SETTING_KEY_IP_ALLOWLIST,
          settingValue: { type: "array", rules: updatedRules },
          description: "Network IP Restrictions Allowlist"
        }
      });
      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: "SECURITY_EVENT",
          entityType: "systemsetting",
          entityId: "SECURITY_IP_ALLOWLIST",
          newValue: newRule
        }
      });
    });
    return { rule_id: newRuleId };
  })
);
var removeIpRule = (0, import_action_utils.requireRole)([import_action_utils.UserRole.ADMIN])(
  (0, import_action_utils.withResult)(async (input) => {
    const user = (0, import_action_utils.getAuthContext)();
    await import_prisma.default.$transaction(async (tx) => {
      const setting = await tx.systemsetting.findUnique({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST }
      });
      if (!setting) {
        throw new Error("IP allowlist setting not found.");
      }
      const existingRules = Array.isArray(setting.settingValue?.rules) ? setting.settingValue.rules : [];
      const initialLength = existingRules.length;
      const updatedRules = existingRules.filter((r) => r?.rule_id !== input.rule_id);
      if (updatedRules.length === initialLength) {
        throw new Error("IP rule not found.");
      }
      await tx.systemsetting.update({
        where: { settingKey: SETTING_KEY_IP_ALLOWLIST },
        data: { settingValue: { rules: updatedRules } }
      });
      await tx.auditlog.create({
        data: {
          userId: user.userId,
          actionType: "SECURITY_EVENT",
          entityType: "systemsetting",
          entityId: "SECURITY_IP_ALLOWLIST",
          oldValue: { removed_rule_id: input.rule_id }
        }
      });
    });
    return { success: true };
  })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  addIpRule,
  getIpAllowlist,
  getSecuritySettings,
  removeIpRule,
  updateSecuritySettings
});
