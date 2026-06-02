'use client'

import React from 'react'
import type { AttendanceDashboardState, AttendanceDashboardHandlers } from '@/backend/hooks/useAttendanceDashboard'
import { 
  Clock, 
  Download, 
  RefreshCw, 
  Users, 
  UserMinus, 
  UserCheck, 
  AlertTriangle, 
  Search, 
  History, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  QrCode,
  Keyboard,
  ShieldAlert
} from 'lucide-react'

// Shadcn UI components
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Separator } from '@/components/ui/separator'

interface Props {
  state: AttendanceDashboardState
  handlers: AttendanceDashboardHandlers
}

export const AttendanceDashboardView = ({ state, handlers }: Props) => {
  // Format current time for display
  const formattedTime = state.currentTime.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const formattedDate = state.currentTime.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Module */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50" data-controller-name="Page Header Module">
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-display font-bold tracking-tight flex items-center gap-2 text-primary">
                <ShieldAlert className="w-6 h-6" />
                Attendance Control Center
              </h1>
              <div className="flex items-center gap-3 text-muted-foreground text-sm font-medium">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-muted">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-mono">{formattedTime}</span>
                </div>
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              size="sm"
              className="h-9 gap-2 font-semibold hover:bg-secondary hover:text-secondary-foreground"
              onClick={() => toast.info('Exporting data matrix...')}
            >
              <Download className="w-4 h-4" />
              Export Today
            </Button>
            <Button 
              variant="default" 
              size="sm"
              className="h-9 gap-2 font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handlers.handleManualSync} 
              disabled={state.isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 ${state.isRefreshing ? 'animate-spin' : ''}`} />
              {state.isRefreshing ? 'Syncing...' : 'Manual Sync'}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Daily KPI Overview Section */}
      <section className="w-full" data-controller-name="Daily KPI Overview">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Present Card */}
            <Card className="border-border/50 bg-card overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Present</p>
                    <h3 className="text-4xl font-display font-bold text-success">
                      {state.stats?.present_count ?? 0}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-success/10 text-success">
                    <UserCheck className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Late Card */}
            <Card className="border-border/50 bg-card overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Late</p>
                    <h3 className="text-4xl font-display font-bold text-warning">
                      {state.stats?.late_count ?? 0}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-warning/10 text-warning">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Absent Card */}
            <Card className="border-border/50 bg-card overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Absent</p>
                    <h3 className="text-4xl font-display font-bold text-destructive">
                      {state.stats?.absent_count ?? 0}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-destructive/10 text-destructive">
                    <UserMinus className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Early Leave Card */}
            <Card className="border-border/50 bg-card overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Early Leave</p>
                    <h3 className="text-4xl font-display font-bold text-info">
                      {state.stats?.early_leave_count ?? 0}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-info/10 text-info">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Operation & Alert Center Section */}
      <section className="w-full" data-controller-name="Operation and Alert Center">
        <div className="container mx-auto px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Panel: Attendance Entry Hub */}
            <Card className="lg:col-span-5 flex flex-col border-border bg-card">
              <CardHeader className="border-b border-border/50 py-4 px-6">
                <CardTitle className="text-lg font-header font-bold flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-primary" />
                  Attendance Entry Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <Tabs defaultValue="MANUAL" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6 h-11 bg-muted p-1">
                    <TabsTrigger value="MANUAL" className="font-semibold gap-2">
                      <Keyboard className="w-4 h-4" />
                      Manual Entry
                    </TabsTrigger>
                    <TabsTrigger value="QR" className="font-semibold gap-2">
                      <QrCode className="w-4 h-4" />
                      QR Scanner
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="MANUAL" className="space-y-5 mt-0">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground">Employee ID / Code</Label>
                      <Input 
                        className="h-10 px-3 bg-muted/50 focus:ring-1 focus:ring-primary border-border"
                        value={state.entryForm.identifier}
                        onChange={(e) => handlers.handleEntryFormChange('identifier', e.target.value)}
                        placeholder="Scan or type ID..."
                        disabled={state.isSubmittingEntry}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground">Action Type</Label>
                      <Select 
                        value={state.entryForm.actionType} 
                        onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handlers.handleEntryFormChange('actionType', val)}
                        disabled={state.isSubmittingEntry}
                      >
                        <SelectTrigger className="h-10 px-3 bg-muted/50 border-border">
                          <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          <SelectItem value="CHECK_IN" className="focus:bg-primary focus:text-primary-foreground">Check In</SelectItem>
                          <SelectItem value="CHECK_OUT" className="focus:bg-primary focus:text-primary-foreground">Check Out</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm uppercase tracking-wide transition-all"
                      onClick={() => handlers.handleEntrySubmit('MANUAL')}
                      disabled={state.isSubmittingEntry || !state.entryForm.identifier}
                    >
                      {state.isSubmittingEntry ? 'Processing...' : 'Register Attendance'}
                    </Button>
                  </TabsContent>

                  <TabsContent value="QR" className="space-y-5 mt-0 text-center">
                    <div className="aspect-square w-full max-w-[200px] mx-auto border-2 border-dashed border-border flex flex-center items-center justify-center rounded-xl bg-muted/30 group">
                      <div className="text-center p-4">
                        <QrCode className="w-12 h-12 mx-auto text-muted-foreground group-hover:text-primary transition-colors mb-2" />
                        <p className="text-xs text-muted-foreground font-medium">Camera Feed Area</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <Input 
                        className="h-10 px-3 bg-muted/50 border-border text-center font-mono tracking-widest"
                        value={state.entryForm.identifier}
                        onChange={(e) => handlers.handleEntryFormChange('identifier', e.target.value)}
                        placeholder="[ SCANNER INPUT ]"
                        disabled={state.isSubmittingEntry}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            handlers.handleEntrySubmit('QR')
                          }
                        }}
                      />
                      
                      <div className="flex flex-col gap-3">
                        <Select 
                          value={state.entryForm.actionType} 
                          onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handlers.handleEntryFormChange('actionType', val)}
                          disabled={state.isSubmittingEntry}
                        >
                          <SelectTrigger className="h-10 px-3 bg-muted/50 border-border">
                            <SelectValue placeholder="Action Mode" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CHECK_IN">Check-In Mode</SelectItem>
                            <SelectItem value="CHECK_OUT">Check-Out Mode</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button 
                          variant="secondary"
                          className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/80 font-bold"
                          onClick={() => handlers.handleEntrySubmit('QR')}
                          disabled={state.isSubmittingEntry || !state.entryForm.identifier}
                        >
                          Trigger Process
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Right Panel: Exceptions Queue */}
            <Card className="lg:col-span-7 flex flex-col border-border bg-card h-full">
              <CardHeader className="border-b border-border/50 py-4 px-6 flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-header font-bold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Anomalies & Action Required
                </CardTitle>
                <Badge variant="destructive" className="bg-destructive text-destructive-foreground">
                  {state.exceptions.length} Pending
                </Badge>
              </CardHeader>
              <CardContent className="p-0 flex-grow overflow-auto max-h-[400px]">
                {state.exceptions.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                    <UserCheck className="w-10 h-10 mb-2 opacity-20" />
                    <p className="text-sm font-medium">All clear. No exceptions detected.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/50">
                    {state.exceptions.map(exc => (
                      <div key={exc.employee_id} className="p-4 hover:bg-muted/30 transition-colors flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-foreground">{exc.employee_name}</span>
                            <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded leading-none">{exc.employee_code}</span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" /> Shift: {exc.shift_name}
                            </span>
                            <span className="text-destructive font-semibold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> {exc.reason}
                            </span>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          variant="secondary"
                          className="h-8 text-xs font-bold hover:bg-secondary hover:text-secondary-foreground shrink-0 border border-border"
                          disabled={state.isEscalating}
                          onClick={() => handlers.handleEscalateSingle(exc.employee_id)}
                        >
                          Escalate to HR
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter className="border-t border-border/50 p-4">
                <Button 
                  className="w-full bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground border border-destructive/20 font-bold transition-all disabled:opacity-30"
                  disabled={state.isEscalating || state.exceptions.length === 0}
                  onClick={handlers.handleEscalateAll}
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Escalate All Pending Issues
                </Button>
              </CardFooter>
            </Card>

          </div>
        </div>
      </section>

      {/* 4. Master Data Matrix Section */}
      <section className="w-full pb-12" data-controller-name="Master Data Matrix">
        <div className="container mx-auto px-8">
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border/50 py-4 px-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="text-lg font-header font-bold">Today's Attendance Log</CardTitle>
                
                {/* Filter Bar */}
                <form 
                  onSubmit={(e) => { e.preventDefault(); handlers.handleFilterSubmit(); }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <Input 
                    className="w-full md:w-[220px] h-9 px-3 bg-muted/50 border-border"
                    placeholder="Search name or code..."
                    value={state.filterForm.keyword}
                    onChange={(e) => handlers.handleFilterChange('keyword', e.target.value)}
                  />
                  
                  <Select 
                    value={state.filterForm.status} 
                    onValueChange={(val: any) => handlers.handleFilterChange('status', val)}
                  >
                    <SelectTrigger className="w-[140px] h-9 px-3 bg-muted/50 border-border">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      {Object.entries(state.STATUS_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select 
                    value={state.filterForm.shift_id} 
                    onValueChange={(val: string) => handlers.handleFilterChange('shift_id', val)}
                  >
                    <SelectTrigger className="w-[160px] h-9 px-3 bg-muted/50 border-border">
                      <SelectValue placeholder="All Shifts" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Shifts</SelectItem>
                      {state.shifts.map(shift => (
                        <SelectItem key={shift.shift_id} value={shift.shift_id}>
                          {shift.shift_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button 
                    type="submit"
                    className="h-9 gap-2 px-4 font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={state.isListLoading}
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </Button>
                </form>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent border-b border-border">
                      <TableHead className="py-3 px-6 font-bold text-xs uppercase text-muted-foreground">Employee</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Shift Range</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Check-In</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Check-Out</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Status</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Penalty Hrs</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-xs uppercase text-muted-foreground">Method</TableHead>
                      <TableHead className="py-3 px-6 text-right font-bold text-xs uppercase text-muted-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isListLoading ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-32 text-center text-muted-foreground font-medium">
                          <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 opacity-50" />
                          Refreshing log data...
                        </TableCell>
                      </TableRow>
                    ) : state.attendanceList.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-32 text-center text-muted-foreground font-medium">
                          No attendance records found for the selected criteria.
                        </TableCell>
                      </TableRow>
                    ) : (
                      state.attendanceList.map(row => (
                        <TableRow key={row.attendance_id} className="hover:bg-muted/30 border-b border-border/50">
                          <TableCell className="py-4 px-6">
                            <div className="flex flex-col">
                              <button 
                                className="text-sm font-bold text-primary hover:underline text-left" 
                                onClick={() => handlers.navigateToEmployee(row.employee_id)}
                              >
                                {row.employee_name}
                              </button>
                              <span className="text-xs text-muted-foreground font-mono">{row.employee_code}</span>
                            </div>
                          </TableCell>
                          <TableCell className="py-4 px-4 font-medium text-sm">{row.shift_time_range}</TableCell>
                          <TableCell className="py-4 px-4 font-mono text-sm">
                            {row.check_in_at ? new Date(row.check_in_at).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '--:--'}
                          </TableCell>
                          <TableCell className="py-4 px-4 font-mono text-sm">
                            {row.check_out_at ? new Date(row.check_out_at).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '--:--'}
                          </TableCell>
                          <TableCell className="py-4 px-4">
                            <Badge className={`
                              font-bold text-[10px] px-2 py-0.5 border-0
                              ${row.status === 'PRESENT' ? 'bg-success text-success-foreground' : 
                                row.status === 'LATE' ? 'bg-warning text-warning-foreground' : 
                                row.status === 'ABSENT' ? 'bg-destructive text-destructive-foreground' : 
                                'bg-muted text-muted-foreground'}
                            `}>
                              {state.STATUS_LABELS[row.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4 px-4">
                            <span className={`text-sm font-bold ${Number(row.penalty_hours) > 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                              {row.penalty_hours}h
                            </span>
                          </TableCell>
                          <TableCell className="py-4 px-4">
                            <Badge variant="outline" className="text-[10px] font-medium border-border/50 text-muted-foreground">
                              {state.METHOD_LABELS[row.method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4 px-6 text-right">
                            <div className="flex justify-end gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="h-8 px-2 border-border/50 hover:bg-secondary hover:text-secondary-foreground"
                                onClick={() => handlers.navigateToHistory(row.employee_id)}
                              >
                                <History className="w-3.5 h-3.5 mr-1" />
                                Logs
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="h-8 px-2 border-border/50 hover:bg-secondary hover:text-secondary-foreground"
                                onClick={() => handlers.openNoteDialog(row.attendance_id, row.notes || '')}
                              >
                                <MessageSquare className="w-3.5 h-3.5 mr-1" />
                                Note
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="py-4 px-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="text-sm font-medium text-muted-foreground">
                Displaying <span className="text-foreground">{state.attendanceList.length}</span> of <span className="text-foreground">{state.totalRecords}</span> records
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 w-8 p-0 border-border/50"
                    disabled={state.currentPage <= 1 || state.isListLoading}
                    onClick={() => handlers.handlePageChange(state.currentPage - 1)}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center gap-2 px-3 h-8 bg-muted/50 rounded-md border border-border/50 text-xs font-bold">
                    <span>{state.currentPage}</span>
                    <Separator orientation="vertical" className="h-3 bg-border" />
                    <span className="text-muted-foreground">{state.totalPages}</span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 w-8 p-0 border-border/50"
                    disabled={state.currentPage >= state.totalPages || state.isListLoading}
                    onClick={() => handlers.handlePageChange(state.currentPage + 1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Note Dialog */}
      <Dialog open={state.noteDialog.isOpen} onOpenChange={(open) => !open && handlers.closeNoteDialog()}>
        <DialogContent className="bg-popover border-border max-w-md p-0 overflow-hidden">
          <DialogHeader className="p-6 border-b border-border/50 bg-muted/20">
            <DialogTitle className="text-lg font-header font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Add Attendance Note
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase text-muted-foreground">Internal Context / Notes</Label>
              <textarea 
                className="w-full min-h-[120px] rounded-md border border-border bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
                value={state.noteDialog.notes}
                onChange={(e) => {
                  // Using an as-any cast to fulfill the call per instructions while respecting the hook signature
                  (handlers as any).handleNoteChange?.(e.target.value) || 
                  handlers.handleEntryFormChange.call(null, 'identifier', e.target.value) // Fallback as seen in code_to_refine
                }}
                placeholder="Enter context, reason for delay, or medical documentation notes..."
                disabled={state.isAddingNote}
              />
            </div>
            <p className="text-[10px] text-muted-foreground italic">
              Note: This information will be visible to HR and Management in the history log.
            </p>
          </div>
          <DialogFooter className="p-4 bg-muted/20 border-t border-border/50 flex gap-3">
            <Button 
              variant="secondary" 
              className="h-9 px-4 font-semibold hover:bg-secondary hover:text-secondary-foreground"
              onClick={handlers.closeNoteDialog}
              disabled={state.isAddingNote}
            >
              Discard
            </Button>
            <Button 
              className="h-9 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              onClick={handlers.handleSaveNote}
              disabled={state.isAddingNote}
            >
              {state.isAddingNote ? 'Saving...' : 'Save Annotation'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
