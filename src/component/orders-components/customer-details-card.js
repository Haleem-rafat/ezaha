import React from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";

const Cstomerdetailscard = ({ userName, phoneNumber, eMail }) => {
  const { pathname } = useLocation();
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  return (
    <div className="bg-white dark:bg-darkMood-whitBlack shadow-md rounded-xl w-full h-auto px-6">
      <h1 className="text-textGray1 text-lg font-bold pt-6">
        {langContent.orders.customerDetails}
      </h1>
      {/* row one */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.userName}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">{userName}</p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.phoneNumber}
        </p>
        <p dir="ltr" className="text-textGray1 text-lg font-normal pt-2 ">
          {phoneNumber}
        </p>
      </div>
      {/* row three */}
      <div className=" flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.eMail}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3 pb-4">{eMail}</p>
      </div>
    </div>
  );
};

export default Cstomerdetailscard;
