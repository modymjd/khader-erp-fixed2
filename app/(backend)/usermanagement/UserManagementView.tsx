'use client'

import React from 'react'
import { 
  Button, 
  Input, 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue, 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow, 
  Badge, 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/backend/components/ui'
import { 
  Plus, 
  Download, 
  Search, 
  RotateCcw, 
  MoreVertical, 
  ShieldCheck, 
  ShieldAlert, 
  UserPlus, 
  Clock, 
  Activity, 
  Lock, 
  Unlock, 
  KeyRound, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from 'lucide-react'
import { toast } from "sonner"
import type { UserManagementState, UserManagementHandlers } from '@/backend/hooks/useUserManagement'
import type { ManagementUserRole, ManagementUserStatus } from '@/backend/actions/UserManagement'

interface Props {
  state: UserManagementState
  handlers: UserManagementHandlers
}

export const UserManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Module */}
      <section className="border-b bg-card" data-controller-name="User Management Header">
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">User Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage system access, roles, and security postures across the organization.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              className="h-10 px-4 flex items-center gap-2 border-border hover:bg-accent hover:text-accent-foreground transition-all"
              onClick={() => toast.info('Export functionality not yet implemented')}
            >
              <Download className="w-4 h-4" />
              <span>Export Directory</span>
            </Button>
            <Button 
              variant="default" 
              className="h-10 px-4 flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
              onClick={() => toast.info('Provision flow not yet implemented')}
            >
              <Plus className="w-4 h-4" />
              <span>Provision New User</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Role & Access Summary Module (KPIs) */}
      <section className="bg-background" data-controller-name="Access Summary Metrics">
        <div className="container mx-auto px-8 py-8">
          {state.summaryLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-card border border-border rounded-lg" />
              ))}
            </div>
          ) : !state.summary ? (
            <div className="p-8 border border-dashed border-destructive/50 rounded-lg text-center bg-destructive/5">
              <AlertCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
              <p className="text-destructive font-semibold">Failed to load summary data</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total Active Users */}
              <Card className="bg-card border-border shadow-xs overflow-hidden flex flex-col justify-between">
                <CardHeader className="pb-2 space-y-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Active</CardTitle>
                    <Activity className="w-4 h-4 text-success" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-display font-bold text-foreground">{state.summary.total_active}</div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <span className="text-warning">{state.summary.total_inactive}</span> inactive accounts
                  </div>
                </CardContent>
              </Card>

              {/* Pending Approvals */}
              <Card className="bg-card border-border shadow-xs overflow-hidden flex flex-col justify-between">
                <CardHeader className="pb-2 space-y-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pending Approvals</CardTitle>
                    <UserPlus className="w-4 h-4 text-warning" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-display font-bold text-foreground">{state.summary.pending_approvals}</div>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-xs text-primary hover:text-primary/80 mt-1"
                    onClick={handlers.navigateToAccessRequests}
                  >
                    Manage Requests →
                  </Button>
                </CardContent>
              </Card>

              {/* Role Distribution */}
              <Card className="bg-card border-border shadow-xs overflow-hidden flex flex-col justify-between">
                <CardHeader className="pb-2 space-y-0">
                  <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="space-y-1.5">
                    {state.summary.role_distribution.slice(0, 3).map((item) => (
                      <div key={item.role} className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground truncate max-w-[120px]">{state.ROLE_LABELS[item.role]}</span>
                        <span className="font-mono font-medium text-foreground">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Health */}
              <Card className="bg-card border-border shadow-xs overflow-hidden flex flex-col justify-between">
                <CardHeader className="pb-2 space-y-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Security Health</CardTitle>
                    <ShieldAlert className="w-4 h-4 text-destructive" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Locked:</span>
                      <span className="font-mono font-medium text-destructive">{state.summary.locked_accounts}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">2FA Disabled:</span>
                      <span className="font-mono font-medium text-warning">{state.summary.two_factor_disabled}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* 3. Data Control Panel (Filters) */}
      <section className="bg-background" data-controller-name="Search and Filtering">
        <div className="container mx-auto px-8 pb-4">
          <div className="flex flex-wrap items-center gap-3 p-4 bg-card border border-border rounded-lg shadow-sm">
            <div className="flex-1 min-w-[280px] flex items-center gap-2">
              <Input 
                className="h-10 bg-muted border-input focus-visible:ring-primary px-3 text-sm flex-1"
                placeholder="Search by Account, Email or Name..." 
                value={state.inputValue}
                onChange={(e) => handlers.setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlers.handleSearchClick()}
              />
              <Button onClick={handlers.handleSearchClick} className="h-10 shrink-0 bg-primary text-primary-foreground hover:bg-primary/90">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>

            <Select value={state.appliedRole || 'ALL'} onValueChange={handlers.handleRoleFilterChange}>
              <SelectTrigger className="h-10 w-[180px] bg-muted border-input">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="ALL">All Roles</SelectItem>
                {(Object.keys(state.ROLE_LABELS) as ManagementUserRole[]).map((r) => (
                  <SelectItem key={r} value={r}>{state.ROLE_LABELS[r]}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={state.appliedStatus || 'ALL'} onValueChange={handlers.handleStatusFilterChange}>
              <SelectTrigger className="h-10 w-[180px] bg-muted border-input">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="ALL">All Statuses</SelectItem>
                {(Object.keys(state.STATUS_LABELS) as ManagementUserStatus[]).map((s) => (
                  <SelectItem key={s} value={s}>{state.STATUS_LABELS[s]}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={handlers.handleClearFilters} 
              className="h-10 border-border hover:bg-accent text-muted-foreground hover:text-foreground shrink-0"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Main Data Matrix Module */}
      <section className="bg-background pb-12" data-controller-name="User Management Matrix">
        <div className="container mx-auto px-8">
          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-md">
            {state.listLoading ? (
              <div className="p-12 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <p>Retrieving user records...</p>
              </div>
            ) : state.list.length === 0 ? (
              <div className="p-12 text-center text-muted-foreground">
                <div className="mb-4 flex justify-center">
                  <div className="p-4 rounded-full bg-muted">
                    <Search className="w-12 h-12 opacity-20" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground">No users matching criteria</h3>
                <p className="max-w-xs mx-auto mt-2 text-sm">Adjust your filters or search terms to find specific system users.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50 border-b">
                    <TableRow className="hover:bg-transparent border-border">
                      <TableHead className="w-[300px] font-semibold text-foreground py-4">User Identity</TableHead>
                      <TableHead className="font-semibold text-foreground py-4">System Role</TableHead>
                      <TableHead className="font-semibold text-foreground py-4">Linked Employee</TableHead>
                      <TableHead className="font-semibold text-foreground py-4">Security</TableHead>
                      <TableHead className="font-semibold text-foreground py-4">Status</TableHead>
                      <TableHead className="font-semibold text-foreground py-4">Last Activity</TableHead>
                      <TableHead className="w-[80px] text-right py-4"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.list.map((user) => (
                      <TableRow key={user.user_id} className="border-border hover:bg-muted/30 transition-colors group">
                        <TableCell className="py-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border border-border">
                              <AvatarImage src={user.avatar_url || undefined} />
                              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                {user.full_name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground text-sm line-clamp-1">{user.full_name}</span>
                              <span className="text-xs text-muted-foreground line-clamp-1">{user.email || user.account}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-medium px-2 py-0.5 border-border bg-muted/50 text-foreground">
                            {state.ROLE_LABELS[user.role]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.employee_code ? (
                            <div className="flex flex-col">
                              <span className="text-sm font-medium text-foreground">{user.employee_name}</span>
                              <span className="text-xs text-muted-foreground font-mono">{user.employee_code}</span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground italic">Unassigned</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {user.two_factor_enabled ? (
                              <div title="2FA Enabled" className="p-1 rounded bg-success/10 text-success">
                                <ShieldCheck className="w-4 h-4" />
                              </div>
                            ) : (
                              <div title="2FA Disabled" className="p-1 rounded bg-warning/10 text-warning">
                                <ShieldAlert className="w-4 h-4" />
                              </div>
                            )}
                            {(user.locked_until || user.login_attempt_count > 3) && (
                              <div title="Potential Security Risk" className="p-1 rounded bg-destructive/10 text-destructive animate-pulse">
                                <Lock className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary" 
                            className={`
                              px-2 py-0.5 rounded-sm font-semibold text-[10px] uppercase
                              ${user.status === 'ACTIVE' ? 'bg-success/20 text-success' : 
                                user.status === 'LOCKED' ? 'bg-destructive/20 text-destructive' : 
                                user.status === 'PENDING_APPROVAL' ? 'bg-warning/20 text-warning' : 
                                'bg-muted text-muted-foreground'}
                            `}
                          >
                            {state.STATUS_LABELS[user.status]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5 text-xs text-foreground font-medium">
                              <Clock className="w-3 h-3 text-muted-foreground" />
                              {user.last_login_at ? new Date(user.last_login_at).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }) : 'Never'}
                            </div>
                            <span className="text-[10px] text-muted-foreground font-mono mt-1">{user.last_login_ip || 'No records'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right py-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted text-muted-foreground hover:text-foreground">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-popover border-border w-56">
                              <DropdownMenuItem 
                                className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground"
                                onClick={() => {
                                  handlers.setRoleDialogUser(user);
                                  handlers.setRoleDialogValue(user.role);
                                }}
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>Change System Role</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem 
                                className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground"
                                onClick={() => {
                                  handlers.setStatusDialogUser(user);
                                  if (user.status === 'LOCKED') handlers.setStatusDialogTarget('ACTIVE');
                                  else if (user.status === 'ACTIVE') handlers.setStatusDialogTarget('INACTIVE');
                                  else handlers.setStatusDialogTarget('ACTIVE');
                                }}
                              >
                                {user.status === 'LOCKED' ? <Unlock className="w-4 h-4 text-success" /> : <Lock className="w-4 h-4 text-destructive" />}
                                <span>{user.status === 'ACTIVE' ? 'Deactivate Account' : 'Activate Account'}</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem 
                                className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground"
                                onClick={() => handlers.setPwdDialogUser(user)}
                              >
                                <KeyRound className="w-4 h-4" />
                                <span>Force PWD Change</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem 
                                className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground"
                                onClick={() => handlers.navigateToAuditLogs(user.user_id)}
                              >
                                <Activity className="w-4 h-4" />
                                <span>View Audit Logs</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Pagination Footer */}
            <div className="px-6 py-4 bg-muted/20 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 order-2 sm:order-1">
                <Select value={String(state.pageSize)} onValueChange={handlers.handlePageSizeChange}>
                  <SelectTrigger className="h-8 w-[120px] bg-background border-border text-xs">
                    <SelectValue placeholder="Page Size" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="10">10 Rows</SelectItem>
                    <SelectItem value="20">20 Rows</SelectItem>
                    <SelectItem value="50">50 Rows</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  Showing <span className="text-foreground font-medium">{Math.min(state.total, (state.page - 1) * state.pageSize + 1)}-{Math.min(state.total, state.page * state.pageSize)}</span> of {state.total}
                </span>
              </div>

              <div className="flex items-center gap-2 order-1 sm:order-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-8 w-8 p-0"
                  disabled={state.page <= 1 || state.listLoading} 
                  onClick={() => handlers.handlePageChange(state.page - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-xs font-medium px-4 py-1.5 bg-background border border-border rounded-md min-w-[80px] text-center">
                  Page {state.page} / {state.totalPages}
                </span>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-8 w-8 p-0"
                  disabled={state.page >= state.totalPages || state.listLoading} 
                  onClick={() => handlers.handlePageChange(state.page + 1)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contextual Overlay Modules */}
      
      {/* Role Modification Modal */}
      <Dialog open={!!state.roleDialogUser} onOpenChange={(open) => !open && handlers.setRoleDialogUser(null)}>
        <DialogContent className="bg-card border-border sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-display">Modify Access Privileges</DialogTitle>
          </DialogHeader>
          {state.roleDialogUser && (
            <div className="py-6 space-y-4">
              <div className="p-3 bg-muted rounded-md flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarImage src={state.roleDialogUser.avatar_url || undefined} />
                  <AvatarFallback>{state.roleDialogUser.full_name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{state.roleDialogUser.full_name}</p>
                  <p className="text-xs text-muted-foreground">Currently: {state.ROLE_LABELS[state.roleDialogUser.role]}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground px-1">Target System Role</label>
                <Select 
                  value={state.roleDialogValue} 
                  onValueChange={(v) => handlers.setRoleDialogValue(v as ManagementUserRole)}
                >
                  <SelectTrigger className="h-11 bg-background border-input">
                    <SelectValue placeholder="Select target access level" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {(Object.keys(state.ROLE_LABELS) as ManagementUserRole[]).map((r) => (
                      <SelectItem key={r} value={r}>{state.ROLE_LABELS[r]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[11px] text-muted-foreground px-1 italic">Role changes take effect immediately on next authorization check.</p>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="h-10 border-border" onClick={() => handlers.setRoleDialogUser(null)}>Cancel</Button>
            <Button 
              variant="default" 
              className="h-10 bg-primary text-primary-foreground shadow-sm"
              onClick={handlers.submitRoleChange} 
              disabled={!state.roleDialogValue || state.roleDialogValue === state.roleDialogUser?.role}
            >
              Update Privileges
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Status Toggle Modal */}
      <Dialog open={!!state.statusDialogUser} onOpenChange={(open) => !open && handlers.setStatusDialogUser(null)}>
        <DialogContent className="bg-card border-border sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-display">Update Account Status</DialogTitle>
          </DialogHeader>
          {state.statusDialogUser && (
            <div className="py-6 space-y-6">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Target User: <span className="text-foreground font-semibold">{state.statusDialogUser.full_name}</span></p>
                <p className="text-sm text-muted-foreground">Current State: <Badge variant="outline" className="ml-2 py-0">{state.STATUS_LABELS[state.statusDialogUser.status]}</Badge></p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground px-1">Transition To</label>
                <Select 
                  value={state.statusDialogTarget} 
                  onValueChange={(v) => handlers.setStatusDialogTarget(v as ManagementUserStatus)}
                >
                  <SelectTrigger className="h-11 bg-background border-input">
                    <SelectValue placeholder="Select target status" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {(Object.keys(state.STATUS_LABELS) as ManagementUserStatus[]).map((s) => (
                      <SelectItem key={s} value={s}>{state.STATUS_LABELS[s]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-start gap-3 p-4 bg-destructive/5 border border-destructive/20 rounded-md">
                <ShieldAlert className="w-5 h-5 text-destructive shrink-0" />
                <p className="text-xs text-destructive-foreground leading-relaxed font-medium">
                  Modifying account status (locking/deactivating) will revoke all active JWT sessions immediately. The user will be required to re-authenticate or will be blocked from system resources.
                </p>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="h-10 border-border" onClick={() => handlers.setStatusDialogUser(null)}>Discard Changes</Button>
            <Button 
              variant="default" 
              className="h-10 bg-primary text-primary-foreground shadow-sm"
              onClick={handlers.submitStatusChange} 
              disabled={!state.statusDialogTarget || state.statusDialogTarget === state.statusDialogUser?.status}
            >
              Apply Transition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Force Password Change Modal */}
      <Dialog open={!!state.pwdDialogUser} onOpenChange={(open) => !open && handlers.setPwdDialogUser(null)}>
        <DialogContent className="bg-card border-border sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-display flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-warning" />
              Force Password Expiry
            </DialogTitle>
          </DialogHeader>
          {state.pwdDialogUser && (
            <div className="py-6 space-y-4">
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-md">
                <p className="text-sm font-medium text-foreground">Confirm security action for {state.pwdDialogUser.full_name}?</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  This administrative action will mark the user's password as expired. They will be forced to change it at their next login attempt.
                </p>
              </div>
              <p className="text-xs text-destructive font-semibold">Warning: This action cannot be undone once confirmed. User sessions will be invalidated.</p>
            </div>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="h-10 border-border" onClick={() => handlers.setPwdDialogUser(null)}>Cancel</Button>
            <Button 
              variant="destructive" 
              className="h-10 shadow-sm"
              onClick={handlers.submitPasswordChange}
            >
              Confirm Expiry
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
