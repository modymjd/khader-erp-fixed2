'use client';

import React from 'react';
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, Card, CardHeader, CardTitle, CardContent, Avatar, AvatarFallback, AvatarImage } from '@/backend/components/ui';
import { Plus, Download, Search, RotateCcw, MoreVertical, ShieldCheck, ShieldAlert, UserPlus, Clock, Activity, Lock, Unlock, KeyRound, ExternalLink, ChevronLeft, ChevronRight, AlertCircle, Hash } from 'lucide-react';
import { toast } from "sonner";
import EditableImg from '@/@base/EditableImg';
import type { UserManagementState, UserManagementHandlers } from '@/backend/hooks/useUserManagement';
import type { ManagementUserRole, ManagementUserStatus } from '@/backend/actions/UserManagement';
interface Props {
  state: UserManagementState;
  handlers: UserManagementHandlers;
}
export const UserManagementView = ({
  state,
  handlers
}: Props) => {
  const _items = [1, 2, 3, 4];
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='usermanagementview-r20cb5ab980164bdf-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
      {/* 1. Header Section */}
      <section className="border-b bg-card" data-controller-name="System Governance Header" data-api-unique-id='usermanagementview-rffa69dfefc5ee149-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6" data-api-unique-id='usermanagementview-ra95217b50436c299-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <div className="space-y-1" data-api-unique-id='usermanagementview-rc45df1106f71c2a5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <h1 className="text-2xl font-display font-bold tracking-tight text-foreground uppercase" data-api-unique-id='usermanagementview-r920298f384092e77-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              User Identity & Access
            </h1>
            <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed" data-api-unique-id='usermanagementview-r8293262c392bb330-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              Global directory management for system-wide authentication, role-based access control, and security posture monitoring.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0" data-api-unique-id='usermanagementview-r54933d38655a793b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <Button variant="outline" className="h-10 px-4 flex items-center gap-2 border-border hover:bg-secondary hover:text-secondary-foreground" onClick={() => toast.info('Export functionality not yet implemented')} data-api-unique-id='usermanagementview-r08933e85e91e24fe-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <Download className="w-4 h-4" data-api-unique-id='usermanagementview-r23d3ddf67379187f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              <span className="font-medium" data-api-unique-id='usermanagementview-r3588e6101fd54f43-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Export Records</span>
            </Button>
            <Button variant="default" className="h-10 px-4 flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => toast.info('Provision flow not yet implemented')} data-api-unique-id='usermanagementview-r2c407f81a1eaef64-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <Plus className="w-4 h-4" data-api-unique-id='usermanagementview-re57269c143db6665-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              <span className="font-medium" data-api-unique-id='usermanagementview-rec221c26c09730f6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Provision Account</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Security Metrics Section */}
      <section className="bg-background" data-controller-name="Identity Security Analytics" data-api-unique-id='usermanagementview-r85afeb3ad015e656-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='usermanagementview-r4c409b66977aba39-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          {state.summaryLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='usermanagementview-r63ed9d685d8fa156-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              {_items.map((i, index) => <div key={i} className="h-[120px] bg-card border border-border rounded-lg animate-pulse" data-api-unique-id='usermanagementview-r3181cd179c5e9727-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />)}
            </div> : !state.summary ? <div className="p-8 border border-destructive/20 rounded-lg flex items-center justify-center gap-3 bg-destructive/5 text-destructive" data-api-unique-id='usermanagementview-r63e6a8163f03e2ac-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <AlertCircle className="w-5 h-5" data-api-unique-id='usermanagementview-r4d43c78b9219484e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              <p className="font-semibold text-sm uppercase tracking-wide" data-api-unique-id='usermanagementview-r886c961319c7312c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Infrastructure data retrieval failure</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id='usermanagementview-r1cf22e6930176793-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <Card className="shadow-xs border-border h-full" data-api-unique-id='usermanagementview-rcf64cc44fbeb624e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <CardHeader className="pb-3 pt-4 px-5" data-api-unique-id='usermanagementview-r4edd4c7eb0cca6a3-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="flex items-center justify-between" data-api-unique-id='usermanagementview-r4b27e91418a25338-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]" data-api-unique-id='usermanagementview-r88637ed0306fca7c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Authenticated Active</CardTitle>
                    <Activity className="w-4 h-4 text-primary" data-api-unique-id='usermanagementview-rbd5d1865712f6325-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-5" data-api-unique-id='usermanagementview-r5b6560cf7aebe822-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="text-3xl font-display font-bold text-foreground leading-none" data-api-unique-id='usermanagementview-r71836a72eea2b386-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.summary.total_active}</div>
                  <div className="text-[11px] text-muted-foreground mt-2 flex items-center gap-1.5 uppercase font-medium" data-api-unique-id='usermanagementview-r52af8803bff52694-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <span className="text-destructive font-bold" data-api-unique-id='usermanagementview-r5565c21d084d82c5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.summary.total_inactive}</span> Deactivated / Suspended
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xs border-border h-full" data-api-unique-id='usermanagementview-rc9bb6e9987e58069-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <CardHeader className="pb-3 pt-4 px-5" data-api-unique-id='usermanagementview-rc9f2e74e4bc49261-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="flex items-center justify-between" data-api-unique-id='usermanagementview-r7b97e1c29170ed0b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]" data-api-unique-id='usermanagementview-ra7091afed5dd1b5b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Access Requests</CardTitle>
                    <UserPlus className="w-4 h-4 text-warning" data-api-unique-id='usermanagementview-r370767d5f795c6d8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-5" data-api-unique-id='usermanagementview-r88c37403acf44f64-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="text-3xl font-display font-bold text-foreground leading-none" data-api-unique-id='usermanagementview-r0a02d8cbdf2f472f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.summary.pending_approvals}</div>
                  <Button variant="link" className="p-0 h-auto text-[11px] font-bold text-primary hover:text-primary uppercase mt-2" onClick={handlers.navigateToAccessRequests} data-api-unique-id='usermanagementview-r10bbfc336eef2484-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    Authorize Access →
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-xs border-border h-full" data-api-unique-id='usermanagementview-r97004dcda830bfe2-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <CardHeader className="pb-3 pt-4 px-5" data-api-unique-id='usermanagementview-r78906bb09652db11-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em]" data-api-unique-id='usermanagementview-ra862faf96571e1d1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Privilege Distribution</CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5" data-api-unique-id='usermanagementview-rd74eb16b4deed483-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="space-y-2" data-api-unique-id='usermanagementview-r9e92f9b2e437e699-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    {state.summary.role_distribution.slice(0, 3).map((item, index) => <div key={item.role} className="flex justify-between items-center text-xs" data-api-unique-id='usermanagementview-r0ca43c93b80484ea-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                        <span className="text-muted-foreground font-medium truncate max-w-[140px]" data-api-unique-id='usermanagementview-rba38012ee79ba150-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{state.ROLE_LABELS[item.role]}</span>
                        <Badge variant="outline" className="font-mono text-[10px] px-1.5 py-0 bg-muted/30 border-border" data-api-unique-id='usermanagementview-rce0dc764beb98aa6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{item.count}</Badge>
                      </div>)}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xs border-border h-full bg-slate-900 text-white" data-api-unique-id='usermanagementview-r7b92c0e990f4c80b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <CardHeader className="pb-3 pt-4 px-5" data-api-unique-id='usermanagementview-r15d95c2317e8fe37-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="flex items-center justify-between" data-api-unique-id='usermanagementview-rd9c6e62f76d4e5b0-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <CardTitle className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]" data-api-unique-id='usermanagementview-re67d22c06ff16573-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Compliance Health</CardTitle>
                    <ShieldAlert className="w-4 h-4 text-destructive" data-api-unique-id='usermanagementview-r25d72874b44cf624-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-5" data-api-unique-id='usermanagementview-r9ac324b4b3a35eea-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <div className="flex flex-col gap-2" data-api-unique-id='usermanagementview-r37e882ac7f708b2a-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <div className="flex justify-between items-center text-xs" data-api-unique-id='usermanagementview-rf1d944e62f3df0d1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                      <span className="text-slate-400" data-api-unique-id='usermanagementview-r62d3ba46681d7612-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Security Locks:</span>
                      <span className="font-mono font-bold text-destructive" data-api-unique-id='usermanagementview-re3aca3ae0a97ac13-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.summary.locked_accounts}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs" data-api-unique-id='usermanagementview-re9370e9e12046183-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                      <span className="text-slate-400" data-api-unique-id='usermanagementview-r5df5cc42b40d1bd7-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>MFA Exceptions:</span>
                      <span className="font-mono font-bold text-amber-500" data-api-unique-id='usermanagementview-rb90cf464de493bf0-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.summary.two_factor_disabled}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>}
        </div>
      </section>

      {/* 3. Global Filters Section */}
      <section className="bg-background" data-controller-name="Audit Directory Filtering" data-api-unique-id='usermanagementview-re6d72e703697a043-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <div className="container mx-auto px-8 pb-4" data-api-unique-id='usermanagementview-r8d4ebbfb378f5b9c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <div className="flex flex-wrap items-center gap-3 p-3 bg-card border border-border rounded-md shadow-xs" data-api-unique-id='usermanagementview-r32ba71f2c729fb99-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <div className="flex-1 min-w-[320px] flex items-center gap-0" data-api-unique-id='usermanagementview-r533a30743f5a3afa-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <div className="relative flex-1" data-api-unique-id='usermanagementview-r317b495f5c437529-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" data-api-unique-id='usermanagementview-r89c43d5d8ba36d17-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                <Input className="h-10 pl-9 pr-3 bg-muted/50 border-input text-sm rounded-r-none focus-visible:ring-0 focus-visible:border-primary" placeholder="ID, Email, or Full Name..." value={state.inputValue} onChange={e => handlers.setInputValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handlers.handleSearchClick()} data-api-unique-id='usermanagementview-r9870e87d6a56c7f3-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              </div>
              <Button onClick={handlers.handleSearchClick} className="h-10 shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 rounded-l-none" data-api-unique-id='usermanagementview-r4dcb83fed9f69112-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                Execute Filter
              </Button>
            </div>

            <Select value={state.appliedRole || 'ALL'} onValueChange={handlers.handleRoleFilterChange} data-api-unique-id='usermanagementview-rbf7b38718ef56d4d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <SelectTrigger className="h-10 w-[180px] bg-background border-input text-sm font-medium" data-api-unique-id='usermanagementview-r700fc8a6bc8c5284-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <SelectValue placeholder="Access Level" data-api-unique-id='usermanagementview-r72876c992f9e7853-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='usermanagementview-rbe6b2c490624291b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <SelectItem className="rounded-sm" value="ALL" data-api-unique-id='usermanagementview-r0d7dffa6ff60aa29-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>All Roles</SelectItem>
                {(Object.keys(state.ROLE_LABELS) as ManagementUserRole[]).map((r, index) => <SelectItem className="rounded-sm" key={r} value={r} data-api-unique-id='usermanagementview-rd7e193de92efa24c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{state.ROLE_LABELS[r]}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={state.appliedStatus || 'ALL'} onValueChange={handlers.handleStatusFilterChange} data-api-unique-id='usermanagementview-r47431416a84fe8ed-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <SelectTrigger className="h-10 w-[180px] bg-background border-input text-sm font-medium" data-api-unique-id='usermanagementview-rba9d405418cd8caa-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <SelectValue placeholder="System Status" data-api-unique-id='usermanagementview-rcfe600a28d13dd5b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='usermanagementview-r662408d58a2b4bcf-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <SelectItem className="rounded-sm" value="ALL" data-api-unique-id='usermanagementview-r6b747e3fd0454f58-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>All Statuses</SelectItem>
                {(Object.keys(state.STATUS_LABELS) as ManagementUserStatus[]).map((s, index) => <SelectItem className="rounded-sm" key={s} value={s} data-api-unique-id='usermanagementview-r406ccb95e3aa4b6d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{state.STATUS_LABELS[s]}</SelectItem>)}
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={handlers.handleClearFilters} className="h-10 border-border hover:bg-accent text-muted-foreground hover:text-accent-foreground shrink-0 px-4" data-api-unique-id='usermanagementview-r05e501762bdd47f3-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <RotateCcw className="w-4 h-4 mr-2" data-api-unique-id='usermanagementview-rbd4dbd7521a2a544-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              Reset
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Main Matrix Section */}
      <section className="bg-background pb-12" data-controller-name="Identity Access Matrix" data-api-unique-id='usermanagementview-rb550587c05be6387-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <div className="container mx-auto px-8" data-api-unique-id='usermanagementview-r10d42e137e6df3d5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm" data-api-unique-id='usermanagementview-r0a9d9fbd7ea9a181-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            {state.listLoading ? <div className="py-24 flex flex-col items-center justify-center gap-4 text-muted-foreground" data-api-unique-id='usermanagementview-r312e6bfbe4995214-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id='usermanagementview-rc743a05b59cf8748-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                <p className="text-xs font-bold uppercase tracking-widest" data-api-unique-id='usermanagementview-r37c8a95408a91ac5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Deciphering Directory...</p>
              </div> : state.list.length === 0 ? <div className="py-24 text-center" data-api-unique-id='usermanagementview-reabed8b9c91ac23e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6" data-api-unique-id='usermanagementview-r4ee285a896c32e68-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <Hash className="w-8 h-8 text-muted-foreground/30" data-api-unique-id='usermanagementview-r29d19c0c76d1954f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                </div>
                <h3 className="text-lg font-bold text-foreground uppercase tracking-tight" data-api-unique-id='usermanagementview-r1485c35c1cbfc418-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Null ResultSet</h3>
                <p className="max-w-xs mx-auto mt-2 text-sm text-muted-foreground" data-api-unique-id='usermanagementview-ra862a1c2469f2152-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>No accounts match the current operational criteria.</p>
              </div> : <div className="overflow-x-auto" data-api-unique-id='usermanagementview-rea4282434a5de567-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <Table data-api-unique-id='usermanagementview-r6a4286cd585d5029-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <TableHeader className="bg-muted/30 border-b" data-api-unique-id='usermanagementview-r4a63e9f1c0f32057-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <TableRow className="hover:bg-transparent border-border" data-api-unique-id='usermanagementview-ra6db9d2dbdb92990-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                      <TableHead className="w-[280px] h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='usermanagementview-re323728b8cac7895-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Operational Identity</TableHead>
                      <TableHead className="h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='usermanagementview-r0e9280a607365e88-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>System Privilege</TableHead>
                      <TableHead className="h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='usermanagementview-r5a439f36eca4cd89-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Asset Link</TableHead>
                      <TableHead className="h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-center" data-api-unique-id='usermanagementview-rc5cb53863d0c44e5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Security</TableHead>
                      <TableHead className="h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='usermanagementview-rde558ef4272e19a8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>State</TableHead>
                      <TableHead className="h-12 text-[10px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id='usermanagementview-r124978ed9ec0389f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Audit Log</TableHead>
                      <TableHead className="w-[60px] h-12" data-api-unique-id='usermanagementview-r170ed3b724527595-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='usermanagementview-r96bb9b8ebdbca479-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    {state.list.map((user, index) => <TableRow key={user.user_id} className="border-border hover:bg-muted/20 transition-colors group" data-api-unique-id='usermanagementview-rfff8f2ec8c252645-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                        <TableCell className="py-3 px-4" data-api-unique-id='usermanagementview-r3889c5a1fd57ced2-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <div className="flex items-center gap-3" data-api-unique-id='usermanagementview-r3d8ecb4c9917ebda-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border" data-api-unique-id='usermanagementview-r8c44b4d313d904d4-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <EditableImg propKey={`user_avatar_${user.user_id}`} keywords={user.avatar_url || user.full_name} className="w-full h-full object-cover" data-api-unique-id='usermanagementview-rbf665fae2e4756da-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                            </div>
                            <div className="flex flex-col min-w-0" data-api-unique-id='usermanagementview-rb382714d99bcd67d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <span className="font-bold text-foreground text-sm truncate leading-none" data-api-unique-id='usermanagementview-r0ebf4da216bb07f8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.full_name}</span>
                              <span className="text-[11px] text-muted-foreground truncate mt-1.5 font-mono" data-api-unique-id='usermanagementview-ra7acc9f5795f2891-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.email || user.account}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id='usermanagementview-r4c0c5a2092090df1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <Badge variant="outline" className="font-bold text-[10px] px-2 py-0 bg-accent text-accent-foreground border-transparent uppercase" data-api-unique-id='usermanagementview-r89534615779b2e0d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            {state.ROLE_LABELS[user.role]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='usermanagementview-ra6732cc4c3de9b13-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          {user.employee_code ? <div className="flex flex-col" data-api-unique-id='usermanagementview-rbcecba12942f58ec-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <span className="text-xs font-bold text-foreground" data-api-unique-id='usermanagementview-r6f11a0b862729e74-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.employee_name}</span>
                              <span className="text-[10px] text-muted-foreground font-mono mt-0.5" data-api-unique-id='usermanagementview-r7f51f708d414d941-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.employee_code}</span>
                            </div> : <span className="text-[10px] text-muted-foreground/50 font-medium uppercase tracking-tighter" data-api-unique-id='usermanagementview-rf667f96f585c4fde-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>Disconnected</span>}
                        </TableCell>
                        <TableCell data-api-unique-id='usermanagementview-r941977f6aa1d2b11-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <div className="flex items-center justify-center gap-2" data-api-unique-id='usermanagementview-r317c545bedc8bcd2-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            {user.two_factor_enabled ? <ShieldCheck className="w-4 h-4 text-emerald-500" data-api-unique-id='usermanagementview-rc9cada56192d3c8c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' /> : <ShieldAlert className="w-4 h-4 text-amber-500" data-api-unique-id='usermanagementview-r3c7fb85b14161b45-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />}
                            {(user.locked_until || user.login_attempt_count > 3) && <Lock className="w-4 h-4 text-destructive animate-pulse" data-api-unique-id='usermanagementview-r9e6a65cd574d5a56-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />}
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id='usermanagementview-rcaef11f1b671ccd9-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <Badge variant="secondary" className={`
                            px-2 py-0.5 rounded-sm font-bold text-[9px] uppercase tracking-wide
                            ${user.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : user.status === 'LOCKED' ? 'bg-destructive/10 text-destructive border-destructive/20' : user.status === 'PENDING_APPROVAL' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-muted text-muted-foreground border-border'}
                          `} data-api-unique-id='usermanagementview-rfc455556e596169e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            {state.STATUS_LABELS[user.status]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='usermanagementview-r072d710e7c8af244-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <div className="flex flex-col" data-api-unique-id='usermanagementview-r48d2d8b34a46d5e2-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            <div className="flex items-center gap-1.5 text-[11px] text-foreground font-bold" data-api-unique-id='usermanagementview-r0483a42dcf8f486f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <Clock className="w-3 h-3 text-muted-foreground shrink-0" data-api-unique-id='usermanagementview-r17ffbdec66fa74d5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                              {user.last_login_at ? new Date(user.last_login_at).toLocaleString('en-US', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        }) : 'INFRA_NULL'}
                            </div>
                            <span className="text-[9px] text-muted-foreground font-mono mt-1 opacity-70 truncate" data-api-unique-id='usermanagementview-r6d927aef1919f5ad-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.last_login_ip || '::ffff:0.0.0.0'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right py-3 px-4" data-api-unique-id='usermanagementview-r88d3afecec015465-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                          <DropdownMenu data-api-unique-id='usermanagementview-r7956a55b3fe713b8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                            <DropdownMenuTrigger asChild data-api-unique-id='usermanagementview-r066c4bcd3c94c2ea-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted text-muted-foreground" data-api-unique-id='usermanagementview-r146e61ea7fc8a802-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                                <MoreVertical className="w-4 h-4" data-api-unique-id='usermanagementview-r8332d7a91d0df347-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-popover border-border w-56 rounded-sm" data-api-unique-id='usermanagementview-r7fc24915ecce676d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground text-xs font-medium" onClick={() => {
                          handlers.setRoleDialogUser(user);
                          handlers.setRoleDialogValue(user.role);
                        }} data-api-unique-id='usermanagementview-rf52f6c8101ab65fe-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                                <ExternalLink className="w-4 h-4" data-api-unique-id='usermanagementview-r2eebdec36dc39ef9-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                                <span data-api-unique-id='usermanagementview-re2e330481e562d55-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>Modify Permission Level</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground text-xs font-medium" onClick={() => {
                          handlers.setStatusDialogUser(user);
                          if (user.status === 'LOCKED') handlers.setStatusDialogTarget('ACTIVE');else if (user.status === 'ACTIVE') handlers.setStatusDialogTarget('INACTIVE');else handlers.setStatusDialogTarget('ACTIVE');
                        }} data-api-unique-id='usermanagementview-rfc5e92b2b02b100d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                                {user.status === 'LOCKED' ? <Unlock className="w-4 h-4 text-emerald-600" data-api-unique-id='usermanagementview-ra44a61c100a57801-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' /> : <Lock className="w-4 h-4 text-destructive" data-api-unique-id='usermanagementview-r9287051b5c977514-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />}
                                <span data-api-unique-id='usermanagementview-re4194a336bf039b2-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{user.status === 'ACTIVE' ? 'Suspend Lifecycle' : 'Restore Lifecycle'}</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground text-xs font-medium" onClick={() => handlers.setPwdDialogUser(user)} data-api-unique-id='usermanagementview-r0d2e57a1e1d15d1f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                                <KeyRound className="w-4 h-4" data-api-unique-id='usermanagementview-ref5e6e4562cb9aa6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                                <span data-api-unique-id='usermanagementview-r9dd6a0f09ee70f47-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>Revoke Current PWD</span>
                              </DropdownMenuItem>
                              
                              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground text-xs font-medium" onClick={() => handlers.navigateToAuditLogs(user.user_id)} data-api-unique-id='usermanagementview-rab31e422a777e295-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>
                                <Activity className="w-4 h-4" data-api-unique-id='usermanagementview-r0539c48ce08373e8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1' />
                                <span data-api-unique-id='usermanagementview-re07d7d4f9800e960-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>Query Audit Trace</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>
              </div>}

            {/* Pagination Controls */}
            <div className="px-6 py-4 bg-muted/10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6" data-api-unique-id='usermanagementview-r2e08680ba12f0b0e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <div className="flex items-center gap-6 order-2 sm:order-1" data-api-unique-id='usermanagementview-r8f4064a7626deaea-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <Select value={String(state.pageSize)} onValueChange={handlers.handlePageSizeChange} data-api-unique-id='usermanagementview-r44f3f0b506809214-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <SelectTrigger className="h-8 w-[130px] bg-background border-border text-[11px] font-bold uppercase" data-api-unique-id='usermanagementview-rc4d67ef114b776cb-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <SelectValue placeholder="Page Size" data-api-unique-id='usermanagementview-rf5bcd324c3d3d741-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='usermanagementview-r267cb8bf4ae08d86-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <SelectItem value="10" className="rounded-sm" data-api-unique-id='usermanagementview-rf23758572a8a7cbf-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>10 Records / Page</SelectItem>
                    <SelectItem value="20" className="rounded-sm" data-api-unique-id='usermanagementview-r4a7f1ca57d5a3b84-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>20 Records / Page</SelectItem>
                    <SelectItem value="50" className="rounded-sm" data-api-unique-id='usermanagementview-refe933cceca48a97-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>50 Records / Page</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-[11px] text-muted-foreground uppercase font-bold tracking-tight" data-api-unique-id='usermanagementview-r118afb1e49bce031-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  Displaying <span className="text-foreground" data-api-unique-id='usermanagementview-r451171dec2e4b068-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{Math.min(state.total, (state.page - 1) * state.pageSize + 1)}-{Math.min(state.total, state.page * state.pageSize)}</span> of {state.total} Identities
                </span>
              </div>

              <div className="flex items-center gap-1.5 order-1 sm:order-2" data-api-unique-id='usermanagementview-r3456a1f59dcad7d6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page <= 1 || state.listLoading} onClick={() => handlers.handlePageChange(state.page - 1)} data-api-unique-id='usermanagementview-rdd0174ab6195d13c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='usermanagementview-re8dffb1494e58235-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                </Button>
                <div className="h-8 flex items-center justify-center px-4 bg-background border border-border rounded-md text-[11px] font-bold min-w-[100px] uppercase" data-api-unique-id='usermanagementview-r3e50c91c320804e3-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  Log {state.page} / {state.totalPages}
                </div>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page >= state.totalPages || state.listLoading} onClick={() => handlers.handlePageChange(state.page + 1)} data-api-unique-id='usermanagementview-r4719c886affd25d3-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='usermanagementview-r5955f5ec42ed45b8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlay: Role Modification */}
      <Dialog open={!!state.roleDialogUser} onOpenChange={open => !open && handlers.setRoleDialogUser(null)} data-api-unique-id='usermanagementview-r88758b5d41ba6c99-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <DialogContent className="bg-card border-border sm:max-w-[440px] p-0 overflow-hidden rounded-lg" data-api-unique-id='usermanagementview-r7dddad2887d341e9-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <DialogHeader className="p-6 bg-muted/30 border-b" data-api-unique-id='usermanagementview-rf0f4bc714ce5467d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <DialogTitle className="text-lg font-display font-bold uppercase tracking-tight" data-api-unique-id='usermanagementview-r7c8632d710c60de6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Authorization Override</DialogTitle>
          </DialogHeader>
          {state.roleDialogUser && <div className="p-6 space-y-6" data-api-unique-id='usermanagementview-r4decb89dadead483-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <div className="flex items-center gap-4 p-3 bg-secondary/30 border border-border rounded-md" data-api-unique-id='usermanagementview-rb4f3ae5c9ab6a0a0-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <Avatar className="h-11 w-11 border border-border" data-api-unique-id='usermanagementview-r6c38216177f5fbe1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <AvatarFallback className="bg-primary text-primary-foreground font-bold" data-api-unique-id='usermanagementview-r8fe19782d1ce0a07-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    {state.roleDialogUser.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div data-api-unique-id='usermanagementview-rbf5bd238a3f12d6e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <p className="text-sm font-bold" data-api-unique-id='usermanagementview-r69f7f89b08b5b645-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.roleDialogUser.full_name}</p>
                  <p className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='usermanagementview-rcfca3c84f9a72e88-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Current: {state.ROLE_LABELS[state.roleDialogUser.role]}</p>
                </div>
              </div>
              <div className="space-y-2" data-api-unique-id='usermanagementview-rd0bc2c8262314f00-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider ml-1" data-api-unique-id='usermanagementview-r938aa31b0b485669-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Target Permission Level</label>
                <Select value={state.roleDialogValue} onValueChange={v => handlers.setRoleDialogValue(v as ManagementUserRole)} data-api-unique-id='usermanagementview-re50609cbc92777ec-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <SelectTrigger className="h-11 bg-background border-input font-medium rounded-sm" data-api-unique-id='usermanagementview-r4c35a3c3c521815b-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <SelectValue placeholder="Select Privilege Tier" data-api-unique-id='usermanagementview-r290278696cf5be7c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='usermanagementview-r4ec69c0660028557-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    {(Object.keys(state.ROLE_LABELS) as ManagementUserRole[]).map((r, index) => <SelectItem className="rounded-sm" key={r} value={r} data-api-unique-id='usermanagementview-r4ec65efda3f161ab-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{state.ROLE_LABELS[r]}</SelectItem>)}
                  </SelectContent>
                </Select>
                <p className="text-[10px] text-muted-foreground italic leading-relaxed mt-2 bg-muted/50 p-2 rounded" data-api-unique-id='usermanagementview-r4dd871c2014eb38c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  Note: Privilege updates trigger session re-validation. Changes are logged to the global security audit trail.
                </p>
              </div>
            </div>}
          <DialogFooter className="p-4 bg-muted/30 border-t flex gap-2" data-api-unique-id='usermanagementview-rc6fb674e9602e109-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <Button variant="outline" className="h-10 border-border text-xs font-bold uppercase" onClick={() => handlers.setRoleDialogUser(null)} data-api-unique-id='usermanagementview-r09ea62ef58faf19e-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Discard</Button>
            <Button variant="default" className="h-10 bg-primary text-primary-foreground text-xs font-bold uppercase shadow-sm" onClick={handlers.submitRoleChange} disabled={!state.roleDialogValue || state.roleDialogValue === state.roleDialogUser?.role} data-api-unique-id='usermanagementview-rcfc2d76ea6bfc738-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              Commit Change
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Overlay: Status Lifecycle */}
      <Dialog open={!!state.statusDialogUser} onOpenChange={open => !open && handlers.setStatusDialogUser(null)} data-api-unique-id='usermanagementview-r8fb0517104055cfa-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <DialogContent className="bg-card border-border sm:max-w-[440px] p-0 overflow-hidden rounded-lg" data-api-unique-id='usermanagementview-rb80a473550955f7f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <DialogHeader className="p-6 bg-muted/30 border-b" data-api-unique-id='usermanagementview-rf6dc420613a41d1c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <DialogTitle className="text-lg font-display font-bold uppercase tracking-tight" data-api-unique-id='usermanagementview-r5b7a766b7cc24fdf-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Lifecycle State Transition</DialogTitle>
          </DialogHeader>
          {state.statusDialogUser && <div className="p-6 space-y-6" data-api-unique-id='usermanagementview-r9d60ca6637648bb1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <div className="space-y-1 bg-muted/30 p-3 rounded-md border border-border" data-api-unique-id='usermanagementview-re96758d44a27e2a1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <p className="text-[11px] font-bold text-muted-foreground uppercase" data-api-unique-id='usermanagementview-rc8452607105b1af6-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Subject Identity</p>
                <p className="text-sm font-bold text-foreground" data-api-unique-id='usermanagementview-r9e9cc905ed1a5060-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.statusDialogUser.full_name}</p>
                <div className="mt-2 flex items-center gap-2" data-api-unique-id='usermanagementview-r1fdb12446fcf2863-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                   <Badge variant="outline" className="text-[9px] font-bold uppercase border-border" data-api-unique-id='usermanagementview-r12a48944b3a8efd5-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.STATUS_LABELS[state.statusDialogUser.status]}</Badge>
                   <ChevronRight className="w-3 h-3 text-muted-foreground" data-api-unique-id='usermanagementview-r48dfe00a4168a42f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                   <Badge variant="default" className="text-[9px] font-bold uppercase bg-primary" data-api-unique-id='usermanagementview-rb7cba30be31e7204-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.statusDialogTarget || '...PENDING'}</Badge>
                </div>
              </div>
              <div className="space-y-2" data-api-unique-id='usermanagementview-r2cf4ead5c24cc5a1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider ml-1" data-api-unique-id='usermanagementview-r05d1f188d4bc4066-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Proposed Terminal State</label>
                <Select value={state.statusDialogTarget} onValueChange={v => handlers.setStatusDialogTarget(v as ManagementUserStatus)} data-api-unique-id='usermanagementview-rbae268aa282ecb86-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  <SelectTrigger className="h-11 bg-background border-input font-medium rounded-sm" data-api-unique-id='usermanagementview-r73d1e32f09cec83c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    <SelectValue placeholder="Select Final State" data-api-unique-id='usermanagementview-r41d3138c73f7d81d-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border rounded-sm" data-api-unique-id='usermanagementview-r2e2be199a1314bb8-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                    {(Object.keys(state.STATUS_LABELS) as ManagementUserStatus[]).map((s, index) => <SelectItem className="rounded-sm" key={s} value={s} data-api-unique-id='usermanagementview-r697ba8e4691e3cbd-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' data-api-in-loop='1'>{state.STATUS_LABELS[s]}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-start gap-3 p-4 bg-destructive/5 border border-destructive/10 rounded-md" data-api-unique-id='usermanagementview-rea251fa4c4e7ac91-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <ShieldAlert className="w-5 h-5 text-destructive shrink-0 mt-0.5" data-api-unique-id='usermanagementview-r33f7ed31f15b6442-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
                <p className="text-[11px] text-destructive-foreground leading-relaxed font-bold uppercase" data-api-unique-id='usermanagementview-r2078811bf663840c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  Security Warning: Terminating or suspending access will invalidate all current JWT tokens and block active operational sessions immediately.
                </p>
              </div>
            </div>}
          <DialogFooter className="p-4 bg-muted/30 border-t flex gap-2" data-api-unique-id='usermanagementview-r74caa86b8ad374ff-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <Button variant="outline" className="h-10 border-border text-xs font-bold uppercase" onClick={() => handlers.setStatusDialogUser(null)} data-api-unique-id='usermanagementview-rdf432d5e8fadcb9c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Abort</Button>
            <Button variant="default" className="h-10 bg-primary text-primary-foreground text-xs font-bold uppercase shadow-sm" onClick={handlers.submitStatusChange} disabled={!state.statusDialogTarget || state.statusDialogTarget === state.statusDialogUser?.status} data-api-unique-id='usermanagementview-r73499d8518a92d23-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              Apply Transition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Overlay: Password Force Expiry */}
      <Dialog open={!!state.pwdDialogUser} onOpenChange={open => !open && handlers.setPwdDialogUser(null)} data-api-unique-id='usermanagementview-r2a523d8db99dc4fd-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
        <DialogContent className="bg-card border-border sm:max-w-[440px] p-0 overflow-hidden rounded-lg" data-api-unique-id='usermanagementview-rdd4cfe197fed159c-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
          <DialogHeader className="p-6 bg-destructive/10 border-b border-destructive/20" data-api-unique-id='usermanagementview-r4072266b7223412a-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <DialogTitle className="text-lg font-display font-bold uppercase tracking-tight flex items-center gap-3 text-destructive" data-api-unique-id='usermanagementview-r0ab7d578ea84b941-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <KeyRound className="w-6 h-6" data-api-unique-id='usermanagementview-r0ba846dc8d328699-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView' />
              Administrative PWD Expiry
            </DialogTitle>
          </DialogHeader>
          {state.pwdDialogUser && <div className="p-6 space-y-4" data-api-unique-id='usermanagementview-r6dd79d8c1a4d7522-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-md" data-api-unique-id='usermanagementview-r967d25ffeb67c7c1-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                <p className="text-xs font-bold text-foreground uppercase tracking-tight" data-api-unique-id='usermanagementview-r5afab63bcc177646-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Security Intervention Required</p>
                <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed" data-api-unique-id='usermanagementview-r31ada665de7101f7-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                  You are initiating a forced password expiry for <span className="text-foreground font-bold" data-api-unique-id='usermanagementview-r8e87b2866ee9f915-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>{state.pwdDialogUser.full_name}</span>. This protocol forces an immediate credential refresh at the next login challenge.
                </p>
              </div>
              <div className="p-3 bg-destructive/5 border border-destructive/20 rounded text-[10px] text-destructive font-bold uppercase text-center" data-api-unique-id='usermanagementview-r5f9b52fdf42ab74a-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
                Protocol irreversible upon execution
              </div>
            </div>}
          <DialogFooter className="p-4 bg-muted/30 border-t flex gap-2" data-api-unique-id='usermanagementview-r65c546df8e4f3391-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
            <Button variant="outline" className="h-10 border-border text-xs font-bold uppercase" onClick={() => handlers.setPwdDialogUser(null)} data-api-unique-id='usermanagementview-r23e24ac965ea1a2f-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>Cancel Intervention</Button>
            <Button variant="destructive" className="h-10 text-xs font-bold uppercase shadow-sm" onClick={handlers.submitPasswordChange} data-api-unique-id='usermanagementview-r4bd5912b6efe1625-s1970214109' data-api-unique-page-name='src/backend/components/UserManagementView'>
              Execute Expiry
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};