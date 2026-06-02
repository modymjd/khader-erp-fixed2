'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { MyAttendance, MySalary } from '@/frontend/route-params';
import type { GetDashboardDataOutput, AttendanceStatusType, NotificationReadStatusType } from '@/frontend/actions/EmployeePersonalDashboard';
import { getEmployeeDashboardData, markNotificationAsRead } from '@/frontend/actions/EmployeePersonalDashboard';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// ===== 枚举映射 =====
const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatusType, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ABSENT: 'Absent',
  EARLY_LEAVE: 'Early Leave'
};
const NOTIFICATION_READ_STATUS_LABELS: Record<NotificationReadStatusType, string> = {
  UNREAD: 'Unread',
  READ: 'Read'
};

// Fallback mapping for notification types since it comes as string
const NOTIFICATION_TYPE_LABELS: Record<string, string> = {
  LOW_STOCK: 'Low Stock',
  PAYMENT_DUE: 'Payment Due',
  ATTENDANCE_EXCEPTION: 'Attendance Exception',
  SECURITY_ALERT: 'Security Alert',
  GENERAL: 'General'
};

// Formatter to ensure stable rendering of time and date
const formatTime = (isoString: string | null) => {
  if (!isoString) return '--:--';
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
};
const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
};
export default function EmployeePersonalDashboardPage() {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<GetDashboardDataOutput | null>(null);

  // ===== Handlers =====
  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await getEmployeeDashboardData({});
      setData(result);
    } catch (error) {
      // RPC framework handles 401/403 and shows toast
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);
  const handleNotificationClick = useCallback(async (id: string, currentStatus: NotificationReadStatusType) => {
    if (currentStatus === 'READ') return;

    // Optimistic UI update
    setData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        recent_notifications: prev.recent_notifications.map((n, index) => n.notification_id === id ? {
          ...n,
          notification_readStatus: 'READ'
        } : n)
      };
    });
    try {
      await markNotificationAsRead({
        notification_id: id
      });
    } catch (error) {
      // Revert optimistic update on failure by refetching
      fetchDashboardData();
    }
  }, [fetchDashboardData]);
  const handleViewAttendance = useCallback(() => {
    if (!data) return;
    MyAttendance.navigateToWithMonth(router, {
      month: data.navigation_currentMonth
    });
  }, [router, data]);
  const handleViewSalary = useCallback(() => {
    if (!data) return;
    MySalary.navigateToWithPeriod(router, {
      periodYear: String(data.navigation_periodYear),
      periodMonth: String(data.navigation_periodMonth)
    });
  }, [router, data]);

  // ===== Effects =====
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rba6173f835acbf3a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <Skeleton data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rffeaa8d4f8bd43a9-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r3670fae3598f0f0c-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-ra33e272d81e24680-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' />
        <Skeleton data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r5d96d0c83ebf422b-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' />
      </div>;
  }
  if (!data) {
    return <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r07ffc4d898c52a61-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r8da3bf116e8179f2-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rbcf8e01a5ee9d6c1-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r5bedc01e4ae8c8b0-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Dashboard data is currently unavailable.</p>
          </CardContent>
        </Card>
      </div>;
  }
  const {
    identity,
    today_attendance,
    month_salary,
    month_attendance_summary,
    recent_notifications
  } = data;
  return <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rb8f3831ecff4dd0b-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
      {/* 1. Identity & Telemetry Header */}
      <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rb6d1bfaac538c9ca-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-reebf92544519be92-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rab9ddcbf46da9f79-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Welcome</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r2d3c1aeb54f98dc6-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r9c8e3e4dc569d180-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{identity?.employee_fullName}</p>
          <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r45f08cfe96e78a2c-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{identity?.employee_position}</p>
          <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r93b45c0bb3a1db9a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{identity?.employee_department}</p>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r289839572fd394b8-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-re6659303ab9ec313-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Active Shift:</p>
            <Badge variant="outline" data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r6307aa2b85768686-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{identity?.shift_name}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* 2. Live Operations: Today's Attendance */}
      <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r0d521639dafe7bfe-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-re17a1e1c6581f875-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r49ff0d0593a5d0f4-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Today's Telemetry</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r98a8d9669fa644b7-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r3b85362cc9c1c991-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rca482799ebaeff8e-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>IN</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r36083c293ba8d968-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{formatTime(today_attendance?.attendance_checkInAt)}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-refa5db6cc5a3983e-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r333cf3150a3f30c6-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>OUT</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-re94d5ac0bff2bd0d-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{formatTime(today_attendance?.attendance_checkOutAt)}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r2451d39029c14bb1-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rb1ed9f734bcbe43a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Current Status:</p>
            <Badge variant={today_attendance?.attendance_status === 'PRESENT' ? 'default' : 'secondary'} data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r9fdccc2ac34ac1bc-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
              {today_attendance?.attendance_status ? ATTENDANCE_STATUS_LABELS[today_attendance.attendance_status] : 'Pending'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* 3. Financial Telemetry: Month Salary Estimate */}
      <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r5b03ab09d180eef5-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rf189b27c5f61b04a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-re6c99958da529bb5-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Current Period Projections</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r4a23f7af624949ae-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r47ccfcba409731bd-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r6c37a75a6e9cc0cb-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Base</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r34c4d80e9a03d558-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_salary?.employee_baseSalary}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rf7e6701ef9fb3566-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r7a172723b16ab6a4-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Deductions</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r0f8700491f9df7db-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>-{month_salary?.payroll_totalDeductions}</p>
          </div>
          <hr data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r1da909de92bb2349-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' />
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r99d8022545acd5de-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r49e82d98ecd42406-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Est. Net</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-ref8294c4c03898af-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_salary?.payroll_finalSalary}</p>
          </div>
          <Button variant="default" onClick={handleViewSalary} data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r1a3df65ec2652215-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            View Salary
          </Button>
        </CardContent>
      </Card>

      {/* 4. Monthly Operational Presence */}
      <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r49c8090b55eaf7ad-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r59d7b6daada15253-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r3d077dbb519cf948-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>Monthly Attendance Analytics</CardTitle>
        </CardHeader>
        <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rc76e6d8f99382881-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r34f39137aa39bc9f-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r31b6a610607445b8-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>PRESENT</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r6dfcb7dc28632994-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_attendance_summary?.summary_presentDays}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rd833a5ea71c7aad7-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r4e37f1560cee5f7c-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>LATE</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rf4260bcc265b109a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_attendance_summary?.summary_lateDays}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r91da6c546e400ca3-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rdd68dc1f56e35083-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>ABSENT</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rc55bfbac02c4aa13-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_attendance_summary?.summary_absenceDays}</p>
          </div>
          <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r069b8cf258dffe07-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r972e993e9a2cc0f7-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>EARLY LEAVE</p>
            <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rfb6d320118a1f757-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>{month_attendance_summary?.summary_earlyLeaveDays}</p>
          </div>
          <Button variant="default" onClick={handleViewAttendance} data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r0d8f1477dba076e0-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            View Attendance
          </Button>
        </CardContent>
      </Card>

      {/* 5. System Logs & Alerts */}
      <Card data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r58db159e91fe7d42-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r497d1324223a0ada-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r7f36d4e4946d78d5-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>System Communications</CardTitle>
          <Badge variant="secondary" data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r08819a1b5e9f0949-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
            {recent_notifications.filter(n => n.notification_readStatus === 'UNREAD').length} Unread
          </Badge>
        </CardHeader>
        <CardContent data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rd814abe7f646a0ec-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
          {recent_notifications.length === 0 ? <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-ref142645d47e6cb0-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>No recent communications.</p> : <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r14862269dc83ad72-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic'>
              {recent_notifications.map((notification, index) => <button key={notification.notification_id} onClick={() => handleNotificationClick(notification.notification_id, notification.notification_readStatus)} disabled={notification.notification_readStatus === 'READ'} data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rb33aa5b4bc013d9a-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                  <div data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-re3bc2dd3fe13c27f-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={notification.notification_readStatus === 'UNREAD' ? 'default' : 'outline'} data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-ra8211fa708791fed-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      {NOTIFICATION_READ_STATUS_LABELS[notification.notification_readStatus]}
                    </Badge>
                    <Badge variant="outline" data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rdd7dbe82d8cba811-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      {NOTIFICATION_TYPE_LABELS[notification.notification_type] || notification.notification_type}
                    </Badge>
                  </div>
                  <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rd4f5742a3921b929-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(notification.notification_createdAt)}</p>
                  <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-rae1eb5e44ce1e94c-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`recent_notifications-${index}-notification_title`} data-api-map-var-name='notification'>{notification.notification_title}</p>
                  <p data-api-unique-id='employeepersonaldashboardview-skeleton-with-logic-r848735ccedb89942-s1725473696' data-api-unique-page-name='src/frontend/components/EmployeePersonalDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`recent_notifications-${index}-notification_message`} data-api-map-var-name='notification'>{notification.notification_message}</p>
                </button>)}
            </div>}
        </CardContent>
      </Card>
    </div>;
}