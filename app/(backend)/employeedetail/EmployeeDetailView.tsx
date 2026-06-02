'use client'

import React from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  ShieldAlert, 
  Edit3, 
  QrCode, 
  MoreHorizontal, 
  Eye, 
  EyeOff, 
  Building2, 
  Briefcase, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LifeBuoy,
  CreditCard
} from 'lucide-react'
import EditableImg from '@/@base/EditableImg'
import type { EmployeeDetailState, EmployeeDetailHandlers } from '@/backend/hooks/useEmployeeDetail'

interface Props {
  state: EmployeeDetailState
  handlers: EmployeeDetailHandlers
}

export const EmployeeDetailView = ({ state, handlers }: Props) => {
  const { 
    detail, 
    kpi, 
    attendanceData, 
    payrollData, 
    loadingDetail, 
    loadingKpi, 
    loadingAttendance, 
    loadingPayroll, 
    attendancePage, 
    payrollPage, 
    pageSize,
    showSensitive, 
    statusDialogOpen, 
    targetStatus, 
    updatingStatus, 
    isInactiveOrTerminated,
    labels 
  } = state

  if (loadingDetail && !detail) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!detail) return null

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* SECTION: Global Warning Banner */}
      {isInactiveOrTerminated && (
        <section data-controller-name="Status Warning Banner" className="w-full bg-destructive/10 border-b border-destructive/20">
          <div className="container mx-auto px-8 py-3">
            <Alert variant="destructive" className="border-none bg-transparent p-0 shadow-none">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle className="font-header font-semibold">Employee Record Locked</AlertTitle>
              <AlertDescription className="text-xs opacity-90">
                This record is currently marked as {labels.employeeStatus[detail.employee_status]}. Attendance logs and payroll generations are suspended for this account.
              </AlertDescription>
            </Alert>
          </div>
        </section>
      )}

      {/* SECTION: Page Header */}
      <section data-controller-name="Employee Page Header" className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-medium">
                <span>Employee Directory</span>
                <span>/</span>
                <span className="text-foreground">{detail.employee_fullName}</span>
              </div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-header font-bold tracking-tight">
                  <span className="text-muted-foreground mr-2">#{detail.employee_code}</span>
                  {detail.employee_fullName}
                </h1>
                <Badge 
                  variant={detail.employee_status === 'ACTIVE' ? 'default' : 'secondary'}
                  className={detail.employee_status === 'ACTIVE' ? 'bg-success hover:bg-success text-success-foreground' : 'bg-muted text-muted-foreground'}
                >
                  {labels.employeeStatus[detail.employee_status]}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="h-9 gap-2"
                onClick={handlers.handleEditProfile}
              >
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="h-9 gap-2"
                onClick={handlers.handleDownloadQr}
              >
                <QrCode className="h-4 w-4" />
                QR Code
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" size="sm" className="h-9 w-9 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => handlers.handleOpenStatusDialog('ACTIVE')} disabled={detail.employee_status === 'TERMINATED'}>
                    Mark as Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handlers.handleOpenStatusDialog('ON_LEAVE')} disabled={detail.employee_status === 'TERMINATED'}>
                    Mark as On Leave
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handlers.handleOpenStatusDialog('INACTIVE')} disabled={detail.employee_status === 'TERMINATED'}>
                    Suspend Employee
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handlers.handleOpenStatusDialog('TERMINATED')} 
                    disabled={detail.employee_status === 'TERMINATED'}
                    className="text-destructive focus:text-destructive"
                  >
                    Terminate Employment
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Main Dashboard Content */}
      <section data-controller-name="Employee Management Dashboard" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: Core Identity & HR */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              
              {/* Identity Card */}
              <Card className="overflow-hidden border-border shadow-xs">
                <div className="h-24 bg-gradient-to-r from-primary/20 to-secondary border-b border-border" />
                <CardHeader className="relative pt-0 px-6 pb-4">
                  <div className="absolute -top-12 left-6 ring-4 ring-card rounded-full overflow-hidden w-24 h-24 bg-muted">
                    <EditableImg 
                      propKey="employee_avatar" 
                      keywords={detail.employee_profileImageUrl || detail.employee_fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pt-14 space-y-1">
                    <CardTitle className="text-xl font-header">{detail.employee_fullName}</CardTitle>
                    <CardDescription className="flex items-center gap-1.5 font-medium text-primary">
                      <Briefcase className="h-3.5 w-3.5" />
                      {detail.employee_position}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4 border-t border-border/50 space-y-4">
                  <div className="grid gap-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Building2 className="h-4 w-4" /> Department
                      </span>
                      <span className="font-medium">{detail.employee_department}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <User className="h-4 w-4" /> National ID
                      </span>
                      <span className="font-mono text-xs">{detail.employee_nationalId}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* QR Access Card */}
              <Card className="bg-muted/30 border-dashed">
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Access Token</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex flex-col items-center text-center">
                  <div className="bg-white p-2 rounded-lg mb-3 shadow-sm">
                     {/* Simulated QR Visual */}
                    <div className="w-32 h-32 bg-slate-900 flex items-center justify-center rounded">
                      <QrCode className="text-white w-20 h-20 opacity-90" />
                    </div>
                  </div>
                  <p className="font-mono text-lg font-bold tracking-[0.2em]">{detail.employee_code}</p>
                  <p className="text-[10px] text-muted-foreground mt-1 uppercase">Scan for hardware check-in</p>
                </CardContent>
              </Card>

              {/* Compensation Card */}
              <Card className="shadow-xs">
                <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
                  <CardTitle className="text-sm font-header uppercase tracking-wider text-muted-foreground">Financial & Tenure</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2 text-xs" 
                    onClick={handlers.handleToggleSensitiveData}
                  >
                    {showSensitive ? <EyeOff className="h-3.5 w-3.5 mr-1" /> : <Eye className="h-3.5 w-3.5 mr-1" />}
                    {showSensitive ? 'Mask' : 'Reveal'}
                  </Button>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-4">
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between p-3 bg-card border border-border rounded-md">
                      <span className="text-xs text-muted-foreground">Hire Date</span>
                      <span className="text-sm font-medium">{handlers.extractDate(detail.employee_hireDate)}</span>
                    </div>
                    
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Base Salary</span>
                        <span className="font-mono font-semibold">
                          {showSensitive ? handlers.formatCurrency(detail.employee_baseSalary) : '••••••'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Allowances</span>
                        <span className="font-mono font-semibold">
                          {showSensitive ? handlers.formatCurrency(detail.employee_allowances) : '••••••'}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-border flex justify-between items-end">
                        <span className="text-xs font-bold uppercase text-primary">Total Target</span>
                        <span className="text-lg font-bold font-mono text-primary">
                          {showSensitive ? handlers.formatCurrency(detail.employee_totalTargetCompensation) : '••••••'}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="border-warning/20 bg-warning/5">
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-sm font-header uppercase tracking-wider flex items-center gap-2 text-warning">
                    <LifeBuoy className="h-4 w-4" /> Emergency Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-3">
                  <div className="grid gap-3 text-sm">
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">Primary Contact</div>
                      <div className="font-semibold">{detail.employee_emergencyContactName || 'Not Specified'}</div>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2 text-muted-foreground">
                         <Phone className="h-4 w-4" />
                         <span>{detail.employee_emergencyContactPhone || '-'}</span>
                       </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* RIGHT COLUMN: Operational Overview */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              
              {/* Shift Overview Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader className="p-5 pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Assigned Shift
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0">
                    {detail.shift_name ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xl font-bold">{detail.shift_startTime} — {detail.shift_endTime}</div>
                          <div className="text-sm text-muted-foreground font-medium">{detail.shift_name} ({detail.shift_code})</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 mb-1">{detail.shift_workingHours}h Workday</Badge>
                          <div className="text-[10px] text-muted-foreground uppercase">Mon - Fri Standard</div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground italic py-2">No shift assigned. Using factory defaults.</div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="p-5 pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Policy Graces</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0 flex gap-4">
                    <div className="flex-1 p-2 rounded bg-muted/50 border border-border">
                      <div className="text-[10px] text-muted-foreground uppercase font-bold">Late Grace</div>
                      <div className="text-lg font-bold">{detail.shift_lateGraceMinutes || 0} <span className="text-xs font-normal">min</span></div>
                    </div>
                    <div className="flex-1 p-2 rounded bg-muted/50 border border-border">
                      <div className="text-[10px] text-muted-foreground uppercase font-bold">Early Leave</div>
                      <div className="text-lg font-bold">{detail.shift_earlyLeaveMinutes || 0} <span className="text-xs font-normal">min</span></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Attendance KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Present Days', value: kpi?.kpi_presentDays, prev: kpi?.kpi_prevPresentDays, color: 'text-success' },
                  { label: 'Absent Days', value: kpi?.kpi_absentDays, prev: kpi?.kpi_prevAbsentDays, color: 'text-destructive' },
                  { label: 'Late/Early Hours', value: kpi?.kpi_lateHours, prev: kpi?.kpi_prevLateHours, color: 'text-warning' }
                ].map((item, idx) => (
                  <Card key={idx} className="shadow-xs overflow-hidden relative">
                    <CardContent className="p-5">
                      <div className="text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-tight">{item.label}</div>
                      {loadingKpi ? (
                        <div className="h-8 w-20 bg-muted animate-pulse rounded" />
                      ) : (
                        <div className="flex items-end justify-between">
                          <div className={`text-2xl font-bold font-header ${item.color}`}>{item.value ?? 0}</div>
                          <div className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted/50">
                            {Number(item.value) >= Number(item.prev) ? <TrendingUp className="h-3 w-3 text-success" /> : <TrendingDown className="h-3 w-3 text-destructive" />}
                            <span className="text-muted-foreground">Prev: {item.prev ?? 0}</span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                    <div className={`absolute bottom-0 left-0 w-full h-[2px] opacity-20 ${item.color.replace('text-', 'bg-')}`} />
                  </Card>
                ))}
              </div>

              {/* Data History Tabs */}
              <Tabs defaultValue="attendance" className="w-full">
                <TabsList className="grid w-full grid-cols-2 h-12 p-1 bg-muted/50 border border-border">
                  <TabsTrigger value="attendance" className="text-sm font-semibold h-full data-[state=active]:bg-card data-[state=active]:shadow-sm">
                    Recent Attendance
                  </TabsTrigger>
                  <TabsTrigger value="payroll" className="text-sm font-semibold h-full data-[state=active]:bg-card data-[state=active]:shadow-sm">
                    Payroll History
                  </TabsTrigger>
                </TabsList>

                {/* Tab: Attendance */}
                <TabsContent value="attendance" className="mt-4 space-y-4">
                  <Card className="border-border shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between p-6">
                      <div className="space-y-1">
                        <CardTitle className="text-lg font-header">Monthly Log</CardTitle>
                        <CardDescription>Daily check-in and check-out tracking</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" className="h-8 gap-2" onClick={handlers.handleViewFullAttendance}>
                        Full Logs <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="border-t border-border overflow-x-auto">
                        <Table>
                          <TableHeader className="bg-muted/30">
                            <TableRow>
                              <TableHead className="w-[120px] pl-6 font-bold text-xs uppercase">Date</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Timing</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Status</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Method</TableHead>
                              <TableHead className="pr-6 text-right font-bold text-xs uppercase">Variance</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {loadingAttendance ? (
                              Array.from({ length: 3 }).map((_, i) => (
                                <TableRow key={i}>
                                  <TableCell colSpan={5} className="h-12 animate-pulse bg-muted/10" />
                                </TableRow>
                              ))
                            ) : attendanceData?.list.length === 0 ? (
                              <TableRow>
                                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">No recent activity recorded.</TableCell>
                              </TableRow>
                            ) : (
                              attendanceData?.list.map(record => (
                                <TableRow key={record.attendance_id} className="hover:bg-muted/20 transition-colors">
                                  <TableCell className="pl-6 font-medium text-sm">
                                    {handlers.extractDate(record.attendance_date)}
                                  </TableCell>
                                  <TableCell>
                                    <div className="flex flex-col">
                                      <span className="text-sm font-mono">{handlers.extractTime(record.attendance_checkInAt) || '--:--'}</span>
                                      <span className="text-[10px] text-muted-foreground">Checkout: {handlers.extractTime(record.attendance_checkOutAt) || '--:--'}</span>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <Badge variant="outline" className={`font-semibold border-none bg-muted/50 ${
                                      record.attendance_status === 'PRESENT' ? 'text-success' : 
                                      record.attendance_status === 'ABSENT' ? 'text-destructive' : 'text-warning'
                                    }`}>
                                      {labels.attendanceStatus[record.attendance_status]}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-xs font-medium text-muted-foreground">
                                    {labels.attendanceMethod[record.attendance_method]}
                                  </TableCell>
                                  <TableCell className="pr-6 text-right font-mono text-xs">
                                    <div className="flex flex-col items-end">
                                      <span className={record.attendance_lateHours > 0 ? 'text-warning' : 'text-muted-foreground'}>L: {record.attendance_lateHours}h</span>
                                      <span className={record.attendance_earlyLeaveHours > 0 ? 'text-destructive' : 'text-muted-foreground'}>E: {record.attendance_earlyLeaveHours}h</span>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between p-4 border-t border-border bg-muted/5">
                      <p className="text-xs text-muted-foreground">
                        Showing page {attendancePage}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0" 
                          disabled={attendancePage <= 1}
                          onClick={() => handlers.setAttendancePage(p => p - 1)}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          disabled={!attendanceData || attendancePage * pageSize >= attendanceData.total}
                          onClick={() => handlers.setAttendancePage(p => p + 1)}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </TabsContent>

                {/* Tab: Payroll */}
                <TabsContent value="payroll" className="mt-4">
                  <Card className="border-border shadow-md">
                    <CardHeader className="p-6">
                      <CardTitle className="text-lg font-header">Financial Ledger</CardTitle>
                      <CardDescription>Historical salary payments and deductions</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="border-t border-border">
                        <Table>
                          <TableHeader className="bg-muted/30">
                            <TableRow>
                              <TableHead className="pl-6 font-bold text-xs uppercase">Period</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Earnings</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Deductions</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Final</TableHead>
                              <TableHead className="font-bold text-xs uppercase">Status</TableHead>
                              <TableHead className="pr-6 text-right font-bold text-xs uppercase">Action</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {loadingPayroll ? (
                              Array.from({ length: 3 }).map((_, i) => (
                                <TableRow key={i}>
                                  <TableCell colSpan={6} className="h-12 animate-pulse bg-muted/10" />
                                </TableRow>
                              ))
                            ) : payrollData?.list.length === 0 ? (
                              <TableRow>
                                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">No payroll records found.</TableCell>
                              </TableRow>
                            ) : (
                              payrollData?.list.map(record => (
                                <TableRow key={record.payroll_id} className="hover:bg-muted/20 transition-colors">
                                  <TableCell className="pl-6 font-bold">
                                    {record.payroll_periodMonth < 10 ? `0${record.payroll_periodMonth}` : record.payroll_periodMonth}/{record.payroll_periodYear}
                                  </TableCell>
                                  <TableCell className="text-sm font-mono text-muted-foreground">
                                    {handlers.formatCurrency(record.payroll_totalEarnings)}
                                  </TableCell>
                                  <TableCell className="text-sm font-mono text-destructive/80">
                                    -{handlers.formatCurrency(record.payroll_totalDeductions)}
                                  </TableCell>
                                  <TableCell className="text-sm font-mono font-bold text-success">
                                    {handlers.formatCurrency(record.payroll_finalSalary)}
                                  </TableCell>
                                  <TableCell>
                                    <Badge 
                                      variant={record.payroll_paymentStatus === 'PAID' ? 'default' : 'secondary'}
                                      className={record.payroll_paymentStatus === 'PAID' ? 'bg-success/10 text-success border-success/20 hover:bg-success/20' : ''}
                                    >
                                      {labels.payrollStatus[record.payroll_paymentStatus]}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="pr-6 text-right">
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="h-8 text-xs font-semibold"
                                      onClick={() => handlers.handleViewPayrollDetail(record.payroll_id)}
                                    >
                                      Details
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between p-4 border-t border-border bg-muted/5">
                      <p className="text-xs text-muted-foreground">
                        Page {payrollPage} of historical payouts
                      </p>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0" 
                          disabled={payrollPage <= 1}
                          onClick={() => handlers.setPayrollPage(p => p - 1)}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          disabled={!payrollData || payrollPage * pageSize >= payrollData.total}
                          onClick={() => handlers.setPayrollPage(p => p + 1)}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAY: Status Confirmation Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={handlers.setStatusDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <div className="mb-4 h-12 w-12 rounded-full bg-warning/10 flex items-center justify-center text-warning">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <DialogTitle className="font-header text-xl">Confirm Status Update</DialogTitle>
            <DialogDescription className="pt-2 text-sm leading-relaxed">
              Are you sure you want to change this employee&apos;s status to 
              <span className="font-bold text-foreground"> {targetStatus && labels.employeeStatus[targetStatus]}</span>? 
              This action may lock certain system features like automated payroll generation and bio-metric check-ins.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6">
            <Button 
              variant="outline" 
              onClick={() => handlers.setStatusDialogOpen(false)} 
              disabled={updatingStatus}
              className="flex-1 h-10"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.handleConfirmStatusUpdate} 
              disabled={updatingStatus}
              className="flex-1 h-10"
            >
              {updatingStatus ? 'Updating...' : 'Confirm Change'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
