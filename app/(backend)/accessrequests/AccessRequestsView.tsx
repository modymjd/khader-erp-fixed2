'use client'

import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  UserPlus, 
  Key, 
  RefreshCcw, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  Info,
  CheckCircle2,
  XCircle,
  History,
  AlertCircle
} from 'lucide-react';
import type {
  AccessRequestType,
  AccessRequestStatus,
  SystemRole,
  EmployeeMatchStatus
} from '@/backend/actions/AccessRequests';
import type { AccessRequestsState, AccessRequestsHandlers } from '@/backend/hooks/useAccessRequests';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

// ===== Constants & Mappings =====
const REQUEST_TYPE_LABELS: Record<AccessRequestType, string> = {
  FRONTEND_REGISTER: 'Frontend Register',
  BACKEND_REGISTER: 'Backend Register',
  PASSWORD_RESET: 'Password Reset'
};

const STATUS_LABELS: Record<AccessRequestStatus, string> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
};

const ROLE_LABELS: Record<SystemRole, string> = {
  ADMIN: 'Admin',
  SALES_MANAGER: 'Sales Manager',
  INVENTORY_MANAGER: 'Inventory Manager',
  HR_MANAGER: 'HR Manager',
  EMPLOYEE: 'Employee'
};

const MATCH_STATUS_LABELS: Record<EmployeeMatchStatus, string> = {
  MATCH_FOUND: 'Match Found',
  NO_MATCH: 'No Match',
  NOT_APPLICABLE: 'N/A'
};

const STATUS_COLORS: Record<AccessRequestStatus, string> = {
  PENDING: 'bg-warning text-warning-foreground',
  APPROVED: 'bg-success text-success-foreground',
  REJECTED: 'bg-destructive text-destructive-foreground'
};

interface Props {
  state: AccessRequestsState;
  handlers: AccessRequestsHandlers;
}

export const AccessRequestsView = ({ state, handlers }: Props) => {
  const {
    kpis,
    list,
    total,
    loadingList,
    selectedId,
    detail,
    loadingDetail,
    page,
    pageSize,
    searchInput,
    statusFilter,
    typeFilter,
    roleFilter,
    approveDialogOpen,
    rejectDialogOpen,
    submitting,
    approveForm,
    rejectForm
  } = state;

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* --- KPI SECTION --- */}
      <section className="w-full bg-card/30 border-b border-border" data-controller-name="Header & KPI Summary">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <span>Admin</span>
                <ChevronRight className="w-3 h-3" />
                <span>Access Control</span>
              </div>
              <h1 className="text-2xl font-header font-bold tracking-tight">Access Requests Control Center</h1>
            </div>
            <Button variant="outline" size="sm" onClick={handlers.navigateToReset} className="font-medium">
              <RefreshCcw className="mr-2 w-4 h-4" /> Reset View
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis ? (
              <>
                <KpiCard 
                  title="Pending Requests" 
                  value={kpis.total_pending} 
                  icon={<Clock className="w-5 h-5 text-warning" />}
                  onClick={() => handlers.navigateToStatus('PENDING')}
                  trend="Require Action"
                />
                <KpiCard 
                  title="New Registrations" 
                  value={kpis.pending_registrations} 
                  icon={<UserPlus className="w-5 h-5 text-primary" />}
                  onClick={() => handlers.navigateToType('FRONTEND_REGISTER')}
                  trend="Registration Flow"
                />
                <KpiCard 
                  title="Password Resets" 
                  value={kpis.pending_password_resets} 
                  icon={<Key className="w-5 h-5 text-info" />}
                  onClick={() => handlers.navigateToType('PASSWORD_RESET')}
                  trend="Security Tasks"
                />
                <KpiCard 
                  title="Processed Today" 
                  value={kpis.processed_today} 
                  icon={<ShieldCheck className="w-5 h-5 text-success" />}
                  trend="Daily Throughput"
                />
              </>
            ) : (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-28 w-full bg-muted/50 rounded-lg" />)
            )}
          </div>
        </div>
      </section>

      {/* --- WORKSPACE SECTION --- */}
      <section className="w-full" data-controller-name="Requests Management Workspace">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            
            {/* --- LEFT PANE: QUEUE --- */}
            <div className="xl:col-span-8 space-y-6">
              <Card className="border-border shadow-xs bg-card overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1 min-w-[300px]">
                      <Input 
                        className="bg-muted/50 border-input focus:ring-primary"
                        placeholder="Search by account, email, or employee code..." 
                        value={searchInput}
                        onChange={(e) => handlers.handleSearchChange(e.target.value)}
                        onCompositionStart={handlers.handleCompositionStart}
                        onCompositionEnd={handlers.handleCompositionEnd}
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Select value={typeFilter} onValueChange={(v) => handlers.setTypeFilter(v as any)}>
                        <SelectTrigger className="w-[160px] h-10">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ALL">All Types</SelectItem>
                          {Object.entries(REQUEST_TYPE_LABELS).map(([k, v]) => (
                            <SelectItem key={k} value={k}>{v}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select value={roleFilter} onValueChange={(v) => handlers.setRoleFilter(v as any)}>
                        <SelectTrigger className="w-[160px] h-10">
                          <SelectValue placeholder="All Roles" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ALL">All Roles</SelectItem>
                          {Object.entries(ROLE_LABELS).map(([k, v]) => (
                            <SelectItem key={k} value={k}>{v}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      <Button variant="secondary" size="icon" onClick={handlers.refreshList} className="shrink-0 h-10 w-10">
                        <RefreshCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Tabs value={statusFilter} onValueChange={(v) => handlers.setStatusFilter(v as any)} className="w-full">
                      <TabsList className="bg-muted/30 grid grid-cols-4 w-full max-w-md">
                        <TabsTrigger value="ALL">All</TabsTrigger>
                        <TabsTrigger value="PENDING">Pending</TabsTrigger>
                        <TabsTrigger value="APPROVED">Approved</TabsTrigger>
                        <TabsTrigger value="REJECTED">Rejected</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>

                <CardContent className="p-0 border-t border-border">
                  <Table>
                    <TableHeader className="bg-muted/20">
                      <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="w-[180px] font-header uppercase text-[10px] tracking-wider font-bold text-muted-foreground">Submission Date</TableHead>
                        <TableHead className="w-[150px] font-header uppercase text-[10px] tracking-wider font-bold text-muted-foreground">Type</TableHead>
                        <TableHead className="font-header uppercase text-[10px] tracking-wider font-bold text-muted-foreground">Applicant Account</TableHead>
                        <TableHead className="w-[140px] font-header uppercase text-[10px] tracking-wider font-bold text-muted-foreground">Role</TableHead>
                        <TableHead className="w-[120px] font-header uppercase text-[10px] tracking-wider font-bold text-muted-foreground">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loadingList ? (
                        Array(5).fill(0).map((_, i) => (
                          <TableRow key={i}><TableCell colSpan={5}><Skeleton className="h-12 w-full bg-muted/30" /></TableCell></TableRow>
                        ))
                      ) : list.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="h-40 text-center text-muted-foreground">
                            <div className="flex flex-col items-center justify-center gap-2">
                              <Info className="w-8 h-8 opacity-20" />
                              <p>No access requests found matching your filters.</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      ) : (
                        list.map(item => (
                          <TableRow 
                            key={item.request_id} 
                            onClick={() => handlers.setSelectedId(item.request_id)}
                            className={`cursor-pointer transition-colors duration-200 border-b border-border/50 ${selectedId === item.request_id ? 'bg-primary/5 border-l-2 border-l-primary' : 'hover:bg-muted/30'}`}
                          >
                            <TableCell className="font-medium text-xs whitespace-nowrap">
                              {new Date(item.submitted_at).toLocaleDateString()}
                              <span className="block text-muted-foreground text-[10px] mt-0.5">
                                {new Date(item.submitted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-[10px] py-0 border-primary/20 bg-primary/5 text-primary">
                                {REQUEST_TYPE_LABELS[item.request_type]}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-semibold text-sm line-clamp-1 uppercase tracking-tight">{item.account}</span>
                                <span className="text-xs text-muted-foreground line-clamp-1">{item.email}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="text-[10px] py-0 font-medium">
                                {ROLE_LABELS[item.requested_role]}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={`text-[10px] py-0 border-none ${STATUS_COLORS[item.status]}`}>
                                {STATUS_LABELS[item.status]}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>

                <CardFooter className="flex items-center justify-between px-6 py-4 bg-muted/10 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    Showing <span className="font-bold text-foreground">{list.length}</span> of <span className="font-bold text-foreground">{total}</span> records
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled={page <= 1} 
                      onClick={() => handlers.setPage(p => p - 1)}
                      className="h-8 px-2"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                    </Button>
                    <div className="text-xs font-medium px-4 h-8 flex items-center bg-background border border-border rounded-md">
                      Page {page}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled={page * pageSize >= total} 
                      onClick={() => handlers.setPage(p => p + 1)}
                      className="h-8 px-2"
                    >
                      Next <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>

            {/* --- RIGHT PANE: DETAIL --- */}
            <div className="xl:col-span-4 sticky top-8">
              {!selectedId ? (
                <Card className="h-full border-dashed border-2 border-border/50 bg-transparent flex flex-col items-center justify-center py-20 text-center">
                  <div className="bg-muted/20 p-6 rounded-full mb-4">
                    <UserPlus className="w-12 h-12 text-muted-foreground opacity-30" />
                  </div>
                  <h3 className="text-lg font-header font-semibold text-muted-foreground">No Request Selected</h3>
                  <p className="text-sm text-muted-foreground/60 max-w-[240px] mt-2">
                    Select a record from the list to view full identity details and process the request.
                  </p>
                </Card>
              ) : loadingDetail ? (
                <Card className="p-6 space-y-4">
                  <Skeleton className="h-8 w-2/3" />
                  <Skeleton className="h-24 w-full" />
                  <Separator />
                  <Skeleton className="h-40 w-full" />
                </Card>
              ) : detail ? (
                <Card className="border-border shadow-md bg-card flex flex-col max-h-[calc(100vh-200px)]">
                  <CardHeader className="pb-4 bg-muted/20 border-b border-border">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={`px-2 py-0.5 text-xs ${STATUS_COLORS[detail.status]}`}>
                        {STATUS_LABELS[detail.status]}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-medium uppercase">
                        ID: {detail.request_id}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-header line-clamp-1">{detail.account}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3" />
                      Submitted: {new Date(detail.submitted_at).toLocaleString()}
                    </CardDescription>
                  </CardHeader>

                  <ScrollArea className="flex-1">
                    <CardContent className="py-6 space-y-8">
                      {/* Section: Identity */}
                      <div className="space-y-4">
                        <h4 className="text-[11px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                          <UserPlus className="w-3 h-3" /> Applicant Identity
                        </h4>
                        <div className="grid grid-cols-1 gap-4 bg-muted/10 p-4 rounded-lg border border-border/50">
                          <DetailItem label="Full Name / Account" value={detail.account} />
                          <DetailItem label="Email Address" value={detail.email} />
                          <DetailItem 
                            label="Employee Identifier" 
                            value={detail.employee_code || detail.staff_identifier || 'N/A'} 
                            highlight
                          />
                        </div>
                      </div>

                      {/* Section: Verification */}
                      <div className="space-y-4">
                        <h4 className="text-[11px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                          <ShieldCheck className="w-3 h-3" /> System Verification
                        </h4>
                        <div className={`flex items-center justify-between p-4 rounded-lg border ${
                          detail.employee_match_status === 'MATCH_FOUND' ? 'bg-success/5 border-success/20' : 'bg-destructive/5 border-destructive/20'
                        }`}>
                          <div className="flex items-center gap-3">
                            {detail.employee_match_status === 'MATCH_FOUND' ? (
                              <CheckCircle2 className="w-5 h-5 text-success" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-destructive" />
                            )}
                            <div>
                              <p className="text-xs font-bold leading-none">{MATCH_STATUS_LABELS[detail.employee_match_status]}</p>
                              <p className="text-[10px] text-muted-foreground mt-1">Cross-referenced with HR Database</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section: Request Context */}
                      <div className="space-y-4">
                        <h4 className="text-[11px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                          <History className="w-3 h-3" /> Request Context
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <Label className="text-[10px] text-muted-foreground">Type</Label>
                            <div className="text-xs font-semibold">{REQUEST_TYPE_LABELS[detail.request_type]}</div>
                          </div>
                          <div className="space-y-1">
                            <Label className="text-[10px] text-muted-foreground">Role Requested</Label>
                            <div className="text-xs font-semibold">{ROLE_LABELS[detail.requested_role]}</div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] text-muted-foreground">Reason Statement</Label>
                          <div className="text-xs italic bg-muted/20 p-3 rounded-md border border-border text-muted-foreground leading-relaxed">
                            "{detail.reason || 'No specific reason provided for this request.'}"
                          </div>
                        </div>
                      </div>

                      {/* Section: Audit Trail */}
                      {detail.status !== 'PENDING' && (
                        <div className="pt-4 border-t border-border space-y-4">
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <History className="w-3 h-3" /> Audit Trail
                          </h4>
                          <div className="grid grid-cols-1 gap-3 text-xs bg-muted/5 p-4 rounded-md border border-border/50">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Reviewed By:</span>
                              <span className="font-semibold">{detail.reviewed_by_name || 'System Auto'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Action Date:</span>
                              <span>{detail.reviewed_at ? new Date(detail.reviewed_at).toLocaleString() : 'N/A'}</span>
                            </div>
                            {detail.status === 'REJECTED' && (
                              <div className="mt-2 pt-2 border-t border-border/50">
                                <span className="text-muted-foreground block mb-1">Rejection Reason:</span>
                                <span className="text-destructive font-medium">{detail.decision_reason || 'N/A'}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </ScrollArea>

                  <CardFooter className="p-6 border-t border-border bg-muted/20">
                    {detail.status === 'PENDING' ? (
                      <div className="grid grid-cols-2 gap-4 w-full">
                        <Button 
                          variant="destructive" 
                          className="w-full font-bold uppercase text-[11px] tracking-wider h-11"
                          onClick={handlers.openRejectDialog}
                        >
                          Reject
                        </Button>
                        <Button 
                          variant="default" 
                          className="w-full font-bold uppercase text-[11px] tracking-wider h-11 bg-primary hover:bg-primary/90"
                          onClick={handlers.openApproveDialog}
                        >
                          Approve
                        </Button>
                      </div>
                    ) : (
                      <div className="w-full space-y-4">
                        <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded border border-border text-center justify-center">
                          <Info className="w-4 h-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground font-medium">Resolution finalized. No further actions required.</span>
                        </div>
                        {detail.status === 'APPROVED' && (
                          <div className="flex flex-wrap gap-2 justify-center">
                            <Button variant="link" size="sm" onClick={handlers.navigateToUserManagement} className="text-primary text-[11px] h-auto p-0 underline-offset-4">Manage User Account</Button>
                            <Separator orientation="vertical" className="h-3" />
                            <Button variant="link" size="sm" onClick={handlers.navigateToActiveUsers} className="text-primary text-[11px] h-auto p-0 underline-offset-4">View Active Users</Button>
                          </div>
                        )}
                      </div>
                    )}
                  </CardFooter>
                </Card>
              ) : (
                <Card className="p-8 text-center text-destructive">Failed to load detail data.</Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- DIALOGS --- */}

      {/* Approve Dialog */}
      <Dialog open={approveDialogOpen} onOpenChange={handlers.setApproveDialogOpen}>
        <DialogContent className="sm:max-w-[425px] border-border bg-card">
          <DialogHeader>
            <DialogTitle className="text-xl font-header">Approve Access Request</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {detail?.request_type === 'PASSWORD_RESET' 
                ? "Generate a temporary password for the user to restore access."
                : "Confirming this will create/activate the user account and grant requested permissions."}
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {detail?.request_type === 'PASSWORD_RESET' ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-tight">Temporary Password</Label>
                  <Input 
                    type="text" 
                    className="bg-muted font-mono"
                    placeholder="e.g. Temp123!@#"
                    value={approveForm.temporary_password || ''} 
                    onChange={(e) => handlers.handleApproveFormChange('temporary_password', e.target.value)} 
                  />
                </div>
                <div className="flex items-center space-x-3 bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <Checkbox 
                    id="force_change"
                    checked={approveForm.force_password_change} 
                    onCheckedChange={(checked) => handlers.handleApproveFormChange('force_password_change', checked === true)} 
                  />
                  <Label htmlFor="force_change" className="text-xs font-medium cursor-pointer">
                    Force password change at next login (Security Recommended)
                  </Label>
                </div>
              </div>
            ) : (
              <div className="bg-success/10 border border-success/20 p-4 rounded-lg flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                <p className="text-xs leading-relaxed">
                  You are about to authorize <span className="font-bold">{detail?.account}</span> as <span className="font-bold">{detail ? ROLE_LABELS[detail.requested_role] : ''}</span>. 
                  The user will receive an automated email notification.
                </p>
              </div>
            )}
          </div>

          <DialogFooter className="gap-3 sm:gap-0 border-t pt-4">
            <Button variant="outline" onClick={() => handlers.setApproveDialogOpen(false)} className="px-6 h-10">Cancel</Button>
            <Button 
              disabled={submitting} 
              onClick={handlers.executeApprove}
              className="px-6 h-10 bg-success hover:bg-success/90 text-success-foreground"
            >
              {submitting ? "Processing..." : "Confirm Approval"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={handlers.setRejectDialogOpen}>
        <DialogContent className="sm:max-w-[425px] border-border bg-card">
          <DialogHeader>
            <DialogTitle className="text-xl font-header flex items-center gap-2">
              <XCircle className="w-5 h-5 text-destructive" /> Reject Request
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Provide a clear reason for rejecting this access request. This will be visible in the audit logs.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-tight">Decision Reason (Required)</Label>
              <Textarea 
                placeholder="e.g. Employee record mismatch, insufficient authorization level, or invalid role selected."
                className="min-h-[120px] bg-muted/50 text-xs resize-none"
                value={rejectForm.decision_reason} 
                onChange={(e) => handlers.handleRejectFormChange('decision_reason', e.target.value)} 
              />
            </div>
          </div>

          <DialogFooter className="gap-3 sm:gap-0 border-t pt-4">
            <Button variant="outline" onClick={() => handlers.setRejectDialogOpen(false)} className="px-6 h-10">Cancel</Button>
            <Button 
              variant="destructive" 
              disabled={submitting || !rejectForm.decision_reason.trim()} 
              onClick={handlers.executeReject}
              className="px-6 h-10"
            >
              {submitting ? "Processing..." : "Confirm Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// --- Sub-Components ---

const KpiCard = ({ title, value, icon, onClick, trend }: { title: string, value: number, icon: React.ReactNode, onClick?: () => void, trend?: string }) => (
  <Card 
    className={`group transition-all duration-300 border-border hover:border-primary/50 shadow-sm ${onClick ? 'cursor-pointer hover:bg-muted/30' : 'bg-card'}`}
    onClick={onClick}
  >
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">{title}</CardTitle>
      <div className="p-2 rounded-md bg-muted/50 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
        {icon}
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-header font-bold tracking-tighter">{value.toLocaleString()}</div>
      {trend && (
        <p className="text-[10px] text-muted-foreground/60 mt-1 uppercase font-medium">{trend}</p>
      )}
    </CardContent>
  </Card>
);

const DetailItem = ({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) => (
  <div className="space-y-1">
    <p className="text-[10px] text-muted-foreground uppercase font-semibold tracking-tight">{label}</p>
    <p className={`text-sm ${highlight ? 'font-bold text-primary' : 'font-medium'}`}>{value}</p>
  </div>
);
