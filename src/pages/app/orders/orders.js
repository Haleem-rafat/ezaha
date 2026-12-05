import React from "react";
import { OrdersBreadcrumb } from "../../../component/common/Breadcrumb/Breadcrumb";
import Ordertabs from "./orders-tabs";

const Orders = () => {
  return (
    <div className="max-w-7xl mx-auto animate-in">
      <div className="px-4 pb-4 pt-8">
        <OrdersBreadcrumb />
      </div>
      <div>
        <Ordertabs />
      </div>
    </div>
  );
};

export default Orders;
