'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAdminSession } from '@/tools/BackendSession';

export default function BackendAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useAdminSession();
  const need_auth = ['/maindashboard','/customerlist','/customercreate','/customerdetail','/customeredit','/customerpaymentregistration','/orderlist','/ordercreate','/orderdetail','/orderedit','/rawmateriallist','/rawmaterialcreate','/rawmaterialdetail','/rawmaterialedit','/materialpurchaselist','/materialpurchasecreate','/materialpurchasedetail','/finalproductlist','/finalproductcreate','/finalproductdetail','/finalproductedit','/inventorymovementlog','/supplierlist','/suppliercreate','/supplierdetail','/supplieredit','/employeelist','/employeecreate','/employeedetail','/employeeedit','/attendancedashboard','/attendancerecords','/payrolllist','/payrollgenerate','/payrolldetail','/productionorderlist','/productionordercreate','/productionorderdetail','/productionorderedit','/damagedinventorylist','/damagedinventorycreate','/returnlist','/returncreate','/returndetail','/expenselist','/expensecreate','/expenseedit','/expenseanalytics','/revenuelist','/manualrevenuecreate','/salesreports','/inventoryreports','/payrollreports','/profitlossreport','/notifications','/generalsettings','/usermanagement','/accessrequests','/securitysettings','/auditlogs','/backuprestore'];

  useEffect(() => {
    if (!session._hasHydrated) return;
    if (!session?.token) {
      let has_need_auth = false;
      for (const need_auth_path of need_auth) {
        if (pathname.includes(need_auth_path)) {
          has_need_auth = true;
          break;
        }
      }
      if(!has_need_auth) return;
      const redirect = encodeURIComponent(pathname || '/');
      if (pathname.includes('/backendlogin')) {
          router.replace(`/backendlogin`);
          return;
      }
      router.replace(`/backendlogin?redirect=${redirect}`);
    }
  }, [pathname, router, session]);

  return children;
}