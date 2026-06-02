'use client';

import React from 'react';
import { FileDown, Search, Filter, RefreshCw, Users, Clock, Calendar, AlertCircle, MoreVertical, CheckCircle2, XCircle, AlertTriangle, History, Edit3, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import type { AttendanceStatus } from '@/backend/actions/AttendanceRecords';
import type { AttendanceRecordsState, AttendanceRecordsHandlers } from '@/backend/hooks/useAttendanceRecords';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: AttendanceRecordsState;
  handlers: AttendanceRecordsHandlers;
}
export const AttendanceRecordsView = ({
  state,
  handlers
}: Props) => {
  // Utility formatters
  const formatDate = (dateStr: string) => dateStr.split('T')[0];
  const formatFullDateTime = (dateTimeStr: string | null) => dateTimeStr ? new Date(dateTimeStr).toLocaleString([], {
    dateStyle: 'short',
    timeStyle: 'short'
  }) : '-';
  const getStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'PRESENT':
        return <Badge className="bg-primary text-primary-foreground hover:bg-primary/90 border-none px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider" data-api-unique-id='attendancerecordsview-r4cf49d20ba888146-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.PRESENT}</Badge>;
      case 'LATE':
        return <Badge className="bg-amber-500 text-white hover:bg-amber-600 border-none px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider" data-api-unique-id='attendancerecordsview-re06988edf3431a06-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.LATE}</Badge>;
      case 'ABSENT':
        return <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive/90 border-none px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider" data-api-unique-id='attendancerecordsview-rf84592fddc5f7caf-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.ABSENT}</Badge>;
      case 'EARLY_LEAVE':
        return <Badge className="bg-sky-500 text-white hover:bg-sky-600 border-none px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider" data-api-unique-id='attendancerecordsview-rf392688e1e51f589-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.EARLY_LEAVE}</Badge>;
      default:
        return <Badge variant="outline" className="px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider" data-api-unique-id='attendancerecordsview-r1e60be5346f020dd-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{status}</Badge>;
    }
  };
  return <div className="min-h-screen bg-slate-50/50 text-foreground font-body flex flex-col" data-api-unique-id='attendancerecordsview-r4240cf9ba84769fd-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
      {/* 1. Page Header Section */}
      <section className="w-full bg-white border-b border-border/60" data-controller-name="Attendance Header" data-api-unique-id='attendancerecordsview-re1e1bfc5fb8f8910-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
        <div className="container mx-auto px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='attendancerecordsview-rbab3ba04a697fe60-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
          <div className="space-y-1" data-api-unique-id='attendancerecordsview-r3efd69b2eaf6e9ad-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <h1 className="text-2xl font-display font-bold tracking-tight text-slate-900 uppercase" data-api-unique-id='attendancerecordsview-re2ba9c5745c2dc76-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              Attendance Records
            </h1>
            <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground" data-api-unique-id='attendancerecordsview-r0328bdda43ddec5e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <span className="flex items-center gap-1.5" data-api-unique-id='attendancerecordsview-r008260d34b43f618-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <Calendar className="w-3.5 h-3.5 text-primary" data-api-unique-id='attendancerecordsview-rb92c503011db4252-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                Operational Dashboard
              </span>
              <span className="w-1 h-1 bg-border rounded-full" data-api-unique-id='attendancerecordsview-r58064229eafab969-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
              <span data-api-unique-id='attendancerecordsview-r56c9e99cb90c9841-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{new Date().toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric'
              })}</span>
            </div>
          </div>
          <div className="flex items-center gap-2" data-api-unique-id='attendancerecordsview-rc68827820fb3f4a4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <Button variant="outline" className="h-9 bg-white border-slate-200 text-slate-700 hover:bg-slate-50 gap-2 text-xs font-bold uppercase tracking-wider" onClick={() => {}} // Original logic had no specific handler for export, but UI requires button
          data-api-unique-id='attendancerecordsview-r93a26a71dc034b2d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <FileDown className="w-3.5 h-3.5" data-api-unique-id='attendancerecordsview-r211b762987aed1f5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
              Export CSV
            </Button>
            <Button className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold uppercase tracking-wider px-5 shadow-sm" data-api-unique-id='attendancerecordsview-re3a665e6c7a043ee-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              Bulk Validation
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Advanced Filter & Control Module */}
      <section className="w-full" data-controller-name="Control Center" data-api-unique-id='attendancerecordsview-rd97bbb7077a7e96a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='attendancerecordsview-r6ed0cb56ebf08ac5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
          <Card className="border-slate-200 shadow-sm bg-white overflow-visible" data-api-unique-id='attendancerecordsview-r463ab53c41a4a968-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <CardContent className="p-5" data-api-unique-id='attendancerecordsview-r037013a775ac7fab-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <div className="flex flex-wrap items-end gap-x-4 gap-y-5" data-api-unique-id='attendancerecordsview-ra8d82ea77e724174-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                {/* Employee Select */}
                <div className="flex-1 min-w-[220px] max-w-[300px] space-y-1.5" data-api-unique-id='attendancerecordsview-r1c916acb15dfca16-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-r28bd7483c7eb5add-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Personnel</Label>
                  <Select value={state.localFilters.employee_id} onValueChange={val => handlers.handleFilterChange('employee_id', val)} data-api-unique-id='attendancerecordsview-r8cf72d68fc6d1eab-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 focus:ring-primary/20" data-api-unique-id='attendancerecordsview-r4d162559a75b5db9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectValue placeholder="All Staff Members" data-api-unique-id='attendancerecordsview-r70f3adb5a5659a92-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='attendancerecordsview-rf657c9e60905d557-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectItem value="all" data-api-unique-id='attendancerecordsview-r100e723cb476b792-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>All Staff Members</SelectItem>
                      {state.filterOptions.employees.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-rd50c0f553255d750-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Department Select */}
                <div className="flex-1 min-w-[180px] max-w-[240px] space-y-1.5" data-api-unique-id='attendancerecordsview-r4ff042bf811009ae-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-rc70bd23bc0543ef1-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Department</Label>
                  <Select value={state.localFilters.department} onValueChange={val => handlers.handleFilterChange('department', val)} data-api-unique-id='attendancerecordsview-r50735adc42988311-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 focus:ring-primary/20" data-api-unique-id='attendancerecordsview-r1868de2a25f7dd0d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectValue placeholder="Unified Dept" data-api-unique-id='attendancerecordsview-r74e76a788462da4f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='attendancerecordsview-r9bba016d46c41500-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectItem value="all" data-api-unique-id='attendancerecordsview-rde0ca90f5d2944cd-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>All Departments</SelectItem>
                      {state.filterOptions.departments.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-r0926fb957e49b7b9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Shift Select */}
                <div className="w-[160px] flex-shrink-0 space-y-1.5" data-api-unique-id='attendancerecordsview-rc8b2a7595b12a5d8-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-rac08cd488d4f7435-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Shift Configuration</Label>
                  <Select value={state.localFilters.shift_id} onValueChange={val => handlers.handleFilterChange('shift_id', val)} data-api-unique-id='attendancerecordsview-rb6dd44eba6df884a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 focus:ring-primary/20" data-api-unique-id='attendancerecordsview-rda83cdc7f4d0055a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectValue placeholder="All Cycles" data-api-unique-id='attendancerecordsview-r774ad1241e550ca5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='attendancerecordsview-r1bd922e6ad4ce5dd-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectItem value="all" data-api-unique-id='attendancerecordsview-rdef2fe17b4740c0a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>All Shift Cycles</SelectItem>
                      {state.filterOptions.shifts.map((opt, index) => <SelectItem key={opt.value} value={opt.value} data-api-unique-id='attendancerecordsview-rdf3ff20782c09977-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{opt.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Status Select */}
                <div className="w-[140px] flex-shrink-0 space-y-1.5" data-api-unique-id='attendancerecordsview-rc82e1a322e7a23f4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-r8e8d887392062a15-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Classification</Label>
                  <Select value={state.localFilters.status} onValueChange={val => handlers.handleFilterChange('status', val)} data-api-unique-id='attendancerecordsview-r0520c47f4b43cbaf-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 focus:ring-primary/20" data-api-unique-id='attendancerecordsview-r4c5324e8f46478f5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectValue placeholder="Any Status" data-api-unique-id='attendancerecordsview-r57386898c82057f0-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='attendancerecordsview-r134bd31ac2f28324-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectItem value="all" data-api-unique-id='attendancerecordsview-r5175be3fbaab263b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Any Status</SelectItem>
                      <SelectItem value="PRESENT" data-api-unique-id='attendancerecordsview-r74881d1e70b29e73-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.PRESENT}</SelectItem>
                      <SelectItem value="LATE" data-api-unique-id='attendancerecordsview-rdb4d48d09753d3b0-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.LATE}</SelectItem>
                      <SelectItem value="ABSENT" data-api-unique-id='attendancerecordsview-r9d63cc012a6949fc-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.ABSENT}</SelectItem>
                      <SelectItem value="EARLY_LEAVE" data-api-unique-id='attendancerecordsview-r636727b9983b921d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.EARLY_LEAVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Inputs */}
                <div className="flex gap-4" data-api-unique-id='attendancerecordsview-rc04e442b5636b3eb-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <div className="w-[150px] space-y-1.5" data-api-unique-id='attendancerecordsview-ra3667526966dbe68-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-r906ca9155bbff752-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Start Period</Label>
                    <Input type="date" className="h-10 bg-slate-50 border-slate-200 px-3 text-sm" value={state.localFilters.start_date} onChange={e => handlers.handleFilterChange('start_date', e.target.value)} data-api-unique-id='attendancerecordsview-r7c46928b18c4dc64-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                  </div>
                  <div className="w-[150px] space-y-1.5" data-api-unique-id='attendancerecordsview-re7064cba67046e2f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-0.5" data-api-unique-id='attendancerecordsview-r20e6a460448f5857-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>End Period</Label>
                    <Input type="date" className="h-10 bg-slate-50 border-slate-200 px-3 text-sm" value={state.localFilters.end_date} onChange={e => handlers.handleFilterChange('end_date', e.target.value)} data-api-unique-id='attendancerecordsview-r0a1c066053c71d64-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pb-0.5 ml-auto" data-api-unique-id='attendancerecordsview-r744cdafc850e2aed-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Button variant="ghost" onClick={handlers.handleClearFilters} className="h-10 px-4 text-slate-500 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r452dc5548096bcba-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    Reset
                  </Button>
                  <Button onClick={handlers.handleApplyFilters} className="h-10 px-6 bg-slate-900 text-white hover:bg-slate-800 font-bold text-[10px] uppercase tracking-widest shadow-sm" data-api-unique-id='attendancerecordsview-r5e19601b1c2b7a97-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    Apply Filter
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3. Summary Ribbon */}
      {state.summaryData && <section className="w-full" data-controller-name="Performance Metrics" data-api-unique-id='attendancerecordsview-r146dce03e98c357b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
          <div className="container mx-auto px-8 pb-8" data-api-unique-id='attendancerecordsview-r3b2eb094a84c7c24-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-api-unique-id='attendancerecordsview-ra853f8daa2ae71af-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              {[{
            label: 'Total Logs',
            value: state.summaryData.total_records.toLocaleString(),
            icon: Users,
            color: 'text-slate-600',
            bg: 'bg-white'
          }, {
            label: 'Standard Present',
            value: state.summaryData.total_present.toLocaleString(),
            icon: CheckCircle2,
            color: 'text-primary',
            bg: 'bg-white'
          }, {
            label: 'Critical Absent',
            value: state.summaryData.total_absent.toLocaleString(),
            icon: XCircle,
            color: 'text-destructive',
            bg: 'bg-white'
          }, {
            label: 'Variance (Late)',
            value: `${state.summaryData.total_late_hours.toFixed(1)}h`,
            icon: Clock,
            color: 'text-amber-500',
            bg: 'bg-white'
          }, {
            label: 'Variance (Early)',
            value: `${state.summaryData.total_early_leave_hours.toFixed(1)}h`,
            icon: AlertTriangle,
            color: 'text-sky-500',
            bg: 'bg-white'
          }].map((stat, index) => <Card key={index} className={`${stat.bg} border-slate-200 shadow-xs h-full`} data-api-unique-id='attendancerecordsview-r2bffa1e180bddc55-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                  <CardContent className="p-4 flex items-start justify-between" data-api-unique-id='attendancerecordsview-r7b38e48fbe27f7d4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                    <div className="space-y-1" data-api-unique-id='attendancerecordsview-r39314087da890c48-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r289145ad9b7cdc53-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='stat'>{stat.label}</p>
                      <p className={`text-xl font-display font-bold tracking-tight ${stat.color}`} data-api-unique-id='attendancerecordsview-r53b26c761b7c912a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' data-api-bind-info={`list-${index}-value`} data-api-map-var-name='stat'>{stat.value}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${stat.color.replace('text-', 'bg-').split(' ')[0]}/10`} data-api-unique-id='attendancerecordsview-r3f24e243cdcfe67e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='stat' data-api-unique-id='attendancerecordsview-r384d33254effaa02-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                    </div>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </section>}

      {/* 4. Data Matrix */}
      <section className="w-full flex-1" data-controller-name="Records Matrix" data-api-unique-id='attendancerecordsview-r10b41bfac19929ba-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
        <div className="container mx-auto px-8 pb-12" data-api-unique-id='attendancerecordsview-rfd429d523eae1163-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
          <Card className="border-slate-200 shadow-sm bg-white overflow-hidden flex flex-col" data-api-unique-id='attendancerecordsview-rc762744973b7b9a5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <div className="overflow-x-auto" data-api-unique-id='attendancerecordsview-r93515baa26fbac2d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <Table data-api-unique-id='attendancerecordsview-r4c31604171e9577e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <TableHeader className="bg-slate-50/80 border-b border-slate-200" data-api-unique-id='attendancerecordsview-r9bd16074c51cb493-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <TableRow className="hover:bg-transparent" data-api-unique-id='attendancerecordsview-reea10accbd046813-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r6c742eccb8c73ce3-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Personnel & Identity</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center" data-api-unique-id='attendancerecordsview-r7df40e483fd288f4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Date & Schedule</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-rd067bd7163d7cb74-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Time Logs (In/Out)</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right" data-api-unique-id='attendancerecordsview-ree4b35e8163cf06c-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Deviations</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center" data-api-unique-id='attendancerecordsview-r9a314d05bb77ae61-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Status</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r368ebfeb200ff4b2-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Operational Notes</TableHead>
                    <TableHead className="h-11 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right" data-api-unique-id='attendancerecordsview-rbd23e03ab5c9a136-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Modifications</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='attendancerecordsview-rf4f0d3b9092f4442-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  {state.loading ? <TableRow data-api-unique-id='attendancerecordsview-re429cc9338716b2d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <TableCell colSpan={7} className="h-96 text-center" data-api-unique-id='attendancerecordsview-r2375580e22c9b200-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                        <div className="flex flex-col items-center justify-center gap-4 py-12" data-api-unique-id='attendancerecordsview-rb2e4dd71e5520fc6-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                          <div className="relative" data-api-unique-id='attendancerecordsview-re8974baa15ea36b0-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                            <RefreshCw className="w-10 h-10 text-primary animate-spin" data-api-unique-id='attendancerecordsview-rf594f31150726da8-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                            <div className="absolute inset-0 flex items-center justify-center" data-api-unique-id='attendancerecordsview-rac6f87716a61c709-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                              <div className="w-1.5 h-1.5 bg-primary rounded-full" data-api-unique-id='attendancerecordsview-r781b08eb7e0deabb-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-slate-400 tracking-wide uppercase" data-api-unique-id='attendancerecordsview-r5fd21115d0670225-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Syncing Data Store...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.listData.length === 0 ? <TableRow data-api-unique-id='attendancerecordsview-r23a3507e110cba98-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <TableCell colSpan={7} className="h-96 text-center" data-api-unique-id='attendancerecordsview-rdc6e5257faafa42a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                        <div className="flex flex-col items-center justify-center gap-3 py-12" data-api-unique-id='attendancerecordsview-rc8aa321e39b2b6e5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                          <Search className="w-10 h-10 text-slate-200" data-api-unique-id='attendancerecordsview-r443e824f1ac5f38d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                          <p className="text-sm font-semibold text-slate-400 tracking-wide uppercase" data-api-unique-id='attendancerecordsview-r1681f14015362c10-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>No Matched Entries Found</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.listData.map((record, index) => <TableRow key={record.attendance_id} className="group border-slate-100 hover:bg-slate-50/50 transition-colors" data-api-unique-id='attendancerecordsview-r612c752603ce0800-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                        <TableCell className="py-3" data-api-unique-id='attendancerecordsview-r4edfac3dd5fda9a1-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <button onClick={() => handlers.handleEmployeeClick(record.employee_id)} className="flex items-center gap-3 text-left transition-opacity hover:opacity-80 focus:outline-none" data-api-unique-id='attendancerecordsview-r9b64894b6ade8867-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            <div className="w-8 h-8 rounded-full ring-1 ring-slate-200 ring-offset-1 overflow-hidden flex-shrink-0 bg-slate-100" data-api-unique-id='attendancerecordsview-re496aef13b56777d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                              <EditableImg propKey={`emp-${record.employee_id}`} keywords={record.employee_avatar || record.employee_name} className="w-full h-full object-cover" data-api-unique-id='attendancerecordsview-rb7e817077f5ad3e4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                            </div>
                            <div className="flex flex-col" data-api-unique-id='attendancerecordsview-r93113d7b3ff3c7da-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                              <span className="font-bold text-xs text-slate-900 line-clamp-1" data-api-unique-id='attendancerecordsview-r6cb2be18cb3c9eb5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{record.employee_name}</span>
                              <span className="text-[10px] font-mono font-medium text-slate-400 tracking-tight" data-api-unique-id='attendancerecordsview-r67075fc33024919a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{record.employee_code}</span>
                            </div>
                          </button>
                        </TableCell>
                        <TableCell className="py-3 text-center" data-api-unique-id='attendancerecordsview-rea4b04668610ac0f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <div className="flex flex-col gap-0.5" data-api-unique-id='attendancerecordsview-reaf5ec9b873d3596-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            <span className="text-xs font-bold text-slate-700" data-api-unique-id='attendancerecordsview-r914eedd011104c4b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{formatDate(record.attendance_date)}</span>
                            <span className="text-[10px] text-slate-400 font-medium uppercase" data-api-unique-id='attendancerecordsview-r58c961a2e83478d2-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{record.shift_name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3" data-api-unique-id='attendancerecordsview-rf0af29fe4605e412-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <div className="space-y-1" data-api-unique-id='attendancerecordsview-r49e6874793b00a4c-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            <div className="flex items-center gap-2 group/time" data-api-unique-id='attendancerecordsview-r4fe62d8976aee0c9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                              <div className="w-1 h-3 rounded-full bg-primary/20" data-api-unique-id='attendancerecordsview-r3fe97a4a3bd94fdd-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                              <span className="text-[10px] font-mono font-bold text-slate-400 w-6" data-api-unique-id='attendancerecordsview-rb2b90f151e91af6a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>IN:</span>
                              <span className="text-[11px] font-medium text-slate-600" data-api-unique-id='attendancerecordsview-r027f81af0351b4eb-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{formatFullDateTime(record.check_in_at)}</span>
                            </div>
                            <div className="flex items-center gap-2 group/time" data-api-unique-id='attendancerecordsview-r4698cbb091d9589a-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                              <div className="w-1 h-3 rounded-full bg-destructive/20" data-api-unique-id='attendancerecordsview-red2099aae27d73f8-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                              <span className="text-[10px] font-mono font-bold text-slate-400 w-6" data-api-unique-id='attendancerecordsview-rb4e7583e1f66cc16-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>OUT:</span>
                              <span className="text-[11px] font-medium text-slate-600" data-api-unique-id='attendancerecordsview-r006d82ba4b06a1a7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>{formatFullDateTime(record.check_out_at)}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-3 text-right" data-api-unique-id='attendancerecordsview-rf6d256a9ff9ce9ae-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <div className="flex flex-col items-end gap-1" data-api-unique-id='attendancerecordsview-r9d9796d2119df592-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            {record.late_hours > 0 && <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-amber-200 text-amber-600 bg-amber-50" data-api-unique-id='attendancerecordsview-r991c86bdedcd8653-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                                +{record.late_hours.toFixed(2)}h
                              </Badge>}
                            {record.early_leave_hours > 0 && <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-sky-200 text-sky-600 bg-sky-50" data-api-unique-id='attendancerecordsview-r6c3ebe9c3b671b26-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                                -{record.early_leave_hours.toFixed(2)}h
                              </Badge>}
                            {record.late_hours === 0 && record.early_leave_hours === 0 && <span className="text-[10px] font-mono text-slate-300" data-api-unique-id='attendancerecordsview-rbdb40e59042df704-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>STABLE</span>}
                          </div>
                        </TableCell>
                        <TableCell className="py-3 text-center" data-api-unique-id='attendancerecordsview-rf8943daa88a94293-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          {getStatusBadge(record.status)}
                        </TableCell>
                        <TableCell className="py-3" data-api-unique-id='attendancerecordsview-rdaf3d34255f16996-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <div className="flex flex-col max-w-[140px] gap-1" data-api-unique-id='attendancerecordsview-rf8b59cb1b06e877c-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            <span className="text-[10px] font-medium text-slate-500 line-clamp-2 italic leading-tight" data-api-unique-id='attendancerecordsview-r13796a169d94eab9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                              {record.notes || '—'}
                            </span>
                            {record.is_modified && <div className="flex items-center gap-1 text-[9px] font-bold text-amber-500 uppercase tracking-tighter" data-api-unique-id='attendancerecordsview-raa064b59852941a6-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                                <History className="w-2.5 h-2.5" data-api-unique-id='attendancerecordsview-ra1b548d52b9270af-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                                Modified
                              </div>}
                          </div>
                        </TableCell>
                        <TableCell className="py-3 text-right" data-api-unique-id='attendancerecordsview-r0ccf4fe30e2b97dc-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                          <Button variant="ghost" size="sm" onClick={() => handlers.handleOpenCorrect(record)} className="h-8 text-primary hover:bg-primary hover:text-primary-foreground font-bold text-[10px] uppercase tracking-widest px-3" data-api-unique-id='attendancerecordsview-r39170764660a21b7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1'>
                            <Edit3 className="w-3 h-3 mr-1.5" data-api-unique-id='attendancerecordsview-rc9cceae73ae53f5f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' data-api-in-loop='1' />
                            Correct
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Controls */}
            <div className="mt-auto border-t border-slate-100 p-4 bg-slate-50/30 flex items-center justify-between" data-api-unique-id='attendancerecordsview-r55b5fbbdcb54c4e1-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider" data-api-unique-id='attendancerecordsview-r31491be0c8654485-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                Showing <span className="text-slate-900 font-mono" data-api-unique-id='attendancerecordsview-r0337dd108648ad30-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{Math.min(state.page * state.pageSize, state.total)}</span> 
                <span className="mx-1" data-api-unique-id='attendancerecordsview-r2bca32a4375e1a63-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>/</span> 
                <span className="text-slate-900 font-mono" data-api-unique-id='attendancerecordsview-re72d3ad204ffa826-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.total}</span> Records
              </div>
              <div className="flex items-center gap-1.5" data-api-unique-id='attendancerecordsview-rdbcad8127289a7fc-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <Button variant="outline" size="sm" disabled={state.page <= 1} onClick={() => handlers.handlePageChange(state.page - 1)} className="h-8 w-8 p-0 border-slate-200 text-slate-600 shadow-xs" data-api-unique-id='attendancerecordsview-r082ddd6fd8c39bbc-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='attendancerecordsview-ra2fd65d2a7cecdb0-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                </Button>
                <div className="h-8 px-4 flex items-center justify-center bg-white border border-slate-200 rounded-md shadow-xs text-[11px] font-bold text-slate-900 uppercase" data-api-unique-id='attendancerecordsview-r9230fb5fd774f21f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  Page {state.page}
                </div>
                <Button variant="outline" size="sm" disabled={state.page * state.pageSize >= state.total} onClick={() => handlers.handlePageChange(state.page + 1)} className="h-8 w-8 p-0 border-slate-200 text-slate-600 shadow-xs" data-api-unique-id='attendancerecordsview-r4a9ec32b35b7ddd7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='attendancerecordsview-r875e7a596fd307ca-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 5. Correction Form Interface */}
      <Dialog open={state.correctionModalOpen} onOpenChange={open => !open && handlers.handleCloseCorrect()} data-api-unique-id='attendancerecordsview-r0eeeb20b07ca3ac9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
        <DialogContent className="sm:max-w-[640px] bg-white border-slate-200 p-0 overflow-hidden shadow-2xl rounded-xl" data-api-unique-id='attendancerecordsview-r5a97872fd7e333d5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
          <DialogHeader className="px-8 py-5 border-b border-slate-100" data-api-unique-id='attendancerecordsview-rfb5f63b083d508b1-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <DialogTitle className="text-lg font-display font-bold uppercase tracking-widest flex items-center gap-3 text-slate-900" data-api-unique-id='attendancerecordsview-rb479b1711e9c4420-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              <div className="p-2 bg-primary/10 rounded-lg" data-api-unique-id='attendancerecordsview-r12909dabbc29193e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <History className="w-5 h-5 text-primary" data-api-unique-id='attendancerecordsview-r62cb782e943c97e5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
              </div>
              Attendance Override
            </DialogTitle>
          </DialogHeader>

          {state.selectedRecord && <div className="max-h-[75vh] overflow-y-auto" data-api-unique-id='attendancerecordsview-r60ee5931b969b1c5-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              {/* Context Summary */}
              <div className="px-8 py-4 bg-slate-50 grid grid-cols-3 gap-8 border-b border-slate-100" data-api-unique-id='attendancerecordsview-recd2892063a8feb1-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <div className="space-y-1" data-api-unique-id='attendancerecordsview-r911aeffc004463f9-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r82e074faaa52391e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Employee</span>
                  <div className="font-bold text-xs text-slate-900 truncate" data-api-unique-id='attendancerecordsview-r693d507e844eb48b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.selectedRecord.employee_name}</div>
                  <div className="text-[10px] text-slate-400 font-mono" data-api-unique-id='attendancerecordsview-r519eadf275cd25be-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.selectedRecord.employee_code}</div>
                </div>
                <div className="space-y-1" data-api-unique-id='attendancerecordsview-r96423a5fc24ef32d-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r9d394922f6c0126b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Effective Date</span>
                  <div className="font-bold text-xs text-slate-900" data-api-unique-id='attendancerecordsview-r9c8e302f33284fec-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{formatDate(state.selectedRecord.attendance_date)}</div>
                </div>
                <div className="space-y-1 text-right" data-api-unique-id='attendancerecordsview-r2b6c59a082a43c64-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right" data-api-unique-id='attendancerecordsview-r563c132791e65823-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Allocated Shift</span>
                  <div className="font-bold text-xs text-slate-900" data-api-unique-id='attendancerecordsview-rc9d8d20901920b7b-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.selectedRecord.shift_name}</div>
                </div>
              </div>

              {/* Editable Fields */}
              <div className="p-8 space-y-8" data-api-unique-id='attendancerecordsview-ra37f3c6a7e9d97d3-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                <div className="grid grid-cols-2 gap-6" data-api-unique-id='attendancerecordsview-r4294ca4f8844129f-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <div className="space-y-2" data-api-unique-id='attendancerecordsview-rbb7a8099d13cf634-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='attendancerecordsview-r300962be2be6ac93-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Corrected Check-In</Label>
                    <Input type="datetime-local" className="bg-slate-50 border-slate-200 h-10 px-3 text-sm focus:ring-primary/20" value={state.correctionForm.checkIn} onChange={e => handlers.handleCorrectionFormChange('checkIn', e.target.value)} data-api-unique-id='attendancerecordsview-rea3569ffe2441899-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='attendancerecordsview-r2aa8f491bd6732d7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='attendancerecordsview-rdc8e843b4d9938c7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Corrected Check-Out</Label>
                    <Input type="datetime-local" className="bg-slate-50 border-slate-200 h-10 px-3 text-sm focus:ring-primary/20" value={state.correctionForm.checkOut} onChange={e => handlers.handleCorrectionFormChange('checkOut', e.target.value)} data-api-unique-id='attendancerecordsview-r6c6cdc509649de78-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                  </div>
                </div>

                <div className="space-y-2" data-api-unique-id='attendancerecordsview-r3a4efba346df0124-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='attendancerecordsview-rd561effb6ca56c74-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Final Manual Status</Label>
                  <Select value={state.correctionForm.status} onValueChange={val => handlers.handleCorrectionFormChange('status', val as AttendanceStatus)} data-api-unique-id='attendancerecordsview-rd23ab002412ca708-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    <SelectTrigger className="bg-slate-50 border-slate-200 h-10 rounded-md focus:ring-primary/20" data-api-unique-id='attendancerecordsview-rb43eba89fead51cc-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectValue placeholder="Override status determination" data-api-unique-id='attendancerecordsview-r21d96e2db29901f7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                    </SelectTrigger>
                    <SelectContent className="rounded-md" data-api-unique-id='attendancerecordsview-r2aa3537f77ab3379-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                      <SelectItem value="PRESENT" data-api-unique-id='attendancerecordsview-r3ee27f9bc22c8833-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.PRESENT}</SelectItem>
                      <SelectItem value="LATE" data-api-unique-id='attendancerecordsview-r2d12b7db2a9f3401-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.LATE}</SelectItem>
                      <SelectItem value="ABSENT" data-api-unique-id='attendancerecordsview-rec4f83843f0d27ff-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.ABSENT}</SelectItem>
                      <SelectItem value="EARLY_LEAVE" data-api-unique-id='attendancerecordsview-r955252040814faf7-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>{state.STATUS_LABELS.EARLY_LEAVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2" data-api-unique-id='attendancerecordsview-r32f8d4c43c2407bf-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-500" data-api-unique-id='attendancerecordsview-rdc634fdefe500de6-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Operation Observations</Label>
                  <Textarea className="bg-slate-50 border-slate-200 min-h-[80px] text-sm resize-none focus:ring-primary/20" value={state.correctionForm.notes} onChange={e => handlers.handleCorrectionFormChange('notes', e.target.value)} placeholder="General shift observations..." data-api-unique-id='attendancerecordsview-rdb36a395df5fc2c3-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                </div>

                <div className="space-y-2" data-api-unique-id='attendancerecordsview-r89d131f9d86ccc72-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-destructive flex items-center gap-1.5" data-api-unique-id='attendancerecordsview-r471cebd8ae7feaf4-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    Audit Justification *
                  </Label>
                  <Textarea className="bg-destructive/[0.02] border-destructive/20 min-h-[100px] text-sm focus-visible:ring-destructive/20 resize-none placeholder:text-slate-300" value={state.correctionForm.reason} onChange={e => handlers.handleCorrectionFormChange('reason', e.target.value)} placeholder="Describe why this correction is required for payroll processing..." data-api-unique-id='attendancerecordsview-r8e94dcec51e60961-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                </div>

                {/* Compliance Alert */}
                <Alert className="bg-slate-900 border-none text-white rounded-lg p-4" data-api-unique-id='attendancerecordsview-rd6271d07edd69c84-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                  <Info className="h-4 w-4 text-primary" data-api-unique-id='attendancerecordsview-r26d938f941f3e316-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView' />
                  <AlertTitle className="text-[10px] font-bold uppercase tracking-widest mb-1" data-api-unique-id='attendancerecordsview-rf42234444f67346e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>Audit Compliance Notice</AlertTitle>
                  <AlertDescription className="text-[10px] leading-relaxed opacity-70" data-api-unique-id='attendancerecordsview-r2ec72baec2c933fa-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
                    Modifying attendance records directly impacts payroll calculations, overtime accrual, and tax compliance. This action is recorded with your administrator ID.
                  </AlertDescription>
                </Alert>
              </div>
            </div>}

          <DialogFooter className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between w-full" data-api-unique-id='attendancerecordsview-r55d3b0daf0fde351-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
            <Button variant="ghost" onClick={handlers.handleCloseCorrect} className="text-slate-500 hover:bg-slate-100 font-bold text-[10px] uppercase tracking-widest" data-api-unique-id='attendancerecordsview-r746ae022ff96b94e-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              Discard Changes
            </Button>
            <Button onClick={handlers.submitCorrection} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-10 font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20" data-api-unique-id='attendancerecordsview-re006ac7f33c13550-s1191050115' data-api-unique-page-name='src/backend/components/AttendanceRecordsView'>
              Verify & Update Record
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};