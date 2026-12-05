import React, { useState } from "react";
import { Tab } from "semantic-ui-react";
import { useLocation } from "react-router-dom";
import useTab from "../../hooks/use-tab";
import routes from "../../routes";
import { content } from "../../localization/content";
import Personalinfocard from "./personal-info-card";
import Editaccount from "./personal-info-edit";
import Reviews from "./reviews";
import { useLanguage } from "../../context/language-context";

const Accounttabs = ({ setTile }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const { pathname } = useLocation();
  const [step, setStep] = useState(1);

  const panes = [
    {
      menuItem: `${langContent.acount.personalInfo}`,
      route: routes.Dashboard.accountPersonalInfo,
      render: () => (
        <div>
          <Tab.Pane className="border-none h-full  bg-backgroundGray animate-in dark:bg-darkMood-backgroundBlack">
            {step === 1 && (
              <Personalinfocard setTile={setTile} setStep={setStep} />
            )}
          </Tab.Pane>
        </div>
      ),
    },
    {
      menuItem: `${langContent.acount.reviewsRating}`,
      route: routes.Dashboard.accountReviewsRating,
      render: () => (
        <div>
          <Tab.Pane className="border-none h-full bg-backgroundGray animate-in dark:bg-darkMood-backgroundBlack">
            <Reviews />
          </Tab.Pane>
        </div>
      ),
    },
  ];
  const { activeIndex, onTabChange } = useTab({ panes });

  const theme = localStorage.getItem("theme");
  console.log(theme);
  return (
    <div className="">
      <div
        className={`${
          theme === "light"
            ? "edit-For-account-tab "
            : "edit-For-account-tab-dark"
        } mx-auto h-auto max-w-7xl mt-8 edit-For-account-tab `}
      >
        <Tab
          menu={{
            secondary: true,
            pointing: true,
            className: "flex flex-wrap ",
          }}
          activeIndex={activeIndex}
          onTabChange={onTabChange}
          panes={panes}
        />
      </div>
    </div>
  );
};

export default Accounttabs;
