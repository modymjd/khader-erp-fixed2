/**
 * =========================================================================
 * 前端路由参数工具文件 (route-params.ts)
 * 
 * 核心目标：
 * 1. 统一所有页面的 URL 参数解析和跳转方法
 * 2. 标注参数的数据库来源，防止跨页面传错 ID
 * 3. 提供中心化的路由跳转关系索引
 * 
 * 使用说明：
 * - 解析参数：在页面组件中使用 `const params = PageName.getParams(searchParams)`
 * - 页面跳转：使用 `PageName.navigateToXXX(router, { param: 'value' })`
 * =========================================================================
 */

import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) sp.set(k, v);
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// F01 Login Page — 入参: status
// ================================================================
export const FrontendLogin = {
  id: 'F01',
  path: '/frontendlogin',
  paramsMeta: {
    status: {
      source_table: 'N/A',
      source_column: 'N/A',
      description: 'Indicates the reason for redirection to login (e.g., SESSION_EXPIRED, ACCOUNT_LOCKED, or LOGOUT_SUCCESS)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(FrontendLogin.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(FrontendLogin.path, params)),
};

// ================================================================
// F02 Register Page — 入参: employeeCode
// ================================================================
export const FrontendRegister = {
  id: 'F02',
  path: '/frontendregister',
  paramsMeta: {
    employeeCode: {
      source_table: 'employee',
      source_column: 'employeeCode',
      description: 'The unique code of the employee used for identity matching against existing master data',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { employeeCode: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        employeeCode: sp.get('employeeCode') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(FrontendRegister.path),
  navigateToWithEmployeeCode: (router: AppRouterInstance, params: { employeeCode: string }) =>
    router.push(buildUrl(FrontendRegister.path, params)),
};

// ================================================================
// F03 Password Reset Request Page — 入参: account, email, employeeCode
// ================================================================
export const FrontendPasswordResetRequest = {
  id: 'F03',
  path: '/frontendpasswordresetrequest',
  paramsMeta: {
    account: {
      source_table: 'accountuser',
      source_column: 'account',
      description: 'accountuser.account',
    },
    email: {
      source_table: 'accountuser',
      source_column: 'email',
      description: 'accountuser.email',
    },
    employeeCode: {
      source_table: 'employee',
      source_column: 'employeeCode',
      description: 'employee.employeeCode',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { account: string; email: string; employeeCode: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        account: sp.get('account') || '',
        email: sp.get('email') || '',
        employeeCode: sp.get('employeeCode') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(FrontendPasswordResetRequest.path),
  navigateToWithAccountEmail: (router: AppRouterInstance, params: { account: string; email: string }) =>
    router.push(buildUrl(FrontendPasswordResetRequest.path, params)),
};

// ================================================================
// F04 Employee Personal Dashboard — 无入参
// ================================================================
export const EmployeePersonalDashboard = {
  id: 'F04',
  path: '/',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateToDefault: (router: AppRouterInstance) => router.push(EmployeePersonalDashboard.path),
};

// ================================================================
// F05 My Attendance Page — 入参: month, startDate, endDate
// ================================================================
export const MyAttendance = {
  id: 'F05',
  path: '/myattendance',
  paramsMeta: {
    month: {
      source_table: 'attendance',
      source_column: 'attendanceDate',
      description: 'Filter attendance by month (format: YYYY-MM)',
    },
    startDate: {
      source_table: 'attendance',
      source_column: 'attendanceDate',
      description: 'Filter attendance starting from this date (format: YYYY-MM-DD)',
    },
    endDate: {
      source_table: 'attendance',
      source_column: 'attendanceDate',
      description: 'Filter attendance ending at this date (format: YYYY-MM-DD)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { month: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        month: sp.get('month') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(MyAttendance.path),
  navigateToWithMonth: (router: AppRouterInstance, params: { month: string }) =>
    router.push(buildUrl(MyAttendance.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(MyAttendance.path, params)),
};

// ================================================================
// F06 My Salary Page — 入参: periodYear, periodMonth
// ================================================================
export const MySalary = {
  id: 'F06',
  path: '/mysalary',
  paramsMeta: {
    periodYear: {
      source_table: 'payroll',
      source_column: 'periodYear',
      description: 'payroll.periodYear',
    },
    periodMonth: {
      source_table: 'payroll',
      source_column: 'periodMonth',
      description: 'payroll.periodMonth',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { periodYear: string; periodMonth: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        periodYear: sp.get('periodYear') || '',
        periodMonth: sp.get('periodMonth') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToDefault: (router: AppRouterInstance) =>
    router.push(MySalary.path),
  navigateToWithPeriod: (router: AppRouterInstance, params: { periodYear: string; periodMonth: string }) =>
    router.push(buildUrl(MySalary.path, params)),
};

// ================================================================
// F07 My Account & Security Page — 无入参
// ================================================================
export const MyAccountSecurity = {
  id: 'F07',
  path: '/myaccountsecurity',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateToDefault: (router: AppRouterInstance) => router.push(MyAccountSecurity.path),
};

// ================================================================
// end
// ================================================================

export const FrontendRoutes = {
  FrontendLogin,
  FrontendRegister,
  FrontendPasswordResetRequest,
  EmployeePersonalDashboard,
  MyAttendance,
  MySalary,
  MyAccountSecurity,
};

export const NAVIGATION_MAP: Record<string, string[]> = {
  'F01': ['F03', 'F02', 'F04'],
  'F02': ['F01'],
  'F03': ['F01'],
  'F04': ['F05', 'F06', 'F07'],
  'F05': ['F04'],
  'F06': ['F04'],
  'F07': ['F04'],
};

export const PAGE_ID_MAP: Record<string, string> = {
  'F01': 'FrontendLogin',
  'F02': 'FrontendRegister',
  'F03': 'FrontendPasswordResetRequest',
  'F04': 'EmployeePersonalDashboard',
  'F05': 'MyAttendance',
  'F06': 'MySalary',
  'F07': 'MyAccountSecurity',
};

/**
 * 传入页面 ID 或名称，从 route-params.ts 源文件中提取：
 *   1. 当前页面的 export const 代码块
 *   2. 当前页面所有跳转目标的 export const 代码块
 *
 * 返回的字符串可直接作为下游 AI prompt 的入参。
 * 支持 ID（F10）或名称（PaperCompose / papercompose），大小写不敏感。
 *
 * @example
 *   const text = getRouteContextText('F10', fileContent)
 *   const text = getRouteContextText('papercompose', fileContent)
 *   // 返回：PaperCompose + PaperList
 */
export function getRouteContextText(
  pageIdOrName: string,
  fileContent: string
): string {
  // 支持 ID（F10）或名称（PaperCompose），大小写不敏感
  let pageId = pageIdOrName;
  let currentName = PAGE_ID_MAP[pageId];

  if (!currentName) {
    // 按名称查找（大小写不敏感）
    const lowerInput = pageIdOrName.toLowerCase();
    const entry = Object.entries(PAGE_ID_MAP).find(
      ([, name]) => name.toLowerCase() === lowerInput
    );
    if (entry) {
      pageId = entry[0];
      currentName = entry[1];
    }
  }

  if (!currentName) return `// 错误：未找到页面 ${pageIdOrName}`;

  const targetIds = NAVIGATION_MAP[pageId] || [];
  const targetNames = targetIds.map((id) => PAGE_ID_MAP[id]).filter(Boolean);

  // 按 "// ====" 分隔符切分文件为代码块
  const lines = fileContent.split('\n');
  const blocks: Record<string, string> = {};
  let currentBlock: string[] = [];
  let currentBlockName = '';

  for (const line of lines) {
    if (line.startsWith('// ====')) {
      if (currentBlockName && currentBlock.length > 0) {
        blocks[currentBlockName] = currentBlock.join('\n').trim();
      }
      currentBlock = [line];
      currentBlockName = '';
      continue;
    }
    const exportMatch = line.match(/^export const (\w+)\s*=/);
    if (exportMatch && !currentBlockName) {
      currentBlockName = exportMatch[1];
    }
    currentBlock.push(line);
  }
  if (currentBlockName && currentBlock.length > 0) {
    blocks[currentBlockName] = currentBlock.join('\n').trim();
  }

  function getBlock(name: string): string {
    return blocks[name] || `// 未找到 ${name} 的定义`;
  }

  const parts: string[] = [];
  parts.push('// ★★★ 当前页面 ★★★');
  parts.push(getBlock(currentName));
  if (targetNames.length > 0) {
    parts.push('// ★★★ 跳转目标页面（当前页面会 navigateTo 以下页面）★★★');
    for (const name of targetNames) {
      parts.push(getBlock(name));
    }
  }
  return parts.join('\n\n');
}
