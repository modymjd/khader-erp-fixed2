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
  label: 'Main Dashboard',
  route: '/maindashboard',
  icon: LayoutDashboard,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER'],
  group: 'Overview'
}, {
  id: 'B05',
  label: 'Customer List',
  route: '/customerlist',
  icon: Users,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'Customer & Order Management'
}, {
  id: 'B10',
  label: 'Order List',
  route: '/orderlist',
  icon: ShoppingCart,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'Customer & Order Management'
}, {
  id: 'B14',
  label: 'Raw Material List',
  route: '/rawmateriallist',
  icon: Package,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B18',
  label: 'Material Purchase List',
  route: '/materialpurchaselist',
  icon: ShoppingBag,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B21',
  label: 'Final Product List',
  route: '/finalproductlist',
  icon: Box,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B39',
  label: 'Production Order List',
  route: '/productionorderlist',
  icon: Factory,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B26',
  label: 'Supplier List',
  route: '/supplierlist',
  icon: Truck,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B25',
  label: 'Inventory Movement Log',
  route: '/inventorymovementlog',
  icon: Activity,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B43',
  label: 'Damaged Inventory List',
  route: '/damagedinventorylist',
  icon: AlertTriangle,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B45',
  label: 'Return List',
  route: '/returnlist',
  icon: ArrowLeftRight,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER'],
  group: 'Inventory & Production'
}, {
  id: 'B30',
  label: 'Employee List',
  route: '/employeelist',
  icon: UserSquare,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'HR & Payroll'
}, {
  id: 'B34',
  label: 'Attendance Dashboard',
  route: '/attendancedashboard',
  icon: Clock,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'HR & Payroll'
}, {
  id: 'B35',
  label: 'Attendance Records',
  route: '/attendancerecords',
  icon: CalendarDays,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'HR & Payroll'
}, {
  id: 'B36',
  label: 'Payroll List',
  route: '/payrolllist',
  icon: Wallet,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'HR & Payroll'
}, {
  id: 'B48',
  label: 'Expense List',
  route: '/expenselist',
  icon: Receipt,
  roles: ['ADMIN'],
  group: 'Finance'
}, {
  id: 'B52',
  label: 'Revenue List',
  route: '/revenuelist',
  icon: TrendingUp,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'Finance'
}, {
  id: 'B54',
  label: 'Sales Reports',
  route: '/salesreports',
  icon: BarChart,
  roles: ['ADMIN', 'SALES_MANAGER'],
  group: 'Reports'
}, {
  id: 'B55',
  label: 'Inventory Reports',
  route: '/inventoryreports',
  icon: PieChart,
  roles: ['ADMIN', 'INVENTORY_MANAGER'],
  group: 'Reports'
}, {
  id: 'B56',
  label: 'Payroll Reports',
  route: '/payrollreports',
  icon: FileText,
  roles: ['ADMIN', 'HR_MANAGER'],
  group: 'Reports'
}, {
  id: 'B57',
  label: 'Profit & Loss Report',
  route: '/profitlossreport',
  icon: LineChart,
  roles: ['ADMIN'],
  group: 'Reports'
}, {
  id: 'B58',
  label: 'Notifications',
  route: '/notifications',
  icon: Bell,
  roles: ['ADMIN', 'SALES_MANAGER', 'INVENTORY_MANAGER', 'HR_MANAGER'],
  group: 'Administration'
}, {
  id: 'B59',
  label: 'General Settings',
  route: '/generalsettings',
  icon: Settings,
  roles: ['ADMIN'],
  group: 'Administration'
}, {
  id: 'B60',
  label: 'User Management',
  route: '/usermanagement',
  icon: UserCog,
  roles: ['ADMIN'],
  group: 'Administration'
}, {
  id: 'B61',
  label: 'Access Requests',
  route: '/accessrequests',
  icon: Key,
  roles: ['ADMIN'],
  group: 'Administration'
}, {
  id: 'B62',
  label: 'Security Settings',
  route: '/securitysettings',
  icon: Shield,
  roles: ['ADMIN'],
  group: 'Administration'
}, {
  id: 'B63',
  label: 'Audit Logs',
  route: '/auditlogs',
  icon: ClipboardList,
  roles: ['ADMIN'],
  group: 'Administration'
}, {
  id: 'B64',
  label: 'Backup & Restore',
  route: '/backuprestore',
  icon: DatabaseBackup,
  roles: ['ADMIN'],
  group: 'Administration'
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
  return <aside className={`flex flex-col h-full bg-card border-r border-border transition-all duration-300 ease-in-out shadow-xs ${isCollapsed ? 'w-20' : 'w-72'}`}>
      {/* 顶部 Logo & 折叠控制区 */}
      <div className="flex items-center justify-between p-4 flex-shrink-0 min-h-[72px]">
        <div className={`overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
          <div className="whitespace-nowrap font-display font-bold text-xl uppercase tracking-wider text-foreground">
            Khader <span className="text-primary">ERP</span>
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
        <button onClick={handleLogout} className="flex items-center gap-4 w-full px-3 py-3 rounded-lg transition-all duration-200 cursor-pointer text-muted-foreground hover:bg-destructive/10 hover:text-destructive group" title={isCollapsed ? "Logout" : undefined}>
          <LogOut className="w-5 h-5 flex-shrink-0 transition-colors group-hover:text-destructive" />
          <span className={`whitespace-nowrap overflow-hidden font-body font-semibold text-sm transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-full opacity-100'}`}>
            Logout Account
          </span>
        </button>
      </div>
      

    </aside>;
}
