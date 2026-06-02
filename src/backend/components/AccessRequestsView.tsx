'use client';

import React from 'react';
import { ShieldCheck, Clock, UserPlus, Key, RefreshCcw, ChevronRight, Info, CheckCircle2, XCircle, History, AlertCircle, Search, ChevronLeft, ArrowRight } from 'lucide-react';
import type { AccessRequestType, AccessRequestStatus, SystemRole, EmployeeMatchStatus } from '@/backend/actions/AccessRequests';
import type { AccessRequestsState, AccessRequestsHandlers } from '@/backend/hooks/useAccessRequests';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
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
  PENDING: 'bg-accent text-accent-foreground',
  APPROVED: 'bg-primary text-primary-foreground',
  REJECTED: 'bg-destructive text-destructive-foreground'
};
interface Props {
  state: AccessRequestsState;
  handlers: AccessRequestsHandlers;
}
export const AccessRequestsView = ({
  state,
  handlers
}: Props) => {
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
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id='accessrequestsview-reaa12491d676e917-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
      {/* --- OVERVIEW & KPI SECTION --- */}
      <section className="w-full bg-slate-50 border-b border-border" data-controller-name="Metrics & Navigation Overview" data-api-unique-id='accessrequestsview-rf787ae0e818f50fd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='accessrequestsview-r525898dc871418af-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8" data-api-unique-id='accessrequestsview-r7ae8f39c05567477-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <div className="space-y-1" data-api-unique-id='accessrequestsview-rc1e73afe7d1c50ae-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2" data-api-unique-id='accessrequestsview-r48451bd296eea09f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                <span data-api-unique-id='accessrequestsview-r1cbb7c97529a1a37-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>System Administration</span>
                <ChevronRight className="w-3 h-3" data-api-unique-id='accessrequestsview-r65c4ec6d82623383-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                <span className="text-primary" data-api-unique-id='accessrequestsview-rfc16e58e52bf54f7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Identity Governance</span>
              </nav>
              <h1 className="text-3xl font-header font-bold tracking-tight text-slate-900" data-api-unique-id='accessrequestsview-r2a2918457e5303aa-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Access Requests</h1>
              <p className="text-sm text-muted-foreground max-w-2xl" data-api-unique-id='accessrequestsview-rfd74b421ee727f8c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                Manage user registrations, role assignments, and password reset requests across the organizational infrastructure.
              </p>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id='accessrequestsview-r2690cf9523bad3a6-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <Button variant="outline" size="sm" onClick={handlers.navigateToReset} className="h-10 px-4 bg-white border-slate-200 hover:bg-slate-50 transition-all shadow-xs" data-api-unique-id='accessrequestsview-re85538edb4146454-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                <RefreshCcw className="mr-2 w-4 h-4 text-slate-500" data-api-unique-id='accessrequestsview-re2d5583269ab3e3b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                Reset Controls
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-api-unique-id='accessrequestsview-rba70eedd59e6036c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            {kpis ? <>
                <KpiCard title="Queue Depth" value={kpis.total_pending} icon={<Clock className="w-5 h-5" data-api-unique-id='accessrequestsview-r588f50f845828356-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />} onClick={() => handlers.navigateToStatus('PENDING')} description="Pending review" variant="warning" data-api-unique-id='accessrequestsview-r03bca80b0ccd9156-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                <KpiCard title="New Enrollment" value={kpis.pending_registrations} icon={<UserPlus className="w-5 h-5" data-api-unique-id='accessrequestsview-r710201022eb2c166-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />} onClick={() => handlers.navigateToType('FRONTEND_REGISTER')} description="Awaiting provisioning" variant="primary" data-api-unique-id='accessrequestsview-re6f8b0a75040ac16-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                <KpiCard title="Security Resets" value={kpis.pending_password_resets} icon={<Key className="w-5 h-5" data-api-unique-id='accessrequestsview-reb092dad28acfbc8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />} onClick={() => handlers.navigateToType('PASSWORD_RESET')} description="Critical priority" variant="info" data-api-unique-id='accessrequestsview-rc71a5aaabf3250cf-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                <KpiCard title="Work Completed" value={kpis.processed_today} icon={<ShieldCheck className="w-5 h-5" data-api-unique-id='accessrequestsview-rf3a4ae222e795041-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />} description="Last 24 hours" variant="success" data-api-unique-id='accessrequestsview-r3cbb607774ea242f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
              </> : Array(4).fill(0).map((_, index) => <Skeleton key={index} className="h-28 w-full rounded-lg bg-slate-200" data-api-unique-id='accessrequestsview-r2bc361c2a420eab2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1' />)}
          </div>
        </div>
      </section>

      {/* --- WORKSPACE SECTION --- */}
      <section className="w-full bg-background" data-controller-name="Request Lifecycle Management" data-api-unique-id='accessrequestsview-rf75f0ba7acd0d035-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
        <div className="container mx-auto px-8 py-10" data-api-unique-id='accessrequestsview-r3ef7c8ed6013db69-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start" data-api-unique-id='accessrequestsview-r5492f1bf2fb3356e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            
            {/* --- QUEUE LISTING --- */}
            <div className="xl:col-span-8 space-y-6" data-api-unique-id='accessrequestsview-r7387a6d48c81daf5-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <Card className="border-border shadow-md bg-white rounded-xl overflow-hidden" data-api-unique-id='accessrequestsview-rf5e462d84a1b8216-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                <CardHeader className="p-6 bg-slate-50/50 space-y-4" data-api-unique-id='accessrequestsview-rabc2de600c21cc01-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <div className="flex flex-wrap items-center justify-between gap-4" data-api-unique-id='accessrequestsview-r1c31b9e528b1e01b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <div className="flex-1 min-w-[320px]" data-api-unique-id='accessrequestsview-r7b0ba38560b8983e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <div className="relative group" data-api-unique-id='accessrequestsview-r0613fa7d39f64cb0-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <Input className="pl-4 h-11 bg-white border-slate-200 focus:ring-2 focus:ring-primary/20 transition-all rounded-lg" placeholder="Filter by account identifier or employee code..." value={searchInput} onChange={e => handlers.handleSearchChange(e.target.value)} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id='accessrequestsview-r6811c6c08600ec28-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3" data-api-unique-id='accessrequestsview-rd448e0d3cf31d564-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <div className="flex flex-col gap-1.5" data-api-unique-id='accessrequestsview-r86fb0effafce68c7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <Select value={typeFilter} onValueChange={v => handlers.setTypeFilter(v as any)} data-api-unique-id='accessrequestsview-r6a5d474e484ae061-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <SelectTrigger className="w-[160px] h-11 bg-white border-slate-200 rounded-lg" data-api-unique-id='accessrequestsview-rb51933298ccffe41-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <SelectValue placeholder="Request Type" data-api-unique-id='accessrequestsview-r08e394b027d27811-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-lg" data-api-unique-id='accessrequestsview-ra2e71d2882e559a1-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <SelectItem value="ALL" data-api-unique-id='accessrequestsview-r16d38261da8ac3a1-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>All Request Types</SelectItem>
                            {Object.entries(REQUEST_TYPE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='accessrequestsview-r9bfeb5fa55b1e51b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>{v}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-1.5" data-api-unique-id='accessrequestsview-r2da7926335c1724d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <Select value={roleFilter} onValueChange={v => handlers.setRoleFilter(v as any)} data-api-unique-id='accessrequestsview-r8039a26c0d40fa55-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <SelectTrigger className="w-[160px] h-11 bg-white border-slate-200 rounded-lg" data-api-unique-id='accessrequestsview-r5e51fb0affd98319-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <SelectValue placeholder="System Role" data-api-unique-id='accessrequestsview-r30de3a84514282f0-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          </SelectTrigger>
                          <SelectContent className="rounded-lg" data-api-unique-id='accessrequestsview-r8c77eba93fef140f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <SelectItem value="ALL" data-api-unique-id='accessrequestsview-r8857822978f67f87-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>All Roles</SelectItem>
                            {Object.entries(ROLE_LABELS).map(([k, v], index) => <SelectItem key={k} value={k} data-api-unique-id='accessrequestsview-rae1d20f538f62b71-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>{v}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button variant="outline" size="icon" onClick={handlers.refreshList} className="h-11 w-11 bg-white border-slate-200 hover:bg-slate-50 rounded-lg shrink-0" data-api-unique-id='accessrequestsview-r64f579b0a1695e88-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <RefreshCcw className="w-4 h-4 text-slate-500" data-api-unique-id='accessrequestsview-r33e75a229a4991e2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4" data-api-unique-id='accessrequestsview-r3cd9336efe6d6491-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <Tabs value={statusFilter} onValueChange={v => handlers.setStatusFilter(v as any)} className="w-full" data-api-unique-id='accessrequestsview-r3352a7bbd3404b79-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <TabsList className="h-10 bg-slate-100 p-1 border border-slate-200 rounded-lg" data-api-unique-id='accessrequestsview-r54a199621f123ff7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <TabsTrigger value="ALL" className="px-6 text-xs font-bold uppercase tracking-wider" data-api-unique-id='accessrequestsview-r3ea0c339e131f095-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>All Records</TabsTrigger>
                        <TabsTrigger value="PENDING" className="px-6 text-xs font-bold uppercase tracking-wider" data-api-unique-id='accessrequestsview-r31536db7ac4f8705-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Pending</TabsTrigger>
                        <TabsTrigger value="APPROVED" className="px-6 text-xs font-bold uppercase tracking-wider" data-api-unique-id='accessrequestsview-r80c5b22de8838268-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Approved</TabsTrigger>
                        <TabsTrigger value="REJECTED" className="px-6 text-xs font-bold uppercase tracking-wider" data-api-unique-id='accessrequestsview-r726ccd48ead916f7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Rejected</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>

                <CardContent className="p-0 border-t border-border" data-api-unique-id='accessrequestsview-r37bb4e0205295fb3-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <div className="overflow-x-auto" data-api-unique-id='accessrequestsview-rffbe54ba5581e0fd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <Table data-api-unique-id='accessrequestsview-r16ba99d4ab558970-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <TableHeader className="bg-slate-50/80" data-api-unique-id='accessrequestsview-r35aeb9d6a1eca265-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <TableRow className="border-b border-border" data-api-unique-id='accessrequestsview-r51f11565e9ad198e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <TableHead className="w-[180px] h-12 py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-re29ec292fd2447c6-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Timestamp</TableHead>
                          <TableHead className="w-[160px] h-12 py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-r6f92d5ef24cdb80a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Category</TableHead>
                          <TableHead className="h-12 py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-r6c490a8d15266f28-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Identity Details</TableHead>
                          <TableHead className="w-[150px] h-12 py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-rab41e30f47ca95dd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Target Role</TableHead>
                          <TableHead className="w-[120px] h-12 py-3 px-6 text-[10px] font-bold uppercase tracking-widest text-slate-500 text-right" data-api-unique-id='accessrequestsview-r751bf28abb50f304-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id='accessrequestsview-rc4dca2d4eba08e57-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        {loadingList ? Array(6).fill(0).map((_, index) => <TableRow key={index} data-api-unique-id='accessrequestsview-r5fce8a0e7fe6cb4c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                              <TableCell colSpan={5} className="p-6" data-api-unique-id='accessrequestsview-r5f3762aaec8dd449-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'><Skeleton className="h-10 w-full bg-slate-100" data-api-unique-id='accessrequestsview-raa33f82d17563539-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1' /></TableCell>
                            </TableRow>) : list.length === 0 ? <TableRow data-api-unique-id='accessrequestsview-r49d46b6adfebf69d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <TableCell colSpan={5} className="h-64 text-center" data-api-unique-id='accessrequestsview-rd958495c3c9ff66e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                              <div className="flex flex-col items-center justify-center gap-4 opacity-40" data-api-unique-id='accessrequestsview-r2d6bc024dbc4e0d3-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                                <Search className="w-12 h-12 text-slate-400" data-api-unique-id='accessrequestsview-r1ca46b7d5b45ecc2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                                <div className="space-y-1" data-api-unique-id='accessrequestsview-rfa52bc54e08eb469-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                                  <p className="font-header font-bold text-slate-900" data-api-unique-id='accessrequestsview-rb21f5493acc9f30b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>No matches found</p>
                                  <p className="text-sm text-slate-500" data-api-unique-id='accessrequestsview-r1ab72a9eef1fe5f5-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Refine your search parameters or adjust filters.</p>
                                </div>
                              </div>
                            </TableCell>
                          </TableRow> : list.map((item, index) => <TableRow key={item.request_id} onClick={() => handlers.setSelectedId(item.request_id)} className={`group cursor-pointer transition-all border-b border-slate-100 ${selectedId === item.request_id ? 'bg-primary/[0.03] ring-1 ring-inset ring-primary/20' : 'hover:bg-slate-50'}`} data-api-unique-id='accessrequestsview-r0ff9fd2a4dc62288-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                              <TableCell className="px-6 py-4" data-api-unique-id='accessrequestsview-r0a705b9fcf93e303-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                <div className="flex flex-col gap-0.5" data-api-unique-id='accessrequestsview-r0531471b30c884a8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                  <span className="text-sm font-semibold text-slate-900" data-api-unique-id='accessrequestsview-rc00e2f1ae41f8d26-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                    {new Date(item.submitted_at).toLocaleDateString()}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground font-mono" data-api-unique-id='accessrequestsview-rf71f18bf977e93bb-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                    {new Date(item.submitted_at).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="px-6 py-4" data-api-unique-id='accessrequestsview-r74f10b3ca1e4984b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                <Badge variant="outline" className="text-[10px] py-0 px-2 border-slate-200 bg-white text-slate-600 font-bold uppercase truncate" data-api-unique-id='accessrequestsview-rf95c935d1be87b05-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                  {REQUEST_TYPE_LABELS[item.request_type]}
                                </Badge>
                              </TableCell>
                              <TableCell className="px-6 py-4" data-api-unique-id='accessrequestsview-rea4e82f4a136e5d5-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                <div className="flex flex-col max-w-[200px]" data-api-unique-id='accessrequestsview-rf75257bc26fb89d4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                  <span className="font-bold text-sm text-slate-900 truncate uppercase tracking-tight" data-api-unique-id='accessrequestsview-r88a7f7f771e1b923-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-account`} data-api-map-var-name='item'>{item.account}</span>
                                  <span className="text-xs text-muted-foreground truncate" data-api-unique-id='accessrequestsview-rc85c1645d98cead2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-email`} data-api-map-var-name='item'>{item.email}</span>
                                </div>
                              </TableCell>
                              <TableCell className="px-6 py-4" data-api-unique-id='accessrequestsview-r876ac4834b86a68d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                <span className="text-xs font-medium text-slate-700" data-api-unique-id='accessrequestsview-r2becbdcaf2218947-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>{ROLE_LABELS[item.requested_role]}</span>
                              </TableCell>
                              <TableCell className="px-6 py-4 text-right" data-api-unique-id='accessrequestsview-r88e489dca2ad9569-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                <Badge className={`text-[10px] px-2 py-0 border-none shadow-none font-bold uppercase ${STATUS_COLORS[item.status]}`} data-api-unique-id='accessrequestsview-r9ee7b60fb4ecdd2d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1'>
                                  {STATUS_LABELS[item.status]}
                                </Badge>
                              </TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between p-6 bg-slate-50/30 border-t border-border" data-api-unique-id='accessrequestsview-rd52aacc15eae28ea-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <div className="text-xs font-medium text-slate-500" data-api-unique-id='accessrequestsview-reb9cbee6a8dae345-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    Showing <span className="text-slate-900 font-bold" data-api-unique-id='accessrequestsview-r53c961df995cbe89-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{list.length}</span> results in queue
                  </div>
                  <div className="flex items-center gap-1.5" data-api-unique-id='accessrequestsview-r6da0c0896cf0f217-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => handlers.setPage(p => p - 1)} className="h-9 px-3 border-slate-200 bg-white" data-api-unique-id='accessrequestsview-rfd357ff68d9843dc-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <ChevronLeft className="w-4 h-4" data-api-unique-id='accessrequestsview-r82d567b9a59d36f2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                    </Button>
                    <div className="flex items-center justify-center min-w-[80px] h-9 text-xs font-bold border border-slate-200 rounded-md bg-white" data-api-unique-id='accessrequestsview-r20fe44af51446832-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      {page} / {Math.ceil(total / pageSize) || 1}
                    </div>
                    <Button variant="outline" size="sm" disabled={page * pageSize >= total} onClick={() => handlers.setPage(p => p + 1)} className="h-9 px-3 border-slate-200 bg-white" data-api-unique-id='accessrequestsview-r1543b448920b1518-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <ChevronRight className="w-4 h-4" data-api-unique-id='accessrequestsview-r2faec840659aabe4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>

            {/* --- INSPECTION PANEL --- */}
            <div className="xl:col-span-4 sticky top-8" data-api-unique-id='accessrequestsview-ra87599622fff6d1d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              {!selectedId ? <Card className="h-[600px] border-dashed border-2 border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-12 text-center rounded-xl" data-api-unique-id='accessrequestsview-r6fc643067a694eea-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 ring-8 ring-slate-50" data-api-unique-id='accessrequestsview-r54eaee7a2854831a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <ShieldCheck className="w-8 h-8 text-slate-300" data-api-unique-id='accessrequestsview-r918ba90154d060ef-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                  </div>
                  <h3 className="text-lg font-header font-bold text-slate-800" data-api-unique-id='accessrequestsview-r55f0bd871e8bd898-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Inspector Panel</h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed" data-api-unique-id='accessrequestsview-r6c034feabedf22eb-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    Select a request record from the queue to verify credentials and execute lifecycle actions.
                  </p>
                </Card> : loadingDetail ? <Card className="p-8 space-y-6 rounded-xl border-border bg-white shadow-md" data-api-unique-id='accessrequestsview-r22bc8d92e13946dc-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <div className="space-y-3" data-api-unique-id='accessrequestsview-rd939fa06bbbea7a0-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <Skeleton className="h-4 w-24 bg-slate-100" data-api-unique-id='accessrequestsview-r52516dc41badd620-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                    <Skeleton className="h-8 w-full bg-slate-100" data-api-unique-id='accessrequestsview-rc15166763e9cf9bd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                  </div>
                  <Separator data-api-unique-id='accessrequestsview-r2aadde74b36f0d27-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                  <div className="space-y-4" data-api-unique-id='accessrequestsview-r9fa0246477723205-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    {Array(4).fill(0).map((_, index) => <Skeleton key={index} className="h-16 w-full bg-slate-100" data-api-unique-id='accessrequestsview-raaa9ce182c3a04be-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' data-api-in-loop='1' />)}
                  </div>
                </Card> : detail ? <Card className="border-border shadow-xl bg-white flex flex-col max-h-[calc(100vh-120px)] rounded-xl overflow-hidden ring-1 ring-slate-200" data-api-unique-id='accessrequestsview-r59803af1040469de-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <CardHeader className="p-6 bg-slate-900 text-white space-y-4" data-api-unique-id='accessrequestsview-r62b42dbca9cf87ad-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <div className="flex justify-between items-start" data-api-unique-id='accessrequestsview-r0f80b9f2eef0449b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <Badge className={`px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_COLORS[detail.status]}`} data-api-unique-id='accessrequestsview-r95a3e4d6a228d293-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        {STATUS_LABELS[detail.status]}
                      </Badge>
                      <span className="text-[10px] text-white/50 font-mono tracking-tighter" data-api-unique-id='accessrequestsview-r8c3bd808d41dc9a8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>REF: {detail.request_id}</span>
                    </div>
                    <div className="space-y-1" data-api-unique-id='accessrequestsview-r13974f599f587750-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      <CardTitle className="text-2xl font-header font-bold line-clamp-1 uppercase tracking-tight" data-api-unique-id='accessrequestsview-r2c2c3bff0674d960-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail.account}</CardTitle>
                      <CardDescription className="flex items-center gap-1.5 text-[11px] text-white/60 font-medium" data-api-unique-id='accessrequestsview-r5d755376feff4a38-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <Clock className="w-3.5 h-3.5" data-api-unique-id='accessrequestsview-r996e12be52ddabc4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                        SUBMITTED {new Date(detail.submitted_at).toLocaleString()}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <ScrollArea className="flex-1 bg-white" data-api-unique-id='accessrequestsview-rd1a665c0fd5b477d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    <div className="p-6 space-y-10" data-api-unique-id='accessrequestsview-rffcd4a20cc7af5ba-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                      {/* Identity Section */}
                      <section className="space-y-4" data-api-unique-id='accessrequestsview-r1039a7ca69236e6e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <header className="flex items-center gap-2 pb-2 border-b border-slate-100" data-api-unique-id='accessrequestsview-r410471915b7b3593-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <UserPlus className="w-4 h-4 text-primary" data-api-unique-id='accessrequestsview-r9cb3299462753ae6-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-900" data-api-unique-id='accessrequestsview-rfdd3e7d81887e948-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Primary Identity</h4>
                        </header>
                        <div className="grid gap-5" data-api-unique-id='accessrequestsview-r00c8c022db2f47d8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <DetailItem label="Legal Name / ID" value={detail.account} data-api-unique-id='accessrequestsview-r1e880a7fae8b4f56-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <DetailItem label="Email Endpoint" value={detail.email} data-api-unique-id='accessrequestsview-r4b445a051a24b9c7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <DetailItem label="Employee Mapping" value={detail.employee_code || detail.staff_identifier || 'UNMAPPED'} highlight data-api-unique-id='accessrequestsview-r42b969b1e09d6528-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                        </div>
                      </section>

                      {/* Verification Status */}
                      <section className="space-y-4" data-api-unique-id='accessrequestsview-re1fd90b1971315c5-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <header className="flex items-center gap-2 pb-2 border-b border-slate-100" data-api-unique-id='accessrequestsview-rf47d929d238c0d22-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <ShieldCheck className="w-4 h-4 text-primary" data-api-unique-id='accessrequestsview-r3bfe4857fd7d296f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-900" data-api-unique-id='accessrequestsview-rd6f8eef0b3d90ec7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Verification Integrity</h4>
                        </header>
                        <div className={`p-4 rounded-xl border-2 flex items-start gap-3 ${detail.employee_match_status === 'MATCH_FOUND' ? 'bg-emerald-50 border-emerald-100 text-emerald-900' : 'bg-amber-50 border-amber-100 text-amber-900'}`} data-api-unique-id='accessrequestsview-re9d5b0a0f269e7a3-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          {detail.employee_match_status === 'MATCH_FOUND' ? <CheckCircle2 className="w-5 h-5 mt-0.5 text-emerald-600" data-api-unique-id='accessrequestsview-r3b5ab5f061a23b86-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' /> : <AlertCircle className="w-5 h-5 mt-0.5 text-amber-600" data-api-unique-id='accessrequestsview-r72d5eadf49f8ec88-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />}
                          <div className="space-y-0.5" data-api-unique-id='accessrequestsview-rbfbe4237a63bde91-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <p className="text-xs font-bold uppercase tracking-tight" data-api-unique-id='accessrequestsview-r2ba8f54cb8c753e4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{MATCH_STATUS_LABELS[detail.employee_match_status]}</p>
                            <p className="text-[10px] opacity-70 leading-relaxed font-medium" data-api-unique-id='accessrequestsview-r29c815f8ee607db4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Integrity check against internal HCM database and employment records.</p>
                          </div>
                        </div>
                      </section>

                      {/* Intent Section */}
                      <section className="space-y-4" data-api-unique-id='accessrequestsview-rea916026d7901c8c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <header className="flex items-center gap-2 pb-2 border-b border-slate-100" data-api-unique-id='accessrequestsview-raa0f45735d47b1c1-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <History className="w-4 h-4 text-primary" data-api-unique-id='accessrequestsview-rdf5292a193713004-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-900" data-api-unique-id='accessrequestsview-rdf9b0a317629612f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Request Context</h4>
                        </header>
                        <div className="grid grid-cols-2 gap-4" data-api-unique-id='accessrequestsview-rbcb3c38e20516717-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <div className="space-y-1.5" data-api-unique-id='accessrequestsview-r6b42af6ede034c7a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <Label className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight" data-api-unique-id='accessrequestsview-rdd9fc999a905b85f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Classification</Label>
                            <p className="text-xs font-semibold text-slate-800" data-api-unique-id='accessrequestsview-rcb577db66fd61f13-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{REQUEST_TYPE_LABELS[detail.request_type]}</p>
                          </div>
                          <div className="space-y-1.5" data-api-unique-id='accessrequestsview-r1d8439f9fba80edd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <Label className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight" data-api-unique-id='accessrequestsview-r39e3d0b37c21fdea-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Entitlement</Label>
                            <p className="text-xs font-semibold text-slate-800" data-api-unique-id='accessrequestsview-r5ca144b57a602ddb-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{ROLE_LABELS[detail.requested_role]}</p>
                          </div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100" data-api-unique-id='accessrequestsview-r1d2bb9942fdcf47e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <Label className="text-[10px] text-muted-foreground uppercase font-bold block mb-2" data-api-unique-id='accessrequestsview-rce149936b6a92b1c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Statement of Reason</Label>
                          <p className="text-xs italic text-slate-600 leading-relaxed" data-api-unique-id='accessrequestsview-r7bf4908025905ef2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            "{detail.reason || 'No specific justification provided.'}"
                          </p>
                        </div>
                      </section>

                      {/* Audit History */}
                      {detail.status !== 'PENDING' && <section className="pt-6 border-t border-slate-100 space-y-4" data-api-unique-id='accessrequestsview-r9ba98abab942095f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <header className="flex items-center gap-2 pb-2" data-api-unique-id='accessrequestsview-rfa15822e12c833d3-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <History className="w-4 h-4 text-slate-400" data-api-unique-id='accessrequestsview-r90c6014fb1e15382-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                            <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-r460255df79f52b90-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Audit Trail</h4>
                          </header>
                          <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 space-y-3" data-api-unique-id='accessrequestsview-r46ffdf2ca727bcec-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <div className="flex justify-between text-[11px] font-medium" data-api-unique-id='accessrequestsview-r589f46beb621c2a4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                              <span className="text-slate-500" data-api-unique-id='accessrequestsview-r6babdebc44e749a8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Processor:</span>
                              <span className="text-slate-900" data-api-unique-id='accessrequestsview-r0bd0d668ab5128dd-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail.reviewed_by_name || 'Automated System'}</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-medium" data-api-unique-id='accessrequestsview-r43a2e985fd9f92f9-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                              <span className="text-slate-500" data-api-unique-id='accessrequestsview-r6caf918cb5a661c4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Finalized:</span>
                              <span className="text-slate-900" data-api-unique-id='accessrequestsview-rda4aaded16b19fbe-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail.reviewed_at ? new Date(detail.reviewed_at).toLocaleString() : 'N/A'}</span>
                            </div>
                            {detail.status === 'REJECTED' && <div className="pt-3 mt-3 border-t border-slate-100" data-api-unique-id='accessrequestsview-rdc986c3079d81e4d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                                <span className="text-[10px] text-destructive font-bold uppercase block mb-1" data-api-unique-id='accessrequestsview-rd34a688330a42563-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Reason for Rejection:</span>
                                <span className="text-xs font-medium text-slate-700" data-api-unique-id='accessrequestsview-rf417cb1f67b934f4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail.decision_reason || 'Administrative Override'}</span>
                              </div>}
                          </div>
                        </section>}
                    </div>
                  </ScrollArea>

                  <CardFooter className="p-6 bg-slate-50/80 border-t border-slate-200" data-api-unique-id='accessrequestsview-r9074425889da6832-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    {detail.status === 'PENDING' ? <div className="grid grid-cols-2 gap-4 w-full" data-api-unique-id='accessrequestsview-rde2f3633d61b5151-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <Button variant="outline" className="w-full h-11 font-bold uppercase text-[11px] tracking-widest border-slate-200 bg-white hover:bg-destructive hover:text-white transition-all" onClick={handlers.openRejectDialog} data-api-unique-id='accessrequestsview-r742246d50915ff92-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          Decline
                        </Button>
                        <Button variant="default" className="w-full h-11 font-bold uppercase text-[11px] tracking-widest bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-200" onClick={handlers.openApproveDialog} data-api-unique-id='accessrequestsview-rc266652814de379e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          Authorize
                        </Button>
                      </div> : <div className="w-full space-y-4" data-api-unique-id='accessrequestsview-r0e1a0f21f44d4203-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                        <div className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl text-center justify-center" data-api-unique-id='accessrequestsview-rd3b6cebcf1750b6c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" data-api-unique-id='accessrequestsview-ra592f960f133605f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                          <span className="text-[11px] text-slate-600 font-bold uppercase tracking-tight" data-api-unique-id='accessrequestsview-r3b161534f39702b1-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Resolution Finalized</span>
                        </div>
                        {detail.status === 'APPROVED' && <div className="flex items-center justify-center gap-6" data-api-unique-id='accessrequestsview-red0a888517af613a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                            <Button variant="link" size="sm" onClick={handlers.navigateToUserManagement} className="text-primary text-[10px] font-bold uppercase tracking-wider h-auto p-0 hover:no-underline" data-api-unique-id='accessrequestsview-r9a6d5929d31c221b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                              Account Mgmt
                            </Button>
                            <Separator orientation="vertical" className="h-3 bg-slate-200" data-api-unique-id='accessrequestsview-re4edff9981efeb00-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                            <Button variant="link" size="sm" onClick={handlers.navigateToActiveUsers} className="text-primary text-[10px] font-bold uppercase tracking-wider h-auto p-0 hover:no-underline" data-api-unique-id='accessrequestsview-rfa261cdc3f9a86ec-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                              View Directory
                            </Button>
                          </div>}
                      </div>}
                  </CardFooter>
                </Card> : <div className="p-12 text-center text-destructive font-bold" data-api-unique-id='accessrequestsview-r2f56e533989dcc9f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Failed to resolve request entity.</div>}
            </div>
          </div>
        </div>
      </section>

      {/* --- ACTION DIALOGS --- */}

      <Dialog open={approveDialogOpen} onOpenChange={handlers.setApproveDialogOpen} data-api-unique-id='accessrequestsview-r11ea778b2063b146-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
        <DialogContent className="sm:max-w-[440px] border-none p-0 rounded-2xl overflow-hidden shadow-2xl" data-api-unique-id='accessrequestsview-r639661c123f036f4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <DialogHeader className="p-8 bg-slate-900 text-white" data-api-unique-id='accessrequestsview-r8d66224adb627639-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <DialogTitle className="text-2xl font-header font-bold flex items-center gap-3" data-api-unique-id='accessrequestsview-r23e67d4053629680-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <CheckCircle2 className="w-6 h-6 text-emerald-400" data-api-unique-id='accessrequestsview-r4359351342516e6b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
              Authorize Access
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-sm mt-2" data-api-unique-id='accessrequestsview-racb364e54a0dcfaf-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              Confirming this action will provision the requested system entitlements for the user.
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-8 space-y-6 bg-white" data-api-unique-id='accessrequestsview-r8772347c3b7de6c4-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            {detail?.request_type === 'PASSWORD_RESET' ? <div className="space-y-6" data-api-unique-id='accessrequestsview-r4b8b0d7b1e65f64d-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                <div className="space-y-2" data-api-unique-id='accessrequestsview-r9d314d59d2ec13e2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-r00a8cdc9f190a0a8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Generated Credential</Label>
                  <Input type="text" className="h-12 bg-slate-50 font-mono text-lg tracking-wider border-slate-200" placeholder="Auto-generated if blank" value={approveForm.temporary_password || ''} onChange={e => handlers.handleApproveFormChange('temporary_password', e.target.value)} data-api-unique-id='accessrequestsview-r4a93a2a005c0c594-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                </div>
                <div className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-200" data-api-unique-id='accessrequestsview-r8235a5634ab6c03b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <Checkbox id="force_change" checked={approveForm.force_password_change} onCheckedChange={checked => handlers.handleApproveFormChange('force_password_change', checked === true)} data-api-unique-id='accessrequestsview-r1de233ce13efe50a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                  <Label htmlFor="force_change" className="text-xs font-bold text-slate-700 cursor-pointer select-none" data-api-unique-id='accessrequestsview-re6844edbaaccecd7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    Require immediate password rotation at next sign-in
                  </Label>
                </div>
              </div> : <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex gap-4 items-start" data-api-unique-id='accessrequestsview-rfe824018b3d134b6-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" data-api-unique-id='accessrequestsview-r01333867cca0332c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
                <div className="space-y-1" data-api-unique-id='accessrequestsview-rbea3cd19c80bb923-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                  <p className="text-xs font-bold text-emerald-900 leading-normal uppercase" data-api-unique-id='accessrequestsview-ref09c25690fefc81-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Authorization Impact</p>
                  <p className="text-xs text-emerald-800/80 leading-relaxed font-medium" data-api-unique-id='accessrequestsview-reb4754a1676b1b78-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
                    Approving <span className="font-bold underline" data-api-unique-id='accessrequestsview-rc7b8ac5214bb6320-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail?.account}</span> for the <span className="font-bold" data-api-unique-id='accessrequestsview-r7ed629f222941f49-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{detail ? ROLE_LABELS[detail.requested_role] : ''}</span> role.
                    Provisioning triggers automated onboarding notifications.
                  </p>
                </div>
              </div>}
          </div>

          <DialogFooter className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3" data-api-unique-id='accessrequestsview-rda652cb18d049db8-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <Button variant="outline" onClick={() => handlers.setApproveDialogOpen(false)} className="px-6 h-11 rounded-xl border-slate-200 bg-white font-bold uppercase text-[11px] tracking-widest" data-api-unique-id='accessrequestsview-r500a744fc12fe95c-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Cancel</Button>
            <Button disabled={submitting} onClick={handlers.executeApprove} className="px-8 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase text-[11px] tracking-widest shadow-lg shadow-emerald-100" data-api-unique-id='accessrequestsview-r76e20bc029f2f87e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              {submitting ? "Processing..." : "Execute Approval"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rejectDialogOpen} onOpenChange={handlers.setRejectDialogOpen} data-api-unique-id='accessrequestsview-re13209e44128257e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
        <DialogContent className="sm:max-w-[440px] border-none p-0 rounded-2xl overflow-hidden shadow-2xl" data-api-unique-id='accessrequestsview-r81197d8855469c97-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <DialogHeader className="p-8 bg-white border-b border-slate-100" data-api-unique-id='accessrequestsview-rec67f04dccc566f9-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <DialogTitle className="text-2xl font-header font-bold flex items-center gap-3 text-slate-900" data-api-unique-id='accessrequestsview-r92225b6e3158267f-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <XCircle className="w-6 h-6 text-destructive" data-api-unique-id='accessrequestsview-rbcc2d3084109cc54-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
              Reject Request
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-sm mt-1 font-medium" data-api-unique-id='accessrequestsview-rc41704c4bd213d02-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              Provide justification for the denial of this access request for audit compliance.
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-8 space-y-4 bg-white" data-api-unique-id='accessrequestsview-rac1fe4b7b3d468d1-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <div className="space-y-3" data-api-unique-id='accessrequestsview-r53498920fb88a6f2-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              <Label className="text-xs font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-rdbf0439211692aa6-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Official Decision Reason</Label>
              <Textarea placeholder="Detail the specific security or administrative grounds for rejection (e.g., identity mismatch, invalid credentials)." className="min-h-[140px] bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-destructive/20" value={rejectForm.decision_reason} onChange={e => handlers.handleRejectFormChange('decision_reason', e.target.value)} data-api-unique-id='accessrequestsview-r2064c7026e1e44bb-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />
            </div>
          </div>

          <DialogFooter className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3" data-api-unique-id='accessrequestsview-r6f2c1af1deae8427-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <Button variant="outline" onClick={() => handlers.setRejectDialogOpen(false)} className="px-6 h-11 rounded-xl border-slate-200 bg-white font-bold uppercase text-[11px] tracking-widest" data-api-unique-id='accessrequestsview-ra673f7935aad0b5a-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>Cancel</Button>
            <Button variant="destructive" disabled={submitting || !rejectForm.decision_reason.trim()} onClick={handlers.executeReject} className="px-8 h-11 rounded-xl font-bold uppercase text-[11px] tracking-widest shadow-lg shadow-red-100" data-api-unique-id='accessrequestsview-r65cb7e49202f6d2b-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
              {submitting ? "Processing..." : "Confirm Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};

// --- Specialized Sub-Components ---

const KpiCard = ({
  title,
  value,
  icon,
  onClick,
  description,
  variant = 'primary'
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  onClick?: () => void;
  description: string;
  variant?: 'primary' | 'warning' | 'info' | 'success';
}) => {
  const variantStyles = {
    primary: 'text-primary bg-primary/10',
    warning: 'text-amber-600 bg-amber-50',
    info: 'text-sky-600 bg-sky-50',
    success: 'text-emerald-600 bg-emerald-50'
  };
  return <Card className={`group transition-all duration-300 border-slate-200 bg-white hover:shadow-lg hover:-translate-y-1 ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick} data-api-unique-id='accessrequestsview-r33720161759a65d5-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
      <CardContent className="p-6" data-api-unique-id='accessrequestsview-r798454bb253239d7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
        <div className="flex items-center justify-between mb-4" data-api-unique-id='accessrequestsview-r6005823fc2b0dd86-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <div className={`p-2.5 rounded-xl ${variantStyles[variant]} transition-colors`} data-api-unique-id='accessrequestsview-r51eb19d8ec767106-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            {icon}
          </div>
          {onClick && <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" data-api-unique-id='accessrequestsview-rda5a0da564a9dd3e-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView' />}
        </div>
        <div className="space-y-0.5" data-api-unique-id='accessrequestsview-re3579a0dad9ba7d7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
          <div className="text-2xl font-header font-bold tracking-tight text-slate-900" data-api-unique-id='accessrequestsview-r00c3dabce6969009-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{value.toLocaleString()}</div>
          <div className="flex flex-col" data-api-unique-id='accessrequestsview-rcaed8176e9a859c7-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='accessrequestsview-rcee26f9e06d72579-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{title}</span>
            <span className="text-[10px] text-muted-foreground font-medium" data-api-unique-id='accessrequestsview-rda976687e30e9328-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{description}</span>
          </div>
        </div>
      </CardContent>
    </Card>;
};
const DetailItem = ({
  label,
  value,
  highlight
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => <div className="space-y-1.5" data-api-unique-id='accessrequestsview-r4755b7eadeafc504-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest" data-api-unique-id='accessrequestsview-r3ab3df9211f4ce06-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>{label}</p>
    <p className={`text-sm tracking-tight ${highlight ? 'font-bold text-primary underline decoration-primary/20 decoration-2' : 'font-semibold text-slate-800'}`} data-api-unique-id='accessrequestsview-r7a2dd9b1bb8ef991-s2505483735' data-api-unique-page-name='src/backend/components/AccessRequestsView'>
      {value}
    </p>
  </div>;