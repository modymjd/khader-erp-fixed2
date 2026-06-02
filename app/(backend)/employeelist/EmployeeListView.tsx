'use client'

import React from 'react'
import { 
  Search, 
  Plus, 
  FileDown, 
  QrCode, 
  Eye, 
  EyeOff, 
  User, 
  Briefcase, 
  Clock, 
  History, 
  FileText, 
  Edit2, 
  MoreHorizontal,
  LayoutGrid,
  ShieldCheck,
  ShieldAlert,
  AlertCircle
} from "lucide-react"
import { toast } from "sonner"
import type { EmployeeListState, EmployeeListHandlers } from '@/backend/hooks/useEmployeeList'
import {
  Button,
  Input,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/backend/components/ui'
import EditableImg from '@/@base/EditableImg'
import { cn } from "@/lib/utils"

interface Props {
  state: EmployeeListState
  handlers: EmployeeListHandlers
}

export const EmployeeListView = ({ state, handlers }: Props) => {
  const {
    filterState,
    page,
    pageSize,
    loading,
    list,
    total,
    filterOptions,
    salaryVisible,
    statusDialogVisible,
    newStatus,
    isUpdatingStatus,
    employeeStatusLabels,
    accountStatusLabels
  } = state

  // Status mapping for visual semantics
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-success text-success-foreground'
      case 'TERMINATED': return 'bg-destructive text-destructive-foreground'
      case 'ON_LEAVE': return 'bg-warning text-warning-foreground'
      case 'INACTIVE': return 'bg-muted text-muted-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Module */}
      <section data-controller-name="Page Header Module" className="border-b border-border bg-card">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="font-header text-3xl font-bold tracking-tight">Employee Directory</h1>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none rounded-sm px-2 py-0.5 text-xs font-semibold">
                  {total} Active Personnel
                </Badge>
                <span className="text-xs text-muted-foreground">Industrial Matrix View</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="secondary" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9"
                onClick={() => toast.info('Export functionality placeholder')}
              >
                <FileDown className="mr-2 h-4 w-4" />
                Export Data
              </Button>
              <Button 
                variant="secondary" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9"
                onClick={() => toast.info('Batch Print functionality placeholder')}
              >
                <QrCode className="mr-2 h-4 w-4" />
                Batch Print QR
              </Button>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-9"
                onClick={handlers.navigateToCreate}
              >
                <Plus className="mr-2 h-4 w-4" />
                Register New Employee
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Command & Filter Bar Module */}
      <section data-controller-name="Command & Filter Bar" className="bg-background border-b border-border">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[300px]">
                <Input 
                  className="h-10 bg-card border-input focus:ring-1 focus:ring-primary px-4"
                  placeholder="Search by Employee Code, Name, or National ID..." 
                  value={filterState.keyword}
                  onChange={(e) => handlers.handleFilterChange('keyword', e.target.value)}
                />
              </div>

              <div className="w-[180px] flex-shrink-0">
                <Select value={filterState.department || '_all'} onValueChange={(val) => handlers.handleFilterChange('department', val === '_all' ? '' : val)}>
                  <SelectTrigger className="h-10 bg-card rounded-md">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="_all" className="rounded-md">All Departments</SelectItem>
                    {filterOptions.departments.map(dept => (
                      <SelectItem key={dept} value={dept} className="rounded-md">{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[180px] flex-shrink-0">
                <Select value={filterState.position || '_all'} onValueChange={(val) => handlers.handleFilterChange('position', val === '_all' ? '' : val)}>
                  <SelectTrigger className="h-10 bg-card rounded-md">
                    <SelectValue placeholder="All Positions" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="_all" className="rounded-md">All Positions</SelectItem>
                    {filterOptions.positions.map(pos => (
                      <SelectItem key={pos} value={pos} className="rounded-md">{pos}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[180px] flex-shrink-0">
                <Select value={filterState.shiftId || '_all'} onValueChange={(val) => handlers.handleFilterChange('shiftId', val === '_all' ? '' : val)}>
                  <SelectTrigger className="h-10 bg-card rounded-md">
                    <SelectValue placeholder="All Shifts" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="_all" className="rounded-md">All Shifts</SelectItem>
                    {filterOptions.shifts.map(shift => (
                      <SelectItem key={shift.id} value={shift.id} className="rounded-md">{shift.name} ({shift.code})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[160px] flex-shrink-0">
                <Select value={filterState.status || '_all'} onValueChange={(val) => handlers.handleFilterChange('status', val === '_all' ? '' : val)}>
                  <SelectTrigger className="h-10 bg-card rounded-md">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="_all" className="rounded-md">All Statuses</SelectItem>
                    {Object.entries(employeeStatusLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="rounded-md">{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="peer h-4 w-4 appearance-none rounded-sm border border-input bg-card checked:bg-primary checked:border-primary transition-all cursor-pointer"
                      checked={filterState.missingQrCode}
                      onChange={(e) => handlers.handleFilterChange('missingQrCode', e.target.checked)} 
                    />
                    <div className="absolute text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none text-[10px]">✓</div>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Missing QR Code</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="peer h-4 w-4 appearance-none rounded-sm border border-input bg-card checked:bg-primary checked:border-primary transition-all cursor-pointer"
                      checked={filterState.unlinkedAccount}
                      onChange={(e) => handlers.handleFilterChange('unlinkedAccount', e.target.checked)} 
                    />
                    <div className="absolute text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none text-[10px]">✓</div>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Unlinked System Account</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  className="text-muted-foreground hover:text-foreground hover:bg-accent h-9 px-4"
                  onClick={handlers.handleClearFilters}
                >
                  Clear Filters
                </Button>
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-6 font-semibold"
                  onClick={handlers.handleApplyFilters}
                >
                  Apply Matrix Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Data Grid Module */}
      <section data-controller-name="Employee Matrix" className="bg-background">
        <div className="container mx-auto px-8 py-8">
          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-xs">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-[400px] gap-3 text-muted-foreground">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-sm font-medium">Synchronizing Employee Data...</p>
              </div>
            ) : list.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px] gap-2 text-muted-foreground">
                <AlertCircle className="h-10 w-10 opacity-20" />
                <p className="text-lg font-medium">No results match your criteria</p>
                <Button variant="link" onClick={handlers.handleClearFilters} className="text-primary">Reset all filters</Button>
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="w-[300px] font-bold text-foreground">Employee Profile & ID</TableHead>
                    <TableHead className="w-[200px] font-bold text-foreground">System Trust</TableHead>
                    <TableHead className="w-[200px] font-bold text-foreground">Organizational Unit</TableHead>
                    <TableHead className="w-[220px] font-bold text-foreground">Shift / Ops</TableHead>
                    <TableHead className="w-[180px] font-bold text-foreground">Financials</TableHead>
                    <TableHead className="w-[140px] font-bold text-foreground text-center">State</TableHead>
                    <TableHead className="w-[100px] font-bold text-foreground text-right pr-6">Command</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map(emp => (
                    <TableRow key={emp.employeeId} className="border-b border-border/50 hover:bg-accent/5 transition-colors group">
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border">
                            <EditableImg 
                              propKey={`emp_avatar_${emp.employeeId}`}
                              keywords={emp.profileImageUrl || "industrial worker avatar"}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-foreground truncate">{emp.fullName}</span>
                            <span className="text-xs font-mono text-muted-foreground tracking-tighter">ID: {emp.employeeCode}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2">
                            {emp.hasLinkedAccount ? (
                              <ShieldCheck className="h-3.5 w-3.5 text-success" />
                            ) : (
                              <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
                            )}
                            <span className="text-xs font-medium">
                              {emp.hasLinkedAccount ? (emp.accountStatus ? accountStatusLabels[emp.accountStatus] : 'Linked') : 'Unlinked Account'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <QrCode className={cn("h-3.5 w-3.5", emp.hasQrCode ? "text-primary" : "text-muted-foreground")} />
                            <span className="text-xs font-medium">
                              {emp.hasQrCode ? 'QR Active' : 'QR Missing'}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold flex items-center gap-1.5">
                            <LayoutGrid className="h-3 w-3 text-primary" />
                            {emp.department}
                          </span>
                          <span className="text-xs text-muted-foreground pl-4.5">{emp.position}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {emp.shift ? (
                          <div className="flex flex-col">
                            <span className="text-sm font-medium flex items-center gap-1.5">
                              <Clock className="h-3 w-3 text-warning" />
                              {emp.shift.shiftName}
                            </span>
                            <span className="text-xs text-muted-foreground pl-4.5">{emp.shift.startTime} - {emp.shift.endTime}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-destructive font-medium italic">Unassigned Shift</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sm">
                            {salaryVisible[emp.employeeId] ? `$${emp.baseSalary.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '••••••••'}
                          </span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => handlers.toggleSalaryVisibility(emp.employeeId)}
                          >
                            {salaryVisible[emp.employeeId] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={cn("rounded-sm font-bold text-[10px] uppercase px-2 py-0.5", getStatusBadgeVariant(emp.status))}>
                          {employeeStatusLabels[emp.status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                            title="View Detail"
                            onClick={() => handlers.navigateToDetail(emp.employeeId)}
                          >
                            <User className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                            title="Edit"
                            onClick={() => handlers.navigateToEdit(emp.employeeId)}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                            title="Attendance"
                            onClick={() => handlers.navigateToAttendance(emp.employeeId)}
                          >
                            <History className="h-4 w-4" />
                          </Button>
                          <div className="h-8 w-px bg-border mx-1" />
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                            onClick={() => handlers.openStatusDialog(emp.employeeId, emp.status)}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      </section>

      {/* 4. Footer & Pagination Module */}
      <section data-controller-name="Footer Controls" className="bg-card border-t border-border mt-auto">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-foreground">{(page - 1) * pageSize + (list.length > 0 ? 1 : 0)}</span> to <span className="font-bold text-foreground">{(page - 1) * pageSize + list.length}</span> of <span className="font-bold text-foreground">{total}</span> records
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground whitespace-nowrap">Matrix Density:</span>
                <Select value={pageSize.toString()} onValueChange={(val) => { handlers.setPageSize(Number(val)); handlers.setPage(1); }}>
                  <SelectTrigger className="h-8 w-[80px] bg-background text-xs rounded-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm">
                    <SelectItem value="20" className="rounded-sm text-xs">20 / pg</SelectItem>
                    <SelectItem value="50" className="rounded-sm text-xs">50 / pg</SelectItem>
                    <SelectItem value="100" className="rounded-sm text-xs">100 / pg</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="h-8 bg-secondary text-secondary-foreground disabled:opacity-30"
                  disabled={page <= 1} 
                  onClick={() => handlers.setPage(p => p - 1)}
                >
                  Previous
                </Button>
                <div className="h-8 px-4 flex items-center justify-center bg-background border border-border rounded-sm text-xs font-bold">
                  PAGE {page}
                </div>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="h-8 bg-secondary text-secondary-foreground disabled:opacity-30"
                  disabled={page * pageSize >= total} 
                  onClick={() => handlers.setPage(p => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Status Update Dialog */}
      <Dialog open={statusDialogVisible} onOpenChange={handlers.setStatusDialogVisible}>
        <DialogContent className="bg-card border-border sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle className="font-header text-xl">Operational Status Override</DialogTitle>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <div className="p-3 bg-muted/30 rounded-md border border-border flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">Security Protocol</p>
                <p className="text-xs text-muted-foreground">Changing employee status may affect system access permissions and payroll calculations immediately.</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">New Matrix Status</label>
              <Select 
                value={newStatus} 
                onValueChange={(val) => handlers.setNewStatus(val as any)}
              >
                <SelectTrigger className="h-11 bg-background border-input rounded-md">
                  <SelectValue placeholder="Select target status" />
                </SelectTrigger>
                <SelectContent className="rounded-md">
                  {Object.entries(employeeStatusLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key} className="rounded-md">{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="ghost" 
              className="text-muted-foreground hover:bg-accent h-10 px-6"
              onClick={() => handlers.setStatusDialogVisible(false)} 
              disabled={isUpdatingStatus}
            >
              Cancel
            </Button>
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-bold"
              onClick={handlers.handleUpdateStatusConfirm} 
              disabled={!newStatus || isUpdatingStatus}
            >
              {isUpdatingStatus ? "Updating..." : "Commit Change"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
