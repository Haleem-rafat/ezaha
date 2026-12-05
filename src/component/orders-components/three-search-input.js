import React, { useEffect, useState } from "react";
import { Dropdown, Input, Select } from "semantic-ui-react";
import { IoMdArrowDropdown } from "react-icons/io";
import { AiFillCaretDown } from "react-icons/ai";
import useFilter from "../../lib/use-filter";
import { useDebouncedCallback } from "use-debounce";
import { content } from "../../localization/content";
import { useQuery } from "../../hooks/use-query";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language-context";

const ThreeSearchInput = ({ isLoading }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const { search } = useLocation();

  const options = [
    { key: "orderId", text: `${langContent.orders.orderID}`, value: "orderId" },
    { key: "name", text: `${langContent.orders.name}`, value: "name" },
    {
      key: "phoneNumber",
      text: `${langContent.orders.phone}`,
      value: "phoneNumber",
    },
  ];

  const [key, setKey] = useFilter("searchKey", "orderId");
  const [val, setval] = useFilter("searchValue", "");

  const debounced = useDebouncedCallback((value) => setval(value), 750);

  return (
    <div>
      <Input
        className="outline-none focus:outline-hidden ltr:font-serifEN rtl:font-serifEN  "
        label={
          <Dropdown
            className="bg-transparent border-[1px] border-border w-28 px-6 text-subtext/70 flex ltr:font-serifEN rtl:font-serifEN font-normal"
            basic
            options={options}
            defaultValue={key}
            icon={<AiFillCaretDown size={15} className="text-admingreen" />}
            onChange={(e, { value }) => {
              setKey(value);
            }}
          />
        }
        icon="search"
        labelPosition="left"
        placeholder={langContent.orders.search}
        iconPosition="Right"
        onChange={(e, { value }) => {
          debounced(value);
        }}
      />
    </div>
  );
};

export default ThreeSearchInput;
