import React, { useState } from "react";
import Accounttabs from "../../../component/Account-components/account-tabs";
import { useLanguage } from "../../../context/language-context";
import { content } from "../../../localization/content";

const Account = ({}) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  return (
    <div className="mx-auto max-w-7xl bg-backgroundGray dark:bg-darkMood-backgroundBlack px-4 sm:px-0">
      <p className="text-textGray1 text-2xl font-bold px-1">{`${langContent.acount.myAccount}`}</p>
      <Accounttabs />
    </div>
  );
};

export default Account;
