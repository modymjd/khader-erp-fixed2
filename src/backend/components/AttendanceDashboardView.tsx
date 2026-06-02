'use client';

import React from 'react';
import type { AttendanceDashboardState, AttendanceDashboardHandlers } from '@/backend/hooks/useAttendanceDashboard';
import { Clock, Download, RefreshCw, Users, UserMinus, UserCheck, AlertTriangle, Search, History, MessageSquare, ChevronLeft, ChevronRight, QrCode, Keyboard, ShieldAlert, ArrowRight } from 'lucide-react';

// Shadcn UI components
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
interface Props {
  state: AttendanceDashboardState;
  handlers: AttendanceDashboardHandlers;
}
export const AttendanceDashboardView = ({
  state,
  handlers
}: Props) => {
  // Time formatting based on logic in code_to_refine
  const formattedTime = state.currentTime.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const formattedDate = state.currentTime.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/20" data-api-unique-id='attendancedashboardview-rc5c28cb662eaea26-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
      {/* 1. Page Header Module */}
      <section className="w-full border-b border-border bg-card sticky top-0 z-50" data-controller-name="Page Header Module" data-api-unique-id='attendancedashboardview-rfee5c914abe73e02-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
        <div className="container mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4" data-api-unique-id='attendancedashboardview-r9ac971e9d819be84-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
          <div className="flex items-center gap-4" data-api-unique-id='attendancedashboardview-rb9728fbea72a962e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <div className="p-2 bg-primary/10 rounded-lg" data-api-unique-id='attendancedashboardview-r893d8116e0d9fe13-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <ShieldAlert className="w-8 h-8 text-primary" data-api-unique-id='attendancedashboardview-r53fa2238aed0b7b0-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
            </div>
            <div className="space-y-0.5" data-api-unique-id='attendancedashboardview-r876858184e7a51f3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <h1 className="text-xl font-display font-bold tracking-tight text-foreground uppercase" data-api-unique-id='attendancedashboardview-r09859abd7136ecbf-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                Attendance Control Center
              </h1>
              <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground" data-api-unique-id='attendancedashboardview-r81836cc4a03b1dd9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-muted border border-border/50" data-api-unique-id='attendancedashboardview-rfe645e0ab20bb0e7-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <Clock className="w-3.5 h-3.5" data-api-unique-id='attendancedashboardview-r905967f639be3d73-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  <span className="font-mono text-foreground" data-api-unique-id='attendancedashboardview-rcdcc71cb55eadc98-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{formattedTime}</span>
                </div>
                <span className="uppercase tracking-widest opacity-80" data-api-unique-id='attendancedashboardview-r4a2ba3659613246b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{formattedDate}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2" data-api-unique-id='attendancedashboardview-re6382bb2c9390192-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <Button variant="secondary" size="sm" className="h-10 px-4 gap-2 font-bold bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border" onClick={() => toast.info('Exporting data matrix...')} data-api-unique-id='attendancedashboardview-r4e426709e5abc8f6-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <Download className="w-4 h-4" data-api-unique-id='attendancedashboardview-r923254ce961dea22-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
              EXPORT MATRIX
            </Button>
            <Button variant="default" size="sm" className="h-10 px-4 gap-2 font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/20" onClick={handlers.handleManualSync} disabled={state.isRefreshing} data-api-unique-id='attendancedashboardview-r616789afc3111d02-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <RefreshCw className={`w-4 h-4 ${state.isRefreshing ? 'animate-spin' : ''}`} data-api-unique-id='attendancedashboardview-r368b4deef50e93e8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
              {state.isRefreshing ? 'SYNCING...' : 'MANUAL SYNC'}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Daily KPI Overview Section */}
      <section className="w-full" data-controller-name="Daily KPI Overview" data-api-unique-id='attendancedashboardview-r9ed7ae1dd38ba655-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='attendancedashboardview-re7a896e1995a408f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-api-unique-id='attendancedashboardview-r2d6a4ab016ca2865-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            {/* Present Card */}
            <Card className="border-border bg-card shadow-xs transition-all hover:border-primary/30" data-api-unique-id='attendancedashboardview-re7cf5a57b31bf519-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardContent className="p-5 flex flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-r3f42b7cd1d44a870-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="space-y-1" data-api-unique-id='attendancedashboardview-rf4fe840a3e23cafc-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='attendancedashboardview-rf1d0c946e8a81f64-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Employee Present</p>
                  <h3 className="text-3xl font-display font-bold text-foreground" data-api-unique-id='attendancedashboardview-rdc008eed40ff581c-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.stats?.present_count ?? 0}
                  </h3>
                </div>
                <div className="p-3 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100 shrink-0" data-api-unique-id='attendancedashboardview-r2d8549437783b04e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <UserCheck className="w-6 h-6" data-api-unique-id='attendancedashboardview-r90a5b1c39acb1765-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </div>
              </CardContent>
            </Card>

            {/* Late Card */}
            <Card className="border-border bg-card shadow-xs transition-all hover:border-primary/30" data-api-unique-id='attendancedashboardview-r9b7e8fd8068d92dc-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardContent className="p-5 flex flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-re5ccba959b47ea9b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="space-y-1" data-api-unique-id='attendancedashboardview-r804621f2fb4ecbea-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='attendancedashboardview-r11ebbeaa3e2ae973-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Late Arrival</p>
                  <h3 className="text-3xl font-display font-bold text-foreground" data-api-unique-id='attendancedashboardview-r193f1042de2ea599-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.stats?.late_count ?? 0}
                  </h3>
                </div>
                <div className="p-3 rounded-md bg-amber-50 text-amber-600 border border-amber-100 shrink-0" data-api-unique-id='attendancedashboardview-r9a567464d4e67503-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <Clock className="w-6 h-6" data-api-unique-id='attendancedashboardview-rfad56b170742f960-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </div>
              </CardContent>
            </Card>

            {/* Absent Card */}
            <Card className="border-border bg-card shadow-xs transition-all hover:border-primary/30" data-api-unique-id='attendancedashboardview-r5f32e0429a6aefc3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardContent className="p-5 flex flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-r7a6b57a3ebff4bf1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="space-y-1" data-api-unique-id='attendancedashboardview-r010d3184ba59a29a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='attendancedashboardview-r5d44fd39dc1cd17e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Absent Staff</p>
                  <h3 className="text-3xl font-display font-bold text-foreground" data-api-unique-id='attendancedashboardview-ra193db4b9b95087f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.stats?.absent_count ?? 0}
                  </h3>
                </div>
                <div className="p-3 rounded-md bg-rose-50 text-rose-600 border border-rose-100 shrink-0" data-api-unique-id='attendancedashboardview-rc53b45509366f1c6-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <UserMinus className="w-6 h-6" data-api-unique-id='attendancedashboardview-rf02d085d565444a4-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </div>
              </CardContent>
            </Card>

            {/* Early Leave Card */}
            <Card className="border-border bg-card shadow-xs transition-all hover:border-primary/30" data-api-unique-id='attendancedashboardview-rd014efb9796d39ef-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardContent className="p-5 flex flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-r09c9a2d8e70230c3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="space-y-1" data-api-unique-id='attendancedashboardview-r8675d83477f83519-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='attendancedashboardview-refc21ac91e5119cf-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Early Departure</p>
                  <h3 className="text-3xl font-display font-bold text-foreground" data-api-unique-id='attendancedashboardview-r39aa979fcdea3eaf-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.stats?.early_leave_count ?? 0}
                  </h3>
                </div>
                <div className="p-3 rounded-md bg-blue-50 text-blue-600 border border-blue-100 shrink-0" data-api-unique-id='attendancedashboardview-re896c29d32a872a5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <Users className="w-6 h-6" data-api-unique-id='attendancedashboardview-rc52a95aa31f9a532-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Entry & Exception Monitoring */}
      <section className="w-full" data-controller-name="Operation and Alert Center" data-api-unique-id='attendancedashboardview-r213d1c2b246f38a8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
        <div className="container mx-auto px-8 pb-8" data-api-unique-id='attendancedashboardview-raaef01d3781da2d9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-api-unique-id='attendancedashboardview-ref31626e5394a12a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            
            {/* Left: Attendance Entry Hub */}
            <Card className="lg:col-span-5 flex flex-col border-border bg-card overflow-hidden" data-api-unique-id='attendancedashboardview-r196b3a0e74407376-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='attendancedashboardview-r05f7dbc0e93906fb-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wide" data-api-unique-id='attendancedashboardview-r65381953c5a11372-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <QrCode className="w-4 h-4 text-primary" data-api-unique-id='attendancedashboardview-r3d821d3084e4d5b1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  Attendance Entry Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-grow" data-api-unique-id='attendancedashboardview-r6dfba48c9d978a27-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <Tabs defaultValue="MANUAL" className="w-full" data-api-unique-id='attendancedashboardview-r81381f9bdffac87a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <TabsList className="grid w-full grid-cols-2 mb-6 h-10 bg-muted border border-border p-1 rounded-md" data-api-unique-id='attendancedashboardview-rab2a252692a7d5e1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <TabsTrigger value="MANUAL" className="font-bold text-xs uppercase gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm" data-api-unique-id='attendancedashboardview-rc380dd30a7fa2e88-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <Keyboard className="w-3.5 h-3.5" data-api-unique-id='attendancedashboardview-ree227754e1053ec4-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                      Manual Entry
                    </TabsTrigger>
                    <TabsTrigger value="QR" className="font-bold text-xs uppercase gap-2 data-[state=active]:bg-card data-[state=active]:shadow-sm" data-api-unique-id='attendancedashboardview-rfef386e43e102e37-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <QrCode className="w-3.5 h-3.5" data-api-unique-id='attendancedashboardview-r0cbf7813f3ad9577-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                      QR Scanner
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="MANUAL" className="space-y-6 mt-0" data-api-unique-id='attendancedashboardview-r1bc77c68b32c33b3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <div className="space-y-2" data-api-unique-id='attendancedashboardview-rc320692b8e3d6a55-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='attendancedashboardview-re0b064d25d06c6cf-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Employee Identifier</Label>
                      <Input className="h-10 px-4 bg-muted/20 border-border focus:ring-1 focus:ring-primary rounded-md" value={state.entryForm.identifier} onChange={e => handlers.handleEntryFormChange('identifier', e.target.value)} placeholder="Enter Employee ID..." disabled={state.isSubmittingEntry} data-api-unique-id='attendancedashboardview-rab9ad730f68457d9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                    </div>
                    
                    <div className="space-y-2" data-api-unique-id='attendancedashboardview-r7b63233f8f99fd12-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='attendancedashboardview-rb93741061969003e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Action Registry</Label>
                      <Select value={state.entryForm.actionType} onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handlers.handleEntryFormChange('actionType', val)} disabled={state.isSubmittingEntry} data-api-unique-id='attendancedashboardview-r8c75af3abedb3a41-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <SelectTrigger className="h-10 px-4 bg-muted/20 border-border rounded-md" data-api-unique-id='attendancedashboardview-r7e0e107855f4cfbf-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          <SelectValue placeholder="Select Action" data-api-unique-id='attendancedashboardview-r4edb7e5d343d32e4-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                        </SelectTrigger>
                        <SelectContent className="border-border" data-api-unique-id='attendancedashboardview-rfb11a0292955036f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          <SelectItem value="CHECK_IN" className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id='attendancedashboardview-r386e53110c0e5d71-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>CHECK-IN</SelectItem>
                          <SelectItem value="CHECK_OUT" className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id='attendancedashboardview-r7971bb7204ffe519-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>CHECK-OUT</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase tracking-widest shadow-md shadow-primary/10" onClick={() => handlers.handleEntrySubmit('MANUAL')} disabled={state.isSubmittingEntry || !state.entryForm.identifier} data-api-unique-id='attendancedashboardview-rf9a3882017ba4c41-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      {state.isSubmittingEntry ? <RefreshCw className="w-4 h-4 animate-spin" data-api-unique-id='attendancedashboardview-rba472bc27701d131-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' /> : 'PROCESS ENTRY'}
                    </Button>
                  </TabsContent>

                  <TabsContent value="QR" className="space-y-6 mt-0" data-api-unique-id='attendancedashboardview-rbc4c9c67ce9a12d5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <div className="aspect-[4/3] w-full border border-border rounded-lg bg-muted/40 flex items-center justify-center relative overflow-hidden group" data-api-unique-id='attendancedashboardview-r0f66187e81b40d72-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <div className="absolute inset-0 border-[20px] border-card/40 pointer-events-none" data-api-unique-id='attendancedashboardview-r0c7fda8fbc2db693-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'></div>
                      <div className="text-center p-6 z-10" data-api-unique-id='attendancedashboardview-r211d75bc6bbcc6aa-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <QrCode className="w-16 h-16 mx-auto text-primary/40 group-hover:text-primary transition-all duration-300" data-api-unique-id='attendancedashboardview-r98552fdf1a8788f1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                        <p className="mt-4 text-[10px] text-muted-foreground font-bold uppercase tracking-widest" data-api-unique-id='attendancedashboardview-r9444f298a5dd7086-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Optical Recognition Active</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4" data-api-unique-id='attendancedashboardview-r54b944bcf82e61c8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <div className="space-y-2" data-api-unique-id='attendancedashboardview-re5b7a40830c91ff8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='attendancedashboardview-rae6be34ac6f462a9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Scanner Input Buffer</Label>
                        <Input className="h-10 px-4 bg-muted/20 border-border text-center font-mono tracking-[0.2em] font-bold" value={state.entryForm.identifier} onChange={e => handlers.handleEntryFormChange('identifier', e.target.value)} placeholder="[ SCAN READY ]" disabled={state.isSubmittingEntry} onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handlers.handleEntrySubmit('QR');
                        }
                      }} data-api-unique-id='attendancedashboardview-ra34de53f693fa054-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3" data-api-unique-id='attendancedashboardview-rd4fcea5984ee1a7c-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <Select value={state.entryForm.actionType} onValueChange={(val: 'CHECK_IN' | 'CHECK_OUT') => handlers.handleEntryFormChange('actionType', val)} disabled={state.isSubmittingEntry} data-api-unique-id='attendancedashboardview-rca34a50f1345756b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          <SelectTrigger className="h-10 px-4 bg-muted/20 border-border rounded-md" data-api-unique-id='attendancedashboardview-r95523b51d3fe3457-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                            <SelectValue placeholder="Mode" data-api-unique-id='attendancedashboardview-rf440a0d6c21b8751-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                          </SelectTrigger>
                          <SelectContent data-api-unique-id='attendancedashboardview-r69f3d9c60e0b9a7d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                            <SelectItem value="CHECK_IN" data-api-unique-id='attendancedashboardview-r0f6338b1d2144d71-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>IN-MODE</SelectItem>
                            <SelectItem value="CHECK_OUT" data-api-unique-id='attendancedashboardview-rf58c1d9904d4677f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>OUT-MODE</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button variant="secondary" className="h-10 bg-accent text-accent-foreground hover:bg-accent/80 font-bold text-xs uppercase tracking-widest border border-primary/20" onClick={() => handlers.handleEntrySubmit('QR')} disabled={state.isSubmittingEntry || !state.entryForm.identifier} data-api-unique-id='attendancedashboardview-rf5b6e3b160c6f78c-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          TRIGGER
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Right: Exceptions Monitoring */}
            <Card className="lg:col-span-7 flex flex-col border-border bg-card overflow-hidden" data-api-unique-id='attendancedashboardview-re91992cdfab9b61d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <CardHeader className="bg-muted/30 border-b border-border py-4 px-6 flex flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-rb47654c9abc784de-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-wide" data-api-unique-id='attendancedashboardview-r1ad9991fff2894dc-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <AlertTriangle className="w-4 h-4 text-destructive" data-api-unique-id='attendancedashboardview-r30b68b6a562b668b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  System Anomalies Queue
                </CardTitle>
                <Badge variant="destructive" className="bg-rose-600 text-white rounded-sm font-mono text-[10px] px-2 py-0.5" data-api-unique-id='attendancedashboardview-rd6dbffd441eb03f1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  {state.exceptions.length} ACTIVE
                </Badge>
              </CardHeader>
              <CardContent className="p-0 flex-grow overflow-auto max-h-[460px] bg-card/50" data-api-unique-id='attendancedashboardview-r214243efd588d38d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                {state.exceptions.length === 0 ? <div className="flex flex-col items-center justify-center h-full py-20 text-muted-foreground bg-card" data-api-unique-id='attendancedashboardview-r395e187b6dbdfdb0-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <div className="p-4 rounded-full bg-emerald-50 mb-4" data-api-unique-id='attendancedashboardview-r3607fcbc8987a031-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <UserCheck className="w-10 h-10 text-emerald-500 opacity-40" data-api-unique-id='attendancedashboardview-r1ce943aed8376aad-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest" data-api-unique-id='attendancedashboardview-r228e66df17652bfb-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Operational Status: Optimal</p>
                    <p className="text-[10px] opacity-70 mt-1" data-api-unique-id='attendancedashboardview-r2a8396b026ca1cc2-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>No personnel exceptions detected in the current shift.</p>
                  </div> : <div className="divide-y divide-border border-b border-border" data-api-unique-id='attendancedashboardview-r80da5395b8f994da-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.exceptions.map((exc, index) => <div key={exc.employee_id} className="p-4 hover:bg-muted/30 transition-colors flex items-center justify-between gap-6 group" data-api-unique-id='attendancedashboardview-r5d37d85507716f80-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                        <div className="space-y-1.5 min-w-0" data-api-unique-id='attendancedashboardview-r0ea011a992f5e70b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2" data-api-unique-id='attendancedashboardview-rc6f5585d370e0e85-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <span className="font-bold text-sm text-foreground truncate" data-api-unique-id='attendancedashboardview-r13a39d22beea50b3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>{exc.employee_name}</span>
                            <span className="text-[10px] font-mono text-muted-foreground bg-muted border border-border px-1.5 py-0.5 rounded leading-none shrink-0" data-api-unique-id='attendancedashboardview-r4cc0342ca37ade49-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              {exc.employee_code}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1" data-api-unique-id='attendancedashboardview-rd33c8300803cdf47-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground uppercase" data-api-unique-id='attendancedashboardview-r15c2079de06a3c32-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              <Clock className="w-3 h-3" data-api-unique-id='attendancedashboardview-r2c0072b0eef876f7-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1' />
                              {exc.shift_name}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-600 uppercase" data-api-unique-id='attendancedashboardview-r472a8cdb748679f9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              <AlertTriangle className="w-3 h-3" data-api-unique-id='attendancedashboardview-r4f978bfb339d6465-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1' />
                              {exc.reason}
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="h-8 px-3 text-[10px] font-bold uppercase tracking-widest border-border hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 shrink-0 group-hover:shadow-sm" disabled={state.isEscalating} onClick={() => handlers.handleEscalateSingle(exc.employee_id)} data-api-unique-id='attendancedashboardview-r502169e87ec18e3e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                          ESCALATE HR
                        </Button>
                      </div>)}
                  </div>}
              </CardContent>
              <CardFooter className="bg-muted/10 border-t border-border p-4" data-api-unique-id='attendancedashboardview-r17cda2b761cbaca8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <Button className="w-full h-10 bg-rose-600/10 text-rose-600 hover:bg-rose-600 hover:text-white border border-rose-600/20 font-bold text-xs uppercase tracking-widest transition-all disabled:opacity-30" disabled={state.isEscalating || state.exceptions.length === 0} onClick={handlers.handleEscalateAll} data-api-unique-id='attendancedashboardview-r2f0e6883211ca495-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <AlertTriangle className="w-3.5 h-3.5 mr-2" data-api-unique-id='attendancedashboardview-r85d035f3695e0777-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  ESCALATE ALL PENDING ANOMALIES
                </Button>
              </CardFooter>
            </Card>

          </div>
        </div>
      </section>

      {/* 4. Master Data Matrix Section */}
      <section className="w-full pb-12" data-controller-name="Master Data Matrix" data-api-unique-id='attendancedashboardview-r3b4da34ed49870cb-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
        <div className="container mx-auto px-8" data-api-unique-id='attendancedashboardview-r54a83a71af6401b3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
          <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id='attendancedashboardview-rbee3f2e02b99cdc5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <CardHeader className="bg-muted/30 border-b border-border py-4 px-6" data-api-unique-id='attendancedashboardview-r304e97e0abd77aba-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-r90af944885f0e9bd-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <div className="space-y-0.5" data-api-unique-id='attendancedashboardview-r021eb0029e822f42-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest" data-api-unique-id='attendancedashboardview-re260037a9ee490dd-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Operational Attendance Log</CardTitle>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase" data-api-unique-id='attendancedashboardview-rc78a75b38a839454-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Master record of today's movements</p>
                </div>
                
                {/* Filter Controls */}
                <form onSubmit={e => {
                e.preventDefault();
                handlers.handleFilterSubmit();
              }} className="flex flex-wrap items-center gap-2" data-api-unique-id='attendancedashboardview-r6e29960dcf16581e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <Input className="w-full sm:w-[220px] h-9 px-3 bg-card border-border text-xs focus:ring-1 focus:ring-primary" placeholder="Search name or ID..." value={state.filterForm.keyword} onChange={e => handlers.handleFilterChange('keyword', e.target.value)} data-api-unique-id='attendancedashboardview-r42892c98172c41b9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  
                  <Select value={state.filterForm.status} onValueChange={(val: any) => handlers.handleFilterChange('status', val)} data-api-unique-id='attendancedashboardview-r14a63e3be5e7fc98-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <SelectTrigger className="w-full sm:w-[140px] h-9 px-3 bg-card border-border text-xs" data-api-unique-id='attendancedashboardview-rfe76efa72f69f87e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <SelectValue placeholder="Status" data-api-unique-id='attendancedashboardview-r9fdfe06973d3d96e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                    </SelectTrigger>
                    <SelectContent className="border-border" data-api-unique-id='attendancedashboardview-rb585364d5346c018-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <SelectItem value="ALL" className="text-xs" data-api-unique-id='attendancedashboardview-rd0ae4d58716f171e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>ALL STATUS</SelectItem>
                      {Object.entries(state.STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="text-xs uppercase" data-api-unique-id='attendancedashboardview-r6f405852c028f329-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>{label}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  <Select value={state.filterForm.shift_id} onValueChange={(val: string) => handlers.handleFilterChange('shift_id', val)} data-api-unique-id='attendancedashboardview-rc05a37074dfc04ea-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <SelectTrigger className="w-full sm:w-[160px] h-9 px-3 bg-card border-border text-xs" data-api-unique-id='attendancedashboardview-r7f1e55dcd2411eb7-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <SelectValue placeholder="Shifts" data-api-unique-id='attendancedashboardview-r900d97a04815ce82-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                    </SelectTrigger>
                    <SelectContent className="border-border" data-api-unique-id='attendancedashboardview-rb296b715d9d2ba46-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <SelectItem value="ALL" className="text-xs" data-api-unique-id='attendancedashboardview-ra32978e0b8310f35-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>ALL SHIFTS</SelectItem>
                      {state.shifts.map((shift, index) => <SelectItem key={shift.shift_id} value={shift.shift_id} className="text-xs uppercase" data-api-unique-id='attendancedashboardview-re91c56cf04373ffe-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                          {shift.shift_name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>

                  <Button type="submit" className="h-9 px-4 font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-[10px] uppercase tracking-widest" disabled={state.isListLoading} data-api-unique-id='attendancedashboardview-r17af169d7fa588bd-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <Search className="w-3.5 h-3.5 mr-2" data-api-unique-id='attendancedashboardview-r0ccca56ea1ab25c1-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                    QUERY
                  </Button>
                </form>
              </div>
            </CardHeader>
            <CardContent className="p-0" data-api-unique-id='attendancedashboardview-r0280d24907b0967e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <div className="overflow-x-auto" data-api-unique-id='attendancedashboardview-rd4ec4809ecc5413d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <Table data-api-unique-id='attendancedashboardview-r95e0dbcdca2695c2-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <TableHeader className="bg-muted/40" data-api-unique-id='attendancedashboardview-r3bb2f10737c1fea9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    <TableRow className="border-b border-border" data-api-unique-id='attendancedashboardview-rff00b2a09c0f320f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                      <TableHead className="py-3 px-6 font-bold text-[10px] uppercase tracking-widest text-muted-foreground w-[220px]" data-api-unique-id='attendancedashboardview-r59179454fd41d31f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Employee Identity</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r84ad70640f7402ed-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Shift Plan</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-rba732e11a32d58ac-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Check-In</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r62d433baf51423b9-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Check-Out</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r17cf4f1e376ad33d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Operational Status</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r860252876e732fdc-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Penalty (H)</TableHead>
                      <TableHead className="py-3 px-4 font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r9a85cec3afe1d145-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Entry Method</TableHead>
                      <TableHead className="py-3 px-6 text-right font-bold text-[10px] uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-r57f814453ebe2125-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Log Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='attendancedashboardview-r5bedb5eed26be1b8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                    {state.isListLoading ? <TableRow data-api-unique-id='attendancedashboardview-r861ca4332513491d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <TableCell colSpan={8} className="h-48 text-center bg-card" data-api-unique-id='attendancedashboardview-r7cdbf7ed82cf1a29-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id='attendancedashboardview-rc9d5393f30c23087-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                            <RefreshCw className="w-8 h-8 animate-spin text-primary/40" data-api-unique-id='attendancedashboardview-r598b997218805f35-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='attendancedashboardview-rf9eb41ae9ac7dc72-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Reading Ledger Data...</p>
                          </div>
                        </TableCell>
                      </TableRow> : state.attendanceList.length === 0 ? <TableRow data-api-unique-id='attendancedashboardview-r38acf4c306788664-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                        <TableCell colSpan={8} className="h-48 text-center bg-card" data-api-unique-id='attendancedashboardview-r7778692b0fce8233-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-60" data-api-unique-id='attendancedashboardview-r2befe67581415233-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>No records matched the criteria</p>
                        </TableCell>
                      </TableRow> : state.attendanceList.map((row, index) => <TableRow key={row.attendance_id} className="hover:bg-muted/20 border-b border-border/40 group transition-colors" data-api-unique-id='attendancedashboardview-r075f10432e9fb22a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                          <TableCell className="py-3.5 px-6" data-api-unique-id='attendancedashboardview-r2eb86054bbcc50be-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <div className="flex flex-col min-w-0" data-api-unique-id='attendancedashboardview-rc09e1f60e4f0c229-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              <button className="text-sm font-bold text-primary hover:underline text-left truncate" onClick={() => handlers.navigateToEmployee(row.employee_id)} data-api-unique-id='attendancedashboardview-r2dd06a07938ab2be-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                                {row.employee_name}
                              </button>
                              <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-tighter" data-api-unique-id='attendancedashboardview-rd4be748217cce2b0-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>{row.employee_code}</span>
                            </div>
                          </TableCell>
                          <TableCell className="py-3.5 px-4 font-bold text-xs text-foreground/80 uppercase tracking-tight" data-api-unique-id='attendancedashboardview-re78b20ee89e3d48e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>{row.shift_time_range}</TableCell>
                          <TableCell className="py-3.5 px-4 font-mono text-xs font-semibold" data-api-unique-id='attendancedashboardview-r8c5b5cd54ba165fd-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            {row.check_in_at ? new Date(row.check_in_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : '--:--'}
                          </TableCell>
                          <TableCell className="py-3.5 px-4 font-mono text-xs font-semibold" data-api-unique-id='attendancedashboardview-r0a101ad1d62d0a7a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            {row.check_out_at ? new Date(row.check_out_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : '--:--'}
                          </TableCell>
                          <TableCell className="py-3.5 px-4" data-api-unique-id='attendancedashboardview-rc2c58768688ec714-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <Badge className={`
                              font-bold text-[9px] px-2 py-0.5 border-0 rounded-sm uppercase tracking-tighter
                              ${row.status === 'PRESENT' ? 'bg-emerald-500 text-white' : row.status === 'LATE' ? 'bg-amber-500 text-white' : row.status === 'ABSENT' ? 'bg-rose-500 text-white' : 'bg-slate-500 text-white'}
                            `} data-api-unique-id='attendancedashboardview-r8c3eb87188f91c26-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              {state.STATUS_LABELS[row.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-3.5 px-4" data-api-unique-id='attendancedashboardview-r1380d28f4a1ea50d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <span className={`text-xs font-mono font-bold ${Number(row.penalty_hours) > 0 ? 'text-rose-600' : 'text-muted-foreground'}`} data-api-unique-id='attendancedashboardview-r2304c4ab9b912bba-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              {Number(row.penalty_hours).toFixed(1)}H
                            </span>
                          </TableCell>
                          <TableCell className="py-3.5 px-4" data-api-unique-id='attendancedashboardview-r9440efa0d5adf0c5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <Badge variant="outline" className="text-[9px] font-bold border-border bg-muted/30 text-muted-foreground uppercase tracking-widest px-1.5" data-api-unique-id='attendancedashboardview-r46e559efce6600e5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              {state.METHOD_LABELS[row.method]}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-3.5 px-6 text-right" data-api-unique-id='attendancedashboardview-r85e4193ac4b66dab-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                            <div className="flex justify-end gap-2" data-api-unique-id='attendancedashboardview-re70625ee60d41078-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                              <Button variant="secondary" size="sm" className="h-7 px-2 border-border/60 hover:bg-secondary text-[10px] font-bold uppercase" onClick={() => handlers.navigateToHistory(row.employee_id)} data-api-unique-id='attendancedashboardview-re22f9f064ff9b7ac-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                                <History className="w-3 h-3 mr-1" data-api-unique-id='attendancedashboardview-r1ebf22de1cfbcfa4-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1' />
                                Logs
                              </Button>
                              <Button variant="secondary" size="sm" className="h-7 px-2 border-border/60 hover:bg-secondary text-[10px] font-bold uppercase" onClick={() => handlers.openNoteDialog(row.attendance_id, row.notes || '')} data-api-unique-id='attendancedashboardview-r6859a5983d66d257-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1'>
                                <MessageSquare className="w-3 h-3 mr-1" data-api-unique-id='attendancedashboardview-rcd71477ec46ea574-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' data-api-in-loop='1' />
                                Note
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="py-4 px-6 border-t border-border bg-muted/10 flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='attendancedashboardview-r0e12580a555dce51-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id='attendancedashboardview-rd215ef8b20877cda-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                Showing <span className="text-foreground" data-api-unique-id='attendancedashboardview-r0963dd603be5ee92-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{state.attendanceList.length}</span> of <span className="text-foreground" data-api-unique-id='attendancedashboardview-rdc6205bffbb7fdcd-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{state.totalRecords}</span> Entries
              </span>
              <div className="flex items-center gap-3" data-api-unique-id='attendancedashboardview-rf62771b808ed2360-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-card shadow-xs" disabled={state.currentPage <= 1 || state.isListLoading} onClick={() => handlers.handlePageChange(state.currentPage - 1)} data-api-unique-id='attendancedashboardview-rd137c2fa1474af4b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <ChevronLeft className="w-4 h-4" data-api-unique-id='attendancedashboardview-ra5257c07162f3a9a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </Button>
                <div className="flex items-center gap-2 px-3 h-8 bg-card rounded-md border border-border text-[10px] font-bold font-mono" data-api-unique-id='attendancedashboardview-r2f51e742852be32f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <span className="text-primary" data-api-unique-id='attendancedashboardview-r569b4e7a8a5dbf0f-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{state.currentPage}</span>
                  <Separator orientation="vertical" className="h-3 bg-border" data-api-unique-id='attendancedashboardview-r4f5d0b495e9755a8-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                  <span className="text-muted-foreground opacity-60" data-api-unique-id='attendancedashboardview-rff54cc6335eef09a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>{state.totalPages}</span>
                </div>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border bg-card shadow-xs" disabled={state.currentPage >= state.totalPages || state.isListLoading} onClick={() => handlers.handlePageChange(state.currentPage + 1)} data-api-unique-id='attendancedashboardview-r93e4e13cf5517353-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                  <ChevronRight className="w-4 h-4" data-api-unique-id='attendancedashboardview-ra1ca85d31146f6d6-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Note Annotation Dialog */}
      <Dialog open={state.noteDialog.isOpen} onOpenChange={open => !open && handlers.closeNoteDialog()} data-api-unique-id='attendancedashboardview-rb7c79f033fb024a6-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
        <DialogContent className="bg-card border-border max-w-md p-0 overflow-hidden shadow-2xl" data-api-unique-id='attendancedashboardview-r28b6c9d902cd0db7-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
          <DialogHeader className="p-6 border-b border-border bg-muted/30" data-api-unique-id='attendancedashboardview-r3b9838060134f14d-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <DialogTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest" data-api-unique-id='attendancedashboardview-r7b6b3fce64894da7-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <MessageSquare className="w-4 h-4 text-primary" data-api-unique-id='attendancedashboardview-re9e6f0823602b9a3-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
              Log Annotation
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-4 bg-card" data-api-unique-id='attendancedashboardview-rdd110fd6500f3bd2-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <div className="space-y-2" data-api-unique-id='attendancedashboardview-rfc0a48bfa9247b0c-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <Label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest" data-api-unique-id='attendancedashboardview-rf51d73be70456cd6-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>Operational Context / Notes</Label>
              <textarea className="w-full min-h-[140px] rounded-md border border-border bg-muted/20 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50 font-body leading-relaxed" value={state.noteDialog.notes} onChange={e => {
              (handlers as any).handleNoteChange?.(e.target.value) || handlers.handleEntryFormChange.call(null, 'identifier', e.target.value);
            }} placeholder="Record specific reasons for deviations, medical justifications, or HR directives..." disabled={state.isAddingNote} data-api-unique-id='attendancedashboardview-r2f451773d593945a-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
            </div>
            <div className="flex items-start gap-2 p-3 rounded bg-amber-50 border border-amber-100" data-api-unique-id='attendancedashboardview-ra3ae5bc633170426-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" data-api-unique-id='attendancedashboardview-r241d119a15bd895e-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' />
              <p className="text-[9px] text-amber-700 font-bold uppercase leading-tight tracking-wider" data-api-unique-id='attendancedashboardview-r406fb03f8247badb-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
                Attention: This annotation becomes part of the permanent audit trail.
              </p>
            </div>
          </div>
          <DialogFooter className="p-4 bg-muted/30 border-t border-border flex flex-row items-center justify-end gap-3" data-api-unique-id='attendancedashboardview-rfa6d1205f3fc75a5-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
            <Button variant="secondary" className="h-10 px-4 font-bold text-xs uppercase tracking-widest border border-border" onClick={handlers.closeNoteDialog} disabled={state.isAddingNote} data-api-unique-id='attendancedashboardview-r85d8d133808f5297-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              DISCARD
            </Button>
            <Button className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase tracking-widest shadow-md shadow-primary/20" onClick={handlers.handleSaveNote} disabled={state.isAddingNote} data-api-unique-id='attendancedashboardview-r50abc6ab4842849b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView'>
              {state.isAddingNote ? <RefreshCw className="w-4 h-4 animate-spin" data-api-unique-id='attendancedashboardview-r1162e53beb9b517b-s159946336' data-api-unique-page-name='src/backend/components/AttendanceDashboardView' /> : 'SAVE ANNOTATION'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};
export default AttendanceDashboardView;