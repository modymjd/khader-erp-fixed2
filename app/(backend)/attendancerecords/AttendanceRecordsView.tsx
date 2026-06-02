'use client'

import React from 'react'
import { 
  FileDown, 
  Search, 
  Filter, 
  RefreshCw, 
  Users, 
  Clock, 
  Calendar, 
  AlertCircle,
  MoreVertical,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  History,
  Edit3
} from 'lucide-react'
import type { AttendanceStatus } from '@/backend/actions/AttendanceRecords'
import type { AttendanceRecordsState, AttendanceRecordsHandlers } from '@/backend/hooks/useAttendanceRecords'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import EditableImg from '@/@base/EditableImg'

interface Props {
  state: AttendanceRecordsState
  handlers: AttendanceRecordsHandlers
}

export const AttendanceRecordsView = ({ state, handlers }: Props) => {
  // Helper to format date strings
  const formatDate = (dateStr: string) => dateStr.split('T')[0]
  const formatTime = (timeStr: string | null) => timeStr ? new Date(timeStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'
  const formatFullDateTime = (dateTimeStr: string | null) => dateTimeStr ? new Date(dateTimeStr).toLocaleString() : '-'

  const getStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'PRESENT':
        return <Badge className="bg-success text-success-foreground hover:bg-success hover:text-success-foreground border-none px-2 py-0.5 font-medium">{state.STATUS_LABELS.PRESENT}</Badge>
      case 'LATE':
        return <Badge className="bg-warning text-warning-foreground hover:bg-warning hover:text-warning-foreground border-none px-2 py-0.5 font-medium">{state.STATUS_LABELS.LATE}</Badge>
      case 'ABSENT':
        return <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive hover:text-destructive-foreground border-none px-2 py-0.5 font-medium">{state.STATUS_LABELS.ABSENT}</Badge>
      case 'EARLY_LEAVE':
        return <Badge className="bg-info text-info-foreground hover:bg-info hover:text-info-foreground border-none px-2 py-0.5 font-medium">{state.STATUS_LABELS.EARLY_LEAVE}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card" data-controller-name="Attendance Header">
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground uppercase">
              Attendance Records
            </h1>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Manage workforce punctuality and shift compliance
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground flex items-center gap-2 font-medium">
              <FileDown className="w-4 h-4" />
              Export Data
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
              Bulk Action
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Advanced Filter & Control Module */}
      <section className="w-full bg-background" data-controller-name="Filter Controls">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-wrap items-end gap-4">
                <div className="flex-1 min-w-[200px] space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Employee</Label>
                  <Select 
                    value={state.localFilters.employee_id} 
                    onValueChange={(val) => handlers.handleFilterChange('employee_id', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-border">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-sm" value="all">All Employees</SelectItem>
                      {state.filterOptions.employees.map(opt => (
                        <SelectItem className="rounded-sm" key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 min-w-[200px] space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Department</Label>
                  <Select 
                    value={state.localFilters.department} 
                    onValueChange={(val) => handlers.handleFilterChange('department', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-border">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-sm" value="all">All Departments</SelectItem>
                      {state.filterOptions.departments.map(opt => (
                        <SelectItem className="rounded-sm" key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[180px] flex-shrink-0 space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Shift</Label>
                  <Select 
                    value={state.localFilters.shift_id} 
                    onValueChange={(val) => handlers.handleFilterChange('shift_id', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-border">
                      <SelectValue placeholder="All Shifts" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-sm" value="all">All Shifts</SelectItem>
                      {state.filterOptions.shifts.map(opt => (
                        <SelectItem className="rounded-sm" key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[160px] flex-shrink-0 space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</Label>
                  <Select 
                    value={state.localFilters.status} 
                    onValueChange={(val) => handlers.handleFilterChange('status', val)}
                  >
                    <SelectTrigger className="h-10 bg-muted/50 border-border">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-sm" value="all">All Status</SelectItem>
                      <SelectItem className="rounded-sm" value="PRESENT">{state.STATUS_LABELS.PRESENT}</SelectItem>
                      <SelectItem className="rounded-sm" value="LATE">{state.STATUS_LABELS.LATE}</SelectItem>
                      <SelectItem className="rounded-sm" value="ABSENT">{state.STATUS_LABELS.ABSENT}</SelectItem>
                      <SelectItem className="rounded-sm" value="EARLY_LEAVE">{state.STATUS_LABELS.EARLY_LEAVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[180px] flex-shrink-0 space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Start Date</Label>
                  <Input 
                    type="date" 
                    className="h-10 bg-muted/50 border-border px-3"
                    value={state.localFilters.start_date} 
                    onChange={e => handlers.handleFilterChange('start_date', e.target.value)} 
                  />
                </div>

                <div className="w-[180px] flex-shrink-0 space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">End Date</Label>
                  <Input 
                    type="date" 
                    className="h-10 bg-muted/50 border-border px-3"
                    value={state.localFilters.end_date} 
                    onChange={e => handlers.handleFilterChange('end_date', e.target.value)} 
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handlers.handleApplyFilters} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
                    Apply
                  </Button>
                  <Button variant="outline" onClick={handlers.handleClearFilters} className="h-10 px-6 border-border text-foreground hover:bg-accent hover:text-accent-foreground font-medium">
                    Clear
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. Filtered View Summary Ribbon */}
      {state.summaryData && (
        <section className="w-full bg-background" data-controller-name="Attendance Summary Ribbon">
          <div className="container mx-auto px-8 pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="bg-card border-border shadow-xs">
                <CardContent className="p-4 flex flex-col gap-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Total Records</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-foreground">{state.summaryData.total_records.toLocaleString()}</span>
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border shadow-xs">
                <CardContent className="p-4 flex flex-col gap-1">
                  <p className="text-xs font-bold text-success uppercase">Total Present</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-foreground">{state.summaryData.total_present.toLocaleString()}</span>
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border shadow-xs">
                <CardContent className="p-4 flex flex-col gap-1">
                  <p className="text-xs font-bold text-destructive uppercase">Total Absent</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-foreground">{state.summaryData.total_absent.toLocaleString()}</span>
                    <XCircle className="w-4 h-4 text-destructive" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border shadow-xs">
                <CardContent className="p-4 flex flex-col gap-1">
                  <p className="text-xs font-bold text-warning uppercase">Late Hours</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-foreground">{state.summaryData.total_late_hours.toFixed(1)}h</span>
                    <Clock className="w-4 h-4 text-warning" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border shadow-xs">
                <CardContent className="p-4 flex flex-col gap-1">
                  <p className="text-xs font-bold text-info uppercase">Early Leave</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-foreground">{state.summaryData.total_early_leave_hours.toFixed(1)}h</span>
                    <AlertTriangle className="w-4 h-4 text-info" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* 4. Primary Data Matrix */}
      <section className="w-full bg-background" data-controller-name="Attendance Matrix">
        <div className="container mx-auto px-8 pb-12">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="relative overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Employee</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Shift Context</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Time Tracking</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Variance</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-center">Status</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Notes</TableHead>
                      <TableHead className="py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.loading ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <RefreshCw className="w-8 h-8 animate-spin" />
                            <p className="text-sm font-medium">Synchronizing records...</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : state.listData.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <Search className="w-8 h-8" />
                            <p className="text-sm font-medium">No records matching your search criteria</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      state.listData.map((record) => (
                        <TableRow key={record.attendance_id} className="border-border hover:bg-muted/20 transition-colors">
                          <TableCell className="py-4">
                            <button 
                              onClick={() => handlers.handleEmployeeClick(record.employee_id)}
                              className="flex items-center gap-3 text-left hover:opacity-80 transition-opacity focus:outline-none"
                            >
                              <div className="w-9 h-9 rounded-full overflow-hidden border border-border bg-muted flex-shrink-0">
                                <EditableImg 
                                  propKey={`emp-${record.employee_id}`}
                                  keywords={record.employee_avatar || record.employee_name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-sm text-foreground line-clamp-1">{record.employee_name}</span>
                                <span className="text-xs text-muted-foreground font-mono">{record.employee_code}</span>
                              </div>
                            </button>
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex flex-col">
                              <span className="text-sm font-medium text-foreground">{formatDate(record.attendance_date)}</span>
                              <span className="text-xs text-muted-foreground">{record.shift_name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="w-4 text-success font-bold font-mono">IN:</span>
                                <span className="text-foreground">{formatFullDateTime(record.check_in_at)}</span>
                              </div>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="w-4 text-destructive font-bold font-mono">OUT:</span>
                                <span className="text-foreground">{formatFullDateTime(record.check_out_at)}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="py-4 text-right">
                            <div className="flex flex-col gap-0.5">
                              {record.late_hours > 0 && <span className="text-xs font-bold text-warning">+{record.late_hours.toFixed(2)}h Late</span>}
                              {record.early_leave_hours > 0 && <span className="text-xs font-bold text-info">-{record.early_leave_hours.toFixed(2)}h Early</span>}
                              {record.late_hours === 0 && record.early_leave_hours === 0 && <span className="text-xs text-muted-foreground">—</span>}
                            </div>
                          </TableCell>
                          <TableCell className="py-4 text-center">
                            {getStatusBadge(record.status)}
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex flex-col max-w-[150px]">
                              <span className="text-xs text-foreground truncate">{record.notes || '-'}</span>
                              {record.is_modified && (
                                <Badge variant="outline" className="mt-1 w-fit scale-90 origin-left border-warning/50 text-warning px-1 py-0 text-[10px]">
                                  MODIFIED
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="py-4 text-right">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handlers.handleOpenCorrect(record)}
                              className="text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
                            >
                              <Edit3 className="w-4 h-4 mr-2" />
                              Correct
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            
            {/* 5. Table Footer & View Controls */}
            <div className="border-t border-border p-4 bg-muted/20 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{Math.min(state.page * state.pageSize, state.total)}</span> of <span className="font-semibold text-foreground">{state.total}</span> records
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  disabled={state.page <= 1} 
                  onClick={() => handlers.handlePageChange(state.page - 1)}
                  className="border-border text-foreground font-medium"
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1 px-3">
                  <span className="text-sm font-semibold text-foreground">Page {state.page}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  disabled={state.page * state.pageSize >= state.total} 
                  onClick={() => handlers.handlePageChange(state.page + 1)}
                  className="border-border text-foreground font-medium"
                >
                  Next
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 6. Overlaid Interface: Attendance Correction Form */}
      <Dialog open={state.correctionModalOpen} onOpenChange={(open) => !open && handlers.handleCloseCorrect()}>
        <DialogContent className="sm:max-w-[600px] bg-card border-border p-0 overflow-hidden shadow-2xl">
          <DialogHeader className="p-6 bg-muted/30 border-b border-border">
            <DialogTitle className="text-xl font-display font-bold uppercase tracking-tight flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Modify Attendance Record
            </DialogTitle>
          </DialogHeader>

          {state.selectedRecord && (
            <div className="max-h-[70vh] overflow-y-auto">
              {/* Read-Only Context Panel */}
              <div className="px-6 py-4 bg-primary/5 grid grid-cols-3 gap-4 border-b border-border">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Employee</span>
                  <span className="text-sm font-semibold text-foreground truncate">{state.selectedRecord.employee_name}</span>
                  <span className="text-[10px] text-muted-foreground font-mono">{state.selectedRecord.employee_code}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Target Date</span>
                  <span className="text-sm font-semibold text-foreground">{formatDate(state.selectedRecord.attendance_date)}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Assigned Shift</span>
                  <span className="text-sm font-semibold text-foreground">{state.selectedRecord.shift_name}</span>
                </div>
              </div>

              {/* Editable Form Fields */}
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Override Check-In</Label>
                    <Input 
                      type="datetime-local" 
                      className="bg-muted/50 border-border h-10 px-3"
                      value={state.correctionForm.checkIn} 
                      onChange={e => handlers.handleCorrectionFormChange('checkIn', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Override Check-Out</Label>
                    <Input 
                      type="datetime-local" 
                      className="bg-muted/50 border-border h-10 px-3"
                      value={state.correctionForm.checkOut} 
                      onChange={e => handlers.handleCorrectionFormChange('checkOut', e.target.value)} 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Manual Status Override</Label>
                  <Select 
                    value={state.correctionForm.status} 
                    onValueChange={(val) => handlers.handleCorrectionFormChange('status', val as AttendanceStatus)}
                  >
                    <SelectTrigger className="bg-muted/50 border-border h-10 rounded-md">
                      <SelectValue placeholder="Select final status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem className="rounded-sm" value="PRESENT">{state.STATUS_LABELS.PRESENT}</SelectItem>
                      <SelectItem className="rounded-sm" value="LATE">{state.STATUS_LABELS.LATE}</SelectItem>
                      <SelectItem className="rounded-sm" value="ABSENT">{state.STATUS_LABELS.ABSENT}</SelectItem>
                      <SelectItem className="rounded-sm" value="EARLY_LEAVE">{state.STATUS_LABELS.EARLY_LEAVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Notes</Label>
                  <Textarea 
                    className="bg-muted/50 border-border resize-none"
                    value={state.correctionForm.notes} 
                    onChange={e => handlers.handleCorrectionFormChange('notes', e.target.value)} 
                    placeholder="General observations or internal notes..."
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wide text-destructive flex items-center gap-1">
                    Reason for Correction *
                  </Label>
                  <Textarea 
                    className="bg-destructive/5 border-destructive/20 focus-visible:ring-destructive resize-none"
                    value={state.correctionForm.reason} 
                    onChange={e => handlers.handleCorrectionFormChange('reason', e.target.value)} 
                    placeholder="Provide justification for auditing purposes (Mandatory)"
                  />
                </div>

                {/* Audit & Compliance Section */}
                <Alert className="bg-warning/10 border-warning/30 text-warning-foreground py-3">
                  <AlertCircle className="h-4 w-4 text-warning" />
                  <AlertTitle className="text-xs font-bold uppercase mb-1">Impact Warning</AlertTitle>
                  <AlertDescription className="text-xs leading-relaxed opacity-90">
                    Modifying this record will trigger an automatic recalculation of shift differentials, overtime, and associated payroll period balances. This action is logged for compliance auditing.
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          )}

          <DialogFooter className="p-6 bg-muted/30 border-t border-border flex sm:justify-between items-center w-full">
            <Button 
              variant="ghost" 
              onClick={handlers.handleCloseCorrect}
              className="text-muted-foreground hover:bg-accent hover:text-accent-foreground font-medium"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlers.submitCorrection}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 font-bold"
            >
              Save & Recalculate Payroll
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
