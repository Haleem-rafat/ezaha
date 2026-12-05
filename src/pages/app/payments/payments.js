import React from "react";
import { useLanguage } from "../../../context/language-context";
import { content } from "../../../localization/content";
import PaymentTable from "./payment-table";

const Payments = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  return (
    <div className="max-w-7xl mx-auto animate-in">
      <div className="text-maintext dark:text-textGray2 text-2xl font-medium px-4 sm:px-0">
        {langContent.sidebare.payment}
      </div>
      <PaymentTable />
    </div>
  );
};

export default Payments;
