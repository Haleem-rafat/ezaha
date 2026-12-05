import React, { useEffect, useState } from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import { FaFileInvoice } from "react-icons/fa";
import useAxios from "../../lib/use-axios";
import { authAxios } from "../../config/axios-config";
import api from "../../api";
import { useParams } from "react-router-dom";
import { content } from "../../localization/content";
import Cstomerdetailscard from "./customer-details-card";
import InvoiceValue from "./invoice-value";
import InvoiceOrderRequesCcard from "./invoice-order-request-card";
import { useLanguage } from "../../context/language-context";

function InvoiceOrderModel() {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const [open, setOpen] = React.useState(false);

  const { ordersId } = useParams();
  const [data, setData] = useState();

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    run(
      authAxios
        .get(api.Dashboard.order.getOrdersInvoice(ordersId))
        .then((res) => {
          setData(res?.data?.data);
        })
    );
  }, [data?.lenght, ordersId, run]);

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

  return (
    <Modal
      className={`${
        open === false ? "scale-in" : "scale-in"
      } rounded-2xl bg-backgroundGray dark:bg-darkMood-backgroundBlack `}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      closeIcon
      trigger={
        <Button className=" bg-subgreen text-maincolor text-sm font-normal px-4 py-1.5 rounded-xl flex gap-x-2 dark:bg-darkMood-backgroundBlack ">
          <FaFileInvoice className="mt-1" />
          <p>{langContent?.orders?.viewInvoice}</p>
        </Button>
      }
    >
      <div className="p-10">
        <div className="flex py-4 ">
          <h1 className="text-textGray1 text-2xl font-bold px-2 my-auto ">
            {langContent.orders.orderID} :
          </h1>
          <p className="text-redBorder text-2xl font-normal mt-1">
            # {ordersId}
          </p>
        </div>
        {/* container div grid */}
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-x-10">
          {/* Order Request left */}
          {/* up */}
          <div>
            <InvoiceOrderRequesCcard
              numbersOfContainers={data?.orderRequest?.numbersOfContainers}
              containerSize={transletContainerSiz(
                data?.orderRequest?.containerSize
              )}
              deliveryDate={new Date(
                data?.orderRequest?.deliveryDate
              ).toLocaleDateString("en-GB")}
              requestDate={new Date(
                data?.orderRequest?.requestDate
              ).toLocaleDateString("en-GB")}
            />
            {/* dowen */}
            <div>
              {/* Customer Details componet */}
              <div className="py-5">
                <Cstomerdetailscard
                  userName={data?.customerDetails?.userName}
                  phoneNumber={data?.customerDetails?.phoneNumber}
                  eMail={data?.customerDetails?.email}
                />
              </div>
            </div>
          </div>
          {/* Order Request right */}
          <div>
            {/* row one  up*/}
            <div className="bg-white dark:bg-darkMood-whitBlack shadow-md rounded-xl w-full h-auto px-6">
              <div className="flex justify-between py-4">
                <p className="text-textGray1 text-lg font-medium py-3">
                  {langContent?.orders?.invoiceValue}
                </p>
                <p className="text-textGray1 text-lg font-normal pt-2">
                  <div className="flex ">
                    <p className=" ">{data?.invoiceValue}</p>
                    <p className="text-maincolor px-1">
                      {lang === "en" ? "S.R" : "ر.س"}
                    </p>
                  </div>
                </p>
              </div>
            </div>

            {/* dowen */}
            <div>
              {/* Customer Details componet */}
              <div className="py-5">
                <InvoiceValue
                  paymentMethod={data?.invoiceDetails?.paymentMethod}
                  payCurrency={data?.invoiceDetails?.payCurrency}
                  transactionDate={new Date(
                    data?.invoiceDetails?.transactionDate
                  ).toLocaleDateString("en-GB")}
                  vatAmount={data?.invoiceDetails?.vatAmount}
                  invoiceURL={data?.invoiceDetails?.invoiceURL}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default InvoiceOrderModel;
