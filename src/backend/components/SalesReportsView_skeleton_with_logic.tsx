'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SalesReports, ProfitLossReport, CustomerDetail, FinalProductDetail } from '@/backend/route-params';
import type { RevenueSourceType, OrderStatus, OrderPaymentStatus, GetDashboardSummaryOutput, GetRevenueTimelineOutput, GetProductRevenueListOutput, GetCustomerRevenueListOutput } from '@/backend/actions/SalesReports';
import { getDashboardSummary, getRevenueTimeline, getProductRevenueList, getCustomerRevenueList } from '@/backend/actions/SalesReports';
import { toast } from "sonner";

// ===== 枚举映射 =====
const REVENUE_SOURCE_LABELS: Record<RevenueSourceType, string> = {
  ORDER_PAYMENT: 'Order Payment',
  MANUAL_REVENUE: 'Manual Revenue'
};
const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  IN_PRODUCTION: 'In Production',
  READY: 'Ready',
  DELIVERED: 'Delivered',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  RETURNED: 'Returned'
};
const ORDER_PAYMENT_STATUS_LABELS: Record<OrderPaymentStatus, string> = {
  UNPAID: 'Unpaid',
  PARTIALLY_PAID: 'Partially Paid',
  FULLY_PAID: 'Fully Paid'
};
export default function SalesReportsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = SalesReports.getParams(searchParams);

  // ===== 计算实际生效的过滤条件（处理默认值） =====
  const actualParams = useMemo(() => {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

    // YYYY-MM-DD
    const defaultStart = firstDay.toISOString().split('T')[0];
    const defaultEnd = today.toISOString().split('T')[0];
    return {
      start: urlParams.startDate || defaultStart,
      end: urlParams.endDate || defaultEnd,
      compStart: urlParams.comparisonStartDate || undefined,
      compEnd: urlParams.comparisonEndDate || undefined,
      hasComparison: !!(urlParams.comparisonStartDate && urlParams.comparisonEndDate)
    };
  }, [urlParams.startDate, urlParams.endDate, urlParams.comparisonStartDate, urlParams.comparisonEndDate]);

  // ===== 表单状态 =====
  const [filterStart, setFilterStart] = useState(actualParams.start);
  const [filterEnd, setFilterEnd] = useState(actualParams.end);
  const [enableComparison, setEnableComparison] = useState(actualParams.hasComparison);
  const [filterCompStart, setFilterCompStart] = useState(actualParams.compStart || '');
  const [filterCompEnd, setFilterCompEnd] = useState(actualParams.compEnd || '');

  // 监听 URL 变化同步到表单
  useEffect(() => {
    setFilterStart(actualParams.start);
    setFilterEnd(actualParams.end);
    setEnableComparison(actualParams.hasComparison);
    setFilterCompStart(actualParams.compStart || '');
    setFilterCompEnd(actualParams.compEnd || '');
  }, [actualParams]);

  // ===== 数据状态 =====
  const [summary, setSummary] = useState<GetDashboardSummaryOutput | null>(null);
  const [timeline, setTimeline] = useState<GetRevenueTimelineOutput | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [productsData, setProductsData] = useState<GetProductRevenueListOutput | null>(null);
  const [productPage, setProductPage] = useState(1);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [customersData, setCustomersData] = useState<GetCustomerRevenueListOutput | null>(null);
  const [customerPage, setCustomerPage] = useState(1);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const PAGE_SIZE = 10;

  // ===== 数据获取逻辑 =====
  const fetchSummaryAndTimeline = useCallback(async () => {
    try {
      setLoadingSummary(true);
      const summaryRes = await getDashboardSummary({
        start_date: actualParams.start,
        end_date: actualParams.end,
        comparison_start_date: actualParams.compStart,
        comparison_end_date: actualParams.compEnd
      });
      setSummary(summaryRes);
      const timelineRes = await getRevenueTimeline({
        start_date: actualParams.start,
        end_date: actualParams.end,
        comparison_start_date: actualParams.compStart,
        comparison_end_date: actualParams.compEnd
      });
      setTimeline(timelineRes);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingSummary(false);
    }
  }, [actualParams.start, actualParams.end, actualParams.compStart, actualParams.compEnd]);
  const fetchProducts = useCallback(async (page: number) => {
    try {
      setLoadingProducts(true);
      const res = await getProductRevenueList({
        start_date: actualParams.start,
        end_date: actualParams.end,
        page,
        page_size: PAGE_SIZE
      });
      setProductsData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingProducts(false);
    }
  }, [actualParams.start, actualParams.end]);
  const fetchCustomers = useCallback(async (page: number) => {
    try {
      setLoadingCustomers(true);
      const res = await getCustomerRevenueList({
        start_date: actualParams.start,
        end_date: actualParams.end,
        page,
        page_size: PAGE_SIZE
      });
      setCustomersData(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingCustomers(false);
    }
  }, [actualParams.start, actualParams.end]);

  // ===== Effects =====
  useEffect(() => {
    fetchSummaryAndTimeline();
  }, [fetchSummaryAndTimeline]);
  useEffect(() => {
    // When dates change, reset pages to 1
    setProductPage(1);
    fetchProducts(1);
  }, [fetchProducts]);
  useEffect(() => {
    setCustomerPage(1);
    fetchCustomers(1);
  }, [fetchCustomers]);

  // ===== Handlers =====
  const handleApplyFilters = () => {
    if (enableComparison && (!filterCompStart || !filterCompEnd)) {
      toast.error("Please provide comparison dates");
      return;
    }
    if (enableComparison) {
      SalesReports.navigateToWithComparisonRange(router, {
        startDate: filterStart,
        endDate: filterEnd,
        comparisonStartDate: filterCompStart,
        comparisonEndDate: filterCompEnd
      });
    } else {
      SalesReports.navigateToWithDateRange(router, {
        startDate: filterStart,
        endDate: filterEnd
      });
    }
  };
  const handleProductPageChange = (newPage: number) => {
    setProductPage(newPage);
    fetchProducts(newPage);
  };
  const handleCustomerPageChange = (newPage: number) => {
    setCustomerPage(newPage);
    fetchCustomers(newPage);
  };

  // ===== Render =====
  return <div data-api-unique-id='salesreportsview-skeleton-with-logic-rc0e7cd41bfeb21b8-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
      {/* Global Actions Area */}
      <div data-api-unique-id='salesreportsview-skeleton-with-logic-r0f3c28a0012ccb64-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
        <button onClick={() => ProfitLossReport.navigateToWithDateRange(router, {
        startDate: actualParams.start,
        endDate: actualParams.end
      })} data-api-unique-id='salesreportsview-skeleton-with-logic-r8598be09b22f2b28-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          Profit & Loss Report
        </button>
        <button disabled data-api-unique-id='salesreportsview-skeleton-with-logic-r83f2e203ca33b7be-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          Export Options
        </button>
      </div>

      {/* Report Configuration Panel */}
      <section data-api-unique-id='salesreportsview-skeleton-with-logic-r5b7688f00f8eacef-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
        <h3 data-api-unique-id='salesreportsview-skeleton-with-logic-r8a28e608d3b67970-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Report Configuration</h3>
        <div data-api-unique-id='salesreportsview-skeleton-with-logic-r9a72fb4ffe5d38e3-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          <label data-api-unique-id='salesreportsview-skeleton-with-logic-r570a6620e71d04f7-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            Start Date:
            <input type="date" value={filterStart} onChange={e => setFilterStart(e.target.value)} data-api-unique-id='salesreportsview-skeleton-with-logic-r65813a696609c0e1-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />
          </label>
          <label data-api-unique-id='salesreportsview-skeleton-with-logic-r40cc4df8fffdad77-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            End Date:
            <input type="date" value={filterEnd} onChange={e => setFilterEnd(e.target.value)} data-api-unique-id='salesreportsview-skeleton-with-logic-rbae4eba3ca7be22a-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />
          </label>
        </div>
        
        <div data-api-unique-id='salesreportsview-skeleton-with-logic-r89c9edd136f6dd86-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          <label data-api-unique-id='salesreportsview-skeleton-with-logic-r0ee613b025ec667d-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            <input type="checkbox" checked={enableComparison} onChange={e => setEnableComparison(e.target.checked)} data-api-unique-id='salesreportsview-skeleton-with-logic-r1423c3db00c64210-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />
            Enable Period Comparison
          </label>
        </div>

        {enableComparison && <div data-api-unique-id='salesreportsview-skeleton-with-logic-rfe91f96b14cd31f3-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            <label data-api-unique-id='salesreportsview-skeleton-with-logic-r280765e8f0268631-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              Comparison Start:
              <input type="date" value={filterCompStart} onChange={e => setFilterCompStart(e.target.value)} data-api-unique-id='salesreportsview-skeleton-with-logic-r77712c46e1b016fe-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='salesreportsview-skeleton-with-logic-r64758611b66dbe9b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              Comparison End:
              <input type="date" value={filterCompEnd} onChange={e => setFilterCompEnd(e.target.value)} data-api-unique-id='salesreportsview-skeleton-with-logic-r0eecd75a14349287-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />
            </label>
          </div>}

        <button onClick={handleApplyFilters} data-api-unique-id='salesreportsview-skeleton-with-logic-rc4fb2da04e7ca6a8-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Apply Filters</button>
      </section>

      {/* Executive Summary Dashboard */}
      <section data-api-unique-id='salesreportsview-skeleton-with-logic-rc92432b9523764c1-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
        <h3 data-api-unique-id='salesreportsview-skeleton-with-logic-r5d2b692fa62789c0-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Executive Summary</h3>
        {loadingSummary ? <p data-api-unique-id='salesreportsview-skeleton-with-logic-rea1b531be27fd3d0-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Loading summary...</p> : summary ? <div data-api-unique-id='salesreportsview-skeleton-with-logic-rc915384cceaf8742-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            {/* KPI Card 1 */}
            <div data-api-unique-id='salesreportsview-skeleton-with-logic-r45259414f7b0da88-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-r7a9f9cd458aa929e-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Total Revenue</h4>
              <p data-api-unique-id='salesreportsview-skeleton-with-logic-r0b792b01cc7010ae-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{summary.total_revenue.toFixed(2)}</p>
              {summary.total_revenue_growth !== null && <p data-api-unique-id='salesreportsview-skeleton-with-logic-rbcf9e9ffcd52cd88-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Growth: {summary.total_revenue_growth}%</p>}
            </div>

            {/* KPI Card 2 */}
            <div data-api-unique-id='salesreportsview-skeleton-with-logic-rda89e1ac669a9a14-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-r387b3bd796a5e301-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Revenue Composition</h4>
              <ul data-api-unique-id='salesreportsview-skeleton-with-logic-r433131b4d2bbc2c5-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r3041ee0a9f2fd881-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{REVENUE_SOURCE_LABELS.ORDER_PAYMENT}: {summary.revenue_composition.order_payments.toFixed(2)}</li>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r401c93155652ffdc-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{REVENUE_SOURCE_LABELS.MANUAL_REVENUE}: {summary.revenue_composition.manual_revenue.toFixed(2)}</li>
              </ul>
            </div>

            {/* KPI Card 3 */}
            <div data-api-unique-id='salesreportsview-skeleton-with-logic-r65fad45e324ba57a-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-r0a67d7c73f7101d6-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Order Conversion</h4>
              <ul data-api-unique-id='salesreportsview-skeleton-with-logic-r7a2707a8518653bb-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r398ad687989eefc8-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Total Orders: {summary.order_conversion.total_orders}</li>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r4f371b981d2c4080-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Converted: {summary.order_conversion.converted_orders}</li>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r431dcb581f4948a7-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Lost/Cancelled: {summary.order_conversion.lost_orders}</li>
              </ul>
            </div>

            {/* KPI Card 4 */}
            <div data-api-unique-id='salesreportsview-skeleton-with-logic-r26b9aa69e583b248-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-rb5bbb022651292ca-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Payment Status Distribution</h4>
              <ul data-api-unique-id='salesreportsview-skeleton-with-logic-r5ac4d82f8d432fbe-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r4fb9e590d83daa38-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{ORDER_PAYMENT_STATUS_LABELS.FULLY_PAID}: {summary.payment_distribution.fully_paid_amount.toFixed(2)}</li>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r913b1e480b1e28a2-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{ORDER_PAYMENT_STATUS_LABELS.PARTIALLY_PAID}: {summary.payment_distribution.partially_paid_amount.toFixed(2)}</li>
                <li data-api-unique-id='salesreportsview-skeleton-with-logic-r83859ce479179644-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>{ORDER_PAYMENT_STATUS_LABELS.UNPAID}: {summary.payment_distribution.unpaid_amount.toFixed(2)}</li>
              </ul>
            </div>
          </div> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-rc401d5f5c6f33748-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No summary data available.</p>}
      </section>

      {/* Temporal Analysis Module */}
      <section data-api-unique-id='salesreportsview-skeleton-with-logic-r30af4d8ab0cf9d38-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
        <h3 data-api-unique-id='salesreportsview-skeleton-with-logic-r928d424dfeff0ab1-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Revenue Timeline</h3>
        {loadingSummary ? <p data-api-unique-id='salesreportsview-skeleton-with-logic-r49442391805e873b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Loading timeline...</p> : timeline ? <div data-api-unique-id='salesreportsview-skeleton-with-logic-rc2c7cce3e4facab5-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
            <div data-api-unique-id='salesreportsview-skeleton-with-logic-r65841c1d2ecead0f-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-r8e555124fbbfc7df-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Current Period</h4>
              {timeline.current_period.length > 0 ? <ul data-api-unique-id='salesreportsview-skeleton-with-logic-r620025f28d03c0cb-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                  {timeline.current_period.map((point, index) => <li key={point.date} data-api-unique-id='salesreportsview-skeleton-with-logic-r82b813f825c5d4f4-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`timeline.current_period-${index}-date`} data-api-map-var-name='point'>{point.date}: {point.revenue.toFixed(2)}</li>)}
                </ul> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-r02408d99ba873548-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No revenue data for current period.</p>}
            </div>
            {actualParams.hasComparison && <div data-api-unique-id='salesreportsview-skeleton-with-logic-re0424348ad02d3d6-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                <h4 data-api-unique-id='salesreportsview-skeleton-with-logic-r0c57f59ac80be60e-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Comparison Period</h4>
                {timeline.comparison_period.length > 0 ? <ul data-api-unique-id='salesreportsview-skeleton-with-logic-r5230dd5220613824-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    {timeline.comparison_period.map((point, index) => <li key={point.date} data-api-unique-id='salesreportsview-skeleton-with-logic-r94613edfef970abc-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`timeline.comparison_period-${index}-date`} data-api-map-var-name='point'>{point.date}: {point.revenue.toFixed(2)}</li>)}
                  </ul> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-rac7876294a9fda3b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No revenue data for comparison period.</p>}
              </div>}
          </div> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-re0496b082205e928-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No timeline data available.</p>}
      </section>

      {/* Detailed Segmentation Matrix */}
      <section data-api-unique-id='salesreportsview-skeleton-with-logic-r232330f96eebf51b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
        {/* Column 1: Performance by Product */}
        <div data-api-unique-id='salesreportsview-skeleton-with-logic-ra8dad1e9490ff3ea-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          <h3 data-api-unique-id='salesreportsview-skeleton-with-logic-r65d75daf83393494-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Revenue by Product</h3>
          {loadingProducts ? <p data-api-unique-id='salesreportsview-skeleton-with-logic-r08f2375f882da98b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Loading products...</p> : productsData ? <div data-api-unique-id='salesreportsview-skeleton-with-logic-redf63567960eaf09-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              {productsData.list.length > 0 ? <table data-api-unique-id='salesreportsview-skeleton-with-logic-r1bd3cf1a8f47b1fc-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                  <thead data-api-unique-id='salesreportsview-skeleton-with-logic-r3732d80d6f8dd2ba-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    <tr data-api-unique-id='salesreportsview-skeleton-with-logic-rd0273d6a2a19a82e-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-raf753900a41a9ffc-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Product Code</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-r96daef88a2b98af6-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Product Name</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-re6734ff95d5e5bb2-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Total Qty Sold</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-r6b87e66a1dcd8e90-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Average Unit Price</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-rc154cd5b7423210d-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Total Net Revenue</th>
                    </tr>
                  </thead>
                  <tbody data-api-unique-id='salesreportsview-skeleton-with-logic-r7fab90d32cbb936d-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    {productsData.list.map((product, index) => <tr key={product.product_id} data-api-unique-id='salesreportsview-skeleton-with-logic-r7f460ee0886bdc78-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r3e3e3e3e7ea8abea-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`productsData.list-${index}-product_code`} data-api-map-var-name='product'>{product.product_code}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r253268bc2b0f5318-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          <button onClick={() => FinalProductDetail.navigateToWithId(router, {
                    id: product.product_id
                  })} data-api-unique-id='salesreportsview-skeleton-with-logic-r816f908500f863e6-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`productsData.list-${index}-product_name`} data-api-map-var-name='product'>
                            {product.product_name}
                          </button>
                        </td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-rd14beed871b7a43c-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`productsData.list-${index}-total_qty_sold`} data-api-map-var-name='product'>{product.total_qty_sold}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-ra9a20dcecaeda59d-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>{product.average_unit_price.toFixed(2)}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-rf5d8ecb5689002ef-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>{product.total_net_revenue.toFixed(2)}</td>
                      </tr>)}
                  </tbody>
                </table> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-r1da226d1330f1429-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No product revenue data found.</p>}
              {/* Pagination */}
              {productsData.total > PAGE_SIZE && <div data-api-unique-id='salesreportsview-skeleton-with-logic-r7e76fd5ac26348a2-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                  <button disabled={productPage === 1} onClick={() => handleProductPageChange(productPage - 1)} data-api-unique-id='salesreportsview-skeleton-with-logic-r5838457a1cd1006c-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    Previous
                  </button>
                  <span data-api-unique-id='salesreportsview-skeleton-with-logic-ra733b414617366df-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Page {productPage}</span>
                  <button disabled={productPage * PAGE_SIZE >= productsData.total} onClick={() => handleProductPageChange(productPage + 1)} data-api-unique-id='salesreportsview-skeleton-with-logic-r29561cf425d41986-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    Next
                  </button>
                </div>}
            </div> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-r18fc9a564e96e3c4-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Error loading product data.</p>}
        </div>

        <hr data-api-unique-id='salesreportsview-skeleton-with-logic-r90c00f751de72210-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' />

        {/* Column 2: Performance by Customer */}
        <div data-api-unique-id='salesreportsview-skeleton-with-logic-raa04ec5877eec20f-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
          <h3 data-api-unique-id='salesreportsview-skeleton-with-logic-rbde3be1662a6e680-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Revenue by Customer</h3>
          {loadingCustomers ? <p data-api-unique-id='salesreportsview-skeleton-with-logic-r65d7182e8a16ec45-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Loading customers...</p> : customersData ? <div data-api-unique-id='salesreportsview-skeleton-with-logic-r5dd1439f45dff85f-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
              {customersData.list.length > 0 ? <table data-api-unique-id='salesreportsview-skeleton-with-logic-r1a85efc233253e06-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                  <thead data-api-unique-id='salesreportsview-skeleton-with-logic-rf7a4ec0c332a568b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    <tr data-api-unique-id='salesreportsview-skeleton-with-logic-r17ce717378f256e0-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-r1c61c5494222579c-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Customer Code</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-rb8b26a8a57ad0c48-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Customer Name</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-r8866e194a4384fcf-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Total Orders</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-rc84d09f06831adf5-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Paid Revenue</th>
                      <th data-api-unique-id='salesreportsview-skeleton-with-logic-r567d310b9b42b429-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Outstanding Balance</th>
                    </tr>
                  </thead>
                  <tbody data-api-unique-id='salesreportsview-skeleton-with-logic-r2229bf3132e29869-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    {customersData.list.map((customer, index) => <tr key={customer.customer_id} data-api-unique-id='salesreportsview-skeleton-with-logic-r3f7298190c3f01cf-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r77b30a957538395d-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customersData.list-${index}-customer_code`} data-api-map-var-name='customer'>{customer.customer_code}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r4f157bd49ce0d857-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>
                          <button onClick={() => CustomerDetail.navigateToWithCustomerId(router, {
                    customerId: customer.customer_id
                  })} data-api-unique-id='salesreportsview-skeleton-with-logic-r61c2ea4b5b479ac4-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customersData.list-${index}-customer_name`} data-api-map-var-name='customer'>
                            {customer.customer_name}
                          </button>
                        </td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r5d491859c04bc322-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`customersData.list-${index}-total_orders`} data-api-map-var-name='customer'>{customer.total_orders}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-r4aed04b4e6c4d231-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>{customer.paid_revenue.toFixed(2)}</td>
                        <td data-api-unique-id='salesreportsview-skeleton-with-logic-re25af0a59564e4df-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic' data-api-in-loop='1'>{customer.outstanding_balance.toFixed(2)}</td>
                      </tr>)}
                  </tbody>
                </table> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-rd56b039f2931d1b8-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>No customer revenue data found.</p>}
              {/* Pagination */}
              {customersData.total > PAGE_SIZE && <div data-api-unique-id='salesreportsview-skeleton-with-logic-r18966b628eeb65bb-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                  <button disabled={customerPage === 1} onClick={() => handleCustomerPageChange(customerPage - 1)} data-api-unique-id='salesreportsview-skeleton-with-logic-r5ff4cdcf70b0657a-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    Previous
                  </button>
                  <span data-api-unique-id='salesreportsview-skeleton-with-logic-r9a23a110648c9c9b-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Page {customerPage}</span>
                  <button disabled={customerPage * PAGE_SIZE >= customersData.total} onClick={() => handleCustomerPageChange(customerPage + 1)} data-api-unique-id='salesreportsview-skeleton-with-logic-r9a75a0ce8f6e85b4-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>
                    Next
                  </button>
                </div>}
            </div> : <p data-api-unique-id='salesreportsview-skeleton-with-logic-r418abf1edce7d7ba-s3734432664' data-api-unique-page-name='src/backend/components/SalesReportsView_skeleton_with_logic'>Error loading customer data.</p>}
        </div>
      </section>
    </div>;
}