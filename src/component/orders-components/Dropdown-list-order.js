import React, { useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { Dropdown } from "semantic-ui-react";
import { useLanguage } from "../../context/language-context";

import DropdownFilter from "../common/DropdownFilter";

const Dropdownlistorder = () => {
  const [lang, setLang] = useLanguage("");
  const options = [
    { key: 1, text: `${lang === "en" ? "Oldest" : " الأقدم"}`, value: "desc" },
    { key: 2, text: `${lang === "en" ? "Newest" : " الأحدث"}`, value: "asc" },
  ];

  return (
    <div>
      <DropdownFilter
        compact
        name="sort"
        options={options}
        selection
        defaultValue="asc"
      />
    </div>
  );
};

export default Dropdownlistorder;
