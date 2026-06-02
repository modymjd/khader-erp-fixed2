'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Notifications, RawMaterialList, FinalProductList, OrderDetail, AttendanceDashboard } from '@/backend/route-params';
import type { NotificationType, NotificationReadStatus, NotificationItem } from '@/backend/actions/Notifications';
import { getNotificationList, toggleNotificationReadStatus, markAllNotificationsAsRead } from '@/backend/actions/Notifications';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// ===== 枚举映射 =====
const TYPE_LABELS: Record<NotificationType, string> = {
  LOW_STOCK: 'Low Stock',
  PAYMENT_DUE: 'Payment Due',
  ATTENDANCE_EXCEPTION: 'Attendance Exception',
  SECURITY_ALERT: 'Security Alert',
  GENERAL: 'General'
};
const READ_STATUS_LABELS: Record<NotificationReadStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read'
};

// ===== 页面入参 =====
const getParams = Notifications.getParams;
interface FormFields {
  typeFilter: NotificationType | 'ALL';
  readStatusFilter: NotificationReadStatus | 'ALL';
  startDate: string;
  endDate: string;
}
export default function NotificationsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = useMemo(() => getParams(searchParams), [searchParams]);

  // ===== State =====
  const [filters, setFilters] = useState<FormFields>({
    typeFilter: urlParams.type ? urlParams.type as NotificationType : 'ALL',
    readStatusFilter: urlParams.readStatus ? urlParams.readStatus as NotificationReadStatus : 'ALL',
    startDate: '',
    endDate: ''
  });
  const [keyword, setKeyword] = useState('');
  const [localKeyword, setLocalKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [list, setList] = useState<NotificationItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalUnread, setTotalUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const isComposingRef = useRef(false);

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    setPage(1);
  }, []);
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalKeyword(val);
    if (!isComposingRef.current) {
      setKeyword(val);
      setPage(1);
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    setKeyword(localKeyword);
    setPage(1);
  };
  const fetchList = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getNotificationList({
        notification_type: filters.typeFilter === 'ALL' ? undefined : filters.typeFilter,
        read_status: filters.readStatusFilter === 'ALL' ? undefined : filters.readStatusFilter,
        keyword: keyword || undefined,
        start_date: filters.startDate ? new Date(filters.startDate).toISOString() : undefined,
        end_date: filters.endDate ? new Date(filters.endDate).toISOString() : undefined,
        page,
        page_size: pageSize
      });
      setList(res.list);
      setTotal(res.total);
      setTotalUnread(res.total_unread_count);
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  }, [filters, keyword, page, pageSize]);
  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      toast.success('All notifications marked as read');
      fetchList();
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to mark all as read');
    }
  };
  const handleToggleRead = async (id: string, currentStatus: NotificationReadStatus) => {
    try {
      const newStatus: NotificationReadStatus = currentStatus === 'READ' ? 'UNREAD' : 'READ';
      await toggleNotificationReadStatus({
        notification_id: id,
        read_status: newStatus
      });
      fetchList();
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || 'Failed to update status');
    }
  };
  const handleClearFilters = () => {
    setFilters({
      typeFilter: 'ALL',
      readStatusFilter: 'ALL',
      startDate: '',
      endDate: ''
    });
    setLocalKeyword('');
    setKeyword('');
    setPage(1);
  };
  const handleViewRecord = (item: NotificationItem) => {
    if (!item.related_type || !item.related_id) {
      toast.info("No related record detail available.");
      return;
    }
    const typeStr = item.related_type.toLowerCase();
    if (typeStr === 'salesorder') {
      OrderDetail.navigateToWithOrderId(router, {
        orderId: item.related_id
      });
    } else if (typeStr === 'rawmaterial') {
      RawMaterialList.navigateTo(router);
    } else if (typeStr === 'finalproduct') {
      FinalProductList.navigateTo(router);
    } else if (typeStr === 'attendance' || typeStr === 'employee') {
      AttendanceDashboard.navigateTo(router);
    } else {
      toast.info("Viewer not configured for this record type.");
    }
  };

  // ===== Effects =====
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Render Helpers =====
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return <div data-api-unique-id='notificationsview-skeleton-with-logic-re444dd0849dad95b-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
      <header data-api-unique-id='notificationsview-skeleton-with-logic-rb763bc7b90a08020-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-rc906b7c44bc66dae-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <h2 data-api-unique-id='notificationsview-skeleton-with-logic-r9671ee42f0105899-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Notifications</h2>
          <span data-api-unique-id='notificationsview-skeleton-with-logic-r0d168e30358bd961-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Unread: {totalUnread}</span>
        </div>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-r4c3e3e2a1f671f4b-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <Button onClick={handleMarkAllRead} disabled={totalUnread === 0} data-api-unique-id='notificationsview-skeleton-with-logic-rfdfb1db7e13ba1dd-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            Mark All Read
          </Button>
          <Button onClick={fetchList} data-api-unique-id='notificationsview-skeleton-with-logic-r25d84d364e09b611-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            Refresh
          </Button>
        </div>
      </header>

      <section data-api-unique-id='notificationsview-skeleton-with-logic-r9bce18443fbacb63-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-racf9c94c5ee0f293-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <Tabs value={filters.typeFilter} onValueChange={val => handleFormFieldChange('typeFilter', val as NotificationType | 'ALL')} data-api-unique-id='notificationsview-skeleton-with-logic-r3ca21b38ad9f3c02-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            <TabsList data-api-unique-id='notificationsview-skeleton-with-logic-r2a7e187a0ca196e5-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <TabsTrigger value="ALL" data-api-unique-id='notificationsview-skeleton-with-logic-rc3712967ea4a4049-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>All Types</TabsTrigger>
              <TabsTrigger value="LOW_STOCK" data-api-unique-id='notificationsview-skeleton-with-logic-r694bdf35e214aef7-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{TYPE_LABELS.LOW_STOCK}</TabsTrigger>
              <TabsTrigger value="PAYMENT_DUE" data-api-unique-id='notificationsview-skeleton-with-logic-rb0d071c7f7c05002-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{TYPE_LABELS.PAYMENT_DUE}</TabsTrigger>
              <TabsTrigger value="ATTENDANCE_EXCEPTION" data-api-unique-id='notificationsview-skeleton-with-logic-r68f5bbea93466b88-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{TYPE_LABELS.ATTENDANCE_EXCEPTION}</TabsTrigger>
              <TabsTrigger value="SECURITY_ALERT" data-api-unique-id='notificationsview-skeleton-with-logic-r6f9d1ae1db655b85-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{TYPE_LABELS.SECURITY_ALERT}</TabsTrigger>
              <TabsTrigger value="GENERAL" data-api-unique-id='notificationsview-skeleton-with-logic-r5cf8a3cb2fd1e327-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{TYPE_LABELS.GENERAL}</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div data-api-unique-id='notificationsview-skeleton-with-logic-r351054ae3c176ab0-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <Select value={filters.readStatusFilter} onValueChange={val => handleFormFieldChange('readStatusFilter', val as NotificationReadStatus | 'ALL')} data-api-unique-id='notificationsview-skeleton-with-logic-rf69ba2436eff5062-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='notificationsview-skeleton-with-logic-rf56602a19ff6e0e9-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <SelectValue placeholder="Read Status" data-api-unique-id='notificationsview-skeleton-with-logic-r1230216cbbe1a3a9-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='notificationsview-skeleton-with-logic-r8df4590f9afc2d72-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='notificationsview-skeleton-with-logic-r8612f0f081e8ce29-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>All Status</SelectItem>
              <SelectItem value="UNREAD" data-api-unique-id='notificationsview-skeleton-with-logic-rc9e6a66de9f3fd47-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{READ_STATUS_LABELS.UNREAD}</SelectItem>
              <SelectItem value="READ" data-api-unique-id='notificationsview-skeleton-with-logic-r64a14071c2798f2f-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>{READ_STATUS_LABELS.READ}</SelectItem>
            </SelectContent>
          </Select>

          <Input type="date" value={filters.startDate} onChange={e => handleFormFieldChange('startDate', e.target.value)} placeholder="Start Date" data-api-unique-id='notificationsview-skeleton-with-logic-re6e8ec5f55c5aac0-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' />
          <Input type="date" value={filters.endDate} onChange={e => handleFormFieldChange('endDate', e.target.value)} placeholder="End Date" data-api-unique-id='notificationsview-skeleton-with-logic-r3b8c220d8670adf8-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' />

          <Input type="text" value={localKeyword} onChange={handleKeywordChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} placeholder="Search notifications..." data-api-unique-id='notificationsview-skeleton-with-logic-r8cc49c652eb55d75-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' />
        </div>
      </section>

      <section data-api-unique-id='notificationsview-skeleton-with-logic-r91267fd7ab9bd767-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
        <Table data-api-unique-id='notificationsview-skeleton-with-logic-re2b61bc1d68fdd07-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='notificationsview-skeleton-with-logic-re2b6a0608c84ca1c-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            <TableRow data-api-unique-id='notificationsview-skeleton-with-logic-r8aeaa28bcc33d1f5-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <TableHead data-api-unique-id='notificationsview-skeleton-with-logic-r462b35c9374d41c7-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Status & Type</TableHead>
              <TableHead data-api-unique-id='notificationsview-skeleton-with-logic-r44ca44b7fae5b659-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Details</TableHead>
              <TableHead data-api-unique-id='notificationsview-skeleton-with-logic-rfa8d788428146b97-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Related Record</TableHead>
              <TableHead data-api-unique-id='notificationsview-skeleton-with-logic-r4ba34dd077b9563e-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Date & Time</TableHead>
              <TableHead data-api-unique-id='notificationsview-skeleton-with-logic-r85c979b579077f2a-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='notificationsview-skeleton-with-logic-r612f7b7229e9251c-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='notificationsview-skeleton-with-logic-re9f14fc3eacc38dc-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
                <TableCell colSpan={5} data-api-unique-id='notificationsview-skeleton-with-logic-ra987d3d73d4e135b-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
                  <p data-api-unique-id='notificationsview-skeleton-with-logic-r6a18dd7d5e9c2352-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Loading notifications...</p>
                </TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='notificationsview-skeleton-with-logic-r0201a82b91f113f6-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
                <TableCell colSpan={5} data-api-unique-id='notificationsview-skeleton-with-logic-ra43ac05bb13337c5-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
                  <div data-api-unique-id='notificationsview-skeleton-with-logic-rc9ef39946debcbad-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
                    <p data-api-unique-id='notificationsview-skeleton-with-logic-r46f120c47a5ca936-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>No notifications match your filters.</p>
                    <Button onClick={handleClearFilters} data-api-unique-id='notificationsview-skeleton-with-logic-r4332ddfd1cad026f-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Clear Filters</Button>
                  </div>
                </TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.notification_id} data-api-unique-id='notificationsview-skeleton-with-logic-r8b1e72d11aa9fa48-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='notificationsview-skeleton-with-logic-r4441a553cc41a81d-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.read_status === 'UNREAD' && <span data-api-unique-id='notificationsview-skeleton-with-logic-r723d9d841c45c9eb-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>(Unread) </span>}
                    <span data-api-unique-id='notificationsview-skeleton-with-logic-rfe398f6d14d2ae05-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>{TYPE_LABELS[item.notification_type]}</span>
                  </TableCell>
                  <TableCell data-api-unique-id='notificationsview-skeleton-with-logic-r3bbb8b0a090f3020-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                    <strong data-api-unique-id='notificationsview-skeleton-with-logic-r989e501a0bdb7d95-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-notification_title`} data-api-map-var-name='item'>{item.notification_title}</strong>
                    <p data-api-unique-id='notificationsview-skeleton-with-logic-rf6c1a919e5185ab0-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-notification_message`} data-api-map-var-name='item'>{item.notification_message}</p>
                  </TableCell>
                  <TableCell data-api-unique-id='notificationsview-skeleton-with-logic-r460ec3d98adeffea-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.related_type ? <span data-api-unique-id='notificationsview-skeleton-with-logic-r93b021708be8454b-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-related_type`} data-api-map-var-name='item'>{item.related_type} - {item.related_id}</span> : <span data-api-unique-id='notificationsview-skeleton-with-logic-r55bf6d5e63ca62b1-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>-</span>}
                  </TableCell>
                  <TableCell data-api-unique-id='notificationsview-skeleton-with-logic-ra0f454bb73266893-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                    {new Date(item.created_at).toLocaleString()}
                  </TableCell>
                  <TableCell data-api-unique-id='notificationsview-skeleton-with-logic-r28cc7f5cfcb892c3-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="secondary" onClick={() => handleToggleRead(item.notification_id, item.read_status)} data-api-unique-id='notificationsview-skeleton-with-logic-rf622a3f0b837c6c4-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                      Mark as {item.read_status === 'READ' ? 'Unread' : 'Read'}
                    </Button>
                    <Button variant="default" disabled={!item.related_type} onClick={() => handleViewRecord(item)} data-api-unique-id='notificationsview-skeleton-with-logic-rc46a9d5d6d213388-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' data-api-in-loop='1'>
                      View Record
                    </Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </section>

      <footer data-api-unique-id='notificationsview-skeleton-with-logic-r5422af767184e951-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-rf48f0ed003b9136a-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <span data-api-unique-id='notificationsview-skeleton-with-logic-rd0c569caad322027-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Total Records: {total}</span>
        </div>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-r2dc2fe9e436b1b8f-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <Select value={String(pageSize)} onValueChange={val => {
          setPageSize(Number(val));
          setPage(1);
        }} data-api-unique-id='notificationsview-skeleton-with-logic-r9bf6bb25b3658174-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='notificationsview-skeleton-with-logic-r0717d207f6269976-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <SelectValue placeholder="Rows per page" data-api-unique-id='notificationsview-skeleton-with-logic-r5008ece5bb608805-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='notificationsview-skeleton-with-logic-ree647c265bb585d8-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='notificationsview-skeleton-with-logic-rf8817e5b38dd8b20-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>10 / page</SelectItem>
              <SelectItem value="20" data-api-unique-id='notificationsview-skeleton-with-logic-r661125a56fbe987b-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>20 / page</SelectItem>
              <SelectItem value="50" data-api-unique-id='notificationsview-skeleton-with-logic-r292592dd9b1b38a6-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>50 / page</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='notificationsview-skeleton-with-logic-r310e9dad75a19e69-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
          <Button disabled={page <= 1} onClick={() => setPage(1)} data-api-unique-id='notificationsview-skeleton-with-logic-r2e35d650db5b46ef-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            First
          </Button>
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='notificationsview-skeleton-with-logic-r2d5609c9bffb0d9f-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='notificationsview-skeleton-with-logic-r48b730cb82a1a3a3-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>Page {page} of {totalPages}</span>
          <Button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} data-api-unique-id='notificationsview-skeleton-with-logic-rb06f8e05abbd6ab0-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            Next
          </Button>
          <Button disabled={page >= totalPages} onClick={() => setPage(totalPages)} data-api-unique-id='notificationsview-skeleton-with-logic-r51c1b91e85753bf4-s213739319' data-api-unique-page-name='src/backend/components/NotificationsView_skeleton_with_logic'>
            Last
          </Button>
        </div>
      </footer>
    </div>;
}