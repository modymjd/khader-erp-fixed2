'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AttendanceRecords, EmployeeDetail } from '@/backend/route-params';

// Types
import type { AttendanceStatus, AttendanceMethod, AttendanceItem, AttendanceExceptionItem, ShiftOption, DashboardStats, GetTodayAttendanceListInput } from '@/backend/actions/AttendanceDashboard';

// Actions
import { getDashboardStats, getShiftOptions, getTodayAttendanceList, getExceptionsList, processCheckIn, processCheckOut, addAttendanceNote, escalateException, escalateAllExceptions, searchEmployees } from '@/backend/actions/AttendanceDashboard';

// Shadcn UI components
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};

const METHOD_LABELS: Record<AttendanceMethod, string> = {
  MANUAL: 'Manual',
  QR: 'QR Code',
  SELF_SERVICE: 'Self Service'
};

export default function AttendanceDashboardPage() {
  const router = useRouter();

  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [shifts, setShifts] = useState<ShiftOption[]>([]);
  const [exceptions, setExceptions] = useState<AttendanceExceptionItem[]>([]);
  const [attendanceList, setAttendanceList] = useState<AttendanceItem[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 20;

  const [identifier, setIdentifier] = useState('');
  const [actionType, setActionType] = useState<'CHECK_IN' | 'CHECK_OUT'>('CHECK_IN');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isListLoading, setIsListLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const loadDashboard = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [statsData, exceptionsData, shiftsData] = await Promise.all([
        getDashboardStats(),
        getExceptionsList(),
        getShiftOptions()
      ]);
      setStats(statsData.stats);
      setExceptions(exceptionsData.exceptions);
      setShifts(shiftsData.shifts);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load dashboard');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const loadList = useCallback(async (page: number) => {
    setIsListLoading(true);
    try {
      const data = await getTodayAttendanceList({ page, page_size: pageSize });
      setAttendanceList(data.list);
      setTotalRecords(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load attendance list');
    } finally {
      setIsListLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
    loadList(1);
  }, [loadDashboard, loadList]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    try {
      const res = await searchEmployees({ query });
      setSearchResults(res.employees);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSearching(false);
    }
  };

  const submitAttendance = async (empIdentifier: string, method: AttendanceMethod) => {
    setIsSubmitting(true);
    try {
      if (actionType === 'CHECK_IN') {
        await processCheckIn({ identifier: empIdentifier, method });
        toast.success('Check-in successful');
      } else {
        await processCheckOut({ identifier: empIdentifier, method });
        toast.success('Check-out successful');
      }
      setIdentifier('');
      setSearchQuery('');
      setSearchResults([]);
      loadDashboard();
      loadList(currentPage);
    } catch (error: any) {
      toast.error(error.message || 'Operation failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Attendance Control Center</h1>
          <p className="text-muted-foreground">{currentTime.toLocaleString()}</p>
        </div>
        <Button variant="outline" onClick={loadDashboard} disabled={isRefreshing}>
          {isRefreshing ? 'Refreshing...' : 'Refresh Dashboard'}
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats?.present_count || 0}</div>
            <p className="text-xs text-muted-foreground">PRESENT</p>
          </CardContent>
        </Card>
        <Card className="bg-orange-500/5 border-orange-500/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats?.late_count || 0}</div>
            <p className="text-xs text-muted-foreground">LATE</p>
          </CardContent>
        </Card>
        <Card className="bg-red-500/5 border-red-500/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats?.absent_count || 0}</div>
            <p className="text-xs text-muted-foreground">ABSENT</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-500/5 border-yellow-500/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats?.early_leave_count || 0}</div>
            <p className="text-xs text-muted-foreground">EARLY LEAVE</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Register Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex bg-muted p-1 rounded-lg">
              <Button 
                variant={actionType === 'CHECK_IN' ? 'default' : 'ghost'} 
                className="flex-1" 
                onClick={() => setActionType('CHECK_IN')}
              >
                Check In
              </Button>
              <Button 
                variant={actionType === 'CHECK_OUT' ? 'default' : 'ghost'} 
                className="flex-1" 
                onClick={() => setActionType('CHECK_OUT')}
              >
                Check Out
              </Button>
            </div>

            <Tabs defaultValue="qr">
              <TabsList className="w-full">
                <TabsTrigger value="qr" className="flex-1">QR Scan / Code</TabsTrigger>
                <TabsTrigger value="manual" className="flex-1">Manual Search</TabsTrigger>
              </TabsList>
              
              <TabsContent value="qr" className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Scan QR or Enter Code</label>
                  <div className="flex space-x-2">
                    <Input 
                      placeholder="EMP-XXX or QR-XXX" 
                      value={identifier} 
                      onChange={(e) => setIdentifier(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && submitAttendance(identifier, 'QR')}
                    />
                    <Button onClick={() => submitAttendance(identifier, 'QR')} disabled={isSubmitting || !identifier}>
                      Submit
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Tip: Use a QR scanner to auto-fill this field.</p>
                </div>
              </TabsContent>

              <TabsContent value="manual" className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search Employee by Name</label>
                  <Input 
                    placeholder="Type name..." 
                    value={searchQuery} 
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                  <div className="border rounded-md max-h-60 overflow-y-auto">
                    {isSearching && <div className="p-4 text-center text-sm">Searching...</div>}
                    {!isSearching && searchResults.length === 0 && searchQuery.length >= 2 && (
                      <div className="p-4 text-center text-sm">No employees found</div>
                    )}
                    {searchResults.map((emp) => (
                      <div 
                        key={emp.id} 
                        className="flex items-center justify-between p-2 hover:bg-muted cursor-pointer border-b last:border-0"
                        onClick={() => submitAttendance(emp.employeeCode, 'MANUAL')}
                      >
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={emp.avatar || undefined} />
                            <AvatarFallback>{emp.fullName.substring(0,2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm font-medium">{emp.fullName}</div>
                            <div className="text-xs text-muted-foreground">{emp.employeeCode}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">Select</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Today's Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isListLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center py-10">Loading...</TableCell></TableRow>
                ) : attendanceList.length === 0 ? (
                  <TableRow><TableCell colSpan={5} className="text-center py-10">No records found today</TableCell></TableRow>
                ) : (
                  attendanceList.map((item) => (
                    <TableRow key={item.attendance_id}>
                      <TableCell>
                        <div className="font-medium">{item.employee_name}</div>
                        <div className="text-xs text-muted-foreground">{item.employee_code}</div>
                      </TableCell>
                      <TableCell>{item.check_in_at ? new Date(item.check_in_at).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell>{item.check_out_at ? new Date(item.check_out_at).toLocaleTimeString() : '-'}</TableCell>
                      <TableCell>
                        <Badge variant={item.status === 'PRESENT' ? 'default' : 'destructive'}>
                          {STATUS_LABELS[item.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{METHOD_LABELS[item.method]}</Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
