import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Navbare from "../component/common/nav-bare/nav-bare";
import Sidebare from "../component/common/Side-bare/side-bare";
import Account from "../pages/app/account/account";
import Containers from "../pages/app/containers/containers";
import Addcontainers from "../pages/app/containers/add-containers";
import Editcontainers from "../pages/app/containers/edit-containers";
import Notification from "../pages/app/notification/notification";
import Orders from "../pages/app/orders/orders";
import routes from "../routes";
import Vieworder from "../component/orders-components/view-order";
import Payments from "../pages/app/payments/payments";
const AppLayouts = () => {
  const [sid, SetSid] = React.useState(false);
  const HandleSid = () => {
    SetSid(!sid);
  };
  return (
    <div className="">
      <Sidebare HandleSid={HandleSid} sid={sid} />
      <Navbare onClick={HandleSid} sid={sid} />
      <div className="mx-auto lg:rtl:mr-[19rem] lg:ltr:ml-[19rem]">
        <Switch>
          <Route path={routes.Dashboard.account} component={Account} />
          <Route
            exact
            path={routes.Dashboard.containers.base}
            component={Containers}
          />
          <Route
            path={routes.Dashboard.containers.add}
            component={Addcontainers}
          />
          <Route
            path={routes.Dashboard.containers.edit()}
            component={Editcontainers}
          />
          <Route
            path={routes.Dashboard.notifications}
            component={Notification}
          />
          <Route path={routes.Dashboard.payments} component={Payments} />
          <Route
            path={routes.Dashboard.orders.viewSearchOrders()}
            component={Vieworder}
          />
          <Route
            path={routes.Dashboard.orders.viewTodayOrders()}
            component={Vieworder}
          />
          <Route
            path={routes.Dashboard.orders.viewActiveOrders()}
            component={Vieworder}
          />
          <Route
            path={routes.Dashboard.orders.viewPendingOrders()}
            component={Vieworder}
          />
          <Route
            path={routes.Dashboard.orders.viewHistoryOrders()}
            component={Vieworder}
          />
          <Route
            path={routes.Dashboard.orders.viewPickupOrders()}
            component={Vieworder}
          />
          <Route path={routes.Dashboard.orders.base} component={Orders} />
          <Redirect to={routes.Dashboard.containers.base} />
        </Switch>
      </div>
    </div>
  );
};

export default AppLayouts;
