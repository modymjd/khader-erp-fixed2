'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { MyAttendance, MySalary } from '@/frontend/route-params';
import type { 
  GetDashboardDataOutput, 
  NotificationReadStatusType 
} from '@/frontend/actions/EmployeePersonalDashboard';
import { 
  getEmployeeDashboardData, 
  markNotificationAsRead 
} from '@/frontend/actions/EmployeePersonalDashboard';

// Export States
export interface EmployeePersonalDashboardState {
  /** 是否正在加载数据 */
  loading: boolean;
  /** 仪表盘核心业务数据 */
  data: GetDashboardDataOutput | null;
}

// Export Handlers
export interface EmployeePersonalDashboardHandlers {
  /** 标记通知为已读，包含乐观更新逻辑 */
  handleNotificationClick: (id: string, currentStatus: NotificationReadStatusType) => Promise<void>;
  /** 导航至考勤详情页 */
  handleViewAttendance: () => void;
  /** 导航至工资详情页 */
  handleViewSalary: () => void;
  /** 重新获取仪表盘数据 */
  fetchDashboardData: () => Promise<void>;
}

export const useEmployeePersonalDashboard = (): {
  state: EmployeePersonalDashboardState;
  handlers: EmployeePersonalDashboardHandlers;
} => {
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
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleNotificationClick = useCallback(async (id: string, currentStatus: NotificationReadStatusType) => {
    if (currentStatus === 'READ') return;

    // Optimistic UI update
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        recent_notifications: prev.recent_notifications.map((n) => 
          n.notification_id === id 
            ? { ...n, notification_readStatus: 'READ' } 
            : n
        )
      };
    });

    try {
      await markNotificationAsRead({ notification_id: id });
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

  return {
    state: {
      loading,
      data,
    },
    handlers: {
      handleNotificationClick,
      handleViewAttendance,
      handleViewSalary,
      fetchDashboardData,
    },
  };
};
