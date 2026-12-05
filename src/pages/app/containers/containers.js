import React, { useState, useEffect } from "react";

import { ContainersBreadcrumb } from "../../../component/common/Breadcrumb/Breadcrumb";
import { MdAddBox } from "react-icons/md";
import { Button } from "semantic-ui-react";
import Containerstable from "../../../component/containers-components/containers-table";
import { useHistory } from "react-router-dom";
import routes from "../../../routes";
import { content } from "../../../localization/content";
import useLocalStorage from "../../../lib/use-localstorage";
import { useLanguage } from "../../../context/language-context";

const Containers = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    window.localStorage.setItem("SizeFilter", sizes);
  }, [sizes]);

  return (
    <div className="mx-auto max-w-7xl animate-in">
      {/* BreadCrumb and add button */}
      <div className="flex flex-wrap justify-between py-11">
        <div className="py-1 px-1">
          <ContainersBreadcrumb />
        </div>
        <Button
          onClick={() => {
            if (sizes?.length < 4) {
              history.push(routes.Dashboard.containers.add, {
                containersSizes: sizes,
              });
            } else history.push(routes.Dashboard.containers.base);
          }}
          className={`${
            sizes.length < 4
              ? "bg-maincolor text-white"
              : "bg-textGray2/30 text-white"
          }  font-normal px-10 py-2 rounded-xl flex gap-x-3 ltr:ml-auto rtl:mr-auto`}
        >
          <MdAddBox size={20} />
          <p>{langContent.containers.addContainer}</p>
        </Button>
      </div>
      <div>
        <Containerstable setSizes={setSizes} />
      </div>
    </div>
  );
};

export default Containers;
