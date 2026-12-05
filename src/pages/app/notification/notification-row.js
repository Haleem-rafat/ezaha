import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import ReactTimeAgo from "react-time-ago";
import Avatar from "../../../component/common/Avatar/Avater";
import Timeago from "../../../component/common/time-ago/time-ago";
import { useLanguage } from "../../../context/language-context";
import { content } from "../../../localization/content";
import routes from "../../../routes";

const Notificationrow = ({ data }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();

  function timeSince(datetime) {
    let seconds = Math.floor((new Date() - datetime) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) {
      return {
        section: "old",
        // displayDate: Math.floor(interval) + " y.ago", // TODO: change the date to DD:MM HH:SS
        displayDate: `${datetime.getDay()}`,
      };
    }
    interval = seconds / 2592000;
    if (interval > 1) {
      return {
        section: "old",
        displayDate: Math.floor(interval) + `${langContent.notification.m}`, // TODO: change the date to DD:MM HH:SS
      };
    }
    interval = seconds / 86400;
    if (interval >= 2) {
      return {
        section: "old",
        displayDate: Math.floor(interval) + ` ${langContent.notification.d}`, // TODO: change the date to DD:MM HH:SS
        // displayDate: `${datetime.getDate()}:${
        //   Number(datetime.getMonth()) + 1
        // } - ${datetime.getHours()}:${datetime.getMinutes()}`,
      };
    }
    if (interval > 1) {
      return {
        section: "yes",
        // displayDate: Math.floor(interval) + " d. ago", // TODO: change the date to HH:SS
        displayDate: ` ${datetime.getHours()}:${datetime.getMinutes()}`,
      };
    }
    interval = seconds / 3600;
    if (interval > 1) {
      return {
        section: "new",
        displayDate: Math.floor(interval) + ` ${langContent.notification.hr}`,
      };
    }
    interval = seconds / 60;
    if (interval > 1) {
      return {
        section: "new",
        displayDate: Math.floor(interval) + ` ${langContent.notification.min}`,
      };
    }
    return {
      section: "new",
      displayDate: Math.ceil(interval) + ` ${langContent.notification.min}`,
    };
  }

  let currentSection = "";
  return (
    <div className="px-4 sm:px-0">
      {data?.data?.map((e) => {
        let notificationDateData = timeSince(new Date(e?.createdAt));
        const successfully = e?.enTitle.split(" ").includes("successfully");
        const canceled = e?.enTitle.split(" ").includes("canceled");
        return (
          <div>
            {notificationDateData.section !== currentSection
              ? notificationDateData.section === "old"
                ? (currentSection = "old") && (
                    <div className="text-textGray2 text-base font-normal py-2 px-1 sm:px-0">
                      {langContent.notification.Older}
                    </div>
                  )
                : notificationDateData.section === "yes"
                ? (currentSection = "yes") && (
                    <div className="text-textGray2 text-base font-normal py-2 px-1 sm:px-0">
                      {langContent.notification.Yesterday}
                    </div>
                  )
                : (currentSection = "new") && (
                    <div className="text-textGray2 text-base font-normal py-2 px-1 sm:px-0">
                      {langContent.notification.Today}
                    </div>
                  )
              : ""}
            <div
              key={e?.id}
              onClick={() => {
                history.push(
                  e?.orderId
                    ? routes.Dashboard.orders.viewSearchOrders(e?.orderId)
                    : routes.Dashboard.payments
                );
              }}
              className=" border-bordercontaner border-b-[0.5px] py-2  "
            >
              <div
                className={`${
                  successfully
                    ? "bg-[#00A6530F] rounded-xl "
                    : canceled
                    ? "bg-[#FAAF190F] rounded-xl"
                    : ""
                } flex justify-between active:bg-white/90 active:dark:bg-darkMood-whitBlack/90 active:rounded-xl hover:bg-white/50  hover:dark:bg-darkMood-whitBlack/50  hover:rounded-xl cursor-pointer  `}
              >
                <div className="flex gap-x-1">
                  {/* avatar */}
                  <Avatar
                    name={e?.senderUserName || "My Fatora"}
                    className={"w-10 h-10 mx-4 mt-3"}
                  />
                  <div>
                    {/* title */}
                    <h1 className="text-maintext dark:text-textGray2 text-base font-medium pt-2">
                      {lang === "en" ? e?.enTitle : e?.arTitle}
                    </h1>
                    {/* body */}
                    <p className="text-textGray1 text-base font-normal sm:pb-2 pb-0">
                      {lang === "en" ? e?.enBody : e?.arBody}
                    </p>
                    {/* time res */}
                    <div className="text-textGray2 text-base font-normal sm:hidden block">
                      {notificationDateData.displayDate}
                    </div>
                  </div>
                </div>
                {/* time res */}
                <div className="text-textGray2 text-base font-normal px-6 pt-4 hidden sm:block">
                  {notificationDateData.displayDate}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Notificationrow;
