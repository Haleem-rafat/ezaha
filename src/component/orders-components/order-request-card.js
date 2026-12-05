import React from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";
import InvoiceOrderModel from "./invoice-order-model";

//  AWAITING_DELIVERY =>   On the way  // yes
//  DELIVERED_ACTIVE =>   Arrived //yes
//  PENDING_PROVIDER_OFFER =>   Requested // no
//  PENDING_USER_PAYMENT =>   Waiting for the user // no
//  COMPLETED =>   Completed //yes
//  USER_CANCELLED_ORDER || PAYMENT_TIMED_OUT =>   Cancelled // no
//  USER_REJECTED_OFFER =>   Rejected by user /no
//  PROVIDER_REJECTED_REQUEST=> Rejected by provider // no
//  EARLY_PICK_UP_REQUEST =>  Early pickup request // yes
//  FINAL_DATE_REACHED =>  Regular pickup date // yes

const Orderrequestcard = ({
  numbersOfContainers,
  containerSize,
  deliveryDate,
  requestDate,
  purpose,
  Offer,
  invoice,
  statusInvoise,
}) => {
  const { pathname } = useLocation();
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  return (
    <div className="bg-white dark:bg-darkMood-whitBlack shadow-md rounded-xl w-full h-auto px-6">
      <h1 className="text-textGray1 text-lg font-bold pt-6">
        {langContent.orders.orderRequest}
      </h1>
      {/* row one */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.numbersOfContaniers}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">
          {numbersOfContainers}
        </p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.containerSizeV}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">
          {containerSize}
        </p>
      </div>
      {/* row three */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.deliveryDateV}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3">
          {deliveryDate}
        </p>
      </div>
      {/* row foure */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.requestDateV}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3">{requestDate}</p>
      </div>
      {/* row five */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.purpose}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3">{purpose}</p>
      </div>
      {/* row six */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.offerV}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3 ">
          <div className="flex ">
            <p className=" ">{Offer || "---"}</p>
            <p className="text-maincolor px-1">
              {lang === "en" ? "S.R" : "ر.س"}
            </p>
          </div>
        </p>
      </div>
      {/* row even */}
      <div
        className={`${
          statusInvoise === "AWAITING_DELIVERY" ||
          statusInvoise === "DELIVERED_ACTIVE" ||
          statusInvoise === "COMPLETED" ||
          statusInvoise === "EARLY_PICK_UP_REQUEST" ||
          statusInvoise === "FINAL_DATE_REACHED"
            ? "flex justify-between"
            : "hidden"
        }   `}
      >
        <p className="text-textGray1 text-lg font-medium py-3 pb-4">
          {/* {langContent.orders.offerV} */}
          {invoice}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3 pb-4">
          <div className="">
            <InvoiceOrderModel />
          </div>
        </p>
      </div>
    </div>
  );
};

export default Orderrequestcard;
