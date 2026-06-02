/**
 * =========================================================================
 * 前端路由参数工具生成专家 (Backend Platform)
 * =========================================================================
 * 核心目标：统一所有页面的 URL 参数解析和跳转方法，标注参数的数据库来源，防止跨页面传错 ID。
 * 平台：backend
 * 包含页面数：64
 */

export interface AppRouterInstance {
  push(href: string): void;
  replace(href: string): void;
  prefetch(href: string): void;
  back(): void;
}

export interface ParamMeta {
  source_table: string;
  source_column: string;
  description: string;
}

function buildUrl(path: string, params: Record<string, string>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      sp.set(k, v);
    }
  });
  const query = sp.toString();
  return query ? `${path}?${query}` : path;
}

// ================================================================
// B01 Backend Login Page — 入参: role, redirectUrl
// ================================================================
export const BackendLogin = {
  id: 'B01',
  path: '/backendlogin',
  paramsMeta: {
    role: {
      source_table: 'accountuser',
      source_column: 'role',
      description: '预先选择的管理角色，对应 user_role 枚举',
    },
    redirectUrl: {
      source_table: '',
      source_column: '',
      description: '认证成功后的内部重定向路径',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { role: string; redirectUrl: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        role: sp.get('role') || '',
        redirectUrl: sp.get('redirectUrl') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(BackendLogin.path),
  navigateToWithRole: (router: AppRouterInstance, params: { role: string }) =>
    router.push(buildUrl(BackendLogin.path, params)),
  navigateToWithRedirectUrl: (router: AppRouterInstance, params: { redirectUrl: string }) =>
    router.push(buildUrl(BackendLogin.path, params)),
};

// ================================================================
// B02 Backend Register Page — 入参: requestedRole, staffIdentifier
// ================================================================
export const BackendRegister = {
  id: 'B02',
  path: '/backendregister',
  paramsMeta: {
    requestedRole: {
      source_table: 'accessrequest',
      source_column: 'requestedRole',
      description: '预先选择的申请角色',
    },
    staffIdentifier: {
      source_table: 'accessrequest',
      source_column: 'staffIdentifier',
      description: '内部员工标识符，用于验证',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { requestedRole: string; staffIdentifier: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        requestedRole: sp.get('requestedRole') || '',
        staffIdentifier: sp.get('staffIdentifier') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(BackendRegister.path),
  navigateToWithRequestedRole: (router: AppRouterInstance, params: { requestedRole: string }) =>
    router.push(buildUrl(BackendRegister.path, params)),
  navigateToWithRequestedRoleAndStaffIdentifier: (router: AppRouterInstance, params: { requestedRole: string; staffIdentifier: string }) =>
    router.push(buildUrl(BackendRegister.path, params)),
};

// ================================================================
// B03 Backend Password Reset Request Page — 入参: status
// ================================================================
export const BackendPasswordResetRequest = {
  id: 'B03',
  path: '/backendpasswordresetrequest',
  paramsMeta: {
    status: {
      source_table: 'accessrequest',
      source_column: 'status',
      description: '重置请求的提交状态反馈',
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
  navigateTo: (router: AppRouterInstance) => router.push(BackendPasswordResetRequest.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(BackendPasswordResetRequest.path, params)),
};

// ================================================================
// B04 Main Dashboard — 入参: startDate, endDate
// ================================================================
export const MainDashboard = {
  id: 'B04',
  path: '/maindashboard',
  paramsMeta: {
    startDate: {
      source_table: '',
      source_column: '',
      description: '过滤图表数据的开始日期 (YYYY-MM-DD)',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '过滤图表数据的结束日期 (YYYY-MM-DD)',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(MainDashboard.path),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(MainDashboard.path, params)),
};

// ================================================================
// B05 Customer List Page — 入参: category, paymentStatus, debtLevel
// ================================================================
export const CustomerList = {
  id: 'B05',
  path: '/customerlist',
  paramsMeta: {
    category: {
      source_table: 'customer',
      source_column: 'category',
      description: '按客户分类过滤',
    },
    paymentStatus: {
      source_table: 'customer',
      source_column: 'paymentStatus',
      description: '按客户付款状态过滤',
    },
    debtLevel: {
      source_table: 'customer',
      source_column: 'remainingBalance',
      description: '按欠款等级过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; paymentStatus: string; debtLevel: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
        paymentStatus: sp.get('paymentStatus') || '',
        debtLevel: sp.get('debtLevel') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerList.path),
  navigateToWithFilters: (router: AppRouterInstance, params: { category: string; paymentStatus: string; debtLevel: string }) =>
    router.push(buildUrl(CustomerList.path, params)),
};

// ================================================================
// B06 Customer Create Page — 无入参
// ================================================================
export const CustomerCreate = {
  id: 'B06',
  path: '/customercreate',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerCreate.path)
};

// ================================================================
// B07 Customer Detail Page — 入参: customerId
// ================================================================
export const CustomerDetail = {
  id: 'B07',
  path: '/customerdetail',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '客户表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithCustomerId: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(CustomerDetail.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerDetail.path),
};

// ================================================================
// B08 Customer Edit Page — 入参: customerId
// ================================================================
export const CustomerEdit = {
  id: 'B08',
  path: '/customeredit',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '客户表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithCustomerId: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(CustomerEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerEdit.path),
};

// ================================================================
// B09 Customer Payment Registration Page — 入参: customerId, orderId
// ================================================================
export const CustomerPaymentRegistration = {
  id: 'B09',
  path: '/customerpaymentregistration',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '付款客户的主键 ID',
    },
    orderId: {
      source_table: 'salesorder',
      source_column: 'id',
      description: '预先分配付款的具体销售订单主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string; orderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
        orderId: sp.get('orderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(CustomerPaymentRegistration.path),
  navigateToWithCustomerId: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(CustomerPaymentRegistration.path, params)),
  navigateToWithOrderId: (router: AppRouterInstance, params: { orderId: string }) =>
    router.push(buildUrl(CustomerPaymentRegistration.path, params)),
};

// ================================================================
// B10 Order List Page — 入参: orderStatus, paymentStatus, customerId, startDate, endDate
// ================================================================
export const OrderList = {
  id: 'B10',
  path: '/orderlist',
  paramsMeta: {
    orderStatus: {
      source_table: 'salesorder',
      source_column: 'status',
      description: '按订单状态过滤',
    },
    paymentStatus: {
      source_table: 'salesorder',
      source_column: 'paymentStatus',
      description: '按订单付款状态过滤',
    },
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '按客户主键 ID 过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '订单过滤开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '订单过滤结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { orderStatus: string; paymentStatus: string; customerId: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        orderStatus: sp.get('orderStatus') || '',
        paymentStatus: sp.get('paymentStatus') || '',
        customerId: sp.get('customerId') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(OrderList.path),
  navigateToWithFilters: (router: AppRouterInstance, params: { orderStatus: string; paymentStatus: string; customerId: string; startDate: string; endDate: string }) =>
    router.push(buildUrl(OrderList.path, params)),
};

// ================================================================
// B11 Order Create Page — 入参: customerId
// ================================================================
export const OrderCreate = {
  id: 'B11',
  path: '/ordercreate',
  paramsMeta: {
    customerId: {
      source_table: 'customer',
      source_column: 'id',
      description: '预先填入订单头的客户主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { customerId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        customerId: sp.get('customerId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(OrderCreate.path),
  navigateToWithCustomerId: (router: AppRouterInstance, params: { customerId: string }) =>
    router.push(buildUrl(OrderCreate.path, params)),
};

// ================================================================
// B12 Order Detail Page — 入参: orderId
// ================================================================
export const OrderDetail = {
  id: 'B12',
  path: '/orderdetail',
  paramsMeta: {
    orderId: {
      source_table: 'salesorder',
      source_column: 'id',
      description: '销售订单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { orderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        orderId: sp.get('orderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithOrderId: (router: AppRouterInstance, params: { orderId: string }) =>
    router.push(buildUrl(OrderDetail.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(OrderDetail.path),
};

// ================================================================
// B13 Order Edit Page — 入参: salesorderId
// ================================================================
export const OrderEdit = {
  id: 'B13',
  path: '/orderedit',
  paramsMeta: {
    salesorderId: {
      source_table: 'salesorder',
      source_column: 'id',
      description: '销售订单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { salesorderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        salesorderId: sp.get('salesorderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithSalesorderId: (router: AppRouterInstance, params: { salesorderId: string }) =>
    router.push(buildUrl(OrderEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(OrderEdit.path),
};

// ================================================================
// B14 Raw Materials List Page — 入参: materialType, supplierId, stockStatus
// ================================================================
export const RawMaterialList = {
  id: 'B14',
  path: '/rawmateriallist',
  paramsMeta: {
    materialType: {
      source_table: 'rawmaterial',
      source_column: 'materialType',
      description: '按原材料类型过滤',
    },
    supplierId: {
      source_table: 'supplier',
      source_column: 'id',
      description: '按供应商主键 ID 过滤',
    },
    stockStatus: {
      source_table: '',
      source_column: '',
      description: '按库存警戒级别状态过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { materialType: string; supplierId: string; stockStatus: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        materialType: sp.get('materialType') || '',
        supplierId: sp.get('supplierId') || '',
        stockStatus: sp.get('stockStatus') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(RawMaterialList.path),
  navigateToWithFilters: (router: AppRouterInstance, params: { materialType: string; supplierId: string; stockStatus: string }) =>
    router.push(buildUrl(RawMaterialList.path, params)),
};

// ================================================================
// B15 Raw Material Create Page — 入参: supplierId
// ================================================================
export const RawMaterialCreate = {
  id: 'B15',
  path: '/rawmaterialcreate',
  paramsMeta: {
    supplierId: {
      source_table: 'supplier',
      source_column: 'id',
      description: '预先选择绑定的供应商主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { supplierId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        supplierId: sp.get('supplierId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(RawMaterialCreate.path),
  navigateToWithSupplierId: (router: AppRouterInstance, params: { supplierId: string }) =>
    router.push(buildUrl(RawMaterialCreate.path, params)),
};

// ================================================================
// B16 Raw Material Detail Page — 入参: id
// ================================================================
export const RawMaterialDetail = {
  id: 'B16',
  path: '/rawmaterialdetail',
  paramsMeta: {
    id: {
      source_table: 'rawmaterial',
      source_column: 'id',
      description: '原材料表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { id: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        id: sp.get('id') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithId: (router: AppRouterInstance, params: { id: string }) =>
    router.push(buildUrl(RawMaterialDetail.path, params)),
};

// ================================================================
// B17 Raw Material Edit Page — 入参: id
// ================================================================
export const RawMaterialEdit = {
  id: 'B17',
  path: '/rawmaterialedit',
  paramsMeta: {
    id: {
      source_table: 'rawmaterial',
      source_column: 'id',
      description: '原材料表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { id: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        id: sp.get('id') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithId: (router: AppRouterInstance, params: { id: string }) =>
    router.push(buildUrl(RawMaterialEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(RawMaterialEdit.path),
};

// ================================================================
// B18 Material Purchase List Page — 入参: supplierId, paymentStatus, startDate, endDate
// ================================================================
export const MaterialPurchaseList = {
  id: 'B18',
  path: '/materialpurchaselist',
  paramsMeta: {
    supplierId: {
      source_table: 'supplier',
      source_column: 'id',
      description: '按供应商主键 ID 过滤',
    },
    paymentStatus: {
      source_table: 'materialpurchase',
      source_column: 'paymentStatus',
      description: '按采购付款状态过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '采购过滤开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '采购过滤结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { supplierId: string; paymentStatus: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        supplierId: sp.get('supplierId') || '',
        paymentStatus: sp.get('paymentStatus') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(MaterialPurchaseList.path),
  navigateToWithSupplierId: (router: AppRouterInstance, params: { supplierId: string }) =>
    router.push(buildUrl(MaterialPurchaseList.path, params)),
  navigateToWithPaymentStatus: (router: AppRouterInstance, params: { paymentStatus: string }) =>
    router.push(buildUrl(MaterialPurchaseList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(MaterialPurchaseList.path, params)),
};

// ================================================================
// B19 Material Purchase Create Page — 入参: supplierId, rawMaterialId
// ================================================================
export const MaterialPurchaseCreate = {
  id: 'B19',
  path: '/materialpurchasecreate',
  paramsMeta: {
    supplierId: {
      source_table: 'supplier',
      source_column: 'id',
      description: '预先选择绑定的供应商主键 ID',
    },
    rawMaterialId: {
      source_table: 'rawmaterial',
      source_column: 'id',
      description: '预先添加到采购单的原材料主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { supplierId: string; rawMaterialId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        supplierId: sp.get('supplierId') || '',
        rawMaterialId: sp.get('rawMaterialId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(MaterialPurchaseCreate.path),
  navigateToWithSupplierId: (router: AppRouterInstance, params: { supplierId: string }) =>
    router.push(buildUrl(MaterialPurchaseCreate.path, params)),
  navigateToWithRawMaterialId: (router: AppRouterInstance, params: { rawMaterialId: string }) =>
    router.push(buildUrl(MaterialPurchaseCreate.path, params)),
};

// ================================================================
// B20 Material Purchase Detail Page — 入参: purchaseId
// ================================================================
export const MaterialPurchaseDetail = {
  id: 'B20',
  path: '/materialpurchasedetail',
  paramsMeta: {
    purchaseId: {
      source_table: 'materialpurchase',
      source_column: 'id',
      description: '采购单主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { purchaseId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        purchaseId: sp.get('purchaseId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithPurchaseId: (router: AppRouterInstance, params: { purchaseId: string }) =>
    router.push(buildUrl(MaterialPurchaseDetail.path, params)),
};

// ================================================================
// B21 Final Products List Page — 入参: category, status, stockLevel
// ================================================================
export const FinalProductList = {
  id: 'B21',
  path: '/finalproductlist',
  paramsMeta: {
    category: {
      source_table: 'finalproduct',
      source_column: 'category',
      description: '按产品分类过滤',
    },
    status: {
      source_table: 'finalproduct',
      source_column: 'status',
      description: '按产品商业状态过滤',
    },
    stockLevel: {
      source_table: '',
      source_column: '',
      description: '按库存健康级别过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; status: string; stockLevel: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
        status: sp.get('status') || '',
        stockLevel: sp.get('stockLevel') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(FinalProductList.path),
  navigateToWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(FinalProductList.path, params)),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(FinalProductList.path, params)),
  navigateToWithStockLevel: (router: AppRouterInstance, params: { stockLevel: string }) =>
    router.push(buildUrl(FinalProductList.path, params)),
};

// ================================================================
// B22 Final Product Create Page — 无入参
// ================================================================
export const FinalProductCreate = {
  id: 'B22',
  path: '/finalproductcreate',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(FinalProductCreate.path)
};

// ================================================================
// B23 Final Product Detail Page — 入参: id
// ================================================================
export const FinalProductDetail = {
  id: 'B23',
  path: '/finalproductdetail',
  paramsMeta: {
    id: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '成品表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { id: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        id: sp.get('id') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithId: (router: AppRouterInstance, params: { id: string }) =>
    router.push(buildUrl(FinalProductDetail.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(FinalProductDetail.path),
};

// ================================================================
// B24 Final Product Edit Page — 入参: productId
// ================================================================
export const FinalProductEdit = {
  id: 'B24',
  path: '/finalproductedit',
  paramsMeta: {
    productId: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '成品表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { productId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        productId: sp.get('productId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithProductId: (router: AppRouterInstance, params: { productId: string }) =>
    router.push(buildUrl(FinalProductEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(FinalProductEdit.path),
};

// ================================================================
// B25 Inventory Movements Log Page — 入参: itemType, movementType, rawMaterialId, finalProductId, userId
// ================================================================
export const InventoryMovementLog = {
  id: 'B25',
  path: '/inventorymovementlog',
  paramsMeta: {
    itemType: {
      source_table: 'inventorymovement',
      source_column: 'itemType',
      description: '按物料分类（原材料或成品）过滤',
    },
    movementType: {
      source_table: 'inventorymovement',
      source_column: 'movementType',
      description: '按特定交易流转类型过滤',
    },
    rawMaterialId: {
      source_table: 'rawmaterial',
      source_column: 'id',
      description: '按原材料主键 ID 过滤该物料的记录',
    },
    finalProductId: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '按成品主键 ID 过滤该产品的记录',
    },
    userId: {
      source_table: 'accountuser',
      source_column: 'id',
      description: '按操作用户主键 ID 过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { itemType: string; movementType: string; rawMaterialId: string; finalProductId: string; userId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        itemType: sp.get('itemType') || '',
        movementType: sp.get('movementType') || '',
        rawMaterialId: sp.get('rawMaterialId') || '',
        finalProductId: sp.get('finalProductId') || '',
        userId: sp.get('userId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(InventoryMovementLog.path),
  navigateToWithItemType: (router: AppRouterInstance, params: { itemType: string }) =>
    router.push(buildUrl(InventoryMovementLog.path, params)),
  navigateToWithMovementType: (router: AppRouterInstance, params: { movementType: string }) =>
    router.push(buildUrl(InventoryMovementLog.path, params)),
  navigateToWithRawMaterialId: (router: AppRouterInstance, params: { rawMaterialId: string }) =>
    router.push(buildUrl(InventoryMovementLog.path, params)),
  navigateToWithFinalProductId: (router: AppRouterInstance, params: { finalProductId: string }) =>
    router.push(buildUrl(InventoryMovementLog.path, params)),
  navigateToWithUserId: (router: AppRouterInstance, params: { userId: string }) =>
    router.push(buildUrl(InventoryMovementLog.path, params)),
};

// ================================================================
// B26 Supplier List Page — 入参: status
// ================================================================
export const SupplierList = {
  id: 'B26',
  path: '/supplierlist',
  paramsMeta: {
    status: {
      source_table: 'supplier',
      source_column: 'status',
      description: '按供应商状态过滤',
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
  navigateTo: (router: AppRouterInstance) => router.push(SupplierList.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(SupplierList.path, params)),
};

// ================================================================
// B27 Supplier Create Page — 入参: status
// ================================================================
export const SupplierCreate = {
  id: 'B27',
  path: '/suppliercreate',
  paramsMeta: {
    status: {
      source_table: 'supplier',
      source_column: 'status',
      description: '供应商的初始状态选择',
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
  navigateTo: (router: AppRouterInstance) => router.push(SupplierCreate.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(SupplierCreate.path, params)),
};

// ================================================================
// B28 Supplier Detail Page — 入参: supplierId
// ================================================================
export const SupplierDetail = {
  id: 'B28',
  path: '/supplierdetail',
  paramsMeta: {
    supplierId: {
      source_table: 'supplier',
      source_column: 'id',
      description: '供应商表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { supplierId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        supplierId: sp.get('supplierId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithSupplierId: (router: AppRouterInstance, params: { supplierId: string }) =>
    router.push(buildUrl(SupplierDetail.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(SupplierDetail.path),
};

// ================================================================
// B29 Supplier Edit Page — 入参: id
// ================================================================
export const SupplierEdit = {
  id: 'B29',
  path: '/supplieredit',
  paramsMeta: {
    id: {
      source_table: 'supplier',
      source_column: 'id',
      description: '供应商表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { id: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        id: sp.get('id') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithId: (router: AppRouterInstance, params: { id: string }) =>
    router.push(buildUrl(SupplierEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(SupplierEdit.path),
};

// ================================================================
// B30 Employee List Page — 入参: department, position, shiftId, status
// ================================================================
export const EmployeeList = {
  id: 'B30',
  path: '/employeelist',
  paramsMeta: {
    department: {
      source_table: 'employee',
      source_column: 'department',
      description: '按员工部门过滤',
    },
    position: {
      source_table: 'employee',
      source_column: 'position',
      description: '按工作职位过滤',
    },
    shiftId: {
      source_table: 'shift',
      source_column: 'id',
      description: '按班次主键 ID 过滤',
    },
    status: {
      source_table: 'employee',
      source_column: 'status',
      description: '按雇佣状态过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { department: string; position: string; shiftId: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        department: sp.get('department') || '',
        position: sp.get('position') || '',
        shiftId: sp.get('shiftId') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(EmployeeList.path),
  navigateToWithFilters: (router: AppRouterInstance, params: { department: string; position: string; shiftId: string; status: string }) =>
    router.push(buildUrl(EmployeeList.path, params)),
};

// ================================================================
// B31 Employee Create Page — 无入参
// ================================================================
export const EmployeeCreate = {
  id: 'B31',
  path: '/employeecreate',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(EmployeeCreate.path)
};

// ================================================================
// B32 Employee Detail Page — 入参: employeeId
// ================================================================
export const EmployeeDetail = {
  id: 'B32',
  path: '/employeedetail',
  paramsMeta: {
    employeeId: {
      source_table: 'employee',
      source_column: 'id',
      description: '员工表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { employeeId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        employeeId: sp.get('employeeId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithEmployeeId: (router: AppRouterInstance, params: { employeeId: string }) =>
    router.push(buildUrl(EmployeeDetail.path, params)),
};

// ================================================================
// B33 Employee Edit Page — 入参: employeeId
// ================================================================
export const EmployeeEdit = {
  id: 'B33',
  path: '/employeeedit',
  paramsMeta: {
    employeeId: {
      source_table: 'employee',
      source_column: 'id',
      description: '员工表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { employeeId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        employeeId: sp.get('employeeId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithEmployeeId: (router: AppRouterInstance, params: { employeeId: string }) =>
    router.push(buildUrl(EmployeeEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(EmployeeEdit.path),
};

// ================================================================
// B34 Attendance Dashboard Page — 无入参
// ================================================================
export const AttendanceDashboard = {
  id: 'B34',
  path: '/attendancedashboard',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(AttendanceDashboard.path)
};

// ================================================================
// B35 Attendance Records Page — 入参: employeeId, status, startDate, endDate
// ================================================================
export const AttendanceRecords = {
  id: 'B35',
  path: '/attendancerecords',
  paramsMeta: {
    employeeId: {
      source_table: 'employee',
      source_column: 'id',
      description: '按员工主键 ID 过滤打卡记录',
    },
    status: {
      source_table: 'attendance',
      source_column: 'status',
      description: '按出勤状态过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '考勤过滤开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '考勤过滤结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { employeeId: string; status: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        employeeId: sp.get('employeeId') || '',
        status: sp.get('status') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(AttendanceRecords.path),
  navigateToWithEmployeeId: (router: AppRouterInstance, params: { employeeId: string }) =>
    router.push(buildUrl(AttendanceRecords.path, params)),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(AttendanceRecords.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(AttendanceRecords.path, params)),
};

// ================================================================
// B36 Payroll List Page — 入参: periodYear, periodMonth, paymentStatus, employeeId, department
// ================================================================
export const PayrollList = {
  id: 'B36',
  path: '/payrolllist',
  paramsMeta: {
    periodYear: {
      source_table: 'payroll',
      source_column: 'periodYear',
      description: '按薪酬结算年份过滤',
    },
    periodMonth: {
      source_table: 'payroll',
      source_column: 'periodMonth',
      description: '按薪酬结算月份过滤',
    },
    paymentStatus: {
      source_table: 'payroll',
      source_column: 'paymentStatus',
      description: '按工资发放状态过滤',
    },
    employeeId: {
      source_table: 'employee',
      source_column: 'id',
      description: '按员工主键 ID 过滤',
    },
    department: {
      source_table: 'employee',
      source_column: 'department',
      description: '按员工部门过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { periodYear: string; periodMonth: string; paymentStatus: string; employeeId: string; department: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        periodYear: sp.get('periodYear') || '',
        periodMonth: sp.get('periodMonth') || '',
        paymentStatus: sp.get('paymentStatus') || '',
        employeeId: sp.get('employeeId') || '',
        department: sp.get('department') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(PayrollList.path),
  navigateToWithPeriodYearAndPeriodMonth: (router: AppRouterInstance, params: { periodYear: string; periodMonth: string }) =>
    router.push(buildUrl(PayrollList.path, params)),
  navigateToWithEmployeeId: (router: AppRouterInstance, params: { employeeId: string }) =>
    router.push(buildUrl(PayrollList.path, params)),
  navigateToWithPaymentStatus: (router: AppRouterInstance, params: { paymentStatus: string }) =>
    router.push(buildUrl(PayrollList.path, params)),
  navigateToWithDepartment: (router: AppRouterInstance, params: { department: string }) =>
    router.push(buildUrl(PayrollList.path, params)),
};

// ================================================================
// B37 Payroll Generate Page — 入参: periodYear, periodMonth, department
// ================================================================
export const PayrollGenerate = {
  id: 'B37',
  path: '/payrollgenerate',
  paramsMeta: {
    periodYear: {
      source_table: 'payroll',
      source_column: 'periodYear',
      description: '预先选择薪酬计算年份',
    },
    periodMonth: {
      source_table: 'payroll',
      source_column: 'periodMonth',
      description: '预先选择薪酬计算月份',
    },
    department: {
      source_table: 'employee',
      source_column: 'department',
      description: '可选：按部门限定生成范围',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { periodYear: string; periodMonth: string; department: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        periodYear: sp.get('periodYear') || '',
        periodMonth: sp.get('periodMonth') || '',
        department: sp.get('department') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(PayrollGenerate.path),
  navigateToWithPeriodYearAndPeriodMonth: (router: AppRouterInstance, params: { periodYear: string; periodMonth: string }) =>
    router.push(buildUrl(PayrollGenerate.path, params)),
};

// ================================================================
// B38 Payroll Detail Page — 入参: payrollId
// ================================================================
export const PayrollDetail = {
  id: 'B38',
  path: '/payrolldetail',
  paramsMeta: {
    payrollId: {
      source_table: 'payroll',
      source_column: 'id',
      description: '工资单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { payrollId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        payrollId: sp.get('payrollId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithPayrollId: (router: AppRouterInstance, params: { payrollId: string }) =>
    router.push(buildUrl(PayrollDetail.path, params)),
};

// ================================================================
// B39 Production Orders List Page — 入参: status, productId, startDate, endDate
// ================================================================
export const ProductionOrderList = {
  id: 'B39',
  path: '/productionorderlist',
  paramsMeta: {
    status: {
      source_table: 'productionorder',
      source_column: 'status',
      description: '按生产单状态过滤',
    },
    productId: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '按挂钩的成品主键 ID 过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '生产日期过滤开始范围',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '生产日期过滤结束范围',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { status: string; productId: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        status: sp.get('status') || '',
        productId: sp.get('productId') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ProductionOrderList.path),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(ProductionOrderList.path, params)),
  navigateToWithProductId: (router: AppRouterInstance, params: { productId: string }) =>
    router.push(buildUrl(ProductionOrderList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(ProductionOrderList.path, params)),
};

// ================================================================
// B40 Production Order Create Page — 入参: productId
// ================================================================
export const ProductionOrderCreate = {
  id: 'B40',
  path: '/productionordercreate',
  paramsMeta: {
    productId: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '预先指定要生产的成品主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { productId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        productId: sp.get('productId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ProductionOrderCreate.path),
  navigateToWithProductId: (router: AppRouterInstance, params: { productId: string }) =>
    router.push(buildUrl(ProductionOrderCreate.path, params)),
};

// ================================================================
// B41 Production Order Detail Page — 入参: productionorderId
// ================================================================
export const ProductionOrderDetail = {
  id: 'B41',
  path: '/productionorderdetail',
  paramsMeta: {
    productionorderId: {
      source_table: 'productionorder',
      source_column: 'id',
      description: '生产单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { productionorderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        productionorderId: sp.get('productionorderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithProductionorderId: (router: AppRouterInstance, params: { productionorderId: string }) =>
    router.push(buildUrl(ProductionOrderDetail.path, params)),
};

// ================================================================
// B42 Production Order Edit Page — 入参: productionOrderId
// ================================================================
export const ProductionOrderEdit = {
  id: 'B42',
  path: '/productionorderedit',
  paramsMeta: {
    productionOrderId: {
      source_table: 'productionorder',
      source_column: 'id',
      description: '生产单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { productionOrderId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        productionOrderId: sp.get('productionOrderId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithProductionOrderId: (router: AppRouterInstance, params: { productionOrderId: string }) =>
    router.push(buildUrl(ProductionOrderEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(ProductionOrderEdit.path),
};

// ================================================================
// B43 Damaged Inventory List Page — 入参: itemType, responsibleEmployeeId, startDate, endDate
// ================================================================
export const DamagedInventoryList = {
  id: 'B43',
  path: '/damagedinventorylist',
  paramsMeta: {
    itemType: {
      source_table: 'damagedinventory',
      source_column: 'itemType',
      description: '按报损分类（原材料/成品）过滤',
    },
    responsibleEmployeeId: {
      source_table: 'employee',
      source_column: 'id',
      description: '按责任员工主键 ID 过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '报损记录过滤开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '报损记录过滤结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { itemType: string; responsibleEmployeeId: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        itemType: sp.get('itemType') || '',
        responsibleEmployeeId: sp.get('responsibleEmployeeId') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(DamagedInventoryList.path),
  navigateToWithItemType: (router: AppRouterInstance, params: { itemType: string }) =>
    router.push(buildUrl(DamagedInventoryList.path, params)),
  navigateToWithResponsibleEmployeeId: (router: AppRouterInstance, params: { responsibleEmployeeId: string }) =>
    router.push(buildUrl(DamagedInventoryList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(DamagedInventoryList.path, params)),
};

// ================================================================
// B44 Damaged Inventory Create Page — 入参: itemType, rawMaterialId, finalProductId
// ================================================================
export const DamagedInventoryCreate = {
  id: 'B44',
  path: '/damagedinventorycreate',
  paramsMeta: {
    itemType: {
      source_table: 'damagedinventory',
      source_column: 'itemType',
      description: '预先选择报损分类',
    },
    rawMaterialId: {
      source_table: 'rawmaterial',
      source_column: 'id',
      description: '指定报损原材料的主键 ID',
    },
    finalProductId: {
      source_table: 'finalproduct',
      source_column: 'id',
      description: '指定报损成品的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { itemType: string; rawMaterialId: string; finalProductId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        itemType: sp.get('itemType') || '',
        rawMaterialId: sp.get('rawMaterialId') || '',
        finalProductId: sp.get('finalProductId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(DamagedInventoryCreate.path),
  navigateToWithItemTypeAndRawMaterialId: (router: AppRouterInstance, params: { itemType: string; rawMaterialId: string }) =>
    router.push(buildUrl(DamagedInventoryCreate.path, params)),
  navigateToWithItemTypeAndFinalProductId: (router: AppRouterInstance, params: { itemType: string; finalProductId: string }) =>
    router.push(buildUrl(DamagedInventoryCreate.path, params)),
};

// ================================================================
// B45 Returns List Page — 入参: type, status, startDate, endDate
// ================================================================
export const ReturnList = {
  id: 'B45',
  path: '/returnlist',
  paramsMeta: {
    type: {
      source_table: 'returndoc',
      source_column: 'type',
      description: '按退货流转类型过滤（客退、采退等）',
    },
    status: {
      source_table: 'returndoc',
      source_column: 'status',
      description: '按退货处理状态过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '退货日期过滤开始范围',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '退货日期过滤结束范围',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { type: string; status: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        type: sp.get('type') || '',
        status: sp.get('status') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ReturnList.path),
  navigateToWithType: (router: AppRouterInstance, params: { type: string }) =>
    router.push(buildUrl(ReturnList.path, params)),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(ReturnList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(ReturnList.path, params)),
};

// ================================================================
// B46 Return Create Page — 入参: type, orderId, purchaseId
// ================================================================
export const ReturnCreate = {
  id: 'B46',
  path: '/returncreate',
  paramsMeta: {
    type: {
      source_table: 'returndoc',
      source_column: 'type',
      description: '预选退货类型',
    },
    orderId: {
      source_table: 'salesorder',
      source_column: 'id',
      description: '若是客退，指定挂钩的销售订单主键 ID',
    },
    purchaseId: {
      source_table: 'materialpurchase',
      source_column: 'id',
      description: '若是采退，指定挂钩的采购单主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { type: string; orderId: string; purchaseId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        type: sp.get('type') || '',
        orderId: sp.get('orderId') || '',
        purchaseId: sp.get('purchaseId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ReturnCreate.path),
  navigateToWithType: (router: AppRouterInstance, params: { type: string }) =>
    router.push(buildUrl(ReturnCreate.path, params)),
  navigateToWithOrderId: (router: AppRouterInstance, params: { orderId: string }) =>
    router.push(buildUrl(ReturnCreate.path, params)),
  navigateToWithPurchaseId: (router: AppRouterInstance, params: { purchaseId: string }) =>
    router.push(buildUrl(ReturnCreate.path, params)),
};

// ================================================================
// B47 Return Detail Page — 入参: id
// ================================================================
export const ReturnDetail = {
  id: 'B47',
  path: '/returndetail',
  paramsMeta: {
    id: {
      source_table: 'returndoc',
      source_column: 'id',
      description: '退货单表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { id: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        id: sp.get('id') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithId: (router: AppRouterInstance, params: { id: string }) =>
    router.push(buildUrl(ReturnDetail.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(ReturnDetail.path),
};

// ================================================================
// B48 Expense List Page — 入参: category, sourceType, startDate, endDate
// ================================================================
export const ExpenseList = {
  id: 'B48',
  path: '/expenselist',
  paramsMeta: {
    category: {
      source_table: 'expense',
      source_column: 'category',
      description: '按费用大类（薪资/采购/杂费等）过滤',
    },
    sourceType: {
      source_table: 'expense',
      source_column: 'sourceType',
      description: '按生成来源（系统自动或人工录入）过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '过滤支出日期的开始值',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '过滤支出日期的结束值',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string; sourceType: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
        sourceType: sp.get('sourceType') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ExpenseList.path),
  navigateToWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(ExpenseList.path, params)),
  navigateToWithSourceType: (router: AppRouterInstance, params: { sourceType: string }) =>
    router.push(buildUrl(ExpenseList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(ExpenseList.path, params)),
};

// ================================================================
// B49 Expense Create Page — 入参: category
// ================================================================
export const ExpenseCreate = {
  id: 'B49',
  path: '/expensecreate',
  paramsMeta: {
    category: {
      source_table: 'expense',
      source_column: 'category',
      description: '预设的手动费用类别',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { category: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        category: sp.get('category') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ExpenseCreate.path),
  navigateToWithCategory: (router: AppRouterInstance, params: { category: string }) =>
    router.push(buildUrl(ExpenseCreate.path, params)),
};

// ================================================================
// B50 Expense Edit Page — 入参: expenseId
// ================================================================
export const ExpenseEdit = {
  id: 'B50',
  path: '/expenseedit',
  paramsMeta: {
    expenseId: {
      source_table: 'expense',
      source_column: 'id',
      description: '费用表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { expenseId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        expenseId: sp.get('expenseId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateToWithExpenseId: (router: AppRouterInstance, params: { expenseId: string }) =>
    router.push(buildUrl(ExpenseEdit.path, params)),
  navigateTo: (router: AppRouterInstance) => router.push(ExpenseEdit.path),
};

// ================================================================
// B51 Expense Analytics Page — 入参: startDate, endDate
// ================================================================
export const ExpenseAnalytics = {
  id: 'B51',
  path: '/expenseanalytics',
  paramsMeta: {
    startDate: {
      source_table: '',
      source_column: '',
      description: '分析区间的开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '分析区间的结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ExpenseAnalytics.path),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(ExpenseAnalytics.path, params)),
};

// ================================================================
// B52 Revenue List Page — 入参: sourceType, startDate, endDate
// ================================================================
export const RevenueList = {
  id: 'B52',
  path: '/revenuelist',
  paramsMeta: {
    sourceType: {
      source_table: 'revenue',
      source_column: 'sourceType',
      description: '按收入来源（系统自动订单付款或人工录入）过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '过滤收入日期的开始值',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '过滤收入日期的结束值',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { sourceType: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        sourceType: sp.get('sourceType') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(RevenueList.path),
  navigateToWithSourceType: (router: AppRouterInstance, params: { sourceType: string }) =>
    router.push(buildUrl(RevenueList.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(RevenueList.path, params)),
};

// ================================================================
// B53 Manual Revenue Create Page — 无入参
// ================================================================
export const ManualRevenueCreate = {
  id: 'B53',
  path: '/manualrevenuecreate',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(ManualRevenueCreate.path)
};

// ================================================================
// B54 Sales Reports Page — 入参: startDate, endDate, comparisonStartDate, comparisonEndDate
// ================================================================
export const SalesReports = {
  id: 'B54',
  path: '/salesreports',
  paramsMeta: {
    startDate: {
      source_table: '',
      source_column: '',
      description: '报告期的开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '报告期的结束日期',
    },
    comparisonStartDate: {
      source_table: '',
      source_column: '',
      description: '对比期的开始日期',
    },
    comparisonEndDate: {
      source_table: '',
      source_column: '',
      description: '对比期的结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { startDate: string; endDate: string; comparisonStartDate: string; comparisonEndDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
        comparisonStartDate: sp.get('comparisonStartDate') || '',
        comparisonEndDate: sp.get('comparisonEndDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(SalesReports.path),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(SalesReports.path, params)),
  navigateToWithComparisonRange: (router: AppRouterInstance, params: { startDate: string; endDate: string; comparisonStartDate: string; comparisonEndDate: string }) =>
    router.push(buildUrl(SalesReports.path, params)),
};

// ================================================================
// B55 Inventory Reports Page — 入参: itemType, startDate, endDate
// ================================================================
export const InventoryReports = {
  id: 'B55',
  path: '/inventoryreports',
  paramsMeta: {
    itemType: {
      source_table: 'inventorymovement',
      source_column: 'itemType',
      description: '按物料大类（原材料/成品）过滤库存视图',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '流转趋势过滤开始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '流转趋势过滤结束日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { itemType: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        itemType: sp.get('itemType') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(InventoryReports.path),
  navigateToWithItemType: (router: AppRouterInstance, params: { itemType: string }) =>
    router.push(buildUrl(InventoryReports.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(InventoryReports.path, params)),
};

// ================================================================
// B56 Payroll Reports Page — 入参: periodYear, periodMonth
// ================================================================
export const PayrollReports = {
  id: 'B56',
  path: '/payrollreports',
  paramsMeta: {
    periodYear: {
      source_table: 'payroll',
      source_column: 'periodYear',
      description: '报告指定年份',
    },
    periodMonth: {
      source_table: 'payroll',
      source_column: 'periodMonth',
      description: '报告指定月份',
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
  navigateTo: (router: AppRouterInstance) => router.push(PayrollReports.path),
  navigateToWithPeriodYearAndPeriodMonth: (router: AppRouterInstance, params: { periodYear: string; periodMonth: string }) =>
    router.push(buildUrl(PayrollReports.path, params)),
};

// ================================================================
// B57 Profit & Loss Report Page — 入参: startDate, endDate
// ================================================================
export const ProfitLossReport = {
  id: 'B57',
  path: '/profitlossreport',
  paramsMeta: {
    startDate: {
      source_table: '',
      source_column: '',
      description: '损益表起始日期',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '损益表截止日期',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(ProfitLossReport.path),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(ProfitLossReport.path, params)),
};

// ================================================================
// B58 Notifications Page — 入参: type, readStatus
// ================================================================
export const Notifications = {
  id: 'B58',
  path: '/notifications',
  paramsMeta: {
    type: {
      source_table: 'notification',
      source_column: 'type',
      description: '按提醒类型过滤',
    },
    readStatus: {
      source_table: 'notification',
      source_column: 'readStatus',
      description: '按消息是否已读状态过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { type: string; readStatus: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        type: sp.get('type') || '',
        readStatus: sp.get('readStatus') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(Notifications.path),
  navigateToWithType: (router: AppRouterInstance, params: { type: string }) =>
    router.push(buildUrl(Notifications.path, params)),
  navigateToWithReadStatus: (router: AppRouterInstance, params: { readStatus: string }) =>
    router.push(buildUrl(Notifications.path, params)),
};

// ================================================================
// B59 General Settings Page — 无入参
// ================================================================
export const GeneralSettings = {
  id: 'B59',
  path: '/generalsettings',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(GeneralSettings.path)
};

// ================================================================
// B60 User Management Page — 入参: role, status
// ================================================================
export const UserManagement = {
  id: 'B60',
  path: '/usermanagement',
  paramsMeta: {
    role: {
      source_table: 'accountuser',
      source_column: 'role',
      description: '按系统管理角色过滤',
    },
    status: {
      source_table: 'accountuser',
      source_column: 'status',
      description: '按账户激活状态过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { role: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        role: sp.get('role') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(UserManagement.path),
  navigateToWithRole: (router: AppRouterInstance, params: { role: string }) =>
    router.push(buildUrl(UserManagement.path, params)),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(UserManagement.path, params)),
};

// ================================================================
// B61 Access Requests Page — 入参: requestType, status
// ================================================================
export const AccessRequests = {
  id: 'B61',
  path: '/accessrequests',
  paramsMeta: {
    requestType: {
      source_table: 'accessrequest',
      source_column: 'requestType',
      description: '按权限申请类型（注册/重置）过滤',
    },
    status: {
      source_table: 'accessrequest',
      source_column: 'status',
      description: '按申请工单审批状态过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { requestType: string; status: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        requestType: sp.get('requestType') || '',
        status: sp.get('status') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(AccessRequests.path),
  navigateToWithRequestType: (router: AppRouterInstance, params: { requestType: string }) =>
    router.push(buildUrl(AccessRequests.path, params)),
  navigateToWithStatus: (router: AppRouterInstance, params: { status: string }) =>
    router.push(buildUrl(AccessRequests.path, params)),
};

// ================================================================
// B62 Security Settings Page — 无入参
// ================================================================
export const SecuritySettings = {
  id: 'B62',
  path: '/securitysettings',
  paramsMeta: {} as Record<string, ParamMeta>,
  getParams: (_sp: URLSearchParams) => ({}),
  navigateTo: (router: AppRouterInstance) => router.push(SecuritySettings.path)
};

// ================================================================
// B63 Audit Logs Page — 入参: userId, actionType, entityType, startDate, endDate
// ================================================================
export const AuditLogs = {
  id: 'B63',
  path: '/auditlogs',
  paramsMeta: {
    userId: {
      source_table: 'accountuser',
      source_column: 'id',
      description: '按操作用户主键 ID 过滤审计台账',
    },
    actionType: {
      source_table: 'auditlog',
      source_column: 'actionType',
      description: '按操作业务类型（如创建、审批等）过滤',
    },
    entityType: {
      source_table: 'auditlog',
      source_column: 'entityType',
      description: '按受到影响的业务实体模块名称过滤',
    },
    startDate: {
      source_table: '',
      source_column: '',
      description: '按发生时间的开始范围过滤',
    },
    endDate: {
      source_table: '',
      source_column: '',
      description: '按发生时间的结束范围过滤',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { userId: string; actionType: string; entityType: string; startDate: string; endDate: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        userId: sp.get('userId') || '',
        actionType: sp.get('actionType') || '',
        entityType: sp.get('entityType') || '',
        startDate: sp.get('startDate') || '',
        endDate: sp.get('endDate') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(AuditLogs.path),
  navigateToWithUserId: (router: AppRouterInstance, params: { userId: string }) =>
    router.push(buildUrl(AuditLogs.path, params)),
  navigateToWithActionType: (router: AppRouterInstance, params: { actionType: string }) =>
    router.push(buildUrl(AuditLogs.path, params)),
  navigateToWithEntityType: (router: AppRouterInstance, params: { entityType: string }) =>
    router.push(buildUrl(AuditLogs.path, params)),
  navigateToWithDateRange: (router: AppRouterInstance, params: { startDate: string; endDate: string }) =>
    router.push(buildUrl(AuditLogs.path, params)),
};

// ================================================================
// B64 Backup & Restore Page — 入参: snapshotId
// ================================================================
export const BackupRestore = {
  id: 'B64',
  path: '/backuprestore',
  paramsMeta: {
    snapshotId: {
      source_table: 'backupsnapshot',
      source_column: 'id',
      description: '数据库备份快照表的主键 ID',
    },
  },
  getParams: (() => {
    const cache = new WeakMap<URLSearchParams, { snapshotId: string }>();
    return (sp: URLSearchParams) => {
      if (cache.has(sp)) return cache.get(sp)!;
      const result = {
        snapshotId: sp.get('snapshotId') || '',
      };
      cache.set(sp, result);
      return result;
    };
  })(),
  navigateTo: (router: AppRouterInstance) => router.push(BackupRestore.path),
  navigateToWithSnapshotId: (router: AppRouterInstance, params: { snapshotId: string }) =>
    router.push(buildUrl(BackupRestore.path, params)),
};

// ================================================================
// end
// ================================================================

export const BackendRoutes = {
  BackendLogin,
  BackendRegister,
  BackendPasswordResetRequest,
  MainDashboard,
  CustomerList,
  CustomerCreate,
  CustomerDetail,
  CustomerEdit,
  CustomerPaymentRegistration,
  OrderList,
  OrderCreate,
  OrderDetail,
  OrderEdit,
  RawMaterialList,
  RawMaterialCreate,
  RawMaterialDetail,
  RawMaterialEdit,
  MaterialPurchaseList,
  MaterialPurchaseCreate,
  MaterialPurchaseDetail,
  FinalProductList,
  FinalProductCreate,
  FinalProductDetail,
  FinalProductEdit,
  InventoryMovementLog,
  SupplierList,
  SupplierCreate,
  SupplierDetail,
  SupplierEdit,
  EmployeeList,
  EmployeeCreate,
  EmployeeDetail,
  EmployeeEdit,
  AttendanceDashboard,
  AttendanceRecords,
  PayrollList,
  PayrollGenerate,
  PayrollDetail,
  ProductionOrderList,
  ProductionOrderCreate,
  ProductionOrderDetail,
  ProductionOrderEdit,
  DamagedInventoryList,
  DamagedInventoryCreate,
  ReturnList,
  ReturnCreate,
  ReturnDetail,
  ExpenseList,
  ExpenseCreate,
  ExpenseEdit,
  ExpenseAnalytics,
  RevenueList,
  ManualRevenueCreate,
  SalesReports,
  InventoryReports,
  PayrollReports,
  ProfitLossReport,
  Notifications,
  GeneralSettings,
  UserManagement,
  AccessRequests,
  SecuritySettings,
  AuditLogs,
  BackupRestore,
};

export const NAVIGATION_MAP: Record<string, string[]> = {
  'B01': ['B03', 'B02', 'B04'],
  'B02': ['B01'],
  'B03': ['B01'],
  'B04': ['B05', 'B10', 'B14', 'B18', 'B21', 'B25', 'B26', 'B30', 'B34', 'B35', 'B36', 'B39', 'B43', 'B45', 'B48', 'B52', 'B54', 'B55', 'B56', 'B57', 'B58', 'B59', 'B60', 'B61', 'B62', 'B63', 'B64'],
  'B05': ['B06', 'B07', 'B08', 'B09', 'B11'],
  'B06': ['B05', 'B07'],
  'B07': ['B08', 'B09', 'B12', 'B47'],
  'B08': ['B05', 'B07'],
  'B09': ['B07', 'B12'],
  'B10': ['B11', 'B12', 'B13', 'B09'],
  'B11': ['B10', 'B12'],
  'B12': ['B13', 'B09', 'B47'],
  'B13': ['B10', 'B12'],
  'B14': ['B15', 'B16', 'B17', 'B19'],
  'B15': ['B14', 'B16'],
  'B16': ['B17', 'B20', 'B25'],
  'B17': ['B14', 'B16'],
  'B18': ['B19', 'B20'],
  'B19': ['B18', 'B20'],
  'B20': ['B18', 'B28', 'B25'],
  'B21': ['B22', 'B23', 'B24'],
  'B22': ['B21', 'B23'],
  'B23': ['B24', 'B25', 'B41'],
  'B24': ['B21', 'B23'],
  'B25': ['B16', 'B23', 'B20', 'B41', 'B47'],
  'B26': ['B27', 'B28', 'B29', 'B19'],
  'B27': ['B26', 'B28'],
  'B28': ['B29', 'B20'],
  'B29': ['B26', 'B28'],
  'B30': ['B31', 'B32', 'B33', 'B35', 'B36'],
  'B31': ['B30', 'B32'],
  'B32': ['B33', 'B35', 'B38'],
  'B33': ['B30', 'B32'],
  'B34': ['B35', 'B32'],
  'B35': ['B32'],
  'B36': ['B37', 'B38'],
  'B37': ['B36', 'B38'],
  'B38': ['B36', 'B32'],
  'B39': ['B40', 'B41', 'B42'],
  'B40': ['B39', 'B41'],
  'B41': ['B42', 'B25', 'B43', 'B23', 'B16'],
  'B42': ['B39', 'B41'],
  'B43': ['B44'],
  'B44': ['B43', 'B25'],
  'B45': ['B46', 'B47'],
  'B46': ['B45', 'B47'],
  'B47': ['B45', 'B12', 'B20', 'B25'],
  'B48': ['B49', 'B50', 'B51'],
  'B49': ['B48'],
  'B50': ['B48'],
  'B51': ['B48', 'B57'],
  'B52': ['B53', 'B12'],
  'B53': ['B52'],
  'B54': ['B57', 'B07', 'B23'],
  'B55': ['B14', 'B21', 'B25'],
  'B56': ['B36', 'B38'],
  'B57': ['B48', 'B52', 'B54', 'B56'],
  'B58': ['B14', 'B21', 'B12', 'B34'],
  'B59': ['B62'],
  'B60': ['B61', 'B63'],
  'B61': ['B60'],
  'B62': ['B63'],
  'B63': [],
  'B64': ['B63'],
};

export const PAGE_ID_MAP: Record<string, string> = {
  'B01': 'BackendLogin',
  'B02': 'BackendRegister',
  'B03': 'BackendPasswordResetRequest',
  'B04': 'MainDashboard',
  'B05': 'CustomerList',
  'B06': 'CustomerCreate',
  'B07': 'CustomerDetail',
  'B08': 'CustomerEdit',
  'B09': 'CustomerPaymentRegistration',
  'B10': 'OrderList',
  'B11': 'OrderCreate',
  'B12': 'OrderDetail',
  'B13': 'OrderEdit',
  'B14': 'RawMaterialList',
  'B15': 'RawMaterialCreate',
  'B16': 'RawMaterialDetail',
  'B17': 'RawMaterialEdit',
  'B18': 'MaterialPurchaseList',
  'B19': 'MaterialPurchaseCreate',
  'B20': 'MaterialPurchaseDetail',
  'B21': 'FinalProductList',
  'B22': 'FinalProductCreate',
  'B23': 'FinalProductDetail',
  'B24': 'FinalProductEdit',
  'B25': 'InventoryMovementLog',
  'B26': 'SupplierList',
  'B27': 'SupplierCreate',
  'B28': 'SupplierDetail',
  'B29': 'SupplierEdit',
  'B30': 'EmployeeList',
  'B31': 'EmployeeCreate',
  'B32': 'EmployeeDetail',
  'B33': 'EmployeeEdit',
  'B34': 'AttendanceDashboard',
  'B35': 'AttendanceRecords',
  'B36': 'PayrollList',
  'B37': 'PayrollGenerate',
  'B38': 'PayrollDetail',
  'B39': 'ProductionOrderList',
  'B40': 'ProductionOrderCreate',
  'B41': 'ProductionOrderDetail',
  'B42': 'ProductionOrderEdit',
  'B43': 'DamagedInventoryList',
  'B44': 'DamagedInventoryCreate',
  'B45': 'ReturnList',
  'B46': 'ReturnCreate',
  'B47': 'ReturnDetail',
  'B48': 'ExpenseList',
  'B49': 'ExpenseCreate',
  'B50': 'ExpenseEdit',
  'B51': 'ExpenseAnalytics',
  'B52': 'RevenueList',
  'B53': 'ManualRevenueCreate',
  'B54': 'SalesReports',
  'B55': 'InventoryReports',
  'B56': 'PayrollReports',
  'B57': 'ProfitLossReport',
  'B58': 'Notifications',
  'B59': 'GeneralSettings',
  'B60': 'UserManagement',
  'B61': 'AccessRequests',
  'B62': 'SecuritySettings',
  'B63': 'AuditLogs',
  'B64': 'BackupRestore',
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
  let pageId = pageIdOrName
  let currentName = PAGE_ID_MAP[pageId]

  if (!currentName) {
    // 按名称查找（大小写不敏感）
    const lowerInput = pageIdOrName.toLowerCase()
    const entry = Object.entries(PAGE_ID_MAP).find(
      ([, name]) => name.toLowerCase() === lowerInput
    )
    if (entry) {
      pageId = entry[0]
      currentName = entry[1]
    }
  }

  if (!currentName) return `// 错误：未找到页面 ${pageIdOrName}`

  const targetIds = NAVIGATION_MAP[pageId] || []
  const targetNames = targetIds.map((id) => PAGE_ID_MAP[id]).filter(Boolean)

  // 按 "// ====" 分隔符切分文件为代码块
  const lines = fileContent.split('\n')
  const blocks: Record<string, string> = {}
  let currentBlock: string[] = []
  let currentBlockName = ''

  for (const line of lines) {
    if (line.startsWith('// ====')) {
      if (currentBlockName && currentBlock.length > 0) {
        blocks[currentBlockName] = currentBlock.join('\n').trim()
      }
      currentBlock = [line]
      currentBlockName = ''
      continue
    }
    const exportMatch = line.match(/^export const (\w+)\s*=/)
    if (exportMatch && !currentBlockName) {
      currentBlockName = exportMatch[1]
    }
    currentBlock.push(line)
  }
  if (currentBlockName && currentBlock.length > 0) {
    blocks[currentBlockName] = currentBlock.join('\n').trim()
  }

  function getBlock(name: string): string {
    return blocks[name] || `// 未找到 ${name} 的定义`
  }

  const parts: string[] = []
  parts.push('// ★★★ 当前页面 ★★★')
  parts.push(getBlock(currentName))
  if (targetNames.length > 0) {
    parts.push('// ★★★ 跳转目标页面（当前页面会 navigateTo 以下页面）★★★')
    for (const name of targetNames) {
      parts.push(getBlock(name))
    }
  }
  return parts.join('\n\n')
}
