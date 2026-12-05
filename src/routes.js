const basePath = process.env.REACT_APP_BASE_PATH || "";

const routes = {
  auth: {
    default: `${basePath}/auth`,
    logIn: `${basePath}/auth/log-in`,
    forgetPassword: `${basePath}/auth/forget-password`,
    forgetPasswordOtp: `${basePath}/auth/otp`,
    Createnewpassword: `${basePath}/auth/create-new-password`,
  },
  ediPersonalInfo: {
    default: `${basePath}/critical-info-update`,
    changeName: `${basePath}/critical-info-update/change-name`,
    changePassword: `${basePath}/critical-info-update/change-password`,
    changePhoneNumber: `${basePath}/critical-info-update/change-phone-number`,
  },
  Dashboard: {
    default: `${basePath}/dashboard`,
    containers: {
      base: `${basePath}/dashboard/my-containers`,
      add: `${basePath}/dashboard/my-containers/add`,
      edit: (id = ":containerId") =>
        `${basePath}/dashboard/my-containers/${id}/edit`,
    },
    notifications: `${basePath}/dashboard/notifications`,
    orders: {
      base: `${basePath}/dashboard/orders`,
      searchOrders: `${basePath}/dashboard/orders/search-orders`,
      today: `${basePath}/dashboard/orders/today`,
      pending: `${basePath}/dashboard/orders/pending`,
      active: `${basePath}/dashboard/orders/active`,
      history: `${basePath}/dashboard/orders/history`,
      pickup: `${basePath}/dashboard/orders/pickup`,
      //////////////////
      viewSearchOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/search-orders/${id}/view`,
      viewTodayOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/today/${id}/view`,
      viewActiveOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/active/${id}/view`,
      viewPendingOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/pending/${id}/view`,
      viewHistoryOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/history/${id}/view`,
      viewPickupOrders: (id = ":ordersId") =>
        `${basePath}/dashboard/orders/pickup/${id}/view`,
    },
    payments: `${basePath}/dashboard/payments`,
    account: `${basePath}/dashboard/my-account`,
    accountPersonalInfo: `${basePath}/dashboard/my-account/personal-info`,
    accountPersonalInfoEdit: `${basePath}/dashboard/my-account/personal-info/edit`,
    accountReviewsRating: `${basePath}/dashboard/my-account/Reviews-&-Rating`,
  },
  payment: {
    payment: `${basePath}/payment`,
    paymentSuccessful: `${basePath}/payment/payment-Successful`,
    paymentFailed: `${basePath}/payment/payment-Failed`,
  },
};

export default routes;
