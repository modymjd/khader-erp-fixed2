'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAdminSession } from '@/tools/BackendSession';
import { LayoutDashboard, Users, ShoppingCart, Package, ShoppingBag, Box, Factory, Truck, Activity, AlertTriangle, ArrowLeftRight, UserSquare, Clock, CalendarDays, Wallet, Receipt, TrendingUp, BarChart, PieChart, FileText, LineChart, Bell, Settings, UserCog, Key, Shield, ClipboardList, DatabaseBackup, Menu, LogOut } from 'lucide-react';

// ==========================================
// 导航扁平化配置
// ==========================================
const NAVIGATION_CONFIG = [{
  id: 'B04',
  label: 'لوحة التحكم الرئيسية',
  route: '/maindashboard',
  icon: LayoutDashboard,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER'],
  group: 'نظرة عامة'
}, {
  id: 'B05',
  label: 'قائمة العملاء',
  route: '/customerlist',
  icon: Users,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'إدارة العملاء والطلبات'
}, {
  id: 'B10',
  label: 'قائمة الطلبات',
  route: '/orderlist',
  icon: ShoppingCart,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'إدارة العملاء والطلبات'
}, {
  id: 'B14',
  label: 'قائمة المواد الخام',
  route: '/rawmateriallist',
  icon: Package,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B18',
  label: 'قائمة مشتريات المواد',
  route: '/materialpurchaselist',
  icon: ShoppingBag,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B21',
  label: 'قائمة المنتجات النهائية',
  route: '/finalproductlist',
  icon: Box,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B39',
  label: 'قائمة أوامر الإنتاج',
  route: '/productionorderlist',
  icon: Factory,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B26',
  label: 'قائمة الموردين',
  route: '/supplierlist',
  icon: Truck,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B25',
  label: 'سجل حركة المخزون',
  route: '/inventorymovementlog',
  icon: Activity,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B43',
  label: 'قائمة المخزون التالف',
  route: '/damagedinventorylist',
  icon: AlertTriangle,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B45',
  label: 'قائمة المرتجعات',
  route: '/returnlist',
  icon: ArrowLeftRight,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER'],
  group: 'المخزون والإنتاج'
}, {
  id: 'B30',
  label: 'قائمة الموظفين',
  route: '/employeelist',
  icon: UserSquare,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'الموارد البشرية والرواتب'
}, {
  id: 'B34',
  label: 'لوحة حضور الموظفين',
  route: '/attendancedashboard',
  icon: Clock,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'الموارد البشرية والرواتب'
}, {
  id: 'B35',
  label: 'سجلات الحضور',
  route: '/attendancerecords',
  icon: CalendarDays,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'الموارد البشرية والرواتب'
}, {
  id: 'B36',
  label: 'قائمة الرواتب',
  route: '/payrolllist',
  icon: Wallet,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'الموارد البشرية والرواتب'
}, {
  id: 'B48',
  label: 'قائمة المصروفات',
  route: '/expenselist',
  icon: Receipt,
  roles: ['ADMIN'],
  group: 'المالية'
}, {
  id: 'B52',
  label: 'قائمة الإيرادات',
  route: '/revenuelist',
  icon: TrendingUp,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'المالية'
}, {
  id: 'B54',
  label: 'تقارير المبيعات',
  route: '/salesreports',
  icon: BarChart,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'التقارير'
}, {
  id: 'B55',
  label: 'تقارير المخزون',
  route: '/inventoryreports',
  icon: PieChart,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'التقارير'
}, {
  id: 'B56',
  label: 'تقارير الرواتب',
  route: '/payrollreports',
  icon: FileText,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'التقارير'
}, {
  id: 'B57',
  label: 'تقرير الأرباح والخسائر',
  route: '/profitlossreport',
  icon: LineChart,
  roles: ['ADMIN'],
  group: 'التقارير'
}, {
  id: 'B58',
  label: 'الإشعارات',
  route: '/notifications',
  icon: Bell,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER'],
  group: 'الإدارة'
}, {
  id: 'B59',
  label: 'الإعدادات العامة',
  route: '/generalsettings',
  icon: Settings,
  roles: ['ADMIN'],
  group: 'الإدارة'
}, {
  id: 'B60',
  label: 'إدارة المستخدمين',
  route: '/usermanagement',
  icon: UserCog,
  roles: ['ADMIN'],
  group: 'الإدارة'
}, {
  id: 'B61',
  label: 'طلبات الوصول',
  route: '/accessrequests',
  icon: Key,
  roles: ['ADMIN'],
  group: 'الإدارة'
}, {
  id: 'B62',
  label: 'إعدادات الأمان',
  route: '/securitysettings',
  icon: Shield,
  roles: ['ADMIN'],
  group: 'الإدارة'
}, {
  id: 'B63',
  label: 'سجلات المراجعة',
  route: '/auditlogs',
  icon: ClipboardList,
  roles: ['ADMIN'],
  group: 'الإدارة'
}, {
  id: 'B64',
  label: 'النسخ الاحتياطي والاستعادة',
  route: '/backuprestore',
  icon: DatabaseBackup,
  roles: ['ADMIN'],
  group: 'الإدارة'
}];
export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const {
    role,
    reset
  } = useAdminSession();
  const handleLogout = () => {
    reset();
    router.push('/backendlogin');
  };
  const visibleItems = NAVIGATION_CONFIG.filter(item => item.roles.includes(role));
  const groupedItems = visibleItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, typeof NAVIGATION_CONFIG>);
  return <aside className={`flex flex-col h-full bg-card border-l border-border transition-all duration-300 ease-in-out shadow-xs ${isCollapsed ? 'w-20' : 'w-72'}`}>
      {/* 顶部 Logo & 折叠控制区 */}
      <div className="flex items-center justify-between p-4 flex-shrink-0 min-h-[72px]">
        <div className={`overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
          <div className="whitespace-nowrap font-display font-bold text-xl uppercase tracking-wider text-foreground">
            خضر <span className="text-primary">ERP</span>
          </div>
        </div>
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-2 flex-shrink-0 rounded-md transition-all duration-200 cursor-pointer text-muted-foreground hover:bg-accent hover:text-accent-foreground" aria-label="Toggle Sidebar">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* 中部独立滚动导航区 */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 flex flex-col gap-6 custom-scrollbar">
        {Object.entries(groupedItems).map(([groupName, items], index) => <div key={groupName} className="flex flex-col gap-1">
            {/* 分区标题 */}
            <div className={`px-3 py-1 mb-1 transition-all duration-300 ${isCollapsed ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'}`}>
              <span className="truncate whitespace-nowrap font-header text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground/60">
                {groupName}
              </span>
            </div>

            {/* 导航项 */}
            {items.map((item, index1) => {
          const isActive = pathname.startsWith(item.route);
          return <Link key={item.id} href={item.route} className={`flex items-center gap-4 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer group ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}`} title={isCollapsed ? item.label : undefined}>
                  <item.icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-primary-foreground' : 'group-hover:text-accent-foreground'}`} />
                  <span className={`whitespace-nowrap overflow-hidden font-body font-medium text-sm transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-full opacity-100'}`}>
                    {item.label}
                  </span>
                </Link>;
        })}
          </div>)}
      </div>

      {/* 底部登出操作区 */}
      <div className="flex-shrink-0 p-3 mt-auto border-t border-border">
        <button onClick={handleLogout} className="flex items-center gap-4 w-full px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer text-muted-foreground hover:bg-destructive/10 hover:text-destructive group" title={isCollapsed ? "تسجيل الخروج" : undefined}>
          <LogOut className="w-5 h-5 flex-shrink-0 transition-colors group-hover:text-destructive" />
          <span className={`whitespace-nowrap overflow-hidden font-body font-semibold text-sm transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-full opacity-100'}`}>
            تسجيل الخروج
          </span>
        </button>
      </div>
      

    </aside>;
}
