'use client'

import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Plus, RotateCcw, Search, Eye } from 'lucide-react'
import type { PayrollListState, PayrollListHandlers } from '@/backend/hooks/usePayrollList'
import type { PayrollPaymentStatus } from '@/backend/actions/PayrollList'

const STATUS_LABELS: Record<PayrollPaymentStatus, string> = {
  PAID: 'Paid',
  UNPAID: 'Unpaid',
}

interface Props {
  state: PayrollListState
  handlers: PayrollListHandlers
}

export const PayrollListView = ({ state, handlers }: Props) => {
  const {
    filterForm,
    departmentOptions,
    list,
    total,
    loading,
    optionsLoading,
    page,
    pageSize,
    YEARS,
    MONTHS,
  } = state

  const {
    handleFormFieldChange,
    handleApplyFilter,
    handleResetFilter,
    handleGeneratePayroll,
    handleViewDetails,
    handlePageChange,
    handlePageSizeChange,
  } = handlers

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm" data-controller-name="Payroll Management Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-header font-bold tracking-tight text-foreground">
                Payroll Management
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Manage employee compensation, deductions, and payment statuses.
              </p>
            </div>
            <Button 
              onClick={handleGeneratePayroll}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm flex items-center gap-2 h-10 px-6 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Generate Payroll
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="w-full" data-controller-name="Payroll Search Filters">
        <div className="container mx-auto px-8 py-8">
          <Card className="p-6 bg-card border-border shadow-sm">
            <div className="flex flex-wrap items-end gap-4">
              {/* Year Select */}
              <div className="flex flex-col gap-2 min-w-[120px] flex-1 lg:flex-none">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Year</label>
                <Select 
                  value={filterForm.periodYear} 
                  onValueChange={(val) => handleFormFieldChange('periodYear', val)}
                >
                  <SelectTrigger className="h-10 border-input bg-background focus:ring-ring">
                    <SelectValue placeholder="All Years" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value=" " className="rounded-sm">All Years</SelectItem>
                    {YEARS.map(y => (
                      <SelectItem key={y} value={y} className="rounded-sm">{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Month Select */}
              <div className="flex flex-col gap-2 min-w-[120px] flex-1 lg:flex-none">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Month</label>
                <Select 
                  value={filterForm.periodMonth} 
                  onValueChange={(val) => handleFormFieldChange('periodMonth', val)}
                >
                  <SelectTrigger className="h-10 border-input bg-background focus:ring-ring">
                    <SelectValue placeholder="All Months" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value=" " className="rounded-sm">All Months</SelectItem>
                    {MONTHS.map(m => (
                      <SelectItem key={m} value={m} className="rounded-sm">{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Department Select */}
              <div className="flex flex-col gap-2 min-w-[180px] flex-1 lg:flex-none">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Department</label>
                <Select 
                  value={filterForm.department} 
                  onValueChange={(val) => handleFormFieldChange('department', val)}
                  disabled={optionsLoading}
                >
                  <SelectTrigger className="h-10 border-input bg-background focus:ring-ring">
                    <SelectValue placeholder={optionsLoading ? "Loading..." : "All Departments"} />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value=" " className="rounded-sm">All Departments</SelectItem>
                    {departmentOptions.map(dept => (
                      <SelectItem key={dept} value={dept} className="rounded-sm">{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Select */}
              <div className="flex flex-col gap-2 min-w-[140px] flex-1 lg:flex-none">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</label>
                <Select 
                  value={filterForm.paymentStatus} 
                  onValueChange={(val) => handleFormFieldChange('paymentStatus', val as PayrollPaymentStatus | 'ALL')}
                >
                  <SelectTrigger className="h-10 border-input bg-background focus:ring-ring">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL" className="rounded-sm">All Status</SelectItem>
                    <SelectItem value="PAID" className="rounded-sm">{STATUS_LABELS.PAID}</SelectItem>
                    <SelectItem value="UNPAID" className="rounded-sm">{STATUS_LABELS.UNPAID}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Input */}
              <div className="flex flex-col gap-2 min-w-[240px] flex-1 lg:flex-auto">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Employee Search</label>
                <Input 
                  placeholder="ID or Name..." 
                  value={filterForm.employeeKeyword}
                  onChange={(e) => handleFormFieldChange('employeeKeyword', e.target.value)}
                  className="h-10 border-input bg-background px-4 focus:ring-ring"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <Button 
                  type="button" 
                  onClick={handleResetFilter} 
                  variant="secondary"
                  className="h-10 px-4 flex items-center gap-2 text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
                <Button 
                  type="button" 
                  onClick={handleApplyFilter}
                  className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Apply Filter
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Table Section */}
      <section className="w-full" data-controller-name="Payroll Data Matrix">
        <div className="container mx-auto px-8 pb-8">
          <Card className="overflow-hidden border-border bg-card shadow-md">
            <div className="relative overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50 border-b border-border">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="font-semibold text-foreground py-4 px-6 w-[200px]">Employee</TableHead>
                    <TableHead className="font-semibold text-foreground py-4">Period</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-right">Base Salary</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-right">Allowances</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-center">Absence</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-center">Late (Hrs)</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-right">Deductions</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-right">Final Salary</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-center">Status</TableHead>
                    <TableHead className="font-semibold text-foreground py-4 text-right px-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={10} className="h-64 text-center text-muted-foreground italic">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                          Retrieving records...
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} className="h-64 text-center text-muted-foreground italic">
                        No payroll records found for the selected criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    list.map((record) => (
                      <TableRow key={record.payroll_id} className="group border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <TableCell className="py-4 px-6">
                          <div className="font-semibold text-foreground">{record.employee_name}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                            <span className="font-mono bg-muted px-1.5 py-0.5 rounded text-[10px] uppercase tracking-tighter">{record.employee_code}</span>
                            <span className="truncate max-w-[100px]">{record.department}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {record.period_year}-{String(record.period_month).padStart(2, '0')}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          ${record.base_salary.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-success">
                          +${record.allowances.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-center tabular-nums">{record.absence_days}d</TableCell>
                        <TableCell className="text-center tabular-nums">{record.late_hours}h</TableCell>
                        <TableCell className="text-right tabular-nums text-destructive">
                          -${record.total_deductions.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-right tabular-nums font-bold text-foreground">
                          ${record.final_salary.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge 
                            className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              record.payment_status === 'PAID' 
                              ? 'bg-success text-success-foreground' 
                              : 'bg-destructive text-destructive-foreground'
                            }`}
                          >
                            {STATUS_LABELS[record.payment_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-4 px-6">
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            onClick={() => handleViewDetails(record.payroll_id)}
                            className="h-8 gap-1.5 text-xs font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-muted/20 border-t border-border gap-4" data-controller-name="Pagination Control">
              <div className="text-sm text-muted-foreground font-medium order-2 sm:order-1">
                Showing <span className="text-foreground">{Math.min(total, list.length)}</span> of <span className="text-foreground">{total}</span> records
              </div>
              
              <div className="flex items-center gap-6 order-1 sm:order-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Rows</span>
                  <Select 
                    value={pageSize.toString()} 
                    onValueChange={(val) => handlePageSizeChange(Number(val))}
                  >
                    <SelectTrigger className="w-[80px] h-8 text-xs border-input bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      <SelectItem value="10" className="rounded-sm">10</SelectItem>
                      <SelectItem value="20" className="rounded-sm">20</SelectItem>
                      <SelectItem value="50" className="rounded-sm">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-1">
                  <Button 
                    variant="outline" 
                    size="icon"
                    className="h-8 w-8 border-input hover:bg-accent hover:text-accent-foreground"
                    disabled={page <= 1 || loading} 
                    onClick={() => handlePageChange(Math.max(1, page - 1))}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center justify-center min-w-[60px] text-sm font-semibold">
                    Page {page}
                  </div>
                  <Button 
                    variant="outline" 
                    size="icon"
                    className="h-8 w-8 border-input hover:bg-accent hover:text-accent-foreground"
                    disabled={page * pageSize >= total || loading} 
                    onClick={() => handlePageChange(page + 1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
