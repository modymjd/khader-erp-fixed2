'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  CustomerDetail,
  CustomerEdit,
  CustomerPaymentRegistration,
  OrderDetail,
  ReturnDetail
} from '@/backend/route-params'
import type {
  CustomerStatus,
  CustomerPaymentStatus,
  OrderStatus,
  OrderPaymentStatus,
  PaymentMethod,
  ReturnStatus,
  CustomerProfileData,
  DebtAgingData,
  OrderListItem,
  PaymentListItem,
  ReturnListItem,
} from '@/backend/actions/CustomerDetail'
import {
  getCustomerDetail,
  getCustomerOrders,
  getCustomerPayments,
  getCustomerReturns
} from '@/backend/actions/CustomerDetail'

export interface CustomerDetailState {
  /** 客户 ID */
  customerId: string | null
  /** 客户档案数据 */
  profile: CustomerProfileData | null
  /** 欠款账龄数据 */
  aging: DebtAgingData | null
  /** 档案加载状态 */
  profileLoading: boolean
  /** 当前激活的标签页 */
  activeTab: string
  /** 订单筛选器 */
  orderFilter: 'OPEN' | 'ALL'
  /** 订单当前页码 */
  orderPage: number
  /** 订单列表数据 */
  ordersData: OrderListItem[]
  /** 订单总数 */
  ordersTotal: number
  /** 订单加载状态 */
  ordersLoading: boolean
  /** 订单每页条数 */
  ordersPageSize: number
  /** 付款开始日期 */
  paymentStartDate: string
  /** 付款结束日期 */
  paymentEndDate: string
  /** 付款当前页码 */
  paymentPage: number
  /** 付款列表数据 */
  paymentsData: PaymentListItem[]
  /** 付款总数 */
  paymentsTotal: number
  /** 付款加载状态 */
  paymentsLoading: boolean
  /** 付款每页条数 */
  paymentsPageSize: number
  /** 退货状态筛选 */
  returnStatusFilter: ReturnStatus | 'ALL'
  /** 退货当前页码 */
  returnPage: number
  /** 退货列表数据 */
  returnsData: ReturnListItem[]
  /** 退货总数 */
  returnsTotal: number
  /** 退货加载状态 */
  returnsLoading: boolean
  /** 退货每页条数 */
  returnsPageSize: number
}

export interface CustomerDetailHandlers {
  /** 切换标签页 */
  setActiveTab: (tab: string) => void
  /** 设置订单筛选 */
  setOrderFilter: (filter: 'OPEN' | 'ALL') => void
  /** 设置订单页码 */
  setOrderPage: (page: number | ((p: number) => number)) => void
  /** 设置付款开始日期 */
  setPaymentStartDate: (date: string) => void
  /** 设置付款结束日期 */
  setPaymentEndDate: (date: string) => void
  /** 设置付款页码 */
  setPaymentPage: (page: number | ((p: number) => number)) => void
  /** 设置退货状态筛选 */
  setReturnStatusFilter: (status: ReturnStatus | 'ALL') => void
  /** 设置退货页码 */
  setReturnPage: (page: number | ((p: number) => number)) => void
  /** 跳转至登记付款 */
  handleRegisterPayment: () => void
  /** 跳转至编辑客户 */
  handleEditCustomer: () => void
  /** 查看订单详情 */
  handleViewOrderDetail: (orderId: string) => void
  /** 查看退货详情 */
  handleViewReturnDetail: (id: string) => void
  /** 格式化日期 */
  formatDate: (isoString: string | null | undefined) => string
}

export const useCustomerDetail = (): { state: CustomerDetailState, handlers: CustomerDetailHandlers } => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { customerId } = CustomerDetail.getParams(searchParams)

  // ===== State =====
  const [profile, setProfile] = useState<CustomerProfileData | null>(null)
  const [aging, setAging] = useState<DebtAgingData | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<string>('orders')

  const [orderFilter, setOrderFilter] = useState<'OPEN' | 'ALL'>('OPEN')
  const [orderPage, setOrderPage] = useState(1)
  const [ordersData, setOrdersData] = useState<OrderListItem[]>([])
  const [ordersTotal, setOrdersTotal] = useState(0)
  const [ordersLoading, setOrdersLoading] = useState(false)
  const ordersPageSize = 10

  const [paymentStartDate, setPaymentStartDate] = useState<string>('')
  const [paymentEndDate, setPaymentEndDate] = useState<string>('')
  const [paymentPage, setPaymentPage] = useState(1)
  const [paymentsData, setPaymentsData] = useState<PaymentListItem[]>([])
  const [paymentsTotal, setPaymentsTotal] = useState(0)
  const [paymentsLoading, setPaymentsLoading] = useState(false)
  const paymentsPageSize = 10

  const [returnStatusFilter, setReturnStatusFilter] = useState<ReturnStatus | 'ALL'>('ALL')
  const [returnPage, setReturnPage] = useState(1)
  const [returnsData, setReturnsData] = useState<ReturnListItem[]>([])
  const [returnsTotal, setReturnsTotal] = useState(0)
  const [returnsLoading, setReturnsLoading] = useState(false)
  const returnsPageSize = 10

  // ===== Loaders =====
  const loadProfileData = useCallback(async () => {
    if (!customerId) return
    try {
      setProfileLoading(true)
      const data = await getCustomerDetail({ customerId })
      setProfile(data.profile)
      setAging(data.aging)
    } catch (error) {
    } finally {
      setProfileLoading(false)
    }
  }, [customerId])

  const loadOrders = useCallback(async () => {
    if (!customerId) return
    try {
      setOrdersLoading(true)
      const data = await getCustomerOrders({
        customerId,
        filter: orderFilter,
        page: orderPage,
        pageSize: ordersPageSize
      })
      setOrdersData(data.list)
      setOrdersTotal(data.total)
    } catch (error) {
    } finally {
      setOrdersLoading(false)
    }
  }, [customerId, orderFilter, orderPage])

  const loadPayments = useCallback(async () => {
    if (!customerId) return
    try {
      setPaymentsLoading(true)
      const data = await getCustomerPayments({
        customerId,
        startDate: paymentStartDate || undefined,
        endDate: paymentEndDate || undefined,
        page: paymentPage,
        pageSize: paymentsPageSize
      })
      setPaymentsData(data.list)
      setPaymentsTotal(data.total)
    } catch (error) {
    } finally {
      setPaymentsLoading(false)
    }
  }, [customerId, paymentStartDate, paymentEndDate, paymentPage])

  const loadReturns = useCallback(async () => {
    if (!customerId) return
    try {
      setReturnsLoading(true)
      const data = await getCustomerReturns({
        customerId,
        status: returnStatusFilter,
        page: returnPage,
        pageSize: returnsPageSize
      })
      setReturnsData(data.list)
      setReturnsTotal(data.total)
    } catch (error) {
    } finally {
      setReturnsLoading(false)
    }
  }, [customerId, returnStatusFilter, returnPage])

  // ===== Effects =====
  useEffect(() => {
    loadProfileData()
  }, [loadProfileData])

  useEffect(() => {
    if (activeTab === 'orders') {
      loadOrders()
    }
  }, [activeTab, loadOrders])

  useEffect(() => {
    if (activeTab === 'payments') {
      loadPayments()
    }
  }, [activeTab, loadPayments])

  useEffect(() => {
    if (activeTab === 'returns') {
      loadReturns()
    }
  }, [activeTab, loadReturns])

  const formatDate = (isoString: string | null | undefined) => {
    if (!isoString) return '-'
    return isoString.substring(0, 10)
  }

  const handlers: CustomerDetailHandlers = {
    setActiveTab,
    setOrderFilter: (val) => {
      setOrderFilter(val)
      setOrderPage(1)
    },
    setOrderPage,
    setPaymentStartDate: (val) => {
      setPaymentStartDate(val)
      setPaymentPage(1)
    },
    setPaymentEndDate: (val) => {
      setPaymentEndDate(val)
      setPaymentPage(1)
    },
    setPaymentPage,
    setReturnStatusFilter: (val) => {
      setReturnStatusFilter(val)
      setReturnPage(1)
    },
    setReturnPage,
    handleRegisterPayment: () => {
      if (customerId) CustomerPaymentRegistration.navigateToWithCustomerId(router, { customerId })
    },
    handleEditCustomer: () => {
      if (customerId) CustomerEdit.navigateToWithCustomerId(router, { customerId })
    },
    handleViewOrderDetail: (orderId) => {
      OrderDetail.navigateToWithOrderId(router, { orderId })
    },
    handleViewReturnDetail: (id) => {
      ReturnDetail.navigateToWithId(router, { id })
    },
    formatDate
  }

  const state: CustomerDetailState = {
    customerId,
    profile,
    aging,
    profileLoading,
    activeTab,
    orderFilter,
    orderPage,
    ordersData,
    ordersTotal,
    ordersLoading,
    ordersPageSize,
    paymentStartDate,
    paymentEndDate,
    paymentPage,
    paymentsData,
    paymentsTotal,
    paymentsLoading,
    paymentsPageSize,
    returnStatusFilter,
    returnPage,
    returnsData,
    returnsTotal,
    returnsLoading,
    returnsPageSize
  }

  return { state, handlers }
}
