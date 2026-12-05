import React, { useEffect, useState } from "react";

import { useLocation, useParams } from "react-router-dom";
import { Dimmer, Loader, Segment } from "semantic-ui-react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";
import { useLanguage } from "../../context/language-context";
import useAxios from "../../lib/use-axios";
import { content } from "../../localization/content";
import { OrdersBreadcrumb } from "../common/Breadcrumb/Breadcrumb";
import Viewordersbuttons from "../common/Buttons/orders-buttons/view-orders-buttons";
import Status from "../common/status/status";
import Addressdetailscard from "./address-Details-card";
import Cstomerdetailscard from "./customer-details-card";
import Orderrequestcard from "./order-request-card";

const Vieworder = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const { ordersId } = useParams();
  const [data, setData] = useState();

  const [forceReload, setForceReload] = useState(false);
  const onReload = React.useCallback(() => setForceReload((p) => !p), []);

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    if (ordersId) {
      run(
        authAxios
          .get(api.Dashboard.order.getViewOrder(ordersId))
          .then((res) => {
            setData(res?.data?.data);
          })
      );
    }
  }, [data?.lenght, ordersId, run, forceReload]);

  const transletContainerSiz = (size) => {
    if (size === "TINY") {
      return lang === "en" ? "6 yards " : " ٦ ياردة ";
    }
    if (size === "SMALL") {
      return lang === "en" ? "10~12 yards " : " ١٠~١٢ ياردة ";
    }
    if (size === "MEDIUM") {
      return lang === "en" ? "20 yards " : " ٢٠ ياردة ";
    }
    if (size === "LARGE") {
      return lang === "en" ? "30 yards " : " ٣٠ ياردة  ";
    }
  };

  // enum OrderPurpose {
  //   RUBBLE_WASTE
  //   HOUSE_WASTE
  //   RESTAURANT_WASTE
  //   LIGHT_WASTE
  // }

  const transletOrderPurpose = (OrderPurpose) => {
    if (OrderPurpose === "HOUSE_WASTE") {
      return lang === "en" ? "House waste " : " مخلفات منازل ";
    }
    if (OrderPurpose === "RESTAURANT_WASTE") {
      return lang === "en" ? "Restaurant waste " : " مخلفات الطعام ";
    }
    if (OrderPurpose === "RUBBLE_WASTE") {
      return lang === "en" ? "Rubble waste " : " مخلفات الهدم والبناء ";
    }
    if (OrderPurpose === "LIGHT_WASTE") {
      return lang === "en" ? "Light waste" : "  النفايات الخفيفة  ";
    }
  };

  return (
    <div className="mx-auto max-w-7xl relative animate-in">
      <Dimmer
        className="dark:bg-darkMood-backgroundBlack"
        active={isLoading}
        inverted
      >
        <Loader active />
      </Dimmer>
      {/* OrdersBreadcrumb */}
      <div className="px-4 pb-4 pt-8">
        <OrdersBreadcrumb view={ordersId} />
      </div>
      {/* order id and state */}
      <div className="flex justify-between">
        {/* id */}
        <div className="flex ">
          <h1 className="text-textGray1 text-2xl font-bold px-4 my-auto ">
            {langContent.orders.orderID} :
          </h1>
          <p className="text-redBorder text-2xl font-normal mt-1">
            # {ordersId}
          </p>
        </div>
        {/* state */}
        <div className="my-auto px-4">
          <Status statusOrder={data?.status} />
        </div>
      </div>
      {/* graid cards */}
      <div className="grid md:grid-cols-2 grid-cols-1 mx-auto">
        {/* left */}
        <div className=" px-4 sm:pt-5 pt-0 ">
          {/* Order Request componet */}
          <div>
            <Orderrequestcard
              numbersOfContainers={data?.numberOfContainers}
              containerSize={transletContainerSiz(data?.container?.size)}
              deliveryDate={new Date(data?.deliveryDate).toLocaleDateString(
                "en-GB"
              )}
              requestDate={new Date(data?.createdAt).toLocaleDateString(
                "en-GB"
              )}
              purpose={transletOrderPurpose(data?.purpose)}
              Offer={data?.requests && data?.requests[0]?.offer?.price}
              invoice={langContent.orders.Invoice}
              statusInvoise={data?.status}
            />
          </div>
          {/* Customer Details componet */}
          <div className="py-5">
            <Cstomerdetailscard
              userName={data?.user?.name}
              phoneNumber={data?.user?.phoneNumber}
              eMail={data?.user?.email}
            />
          </div>
        </div>
        {/* right */}
        <div className="flex flex-col justify-between">
          {/* Address Details Card */}
          <div className="px-4 pt-5">
            <Addressdetailscard
              streetName={data?.address?.streetName}
              buildingName={data?.address?.floor || "--"}
              city={data?.address?.area?.name}
              nearestLandmark={data?.address?.landmark || "--"}
              houseImage={data?.address?.image?.link}
            />
          </div>
          <div className="py-4">
            <Viewordersbuttons
              buttonsStat={data?.status}
              requestId={data?.requests && data?.requests[0]?.id}
              orderId={data?.requests && data?.requests[0]?.orderId}
              onReload={onReload}
              dataButtons={data}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vieworder;
