'use client'

import React from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Users, 
  Briefcase, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Package, 
  AlertTriangle, 
  Activity, 
  ClipboardList,
  ChevronRight,
  RefreshCcw,
  CalendarDays
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import type { MainDashboardState, MainDashboardHandlers } from '@/backend/hooks/useMainDashboard'
import type { 
  SystemRole, 
  TransactionDirection, 
  AlertSeverity, 
  DashboardItemType, 
  DashboardOrderStatus, 
  DashboardProductionStatus 
} from '@/backend/actions/MainDashboard'

// ===== Enum Mappings (en-US) =====
const SYSTEM_ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Administrator',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};

const TRANSACTION_DIRECTION_LABELS: Record<TransactionDirection, string> = {
  INBOUND: 'Inbound',
  OUTBOUND: 'Outbound'
};

const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock'
};

const ITEM_TYPE_LABELS: Record<DashboardItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};

const ORDER_STATUS_LABELS: Record<DashboardOrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};

const PRODUCTION_STATUS_LABELS: Record<DashboardProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

interface Props {
  state: MainDashboardState
  handlers: MainDashboardHandlers
}

export const MainDashboardView = ({ state, handlers }: Props) => {
  const renderGrowth = (value: number) => {
    const isPositive = value > 0;
    const isNegative = value < 0;
    return (
      <div className={`flex items-center gap-1 font-body text-xs font-semibold ${isPositive ? 'text-success' : isNegative ? 'text-destructive' : 'text-muted-foreground'}`}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : isNegative ? <TrendingDown className="w-3 h-3" /> : null}
        <span>{isPositive ? '+' : ''}{value}%</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      
      {/* 1. Dashboard Header Container */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50" data-controller-name="Global Navigation & Period Control">
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-header font-bold tracking-tight text-foreground flex items-center gap-2">
              <Activity className="w-6 h-6 text-primary" />
              Main Dashboard
            </h1>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <RefreshCcw className="w-3 h-3 animate-spin-slow" />
              Last Updated: {new Date().toLocaleTimeString()}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 bg-secondary/30 p-2 rounded-lg border border-border">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-muted-foreground ml-2" />
              <Input 
                type="date" 
                className="w-[160px] h-9 bg-background border-input px-3"
                value={state.localStartDate} 
                onChange={(e) => handlers.setLocalStartDate(e.target.value)} 
              />
              <span className="text-muted-foreground text-sm">-</span>
              <Input 
                type="date" 
                className="w-[160px] h-9 bg-background border-input px-3"
                value={state.localEndDate} 
                onChange={(e) => handlers.setLocalEndDate(e.target.value)} 
              />
            </div>
            <Button 
              size="sm" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              onClick={handlers.handleApplyDates}
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Financial KPI Matrix Container */}
      <section className="w-full" data-controller-name="Financial Performance Matrix">
        <div className="container mx-auto px-8 py-8">
          {state.kpisLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[1,2,3,4].map(i => <div key={i} className="h-32 bg-muted/20 animate-pulse rounded-lg border border-border" />)}
            </div>
          ) : !state.kpis ? (
            <div className="p-8 text-center border-2 border-dashed border-border rounded-lg text-muted-foreground">
              No financial KPI data available for this period.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KpiCard title="Total Sales" value={state.kpis.totalSales} growth={state.kpis.totalSalesGrowth} icon={<DollarSign className="w-5 h-5 text-primary" />} />
              <KpiCard title="Total Expenses" value={state.kpis.totalExpenses} growth={state.kpis.totalExpensesGrowth} icon={<CreditCard className="w-5 h-5 text-destructive" />} />
              <KpiCard title="Total Salaries" value={state.kpis.totalSalaries} growth={state.kpis.totalSalariesGrowth} icon={<Users className="w-5 h-5 text-warning" />} />
              <KpiCard title="Net Profit" value={state.kpis.netProfit} growth={state.kpis.netProfitGrowth} icon={<Briefcase className="w-5 h-5 text-success" />} />
            </div>
          )}
        </div>
      </section>

      {/* 3. Analytics & Financial Activity Container */}
      <section className="w-full bg-secondary/10" data-controller-name="Trend Analysis & Transactions">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Left: Chart/Table */}
            <Card className="lg:col-span-2 bg-card border-border shadow-xs flex flex-col h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-header font-semibold">Sales vs. Expenses Trends</CardTitle>
                <Badge variant="outline" className="font-body text-[10px] uppercase tracking-wider">Tabular View</Badge>
              </CardHeader>
              <CardContent className="flex-grow p-0">
                {state.chartLoading ? (
                  <div className="flex items-center justify-center h-64 text-muted-foreground">Loading trend data...</div>
                ) : state.chartData.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                    <Activity className="w-8 h-8 mb-2 opacity-20" />
                    <span>No data for selected period</span>
                  </div>
                ) : (
                  <ScrollArea className="h-[400px]">
                    <Table>
                      <TableHeader className="bg-muted/50 sticky top-0 z-10">
                        <TableRow>
                          <TableHead className="font-header">Date</TableHead>
                          <TableHead className="font-header text-right">Sales ($)</TableHead>
                          <TableHead className="font-header text-right">Expenses ($)</TableHead>
                          <TableHead className="font-header text-right">Margin (%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.chartData.map((dp) => (
                          <TableRow key={dp.date} className="hover:bg-secondary/20 transition-colors">
                            <TableCell className="font-body font-medium">{dp.date}</TableCell>
                            <TableCell className="font-body text-right text-success font-semibold">{dp.sales.toLocaleString()}</TableCell>
                            <TableCell className="font-body text-right text-destructive font-semibold">{dp.expenses.toLocaleString()}</TableCell>
                            <TableCell className="font-body text-right text-muted-foreground">
                              {((dp.sales - dp.expenses) / (dp.sales || 1) * 100).toFixed(1)}%
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>

            {/* Right: Payment Feed */}
            <Card className="bg-card border-border shadow-xs flex flex-col h-full">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-header font-semibold flex items-center justify-between">
                  Recent Activity
                  <Button variant="ghost" size="sm" className="text-primary text-xs h-7 px-2" onClick={handlers.navigation.toRevenueList}>View All</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {state.paymentLoading ? (
                  <div className="p-4 space-y-4">
                    {[1,2,3,4].map(i => <div key={i} className="h-12 bg-muted/20 animate-pulse rounded" />)}
                  </div>
                ) : state.paymentFeed.length === 0 ? (
                  <div className="p-12 text-center text-muted-foreground text-sm">No recent transactions.</div>
                ) : (
                  <ScrollArea className="h-[400px]">
                    <div className="divide-y divide-border">
                      {state.paymentFeed.map((payment) => (
                        <div key={payment.activity_id} className="p-4 hover:bg-accent/30 flex items-center justify-between gap-3 group">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${payment.direction === 'INBOUND' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                              {payment.direction === 'INBOUND' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold truncate max-w-[120px]">{payment.entity_name}</span>
                              <span className="text-[10px] text-muted-foreground">{new Date(payment.timestamp).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className={`text-sm font-bold ${payment.direction === 'INBOUND' ? 'text-success' : 'text-foreground'}`}>
                              {payment.direction === 'INBOUND' ? '+' : '-'}{payment.amount.toLocaleString()}
                            </span>
                            <Badge variant="secondary" className="text-[9px] px-1.5 py-0 h-4 uppercase">{payment.method}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Factory Operations Overview Container */}
      <section className="w-full" data-controller-name="Operational Execution Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {/* Workflow Card */}
            <Card className="flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-md font-header flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-primary" />
                  Order Workflow Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                {state.workflowLoading ? (
                  <div className="space-y-2 animate-pulse">
                    {[1,2,3].map(i => <div key={i} className="h-10 bg-muted/20 rounded" />)}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {state.orderWorkflow.map((ow) => (
                      <div key={ow.status} className="flex items-center justify-between p-2 rounded-md border border-border bg-secondary/5 hover:bg-secondary/10 transition-colors">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase text-muted-foreground font-semibold">{ORDER_STATUS_LABELS[ow.status]}</span>
                          <span className="text-lg font-bold">{ow.count}</span>
                        </div>
                        <Button variant="outline" size="sm" className="h-7 text-[10px]" onClick={() => handlers.viewOrderStatus(ow.status)}>Details</Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Inventory Alerts */}
            <Card className="flex flex-col border-destructive/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-md font-header flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  Critical Stock Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <ScrollArea className="h-[280px] pr-2">
                  {state.alertsLoading ? (
                    <div className="space-y-3 animate-pulse">
                      {[1,2,3].map(i => <div key={i} className="h-14 bg-muted/20 rounded" />)}
                    </div>
                  ) : state.inventoryAlerts.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-muted-foreground italic text-sm">No current alerts.</div>
                  ) : (
                    <div className="space-y-3">
                      {state.inventoryAlerts.map((alert) => (
                        <div key={alert.item_id} className="p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-all">
                          <div className="flex justify-between items-start mb-2">
                            <Badge className={alert.severity === 'OUT_OF_STOCK' ? 'bg-destructive text-destructive-foreground' : 'bg-warning text-warning-foreground'}>
                              {ALERT_SEVERITY_LABELS[alert.severity]}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">SKU: {alert.item_code}</span>
                          </div>
                          <div className="text-sm font-semibold truncate mb-2">{alert.item_name}</div>
                          <div className="flex items-center justify-between gap-2">
                             <div className="text-xs text-muted-foreground">
                                Stock: <span className="text-foreground font-bold">{alert.current_quantity}</span> / Min: {alert.threshold}
                             </div>
                             <Button size="sm" className="h-7 text-[10px] bg-primary text-primary-foreground" onClick={() => handlers.handleReplenish(alert)}>Replenish</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Floor Snapshot */}
            <Card className="flex flex-col">
              <CardHeader className="pb-3 px-4">
                <CardTitle className="text-md font-header">Floor Operations Snapshot</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <Tabs defaultValue="ATTENDANCE" className="w-full">
                  <TabsList className="w-full grid grid-cols-2 rounded-none bg-muted/30 border-y border-border">
                    <TabsTrigger value="ATTENDANCE" className="data-[state=active]:bg-card rounded-none border-r border-border h-10">Attendance</TabsTrigger>
                    <TabsTrigger value="PRODUCTION" className="data-[state=active]:bg-card rounded-none h-10">Production</TabsTrigger>
                  </TabsList>
                  <TabsContent value="ATTENDANCE" className="p-4 mt-0">
                    {state.floorLoading ? (
                      <div className="grid grid-cols-2 gap-2">
                        {[1,2,3,4].map(i => <div key={i} className="h-14 bg-muted/20 rounded" />)}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3">
                        <AttendanceBox label="Present" count={state.attendance?.present || 0} variant="success" />
                        <AttendanceBox label="Absent" count={state.attendance?.absent || 0} variant="destructive" />
                        <AttendanceBox label="Late" count={state.attendance?.late || 0} variant="warning" />
                        <AttendanceBox label="On Leave" count={state.attendance?.onLeave || 0} variant="secondary" />
                      </div>
                    )}
                  </TabsContent>
                  <TabsContent value="PRODUCTION" className="p-0 mt-0">
                    <ScrollArea className="h-[250px]">
                      {state.floorLoading ? (
                        <div className="p-4 space-y-2">
                          {[1,2].map(i => <div key={i} className="h-12 bg-muted/20 rounded" />)}
                        </div>
                      ) : state.production.length === 0 ? (
                        <div className="p-12 text-center text-muted-foreground text-xs italic">No active production runs.</div>
                      ) : (
                        <div className="divide-y divide-border">
                          {state.production.map((prod) => (
                            <div key={prod.production_id} className="p-4">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-bold truncate pr-4">{prod.product_name}</span>
                                <Badge className="text-[9px] px-1 py-0">{PRODUCTION_STATUS_LABELS[prod.status]}</Badge>
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-muted-foreground">
                                  <span>Progress: {Math.round((prod.produced_qty / (prod.planned_qty || 1)) * 100)}%</span>
                                  <span>{prod.produced_qty} / {prod.planned_qty}</span>
                                </div>
                                <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-primary h-full transition-all duration-500" 
                                    style={{ width: `${(prod.produced_qty / (prod.planned_qty || 1)) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. System Navigation Directory Container */}
      <section className="w-full border-t border-border bg-card/30" data-controller-name="Central Access Directory">
        <div className="container mx-auto px-8 py-12">
          <div className="flex items-center gap-3 mb-8">
            <Separator className="flex-grow" />
            <span className="text-xs font-header font-bold uppercase tracking-[0.2em] text-muted-foreground">Quick Access Modules</span>
            <Separator className="flex-grow" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            <NavGroup title="CRM & Sales" icon={<Users className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toCustomerList()}>Customers</NavButton>
              <NavButton onClick={() => handlers.navigation.toOrderList()}>Sales Orders</NavButton>
              <NavButton onClick={() => handlers.navigation.toReturnList()}>Returns Management</NavButton>
            </NavGroup>

            <NavGroup title="Inventory" icon={<Package className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toSupplierList()}>Suppliers</NavButton>
              <NavButton onClick={() => handlers.navigation.toRawMaterialList()}>Raw Materials</NavButton>
              <NavButton onClick={() => handlers.navigation.toMaterialPurchaseList()}>Purchases</NavButton>
              <NavButton onClick={() => handlers.navigation.toFinalProductList()}>Final Products</NavButton>
              <NavButton onClick={() => handlers.navigation.toInventoryMovementLog()}>Movement Logs</NavButton>
              <NavButton onClick={() => handlers.navigation.toDamagedInventoryList()}>Waste & Damages</NavButton>
            </NavGroup>

            <NavGroup title="Production" icon={<Activity className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toProductionOrderList()}>Production Orders</NavButton>
              <NavButton onClick={() => handlers.navigation.toAttendanceDashboard()}>Floor Attendance</NavButton>
            </NavGroup>

            <NavGroup title="HR & Finance" icon={<Briefcase className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toEmployeeList()}>Staff Profiles</NavButton>
              <NavButton onClick={() => handlers.navigation.toPayrollList()}>Payroll Processing</NavButton>
              <NavButton onClick={() => handlers.navigation.toExpenseList()}>Expense Tracking</NavButton>
              <NavButton onClick={() => handlers.navigation.toRevenueList()}>Revenue Records</NavButton>
              <NavButton onClick={() => handlers.navigation.toProfitLossReport()}>Financial Reports</NavButton>
            </NavGroup>

            <NavGroup title="Analytics & Reports" icon={<ClipboardList className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toSalesReports()}>Sales Analytics</NavButton>
              <NavButton onClick={() => handlers.navigation.toInventoryReports()}>Inventory Audits</NavButton>
              <NavButton onClick={() => handlers.navigation.toAuditLogs()}>System Audit Logs</NavButton>
            </NavGroup>

            <NavGroup title="Administration" icon={<RefreshCcw className="w-4 h-4" />}>
              <NavButton onClick={() => handlers.navigation.toUserManagement()}>User Management</NavButton>
              <NavButton onClick={() => handlers.navigation.toGeneralSettings()}>System Settings</NavButton>
              <NavButton onClick={() => handlers.navigation.toBackupRestore()}>Backups & Restore</NavButton>
            </NavGroup>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Internal Sub-components for strict UI consistency **/

const KpiCard = ({ title, value, growth, icon }: { title: string, value: number, growth: number, icon: React.ReactNode }) => (
  <Card className="bg-card border-border border-l-4 border-l-primary/50 hover:shadow-md transition-all group">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-xs font-header font-semibold text-muted-foreground uppercase tracking-wider group-hover:text-primary transition-colors">
        {title}
      </CardTitle>
      <div className="opacity-70 group-hover:opacity-100 transition-opacity">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-header font-bold tracking-tight mb-1">
        ${value.toLocaleString()}
      </div>
      <div className="flex items-center gap-2">
        {growth > 0 ? (
          <div className="flex items-center gap-1 font-body text-[10px] font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded">
            <TrendingUp className="w-3 h-3" />
            <span>+{growth}%</span>
          </div>
        ) : growth < 0 ? (
          <div className="flex items-center gap-1 font-body text-[10px] font-semibold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">
            <TrendingDown className="w-3 h-3" />
            <span>{growth}%</span>
          </div>
        ) : (
          <div className="text-[10px] text-muted-foreground">0%</div>
        )}
        <span className="text-[10px] text-muted-foreground italic">vs prev. period</span>
      </div>
    </CardContent>
  </Card>
);

const AttendanceBox = ({ label, count, variant }: { label: string, count: number, variant: 'success' | 'destructive' | 'warning' | 'secondary' }) => {
  const styles = {
    success: 'bg-success/10 text-success border-success/20',
    destructive: 'bg-destructive/10 text-destructive border-destructive/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    secondary: 'bg-secondary/20 text-muted-foreground border-border'
  };
  return (
    <div className={`flex flex-col p-3 rounded-lg border ${styles[variant]}`}>
      <span className="text-[10px] font-semibold uppercase">{label}</span>
      <span className="text-xl font-bold">{count}</span>
    </div>
  );
};

const NavGroup = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <div className="space-y-4">
    <h3 className="text-xs font-header font-bold flex items-center gap-2 text-foreground">
      {icon}
      {title}
    </h3>
    <div className="flex flex-col gap-1 border-l border-border ml-2 pl-4">
      {children}
    </div>
  </div>
);

const NavButton = ({ onClick, children }: { onClick: () => void, children: React.ReactNode }) => (
  <Button 
    variant="link" 
    onClick={onClick} 
    className="h-auto p-0 text-muted-foreground hover:text-primary justify-start font-body text-[13px] hover:no-underline flex items-center group"
  >
    <ChevronRight className="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-all -ml-1" />
    {children}
  </Button>
);
