const api = {
  auth: {
    login: "/auth/admin/login",
    RefrshToken: "/auth/admin/refresh-token",
  },
  Dashboard: {
    allContaner: "/containers/admin/all",
    addContaner: "/containers",
    singleContaner: (containerId) => `/containers/single/${containerId}`,
    contanerImg: (containerImgId) =>
      `/containers/${containerImgId}/replace-image`,
    updateAmunt: (containerId) => `/containers/${containerId}`,
    order: {
      getsearchOrders: "/orders/provider/search-orders",
      getToday: "/orders/provider/today",
      getActive: "/orders/provider/active",
      getPending: "/orders/provider/pending",
      getHistory: "/orders/provider/history",
      getPickups: "/orders/provider/pickups",
      // view orders
      getViewOrder: (orderId) => `/orders/provider/order-details/${orderId}`,
      // three action buttons
      sentOffer: "/orders/provider/send-offer-to-request",
      setRejectRequest: "/orders/provider/reject-request",
      setDelivered: "/orders/provider/set-order-delivered",
      setCompleted: "/orders/provider/set-order-completed",
      setPickupDate: "/orders/provider/send-pickup-date",
      getOrdersInvoice: (orderId) =>
        `/orders/provider/order-details/${orderId}/invoice`,
    },
    info: "/admin/info",
    reviews: "/admin/reviews",
    wallet: "/providers/wallet",
  },
  notifications: {
    getNotifications: "/admin/notifications",
  },
  criticalinfo: {
    updateCriticalInfo: "/admin/update-critical-info",
    forgetPassword: "/admin/send-forget-password",
  },
};

export default api;
