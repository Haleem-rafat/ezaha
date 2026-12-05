import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";

const InvoiceValue = ({
  paymentMethod,
  payCurrency,
  transactionDate,
  vatAmount,
  invoiceURL,
}) => {
  const { pathname } = useLocation();
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  return (
    <div className="bg-white dark:bg-darkMood-whitBlack shadow-md rounded-xl w-full h-auto px-6">
      <h1 className="text-textGray1 text-lg font-bold pt-6">
        {langContent.orders.invoiceDetails}
      </h1>
      {/* row one */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.paymentMethod}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">
          {paymentMethod}
        </p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.payCurrency}
        </p>
        <p dir="ltr" className="text-textGray1 text-lg font-normal pt-2 ">
          {payCurrency}
        </p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.transactionDate}
        </p>
        <p dir="ltr" className="text-textGray1 text-lg font-normal pt-2 ">
          {transactionDate}
        </p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.vatAmount}
        </p>
        <p dir="ltr" className="text-textGray1 text-lg font-normal pt-2 ">
          <div className="flex ">
            <p className=" ">{vatAmount}</p>
            <p className="text-maincolor px-1">
              {lang === "en" ? "S.R" : "ر.س"}
            </p>
          </div>
        </p>
      </div>
      {/* row three */}
      <div className="flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3 pb-6">
          {langContent.orders.URL}
        </p>
        <a
          className="text-textGray1 text-lg font-normal py-3 pb-6 overflow-clip  "
          href={invoiceURL}
          target="_blank"
        >
          <p className="border-b-2 border-blue-600 text-blue-600">
            www.myfatoorah.com
          </p>
        </a>
      </div>
    </div>
  );
};

export default InvoiceValue;
