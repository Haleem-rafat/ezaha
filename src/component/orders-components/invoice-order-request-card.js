import React from "react";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";

const InvoiceOrderRequesCcard = ({
  numbersOfContainers,
  containerSize,
  deliveryDate,
  requestDate,
}) => {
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
      {/* row four */}
      <div className="flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3 pb-4">
          {langContent.orders.requestDateV}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3 pb-4">
          {requestDate}
        </p>
      </div>
    </div>
  );
};

export default InvoiceOrderRequesCcard;
