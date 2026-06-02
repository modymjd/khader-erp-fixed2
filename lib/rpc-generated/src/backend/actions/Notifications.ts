/* Auto-generated */
import { rpcCall } from '@/tools/rpc-client';
type Actions = typeof import('../../../../../src/backend/actions/Notifications');

export const getNotificationList = (...args: Parameters<Actions["getNotificationList"]>) => 
  rpcCall<Awaited<ReturnType<Actions["getNotificationList"]>>>("src.backend.actions.Notifications.getNotificationList", ...args);
export const toggleNotificationReadStatus = (...args: Parameters<Actions["toggleNotificationReadStatus"]>) => 
  rpcCall<Awaited<ReturnType<Actions["toggleNotificationReadStatus"]>>>("src.backend.actions.Notifications.toggleNotificationReadStatus", ...args);
export const markAllNotificationsAsRead = (...args: Parameters<Actions["markAllNotificationsAsRead"]>) => 
  rpcCall<Awaited<ReturnType<Actions["markAllNotificationsAsRead"]>>>("src.backend.actions.Notifications.markAllNotificationsAsRead", ...args);
