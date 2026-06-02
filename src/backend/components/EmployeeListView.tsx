'use client';

import React from 'react';
import { Search, Plus, FileDown, QrCode, Eye, EyeOff, User, Briefcase, Clock, History, LayoutGrid, ShieldCheck, ShieldAlert, AlertCircle, ChevronLeft, ChevronRight, MoreVertical, Settings2 } from "lucide-react";
import { toast } from "sonner";
import type { EmployeeListState, EmployeeListHandlers } from '@/backend/hooks/useEmployeeList';
import { Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/backend/components/ui';
import EditableImg from '@/@base/EditableImg';
import { cn } from "@/lib/utils";
interface Props {
  state: EmployeeListState;
  handlers: EmployeeListHandlers;
}
export const EmployeeListView = ({
  state,
  handlers
}: Props) => {
  const {
    filterState,
    page,
    pageSize,
    loading,
    list,
    total,
    filterOptions,
    salaryVisible,
    statusDialogVisible,
    newStatus,
    isUpdatingStatus,
    employeeStatusLabels,
    accountStatusLabels
  } = state;

  /**
   * Semantic Status Mapping
   * Strictly adheres to bg -> foreground mapping rules
   */
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return {
          className: "bg-primary text-primary-foreground",
          dot: "bg-primary-foreground"
        };
      case 'TERMINATED':
        return {
          className: "bg-destructive text-destructive-foreground",
          dot: "bg-destructive-foreground"
        };
      case 'ON_LEAVE':
        return {
          className: "bg-accent text-accent-foreground",
          dot: "bg-accent-foreground"
        };
      case 'INACTIVE':
        return {
          className: "bg-muted text-muted-foreground",
          dot: "bg-muted-foreground"
        };
      default:
        return {
          className: "bg-secondary text-secondary-foreground",
          dot: "bg-secondary-foreground"
        };
    }
  };
  return <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary/20" data-api-unique-id='employeelistview-rca968e3b2ed12002-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
      {/* 1. Page Header Module - Summary & Primary Actions */}
      <section data-controller-name="Employee Management Header" className="border-b border-border bg-card" data-api-unique-id='employeelistview-ra75e6a9c00674289-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='employeelistview-r100605586d68a4b9-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id='employeelistview-r9538e8f28e84a476-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            <div className="space-y-1.5" data-api-unique-id='employeelistview-r16716c68be179b37-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <div className="flex items-center gap-3" data-api-unique-id='employeelistview-rf633262dbf01d4eb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <div className="p-2 bg-primary rounded-md" data-api-unique-id='employeelistview-r2ea3dd5502690f9f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <Briefcase className="h-6 w-6 text-primary-foreground" data-api-unique-id='employeelistview-ref56705d43e156be-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                </div>
                <h1 className="font-header text-3xl font-bold tracking-tight text-foreground" data-api-unique-id='employeelistview-r3b10bdd8f6b0a3eb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  Employee Matrix
                </h1>
              </div>
              <div className="flex items-center gap-2 mt-1" data-api-unique-id='employeelistview-r995a419d06252190-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 rounded-sm px-2 py-0.5 text-xs font-bold uppercase tracking-wider" data-api-unique-id='employeelistview-rfe1eeb73b3fbbfe0-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  {total} Active Personnel
                </Badge>
                <div className="h-1 w-1 rounded-full bg-muted-foreground/30" data-api-unique-id='employeelistview-reef710770f8f34b9-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-tight" data-api-unique-id='employeelistview-r3091a957b2e33489-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>System Operational Status: Normal</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2" data-api-unique-id='employeelistview-rd21de0e4384fe909-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 font-semibold border border-border" onClick={() => toast.info('Export functionality placeholder')} data-api-unique-id='employeelistview-rca4e81eb53693740-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <FileDown className="mr-2 h-4 w-4" data-api-unique-id='employeelistview-r109e29dfbc2bbc0c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                Export CSV
              </Button>
              <Button variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 font-semibold border border-border" onClick={() => toast.info('Batch Print functionality placeholder')} data-api-unique-id='employeelistview-raf899430a349c482-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <QrCode className="mr-2 h-4 w-4" data-api-unique-id='employeelistview-r66c2d6a700ddfdea-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                Batch QR
              </Button>
              <div className="w-px h-8 bg-border mx-1" data-api-unique-id='employeelistview-rc1e0310f9de66e7f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-bold shadow-sm" onClick={handlers.navigateToCreate} data-api-unique-id='employeelistview-ra016a30ccdc336a3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Plus className="mr-2 h-5 w-5" data-api-unique-id='employeelistview-r41b7a7a1a68b4cc8-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                Register Personnel
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Command & Filter Bar Module - Dense Industrial Controls */}
      <section data-controller-name="Matrix Filtering Protocol" className="bg-muted/30 border-b border-border" data-api-unique-id='employeelistview-r09745426542d4d81-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='employeelistview-rc4a8839ad9f9bf53-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
          <div className="flex flex-col gap-4" data-api-unique-id='employeelistview-r689dd85f74c1ef77-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            {/* Primary Filter Row */}
            <div className="flex flex-wrap items-center gap-3" data-api-unique-id='employeelistview-r8121071c15a9d8ef-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <div className="flex-1 min-w-[280px]" data-api-unique-id='employeelistview-rf2b5e85f23167724-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <div className="relative group" data-api-unique-id='employeelistview-r1db58df5a4932c27-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" data-api-unique-id='employeelistview-r2105f79c9d7ed3b2-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  <Input className="h-10 pl-10 pr-4 bg-card border-input focus:ring-1 focus:ring-primary font-medium" placeholder="Search Code, Name, or National ID..." value={filterState.keyword} onChange={e => handlers.handleFilterChange('keyword', e.target.value)} data-api-unique-id='employeelistview-rae9bc2e3bd2c64a4-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                </div>
              </div>

              <div className="w-[180px] flex-shrink-0" data-api-unique-id='employeelistview-r0ec29449e86746f1-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Select value={filterState.department || '_all'} onValueChange={val => handlers.handleFilterChange('department', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-r74af6a5bda6587cc-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectTrigger className="h-10 bg-card border-input px-4 font-medium" data-api-unique-id='employeelistview-rac9bda0f5700a580-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectValue placeholder="All Departments" data-api-unique-id='employeelistview-r7b3361d5d677b553-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='employeelistview-r7fa173659f3d01de-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectItem value="_all" data-api-unique-id='employeelistview-r6a7bfce9e2ba7f22-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>All Departments</SelectItem>
                    {filterOptions.departments.map((dept, index) => <SelectItem key={dept} value={dept} data-api-unique-id='employeelistview-rad0ffcdc3741bc2a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`filterOptions.departments-${index}-$item`} data-api-map-var-name='dept'>{dept}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[180px] flex-shrink-0" data-api-unique-id='employeelistview-r88e3d1024a349499-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Select value={filterState.position || '_all'} onValueChange={val => handlers.handleFilterChange('position', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-r394babf64c737c1b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectTrigger className="h-10 bg-card border-input px-4 font-medium" data-api-unique-id='employeelistview-r933e7e11ed9a5029-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectValue placeholder="All Positions" data-api-unique-id='employeelistview-r8405289fedbcf9c6-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='employeelistview-re9aa3aa4178122a3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectItem value="_all" data-api-unique-id='employeelistview-r0fce5de086d572b7-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>All Positions</SelectItem>
                    {filterOptions.positions.map((pos, index) => <SelectItem key={pos} value={pos} data-api-unique-id='employeelistview-r6e63b6745a78ceee-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`filterOptions.positions-${index}-$item`} data-api-map-var-name='pos'>{pos}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[180px] flex-shrink-0" data-api-unique-id='employeelistview-r7e8269809c096c6a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Select value={filterState.shiftId || '_all'} onValueChange={val => handlers.handleFilterChange('shiftId', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-r1dbc922c583ab233-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectTrigger className="h-10 bg-card border-input px-4 font-medium" data-api-unique-id='employeelistview-rb7110ed8a155ff44-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectValue placeholder="All Shifts" data-api-unique-id='employeelistview-r5b69140c742e2a23-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='employeelistview-ra1c82f7e04efb34d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectItem value="_all" data-api-unique-id='employeelistview-r89a1033ade5a47d5-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>All Shifts</SelectItem>
                    {filterOptions.shifts.map((shift, index) => <SelectItem key={shift.id} value={shift.id} data-api-unique-id='employeelistview-rc05b7c87333846ef-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`filterOptions.shifts-${index}-name`} data-api-map-var-name='shift'>{shift.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[160px] flex-shrink-0" data-api-unique-id='employeelistview-rbf92b579bf760bdd-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Select value={filterState.status || '_all'} onValueChange={val => handlers.handleFilterChange('status', val === '_all' ? '' : val)} data-api-unique-id='employeelistview-rbc2fb60427c3f1b7-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectTrigger className="h-10 bg-card border-input px-4 font-medium" data-api-unique-id='employeelistview-rd4c5b1b88a3769fb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectValue placeholder="Status" data-api-unique-id='employeelistview-r61293e51fe8ae740-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='employeelistview-rb7e0cb6d832027e9-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectItem value="_all" data-api-unique-id='employeelistview-r8e9e8d40ebe94f62-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>All Statuses</SelectItem>
                    {Object.entries(employeeStatusLabels).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='employeelistview-r3edbada83183f253-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>{label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Logical Switches & Apply Button */}
            <div className="flex flex-wrap items-center justify-between border-t border-border/50 pt-4 gap-4" data-api-unique-id='employeelistview-r2830d14ffe4f1c16-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <div className="flex items-center gap-8" data-api-unique-id='employeelistview-rbb5bee4ecb170ff9-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <label className="flex items-center gap-3 cursor-pointer group select-none" data-api-unique-id='employeelistview-rfc4f2edae027117f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <div className="relative flex items-center justify-center" data-api-unique-id='employeelistview-rc0c4cbba475918da-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <input type="checkbox" className="peer h-5 w-5 appearance-none rounded-sm border-2 border-input bg-card checked:bg-primary checked:border-primary transition-all" checked={filterState.missingQrCode} onChange={e => handlers.handleFilterChange('missingQrCode', e.target.checked)} data-api-unique-id='employeelistview-rf694d0ee07142461-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                    <div className="absolute text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none scale-75 transition-transform" data-api-unique-id='employeelistview-rc246eafc3e7e0e8a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" data-api-unique-id='employeelistview-r6e44c75c8c2cff6d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" data-api-unique-id='employeelistview-r6ed520c73cf40e57-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                      </svg>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors" data-api-unique-id='employeelistview-r27b29f387bf3a2da-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Missing QR Protocol</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group select-none" data-api-unique-id='employeelistview-rf28c6760869b5247-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <div className="relative flex items-center justify-center" data-api-unique-id='employeelistview-r29126eb8762ecf0c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <input type="checkbox" className="peer h-5 w-5 appearance-none rounded-sm border-2 border-input bg-card checked:bg-primary checked:border-primary transition-all" checked={filterState.unlinkedAccount} onChange={e => handlers.handleFilterChange('unlinkedAccount', e.target.checked)} data-api-unique-id='employeelistview-rbde0e1e4ffcdef30-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                    <div className="absolute text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none scale-75 transition-transform" data-api-unique-id='employeelistview-r7ad4d3a5a0dbe9f8-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" data-api-unique-id='employeelistview-rdcff905d02b1fb75-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" data-api-unique-id='employeelistview-r6223e1ba79bac5f3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                      </svg>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors" data-api-unique-id='employeelistview-r6525ae1aa442a70d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>System Link Offline</span>
                </label>
              </div>

              <div className="flex items-center gap-2" data-api-unique-id='employeelistview-r8526bde113617ba6-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <Button variant="ghost" className="text-muted-foreground hover:text-destructive hover:bg-destructive/5 h-10 px-4 font-medium" onClick={handlers.handleClearFilters} data-api-unique-id='employeelistview-ra05739bbf584808a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  Reset Parameters
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 font-bold shadow-md flex items-center gap-2" onClick={handlers.handleApplyFilters} data-api-unique-id='employeelistview-r01cc8f7cd51b92fb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <Settings2 className="h-4 w-4" data-api-unique-id='employeelistview-r099ff4b42ea5a2e7-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  Execute Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Data Grid Module - The Matrix */}
      <section data-controller-name="Personnel Data Matrix" className="container mx-auto px-8 py-6" data-api-unique-id='employeelistview-ref82f275220a0b76-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
        <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden min-h-[500px] flex flex-col" data-api-unique-id='employeelistview-rdedd4574a1a21589-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
          {loading ? <div className="flex-1 flex flex-col items-center justify-center bg-muted/5 gap-4" data-api-unique-id='employeelistview-r1543759a2eb1a223-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" data-api-unique-id='employeelistview-r18dcd5f7dcdadfe0-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              <div className="space-y-1 text-center" data-api-unique-id='employeelistview-r6a0ebc7312b9caec-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <p className="text-sm font-bold text-foreground tracking-widest uppercase" data-api-unique-id='employeelistview-r18cecb74c7d47d8f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Querying Central Hub</p>
                <p className="text-xs text-muted-foreground" data-api-unique-id='employeelistview-rf5c47df10e8402bf-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Synchronizing records with industrial core...</p>
              </div>
            </div> : list.length === 0 ? <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 text-muted-foreground bg-muted/5" data-api-unique-id='employeelistview-r7a2846f91c5a5d56-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <div className="p-4 bg-muted rounded-full" data-api-unique-id='employeelistview-r911b9111c4ab4cd3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <AlertCircle className="h-12 w-12 opacity-40" data-api-unique-id='employeelistview-ra8644da5cb9d640e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              </div>
              <div className="text-center" data-api-unique-id='employeelistview-ra9bb9171002225ab-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <p className="text-xl font-bold text-foreground" data-api-unique-id='employeelistview-r0f7ae03129a54410-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Zero Records Found</p>
                <p className="text-sm max-w-xs mx-auto mt-1" data-api-unique-id='employeelistview-rb71aefb863a1d84e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>No personnel matches the current filter matrix. Adjust parameters or reset.</p>
              </div>
              <Button variant="outline" onClick={handlers.handleClearFilters} className="mt-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-api-unique-id='employeelistview-rd828b3e2ac9b2c4f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                Flush Filters
              </Button>
            </div> : <div className="overflow-x-auto" data-api-unique-id='employeelistview-r474c9ffd00d65c80-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <Table data-api-unique-id='employeelistview-r3a91a90a6371ad6e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <TableHeader data-api-unique-id='employeelistview-r9b63e1672c16a219-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <TableRow className="bg-muted/50 border-b border-border hover:bg-muted/50" data-api-unique-id='employeelistview-rd051c7c92aaf59ef-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <TableHead className="w-[320px] h-12 px-6 font-bold text-foreground uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-r2b4b320ef71d5e30-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Employee Profile & ID</TableHead>
                    <TableHead className="w-[200px] px-6 font-bold text-foreground uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-r2c0e7b2cbcd09a2f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Security State</TableHead>
                    <TableHead className="w-[220px] px-6 font-bold text-foreground uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-r977e099e11ac2b82-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Organizational Unit</TableHead>
                    <TableHead className="w-[220px] px-6 font-bold text-foreground uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-re54cbcb3f2503fe3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Shift Schedule</TableHead>
                    <TableHead className="w-[180px] px-6 font-bold text-foreground uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-rc4fc1ebfc0aaa9c6-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Financial Data</TableHead>
                    <TableHead className="w-[150px] px-6 font-bold text-foreground text-center uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-r18fdcf1244a0fbda-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Status</TableHead>
                    <TableHead className="w-[120px] px-6 font-bold text-foreground text-right uppercase text-[11px] tracking-wider" data-api-unique-id='employeelistview-r43dfa5076fe0b4a2-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='employeelistview-r1d4ed2f5b64338bf-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  {list.map((emp, index) => <TableRow key={emp.employeeId} className="border-b border-border/50 hover:bg-accent/5 transition-colors group" data-api-unique-id='employeelistview-r68432cfaeda96d6f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                      <TableCell className="px-6 py-4" data-api-unique-id='employeelistview-r2087722e0987a356-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        <div className="flex items-center gap-4" data-api-unique-id='employeelistview-ra6208a0d1c75c7aa-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                          <div className="h-11 w-11 rounded-lg overflow-hidden bg-muted border border-border shrink-0" data-api-unique-id='employeelistview-rdf2b7637e94ce51b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <EditableImg propKey={`emp_avatar_${emp.employeeId}`} keywords={emp.profileImageUrl || "industrial worker avatar"} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-300" data-api-unique-id='employeelistview-r3339c711f5b539c6-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          </div>
                          <div className="flex flex-col min-w-0" data-api-unique-id='employeelistview-rca6922c0496ee276-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <span className="font-bold text-foreground truncate text-sm" data-api-unique-id='employeelistview-rad38b91eb412601c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-fullName`} data-api-map-var-name='emp'>
                              {emp.fullName}
                            </span>
                            <div className="flex items-center gap-1.5 mt-0.5" data-api-unique-id='employeelistview-rd84fbd75c22c7278-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                              <span className="text-[10px] font-mono font-bold bg-muted px-1.5 py-0.5 rounded text-muted-foreground uppercase tracking-tight" data-api-unique-id='employeelistview-r517cef9490bed2ee-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-employeeCode`} data-api-map-var-name='emp'>
                                ID: {emp.employeeCode}
                              </span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-6" data-api-unique-id='employeelistview-re470905aaffc3784-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        <div className="flex flex-col gap-1.5" data-api-unique-id='employeelistview-r6a480288afdaf71e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                          <div className="flex items-center gap-2 group/status" data-api-unique-id='employeelistview-rb1dae5bd2bc23ece-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            {emp.hasLinkedAccount ? <ShieldCheck className="h-3.5 w-3.5 text-primary" data-api-unique-id='employeelistview-r7c7a5daabc2d48cb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' /> : <ShieldAlert className="h-3.5 w-3.5 text-destructive animate-pulse" data-api-unique-id='employeelistview-rb180e5c391eb4184-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />}
                            <span className={cn("text-xs font-semibold", emp.hasLinkedAccount ? "text-foreground" : "text-destructive")} data-api-unique-id='employeelistview-rc37e0c33cc4d99e3-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                              {emp.hasLinkedAccount ? emp.accountStatus ? accountStatusLabels[emp.accountStatus] : 'Linked' : 'Link Required'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2" data-api-unique-id='employeelistview-r402c7c3bdcf8c580-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <QrCode className={cn("h-3.5 w-3.5", emp.hasQrCode ? "text-primary" : "text-muted-foreground/40")} data-api-unique-id='employeelistview-r30a01ac0d8e85052-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                            <span className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground" data-api-unique-id='employeelistview-ra405390fc438765a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                              QR: {emp.hasQrCode ? 'Validated' : 'Pending'}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-6" data-api-unique-id='employeelistview-rff4635057f492523-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        <div className="flex flex-col gap-0.5" data-api-unique-id='employeelistview-rfb6dd590bbef6bff-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                          <span className="text-sm font-bold flex items-center gap-2 text-foreground" data-api-unique-id='employeelistview-r4c6d821339730d09-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-department`} data-api-map-var-name='emp'>
                            <LayoutGrid className="h-3.5 w-3.5 text-primary/60" data-api-unique-id='employeelistview-r6b43e5a3ee34816a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                            {emp.department}
                          </span>
                          <span className="text-xs text-muted-foreground font-medium pl-5.5" data-api-unique-id='employeelistview-ra65ab36f7d035acc-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-position`} data-api-map-var-name='emp'>{emp.position}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-6" data-api-unique-id='employeelistview-rfa5327079b9d658c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        {emp.shift ? <div className="flex flex-col gap-0.5" data-api-unique-id='employeelistview-r9857fec008068810-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <span className="text-sm font-bold flex items-center gap-2 text-foreground" data-api-unique-id='employeelistview-r283546fc08ceadbf-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-shift.shiftName`} data-api-map-var-name='emp'>
                              <Clock className="h-3.5 w-3.5 text-accent-foreground/60" data-api-unique-id='employeelistview-r173b75db51d6e253-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                              {emp.shift.shiftName}
                            </span>
                            <span className="text-xs font-mono text-muted-foreground pl-5.5" data-api-unique-id='employeelistview-r9c3583b2acb3705c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' data-api-bind-info={`list-${index}-shift.startTime`} data-api-map-var-name='emp'>{emp.shift.startTime} - {emp.shift.endTime}</span>
                          </div> : <div className="flex items-center gap-2 text-destructive" data-api-unique-id='employeelistview-r74946c8619b6fc4b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <AlertCircle className="h-3.5 w-3.5" data-api-unique-id='employeelistview-rffce8131f46a7b29-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                            <span className="text-xs font-bold italic uppercase tracking-tighter" data-api-unique-id='employeelistview-r269f3a34cb3162e1-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>No Duty Cycle</span>
                          </div>}
                      </TableCell>
                      <TableCell className="px-6" data-api-unique-id='employeelistview-r54f5a2b3657268ef-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        <div className="flex items-center gap-2" data-api-unique-id='employeelistview-r748a3112ab04fa94-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                          <span className="font-mono font-bold text-sm bg-muted/30 px-2 py-1 rounded border border-border/50" data-api-unique-id='employeelistview-r9d0921a9e45ba9fe-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            {salaryVisible[emp.employeeId] ? `$${emp.baseSalary.toLocaleString(undefined, {
                        minimumFractionDigits: 2
                      })}` : '••••••••'}
                          </span>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all" onClick={() => handlers.toggleSalaryVisibility(emp.employeeId)} data-api-unique-id='employeelistview-r2bb7e4b68fbd88e1-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            {salaryVisible[emp.employeeId] ? <EyeOff className="h-4 w-4" data-api-unique-id='employeelistview-r4bdda20ff522be7d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' /> : <Eye className="h-4 w-4" data-api-unique-id='employeelistview-r4bf81e46ee1a5f36-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 text-center" data-api-unique-id='employeelistview-r97750e554ecd39db-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        {(() => {
                    const config = getStatusConfig(emp.status);
                    return <Badge className={cn("inline-flex items-center gap-1.5 rounded-sm font-black text-[10px] uppercase px-2.5 py-1 border-none shadow-sm", config.className)} data-api-unique-id='employeelistview-r18a654670a11d6b4-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                              <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} data-api-unique-id='employeelistview-r6bf5c377f4c23778-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                              {employeeStatusLabels[emp.status]}
                            </Badge>;
                  })()}
                      </TableCell>
                      <TableCell className="px-6 text-right" data-api-unique-id='employeelistview-r04a94251c40a3d94-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                        <div className="flex justify-end items-center gap-1" data-api-unique-id='employeelistview-r5f3e9069078544bd-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-primary hover:text-primary-foreground rounded-md transition-all" title="Personnel Profile" onClick={() => handlers.navigateToDetail(emp.employeeId)} data-api-unique-id='employeelistview-rf9bed83a57408deb-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <User className="h-4.5 w-4.5" data-api-unique-id='employeelistview-r66813b7263d3d51a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-primary hover:text-primary-foreground rounded-md transition-all" title="Modify Record" onClick={() => handlers.navigateToEdit(emp.employeeId)} data-api-unique-id='employeelistview-r2d402ba15f942178-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <Settings2 className="h-4.5 w-4.5" data-api-unique-id='employeelistview-r29c550f24bc50295-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-all" title="Attendance Logs" onClick={() => handlers.navigateToAttendance(emp.employeeId)} data-api-unique-id='employeelistview-r5deb681926d99b6b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <History className="h-4.5 w-4.5" data-api-unique-id='employeelistview-r9ef8ae3f15079f59-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          </Button>
                          <div className="w-px h-6 bg-border mx-1" data-api-unique-id='employeelistview-r8ad97c8be1fdc007-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-secondary hover:text-secondary-foreground rounded-md" onClick={() => handlers.openStatusDialog(emp.employeeId, emp.status)} data-api-unique-id='employeelistview-ra31803a1a32f3672-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>
                            <MoreVertical className="h-4.5 w-4.5" data-api-unique-id='employeelistview-r7b69d6668cb14c1a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1' />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
            </div>}
        </div>
      </section>

      {/* 4. Footer & Pagination Module - Rigid Alignment */}
      <section data-controller-name="Matrix Navigation Controls" className="bg-card border-t border-border mt-auto sticky bottom-0 z-10" data-api-unique-id='employeelistview-rdf20e86a9e2aff63-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
        <div className="container mx-auto px-8 py-4" data-api-unique-id='employeelistview-r833eab6da8abd24a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='employeelistview-r081f3fa4c656ce0e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            <div className="flex items-center gap-4" data-api-unique-id='employeelistview-rb56c5a095c395851-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest" data-api-unique-id='employeelistview-r4190134a55f97aad-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                Data Stream: <span className="text-foreground" data-api-unique-id='employeelistview-r2b9a75530502cb6a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>{(page - 1) * pageSize + (list.length > 0 ? 1 : 0)}-{(page - 1) * pageSize + list.length}</span> / <span className="text-primary" data-api-unique-id='employeelistview-ree905eab72bdc4a7-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>{total}</span>
              </span>
              <div className="h-4 w-px bg-border" data-api-unique-id='employeelistview-ra96116f522767c04-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              <div className="flex items-center gap-2" data-api-unique-id='employeelistview-r47f1845ec082b2ac-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <span className="text-[10px] font-black text-muted-foreground uppercase" data-api-unique-id='employeelistview-r82a1f77e3bc19753-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Page Size</span>
                <Select value={pageSize.toString()} onValueChange={val => {
                handlers.setPageSize(Number(val));
                handlers.setPage(1);
              }} data-api-unique-id='employeelistview-r9c257f15b9dff512-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectTrigger className="h-8 w-[90px] bg-background text-xs font-bold border-border rounded-sm" data-api-unique-id='employeelistview-r56ded8757e0ec561-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectValue data-api-unique-id='employeelistview-r3827cc70d08cf583-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  </SelectTrigger>
                  <SelectContent className="rounded-sm" data-api-unique-id='employeelistview-r193d6bf9b07866a0-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                    <SelectItem value="20" data-api-unique-id='employeelistview-rf80f9bd2b24129ef-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>20 / pg</SelectItem>
                    <SelectItem value="50" data-api-unique-id='employeelistview-ra9efa3c6a1a36773-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>50 / pg</SelectItem>
                    <SelectItem value="100" data-api-unique-id='employeelistview-r2953ba56814da5ec-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>100 / pg</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5" data-api-unique-id='employeelistview-r474ad1fabc3b7a08-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <Button variant="outline" size="sm" className="h-9 px-3 bg-card hover:bg-muted border-border font-bold text-xs uppercase" disabled={page <= 1} onClick={() => handlers.setPage(p => p - 1)} data-api-unique-id='employeelistview-r4cdd2649dd648e9b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <ChevronLeft className="h-4 w-4 mr-1" data-api-unique-id='employeelistview-r85cb87b65544f1e4-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                Previous
              </Button>
              <div className="h-9 px-4 flex items-center justify-center bg-primary text-primary-foreground rounded-sm text-xs font-black shadow-sm" data-api-unique-id='employeelistview-rf24691bebce339b7-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                MATRIX PAGE {page}
              </div>
              <Button variant="outline" size="sm" className="h-9 px-3 bg-card hover:bg-muted border-border font-bold text-xs uppercase" disabled={page * pageSize >= total} onClick={() => handlers.setPage(p => p + 1)} data-api-unique-id='employeelistview-rb3e1ccb192cb9377-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                Next
                <ChevronRight className="h-4 w-4 ml-1" data-api-unique-id='employeelistview-r8631185664acb249-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Status Update Dialog */}
      <Dialog open={statusDialogVisible} onOpenChange={handlers.setStatusDialogVisible} data-api-unique-id='employeelistview-rc90d10d23495c730-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
        <DialogContent className="bg-card border-border sm:max-w-[440px] p-0 overflow-hidden" data-api-unique-id='employeelistview-r74ef425493cce3ae-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
          <DialogHeader className="p-6 bg-muted/50 border-b border-border" data-api-unique-id='employeelistview-r3246fba438bd4d81-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            <DialogTitle className="font-header text-xl font-bold flex items-center gap-2" data-api-unique-id='employeelistview-r4f07f15244b26378-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <Settings2 className="h-5 w-5 text-primary" data-api-unique-id='employeelistview-r8d20a60ee0a8ae45-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              Status Override Protocol
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-6" data-api-unique-id='employeelistview-r2b724e47cc45cc98-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            <div className="p-4 bg-accent/10 rounded-md border border-accent/20 flex items-start gap-3" data-api-unique-id='employeelistview-rb7976f12b9692f6d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <ShieldAlert className="h-5 w-5 text-accent-foreground shrink-0 mt-0.5" data-api-unique-id='employeelistview-r6024adad6734cf2b-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
              <div className="space-y-1" data-api-unique-id='employeelistview-rc87ba9bef73f158e-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <p className="text-sm font-bold text-accent-foreground" data-api-unique-id='employeelistview-rc761000c1186de61-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>Operational Security Warning</p>
                <p className="text-xs text-muted-foreground leading-relaxed" data-api-unique-id='employeelistview-r8b4286d869f9f07c-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  Modified status parameters will immediately impact system access keys, payroll calculations, and duty cycle reporting.
                </p>
              </div>
            </div>
            
            <div className="space-y-3" data-api-unique-id='employeelistview-r2accc4f9983c4cf1-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              <label className="text-[11px] font-black text-muted-foreground uppercase tracking-widest block" data-api-unique-id='employeelistview-r7b23edf9ac7a7f82-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                Target Matrix Status
              </label>
              <Select value={newStatus} onValueChange={val => handlers.setNewStatus(val as any)} data-api-unique-id='employeelistview-rb4a110529f528eb2-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                <SelectTrigger className="h-12 bg-background border-input px-4 font-bold text-foreground" data-api-unique-id='employeelistview-ra727f1c8aed7f955-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <SelectValue placeholder="Select Deployment Status" data-api-unique-id='employeelistview-r9272eec800d55246-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='employeelistview-r2b91453da7d7d49f-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  {Object.entries(employeeStatusLabels).map(([key, label], index) => <SelectItem key={key} value={key} className="font-medium" data-api-unique-id='employeelistview-r56e0e39ef5e5ed6d-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="p-6 bg-muted/20 border-t border-border flex items-center gap-3" data-api-unique-id='employeelistview-rc30e29870b8c646a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
            <Button variant="ghost" className="flex-1 text-muted-foreground hover:bg-muted font-bold" onClick={() => handlers.setStatusDialogVisible(false)} disabled={isUpdatingStatus} data-api-unique-id='employeelistview-r5080aeb8397440ff-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              Abort Mission
            </Button>
            <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-black shadow-md h-11" onClick={handlers.handleUpdateStatusConfirm} disabled={!newStatus || isUpdatingStatus} data-api-unique-id='employeelistview-ra1d0e780a4118151-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
              {isUpdatingStatus ? <div className="flex items-center gap-2" data-api-unique-id='employeelistview-rc605503a287b726a-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView'>
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" data-api-unique-id='employeelistview-rb1c005c0c6a61729-s853833231' data-api-unique-page-name='src/backend/components/EmployeeListView' />
                  Updating...
                </div> : "Commit Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};
export default EmployeeListView;