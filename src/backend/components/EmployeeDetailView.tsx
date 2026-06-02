'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert, Edit3, QrCode, MoreHorizontal, Eye, EyeOff, Building2, Briefcase, User, Phone, Clock, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, ExternalLink, LifeBuoy, FileText } from 'lucide-react';
import EditableImg from '@/@base/EditableImg';
import type { EmployeeDetailState, EmployeeDetailHandlers } from '@/backend/hooks/useEmployeeDetail';
interface Props {
  state: EmployeeDetailState;
  handlers: EmployeeDetailHandlers;
}
export const EmployeeDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    detail,
    kpi,
    attendanceData,
    payrollData,
    loadingDetail,
    loadingKpi,
    loadingAttendance,
    loadingPayroll,
    attendancePage,
    payrollPage,
    pageSize,
    showSensitive,
    statusDialogOpen,
    targetStatus,
    updatingStatus,
    isInactiveOrTerminated,
    labels
  } = state;
  if (loadingDetail && !detail) {
    return <div className="flex items-center justify-center min-h-[400px]" data-api-unique-id='employeedetailview-r0db17dda7a269888-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" data-api-unique-id='employeedetailview-r47ba05b51ed3cb63-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'></div>
      </div>;
  }
  if (!detail) return null;
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id='employeedetailview-rdcb680dbd005bd5b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
      {/* SECTION: Warning Alert */}
      {isInactiveOrTerminated && <section data-controller-name="Status Warning Banner" className="w-full bg-destructive text-destructive-foreground" data-api-unique-id='employeedetailview-rdf1f0f9af7b11d38-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
          <div className="container mx-auto px-8 py-2" data-api-unique-id='employeedetailview-rf64bd970c093c65c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
            <Alert className="border-none bg-transparent text-destructive-foreground p-0 shadow-none" data-api-unique-id='employeedetailview-rb889b361fa77889b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <ShieldAlert className="h-4 w-4 text-destructive-foreground" data-api-unique-id='employeedetailview-re302da1ee144e119-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
              <AlertTitle className="font-header font-bold text-sm" data-api-unique-id='employeedetailview-r813001190fbedbee-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Employment Restriction Active</AlertTitle>
              <AlertDescription className="text-xs opacity-90" data-api-unique-id='employeedetailview-rd6479e94a81cb848-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                This record is marked as {labels.employeeStatus[detail.employee_status]}. System access and payroll generation are restricted.
              </AlertDescription>
            </Alert>
          </div>
        </section>}

      {/* SECTION: Identity Header */}
      <section data-controller-name="Employee Page Header" className="w-full border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50" data-api-unique-id='employeedetailview-r366c17ae95586010-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='employeedetailview-re4f794f441b7f4a2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id='employeedetailview-r6db4369e6783bfc1-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
            <div className="space-y-1.5" data-api-unique-id='employeedetailview-r347f8ade828f606f-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <nav className="flex items-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-widest" data-api-unique-id='employeedetailview-re0fbd1820fa0b540-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <span data-api-unique-id='employeedetailview-r26d8942c772d46d9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Directory</span>
                <span className="opacity-40" data-api-unique-id='employeedetailview-r958ff1e59d261f8a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>/</span>
                <span className="text-primary font-bold" data-api-unique-id='employeedetailview-rd986201259ce8e2a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>HR Management</span>
              </nav>
              <div className="flex items-center gap-4" data-api-unique-id='employeedetailview-r646248ac85e587bf-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <h1 className="text-2xl font-header font-extrabold tracking-tight flex items-center gap-3" data-api-unique-id='employeedetailview-r5ca340a98d84501d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <span className="text-muted-foreground/60 font-mono text-xl" data-api-unique-id='employeedetailview-r94a3a3a7aead8506-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>#{detail.employee_code}</span>
                  {detail.employee_fullName}
                </h1>
                <Badge variant={detail.employee_status === 'ACTIVE' ? 'default' : 'secondary'} className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${detail.employee_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id='employeedetailview-r168e8dea1949d6be-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  {labels.employeeStatus[detail.employee_status]}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2" data-api-unique-id='employeedetailview-re5375716380fc0d8-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <Button variant="outline" size="sm" className="h-9 gap-2 font-bold text-xs uppercase" onClick={handlers.handleEditProfile} data-api-unique-id='employeedetailview-r7245b2cf6441cfc9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <Edit3 className="h-4 w-4" data-api-unique-id='employeedetailview-r7e0b1dabb4b3328c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                Edit Record
              </Button>
              <Button variant="outline" size="sm" className="h-9 gap-2 font-bold text-xs uppercase" onClick={handlers.handleDownloadQr} data-api-unique-id='employeedetailview-r09ffa2bf85f9a4bf-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <QrCode className="h-4 w-4" data-api-unique-id='employeedetailview-r12bc33cae5c35c09-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                QR Code
              </Button>
              <DropdownMenu data-api-unique-id='employeedetailview-rb73cda17e4e4cbf3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <DropdownMenuTrigger asChild data-api-unique-id='employeedetailview-rc98bf61265db8ef2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <Button variant="secondary" size="sm" className="h-9 w-9 p-0 bg-secondary text-secondary-foreground hover:bg-secondary/80" data-api-unique-id='employeedetailview-r7090a7ba235bc397-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <MoreHorizontal className="h-4 w-4" data-api-unique-id='employeedetailview-r14a225e73b3ce9d8-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 font-body" data-api-unique-id='employeedetailview-reb9098f4b829974e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <DropdownMenuItem className="text-xs font-bold py-2.5" onClick={() => handlers.handleOpenStatusDialog('ACTIVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-r32c0a57e1d76fe4e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Mark as Active
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-xs font-bold py-2.5" onClick={() => handlers.handleOpenStatusDialog('ON_LEAVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-r42613e7318295e8a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Mark as On Leave
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-xs font-bold py-2.5" onClick={() => handlers.handleOpenStatusDialog('INACTIVE')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-r264f3b86ff027965-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Suspend Record
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-xs font-bold py-2.5 text-destructive focus:bg-destructive focus:text-destructive-foreground" onClick={() => handlers.handleOpenStatusDialog('TERMINATED')} disabled={detail.employee_status === 'TERMINATED'} data-api-unique-id='employeedetailview-rcabcb9e823dea514-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Terminate Employment
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Core Analytics & Records */}
      <section data-controller-name="Employee Management Dashboard" className="w-full" data-api-unique-id='employeedetailview-r25f62c3cb6cf762e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
        <div className="container mx-auto px-8 py-8" data-api-unique-id='employeedetailview-ra70ca3feb905954c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
          <div className="grid grid-cols-12 gap-8" data-api-unique-id='employeedetailview-r10fbec3892559ec5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
            
            {/* COLUMN: Profile Sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-8" data-api-unique-id='employeedetailview-r29bfa57ae2b107bb-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              {/* Identity Card */}
              <Card className="overflow-hidden border-border shadow-sm" data-api-unique-id='employeedetailview-rf8fecf3114ab48d0-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <div className="h-20 bg-accent" data-api-unique-id='employeedetailview-r455a09d50cf9f997-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                <CardHeader className="relative pt-0 px-6 pb-4" data-api-unique-id='employeedetailview-r30c137f31525948c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <div className="absolute -top-10 left-6 ring-4 ring-card rounded-md overflow-hidden w-24 h-24 bg-muted shadow-md" data-api-unique-id='employeedetailview-r646cb9a55d618abd-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <EditableImg propKey="employee_avatar" keywords={detail.employee_profileImageUrl || detail.employee_fullName} className="w-full h-full object-cover" data-api-unique-id='employeedetailview-r6e991eeebdcd588c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                  </div>
                  <div className="pt-16 space-y-1" data-api-unique-id='employeedetailview-r6eaaf7be797c5a8d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardTitle className="text-xl font-header font-bold line-clamp-2" data-api-unique-id='employeedetailview-r9fd2e6079e0609e0-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.employee_fullName}</CardTitle>
                    <CardDescription className="flex items-center gap-2 font-bold text-primary text-xs uppercase tracking-wide" data-api-unique-id='employeedetailview-r4e0ce92a609f9976-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Briefcase className="h-3.5 w-3.5" data-api-unique-id='employeedetailview-rfebdf9d14e0a0d4a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                      {detail.employee_position}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4 border-t border-border flex flex-col gap-4" data-api-unique-id='employeedetailview-r66666d9da3a276a6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <div className="flex items-center justify-between text-sm" data-api-unique-id='employeedetailview-ra28a1263128845e3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <span className="text-muted-foreground flex items-center gap-2 font-medium" data-api-unique-id='employeedetailview-r73d561109640a2df-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Building2 className="h-4 w-4" data-api-unique-id='employeedetailview-rc0de04d405605881-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> Dept.
                    </span>
                    <span className="font-bold" data-api-unique-id='employeedetailview-rf6f49b458f50221c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.employee_department}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm" data-api-unique-id='employeedetailview-r5be31d90e5ad5371-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <span className="text-muted-foreground flex items-center gap-2 font-medium" data-api-unique-id='employeedetailview-r3866fd20b950b3c4-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <User className="h-4 w-4" data-api-unique-id='employeedetailview-r0dbaa71f934f6724-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> ID No.
                    </span>
                    <span className="font-mono text-xs font-bold" data-api-unique-id='employeedetailview-r2e227e0c049cfb30-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.employee_nationalId}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Financial & Compensation Card */}
              <Card className="border-border shadow-sm" data-api-unique-id='employeedetailview-r01af8bd8db67632c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <CardHeader className="flex flex-row items-center justify-between p-6 pb-2" data-api-unique-id='employeedetailview-r75e41da54672b161-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground" data-api-unique-id='employeedetailview-r07242a23bd6c9515-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Compensation Matrix</CardTitle>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] font-bold uppercase" onClick={handlers.handleToggleSensitiveData} data-api-unique-id='employeedetailview-r503cb8b689eb1b45-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    {showSensitive ? <EyeOff className="h-3.5 w-3.5 mr-1" data-api-unique-id='employeedetailview-r3473d4f5ace6cf98-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> : <Eye className="h-3.5 w-3.5 mr-1" data-api-unique-id='employeedetailview-r19a5d259f62491ac-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />}
                    {showSensitive ? 'Mask' : 'Reveal'}
                  </Button>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-5" data-api-unique-id='employeedetailview-rc37ee3d6e418c4d4-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <div className="grid gap-4" data-api-unique-id='employeedetailview-r1e01278aa86ea412-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <div className="flex flex-col gap-1" data-api-unique-id='employeedetailview-rc88edfabde20dd2c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='employeedetailview-rf9e431366e45405b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Hire Date</span>
                      <span className="text-sm font-bold" data-api-unique-id='employeedetailview-r767e7db5c8bf030e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{handlers.extractDate(detail.employee_hireDate)}</span>
                    </div>
                    
                    <div className="space-y-3 pt-2 border-t border-border" data-api-unique-id='employeedetailview-r77a4df9c1913b9f8-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <div className="flex justify-between text-sm items-center" data-api-unique-id='employeedetailview-r5d26d2e78c8da87d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <span className="text-muted-foreground font-medium" data-api-unique-id='employeedetailview-ra540272e0009d7b6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Base Salary</span>
                        <span className="font-mono font-bold" data-api-unique-id='employeedetailview-r904268162be31ade-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {showSensitive ? handlers.formatCurrency(detail.employee_baseSalary) : '••••••'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm items-center" data-api-unique-id='employeedetailview-rf78b444a529b9f7c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <span className="text-muted-foreground font-medium" data-api-unique-id='employeedetailview-rc67a60e5bcf61a10-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Monthly Allowances</span>
                        <span className="font-mono font-bold" data-api-unique-id='employeedetailview-ra0f308374ce87e31-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {showSensitive ? handlers.formatCurrency(detail.employee_allowances) : '••••••'}
                        </span>
                      </div>
                      <div className="pt-3 flex justify-between items-center bg-accent text-accent-foreground p-3 rounded-sm" data-api-unique-id='employeedetailview-r754d66cdcdc8b783-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <span className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r970bddc7e6ce9c4d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Gross Target</span>
                        <span className="text-lg font-black font-mono" data-api-unique-id='employeedetailview-r8bd4af17770e2b95-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {showSensitive ? handlers.formatCurrency(detail.employee_totalTargetCompensation) : '••••••'}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Protocol */}
              <Card className="bg-destructive/5 border-destructive/20 shadow-none" data-api-unique-id='employeedetailview-rc2038c97ad1481b2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <CardHeader className="p-6 pb-2" data-api-unique-id='employeedetailview-rd57d26637d365856-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <CardTitle className="text-[10px] font-black uppercase tracking-[0.15em] flex items-center gap-2 text-destructive" data-api-unique-id='employeedetailview-r24f6adfe3be92f68-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <LifeBuoy className="h-4 w-4" data-api-unique-id='employeedetailview-r301dd06550cd803d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> Emergency Protocol
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2" data-api-unique-id='employeedetailview-rcdc5107bb010d0e9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <div className="space-y-3" data-api-unique-id='employeedetailview-rfb458e02e676a57a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <div className="space-y-0.5" data-api-unique-id='employeedetailview-rff476f87d67f1adc-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <div className="text-[10px] text-muted-foreground font-bold uppercase" data-api-unique-id='employeedetailview-r45e8ac663e91b2a9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Primary Contact</div>
                      <div className="font-bold text-sm" data-api-unique-id='employeedetailview-r5d5318e6e15ab0c9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.employee_emergencyContactName || 'NONE DEFINED'}</div>
                    </div>
                    <div className="flex items-center gap-2 text-destructive font-bold text-sm" data-api-unique-id='employeedetailview-r16e6c01181e29959-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Phone className="h-4 w-4" data-api-unique-id='employeedetailview-r98db1509bdce84a6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                      <span data-api-unique-id='employeedetailview-rbf0a678720adef09-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.employee_emergencyContactPhone || 'N/A'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* COLUMN: Main Operational Feed */}
            <div className="col-span-12 lg:col-span-8 space-y-8" data-api-unique-id='employeedetailview-r370c00382a56254b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              
              {/* Operational Status Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='employeedetailview-r5f928ab14d6b4be9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <Card className="border-primary/20 bg-primary/5 shadow-none" data-api-unique-id='employeedetailview-re3baff8da7657bb9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <CardHeader className="p-5 pb-3" data-api-unique-id='employeedetailview-r9629c3c567597e97-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardTitle className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2" data-api-unique-id='employeedetailview-rb8f1c34daffed162-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Clock className="h-4 w-4" data-api-unique-id='employeedetailview-r2ae228ca86c95255-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> Shift Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0" data-api-unique-id='employeedetailview-r757a2fab746e98b2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    {detail.shift_name ? <div className="flex items-center justify-between" data-api-unique-id='employeedetailview-r14b6758236775b9e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <div data-api-unique-id='employeedetailview-rbd6bb3b5cb725c20-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <div className="text-2xl font-black font-header tracking-tight" data-api-unique-id='employeedetailview-rf54746a2331d5233-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.shift_startTime} — {detail.shift_endTime}</div>
                          <div className="text-xs text-muted-foreground font-bold mt-1 uppercase" data-api-unique-id='employeedetailview-r8f2542d6b4ea27d5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.shift_name} ({detail.shift_code})</div>
                        </div>
                        <Badge variant="outline" className="h-fit py-1 px-3 bg-white border-primary/20 text-primary font-bold text-[10px]" data-api-unique-id='employeedetailview-ra1826ca4b2ac81fd-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {detail.shift_workingHours}H CYCLES
                        </Badge>
                      </div> : <div className="text-xs text-muted-foreground font-medium italic" data-api-unique-id='employeedetailview-r41c8a567e8784e46-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>No factory shift assigned.</div>}
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4" data-api-unique-id='employeedetailview-r2b1271d584231ed6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <Card className="shadow-none border-border bg-muted/20" data-api-unique-id='employeedetailview-r754d78d7e18ab851-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardContent className="p-4 flex flex-col justify-center h-full" data-api-unique-id='employeedetailview-r507730903cbb7c6e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <div className="text-[10px] text-muted-foreground uppercase font-black mb-1" data-api-unique-id='employeedetailview-r4efed87964ec8e96-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Late Grace</div>
                      <div className="text-xl font-black" data-api-unique-id='employeedetailview-rb71998147e33515d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.shift_lateGraceMinutes || 0} <span className="text-[10px] font-bold text-muted-foreground" data-api-unique-id='employeedetailview-r55f837749d01eea3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>MIN</span></div>
                    </CardContent>
                  </Card>
                  <Card className="shadow-none border-border bg-muted/20" data-api-unique-id='employeedetailview-r2bd77c3e2191e7de-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardContent className="p-4 flex flex-col justify-center h-full" data-api-unique-id='employeedetailview-raeac14d3f4b9af8c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <div className="text-[10px] text-muted-foreground uppercase font-black mb-1" data-api-unique-id='employeedetailview-r0cb9a8b36319e3b9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Early Leave</div>
                      <div className="text-xl font-black" data-api-unique-id='employeedetailview-ra2995d85c1c1da36-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{detail.shift_earlyLeaveMinutes || 0} <span className="text-[10px] font-bold text-muted-foreground" data-api-unique-id='employeedetailview-rc61ea2478588f606-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>MIN</span></div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-api-unique-id='employeedetailview-racdd534321c48f08-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                {[{
                label: 'Present Days',
                value: kpi?.kpi_presentDays,
                prev: kpi?.kpi_prevPresentDays,
                color: 'text-primary',
                border: 'border-primary/20'
              }, {
                label: 'Absent Cycles',
                value: kpi?.kpi_absentDays,
                prev: kpi?.kpi_prevAbsentDays,
                color: 'text-destructive',
                border: 'border-destructive/20'
              }, {
                label: 'Variance Hours',
                value: kpi?.kpi_lateHours,
                prev: kpi?.kpi_prevLateHours,
                color: 'text-orange-600',
                border: 'border-orange-200'
              }].map((item, index) => <Card key={index} className={`shadow-sm overflow-hidden border-l-4 ${item.border}`} data-api-unique-id='employeedetailview-r5d9526b0539b46b1-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>
                    <CardContent className="p-5" data-api-unique-id='employeedetailview-r0ca5a836a3543ebb-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>
                      <div className="text-[10px] font-black uppercase text-muted-foreground mb-2" data-api-unique-id='employeedetailview-ra79cb901dee67cef-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='item'>{item.label}</div>
                      {loadingKpi ? <div className="h-8 w-24 bg-muted animate-pulse rounded" data-api-unique-id='employeedetailview-rd286b38c39c21e01-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' /> : <div className="flex items-end justify-between" data-api-unique-id='employeedetailview-rb8dc1fdbb51a5aee-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>
                          <div className={`text-3xl font-black font-header ${item.color}`} data-api-unique-id='employeedetailview-r7793ec6b2bedc828-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>{item.value ?? 0}</div>
                          <div className="flex items-center gap-1.5 text-[10px] font-black px-2 py-1 rounded-sm bg-muted" data-api-unique-id='employeedetailview-re61bc9e7a3bd3f8f-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>
                            {Number(item.value) >= Number(item.prev) ? <TrendingUp className="h-3 w-3 text-primary" data-api-unique-id='employeedetailview-r56f1bafef9c32fab-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' /> : <TrendingDown className="h-3 w-3 text-destructive" data-api-unique-id='employeedetailview-r3ac6b05ff37fa55c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' />}
                            <span className="text-muted-foreground" data-api-unique-id='employeedetailview-r4e7f169c84291d14-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'>REF: {item.prev ?? 0}</span>
                          </div>
                        </div>}
                    </CardContent>
                  </Card>)}
              </div>

              {/* Data History Matrix */}
              <Tabs defaultValue="attendance" className="w-full" data-api-unique-id='employeedetailview-r75c78fec9df1840e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                <TabsList className="w-full bg-muted/50 p-1 h-11 border border-border grid grid-cols-2 rounded-sm" data-api-unique-id='employeedetailview-r7b9c12718e5651a3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <TabsTrigger value="attendance" className="text-[10px] font-black uppercase tracking-widest data-[state=active]:bg-card" data-api-unique-id='employeedetailview-r4e3ce3997ab28d47-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Attendance Registry
                  </TabsTrigger>
                  <TabsTrigger value="payroll" className="text-[10px] font-black uppercase tracking-widest data-[state=active]:bg-card" data-api-unique-id='employeedetailview-r4076804d6add0ddf-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    Payroll Ledger
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="attendance" className="mt-4" data-api-unique-id='employeedetailview-r0d8a23c08579805c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <Card className="border-border shadow-md overflow-hidden" data-api-unique-id='employeedetailview-r5757f44500200048-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardHeader className="flex flex-row items-center justify-between p-6 bg-card border-b" data-api-unique-id='employeedetailview-r053f4cd4dd3d3319-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <div className="space-y-1" data-api-unique-id='employeedetailview-ra227785f3ee28ff9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <CardTitle className="text-base font-header font-bold uppercase tracking-tight" data-api-unique-id='employeedetailview-rb63a8f50d8e59ef7-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Activity Log</CardTitle>
                        <CardDescription className="text-xs font-medium" data-api-unique-id='employeedetailview-r16d511e5bc0ab02b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Monthly chronological check-in verification</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" className="h-8 gap-2 text-[10px] font-bold uppercase" onClick={handlers.handleViewFullAttendance} data-api-unique-id='employeedetailview-rd7ccc784c1c4b071-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        Export Logs <ExternalLink className="h-3 w-3" data-api-unique-id='employeedetailview-r78f6e999b22834b8-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-0" data-api-unique-id='employeedetailview-r17b2880a8afc9ee5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Table data-api-unique-id='employeedetailview-r755d454792c0e22e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <TableHeader className="bg-muted/40" data-api-unique-id='employeedetailview-rf082daab672b5144-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <TableRow className="hover:bg-transparent" data-api-unique-id='employeedetailview-rd99642615fa8f840-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                            <TableHead className="w-[140px] pl-6 text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r44575ec76d4e790b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Timestamp</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r9dd6c49d9cb7efc0-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Schedule</TableHead>
                            <TableHead className="text-[10px] font-black uppercase text-center" data-api-unique-id='employeedetailview-r6f963f275ebf8120-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Status</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-raf7fb1a4329d4e90-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Verification</TableHead>
                            <TableHead className="pr-6 text-right text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r6205cd03739f59dc-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Drift</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='employeedetailview-ra4e89d8b5ee18cb3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {loadingAttendance ? Array.from({
                          length: 3
                        }).map((_, index) => <TableRow key={index} data-api-unique-id='employeedetailview-r803a3c4defd4028a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'><TableCell colSpan={5} className="h-14 animate-pulse bg-muted/10" data-api-unique-id='employeedetailview-r42ef0f590924a14c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' /></TableRow>) : attendanceData?.list.length === 0 ? <TableRow data-api-unique-id='employeedetailview-r6742fd7a19527ac6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'><TableCell colSpan={5} className="h-32 text-center text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='employeedetailview-rb5d48724e92e100a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Zero records found</TableCell></TableRow> : attendanceData?.list.map(record => <TableRow key={record.attendance_id} className="hover:bg-accent/30 transition-colors border-b last:border-none" data-api-unique-id='employeedetailview-r6c4a48f146c0c6a6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                <TableCell className="pl-6 font-bold text-sm" data-api-unique-id='employeedetailview-r57b20ab623a41a3d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{handlers.extractDate(record.attendance_date)}</TableCell>
                                <TableCell data-api-unique-id='employeedetailview-r6e3eb42b1407c9a7-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  <div className="flex flex-col" data-api-unique-id='employeedetailview-rd5c6859b73971103-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                    <span className="text-xs font-black font-mono" data-api-unique-id='employeedetailview-rc3e7eefb2e7277dc-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>IN: {handlers.extractTime(record.attendance_checkInAt) || 'NONE'}</span>
                                    <span className="text-[10px] text-muted-foreground font-bold" data-api-unique-id='employeedetailview-r7e7483879a3e472e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>OUT: {handlers.extractTime(record.attendance_checkOutAt) || 'NONE'}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="text-center" data-api-unique-id='employeedetailview-rb3ffe422b99878b4-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  <Badge variant="secondary" className={`text-[10px] font-black rounded-sm ${record.attendance_status === 'PRESENT' ? 'bg-primary text-primary-foreground' : 'bg-destructive text-destructive-foreground'}`} data-api-unique-id='employeedetailview-rc069796d4cdbab38-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                    {labels.attendanceStatus[record.attendance_status]}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id='employeedetailview-r0530e9482979fa40-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{labels.attendanceMethod[record.attendance_method]}</TableCell>
                                <TableCell className="pr-6 text-right" data-api-unique-id='employeedetailview-re8dbd30366bb51e3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  <div className="flex flex-col items-end font-mono text-[10px] font-bold" data-api-unique-id='employeedetailview-r049f1a07ed7a0e1f-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                    <span className={record.attendance_lateHours > 0 ? 'text-orange-600' : 'text-muted-foreground'} data-api-unique-id='employeedetailview-ra838948ff4b83a6e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>L: {record.attendance_lateHours}h</span>
                                    <span className={record.attendance_earlyLeaveHours > 0 ? 'text-destructive' : 'text-muted-foreground'} data-api-unique-id='employeedetailview-rb54522444b3570aa-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>E: {record.attendance_earlyLeaveHours}h</span>
                                  </div>
                                </TableCell>
                              </TableRow>)}
                        </TableBody>
                      </Table>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between p-4 border-t bg-muted/10" data-api-unique-id='employeedetailview-rcc3611622fed1978-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <span className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='employeedetailview-rf15f3a79c0164a83-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Page {attendancePage} of Registry</span>
                      <div className="flex items-center gap-2" data-api-unique-id='employeedetailview-rbaa696da0f31b289-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <Button variant="secondary" size="sm" className="h-8 w-8 p-0" disabled={attendancePage <= 1} onClick={() => handlers.setAttendancePage(p => p - 1)} data-api-unique-id='employeedetailview-r96310ead643c6c6b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <ChevronLeft className="h-4 w-4" data-api-unique-id='employeedetailview-r8e45d8003b06c71e-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                        </Button>
                        <Button variant="secondary" size="sm" className="h-8 w-8 p-0" disabled={!attendanceData || attendancePage * pageSize >= attendanceData.total} onClick={() => handlers.setAttendancePage(p => p + 1)} data-api-unique-id='employeedetailview-rd1b20b7cf4a88769-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <ChevronRight className="h-4 w-4" data-api-unique-id='employeedetailview-r7f8cd258bd7c7d18-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value="payroll" className="mt-4" data-api-unique-id='employeedetailview-rd1ab17aa1cf70415-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                  <Card className="border-border shadow-md overflow-hidden" data-api-unique-id='employeedetailview-rd4ad95b5e41c3fb2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                    <CardHeader className="p-6 bg-card border-b" data-api-unique-id='employeedetailview-r59bb055c5106d8c5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <CardTitle className="text-base font-header font-bold uppercase" data-api-unique-id='employeedetailview-r99be78bdbe2e3766-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Financial Ledger</CardTitle>
                      <CardDescription className="text-xs" data-api-unique-id='employeedetailview-r3cf9bb0dc77b06a3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Historical audit of disbursements and adjusted earnings</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0" data-api-unique-id='employeedetailview-r7a9237c91a55782b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <Table data-api-unique-id='employeedetailview-rbc0fade92f7902e5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <TableHeader className="bg-muted/40" data-api-unique-id='employeedetailview-r2ab80f08a95af18d-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <TableRow className="hover:bg-transparent" data-api-unique-id='employeedetailview-re293282e576f230b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                            <TableHead className="pl-6 text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r4ffe710463cec436-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Cycle</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r61f7801c0e2582e9-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Gross</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r9981a4f5eb4bdb73-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Deductions</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r9183aca37646cdc4-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Net Final</TableHead>
                            <TableHead className="text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-r08c8a4591d763a26-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Status</TableHead>
                            <TableHead className="pr-6 text-right text-[10px] font-black uppercase" data-api-unique-id='employeedetailview-rd289e31cf834c76a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Audit</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody data-api-unique-id='employeedetailview-r9a62835df71b5366-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          {loadingPayroll ? Array.from({
                          length: 3
                        }).map((_, index) => <TableRow key={index} data-api-unique-id='employeedetailview-r7ad0ab1ae7b4c48a-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1'><TableCell colSpan={6} className="h-14 animate-pulse bg-muted/10" data-api-unique-id='employeedetailview-r769634f49c62c930-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' data-api-in-loop='1' /></TableRow>) : payrollData?.list.length === 0 ? <TableRow data-api-unique-id='employeedetailview-rd2a48dea681e22a7-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'><TableCell colSpan={6} className="h-32 text-center text-xs font-bold text-muted-foreground uppercase" data-api-unique-id='employeedetailview-rd718b9137fee9994-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>No financial data</TableCell></TableRow> : payrollData?.list.map(record => <TableRow key={record.payroll_id} className="hover:bg-accent/30 transition-colors border-b last:border-none" data-api-unique-id='employeedetailview-r8a0d193b67fcbf9b-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                <TableCell className="pl-6 font-black text-sm" data-api-unique-id='employeedetailview-r4d603d4852ccbed8-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  {record.payroll_periodMonth.toString().padStart(2, '0')}/{record.payroll_periodYear}
                                </TableCell>
                                <TableCell className="text-xs font-mono font-bold text-muted-foreground" data-api-unique-id='employeedetailview-r975ed3e3bbe14da3-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{handlers.formatCurrency(record.payroll_totalEarnings)}</TableCell>
                                <TableCell className="text-xs font-mono font-bold text-destructive" data-api-unique-id='employeedetailview-rebab05be9247ac28-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>-{handlers.formatCurrency(record.payroll_totalDeductions)}</TableCell>
                                <TableCell className="text-xs font-mono font-black text-primary" data-api-unique-id='employeedetailview-r51a1b43d74232853-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>{handlers.formatCurrency(record.payroll_finalSalary)}</TableCell>
                                <TableCell data-api-unique-id='employeedetailview-rba17e812a60eebbe-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  <Badge className={`text-[9px] font-black uppercase rounded-sm ${record.payroll_paymentStatus === 'PAID' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id='employeedetailview-rd973d715511f9315-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                    {labels.payrollStatus[record.payroll_paymentStatus]}
                                  </Badge>
                                </TableCell>
                                <TableCell className="pr-6 text-right" data-api-unique-id='employeedetailview-r433b2afe0869b254-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                  <Button variant="ghost" size="sm" className="h-7 text-[10px] font-black uppercase hover:bg-accent" onClick={() => handlers.handleViewPayrollDetail(record.payroll_id)} data-api-unique-id='employeedetailview-r40c4124cd6dacd33-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                                    <FileText className="h-3.5 w-3.5 mr-1" data-api-unique-id='employeedetailview-r470af4a981483bfc-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' /> View Detail
                                  </Button>
                                </TableCell>
                              </TableRow>)}
                        </TableBody>
                      </Table>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between p-4 border-t bg-muted/10" data-api-unique-id='employeedetailview-rd834f1d9cfd63683-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                      <span className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='employeedetailview-rdd900d22957f12e5-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>Page {payrollPage} of historical payouts</span>
                      <div className="flex items-center gap-2" data-api-unique-id='employeedetailview-r1055cac00a2f5466-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                        <Button variant="secondary" size="sm" className="h-8 w-8 p-0" disabled={payrollPage <= 1} onClick={() => handlers.setPayrollPage(p => p - 1)} data-api-unique-id='employeedetailview-ra6706134e0bd552f-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <ChevronLeft className="h-4 w-4" data-api-unique-id='employeedetailview-r2e2921c5ab7f51f6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                        </Button>
                        <Button variant="secondary" size="sm" className="h-8 w-8 p-0" disabled={!payrollData || payrollPage * pageSize >= payrollData.total} onClick={() => handlers.setPayrollPage(p => p + 1)} data-api-unique-id='employeedetailview-rd6d52bc70d806059-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                          <ChevronRight className="h-4 w-4" data-api-unique-id='employeedetailview-r777151869911d860-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAY: Global Status Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={handlers.setStatusDialogOpen} data-api-unique-id='employeedetailview-r4e78e46cc083d2c1-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
        <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden border-border rounded-sm" data-api-unique-id='employeedetailview-ra14aecb9743809d2-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
          <div className="bg-destructive/10 p-6 flex justify-center border-b border-destructive/10" data-api-unique-id='employeedetailview-r956695c6fbba1759-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
            <div className="h-14 w-14 rounded-full bg-destructive/20 flex items-center justify-center text-destructive" data-api-unique-id='employeedetailview-rd410db6cf0dab999-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <ShieldAlert className="h-8 w-8" data-api-unique-id='employeedetailview-r65efa572c50a5192-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView' />
            </div>
          </div>
          <div className="p-8 space-y-4" data-api-unique-id='employeedetailview-rbc67b6fa992daa96-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
            <DialogHeader className="text-left" data-api-unique-id='employeedetailview-r41b1ca1ea0999f78-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <DialogTitle className="font-header text-xl font-black uppercase tracking-tight" data-api-unique-id='employeedetailview-ra6fd226ec83966e6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>System Override Confirmation</DialogTitle>
              <DialogDescription className="text-sm font-medium leading-relaxed pt-2" data-api-unique-id='employeedetailview-r86270a3677655b15-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                Initiating status transition for record <span className="text-foreground font-black" data-api-unique-id='employeedetailview-rd2bf934458baa192-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>#{detail.employee_code}</span> to 
                <span className="font-black text-primary uppercase" data-api-unique-id='employeedetailview-r19eb102a47d7f4eb-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'> {targetStatus && labels.employeeStatus[targetStatus]}</span>. 
                This action is logged and will modify hardware access permissions and payroll schedules immediately.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex flex-col sm:flex-row gap-3 pt-4" data-api-unique-id='employeedetailview-r7502ec0809c8ac9c-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
              <Button variant="outline" onClick={() => handlers.setStatusDialogOpen(false)} disabled={updatingStatus} className="flex-1 h-11 font-black uppercase text-xs rounded-sm" data-api-unique-id='employeedetailview-r3d1f16960f76cfc6-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                Abort Action
              </Button>
              <Button onClick={handlers.handleConfirmStatusUpdate} disabled={updatingStatus} className="flex-1 h-11 font-black uppercase text-xs rounded-sm bg-primary text-primary-foreground hover:bg-primary/90" data-api-unique-id='employeedetailview-rcdabed3e856d1baf-s3774095605' data-api-unique-page-name='src/backend/components/EmployeeDetailView'>
                {updatingStatus ? 'Synchronizing...' : 'Execute Change'}
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>;
};