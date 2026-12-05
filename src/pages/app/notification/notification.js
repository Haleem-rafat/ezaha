import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Dimmer, Loader, Segment } from "semantic-ui-react";
import api from "../../../api";
import Paginationapp from "../../../component/common/pagination/pagination-app";
import { authAxios } from "../../../config/axios-config";
import useAxios from "../../../lib/use-axios";
import { content } from "../../../localization/content";
import Notificationrow from "./notification-row";
import notificationemty from "../../../../src/assets/pic/notification-emty-stat.svg";
import { useLanguage } from "../../../context/language-context";

const Notification = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const [data, setData] = useState();
  const [pagination, SetPagination] = useState(0);
  const { search } = useLocation();

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    run(
      authAxios
        .get(`${api.notifications.getNotifications}${search}`)
        .then((res) => {
          SetPagination(res?.data?.pagination);
          setData(res?.data);
        })
    );
  }, [data?.data?.length, data?.total_items, run, search]);

  return (
    <div className="mx-auto max-w-7xl animate-in">
      <div className="text-maintext dark:text-textGray2 text-2xl font-medium px-4 sm:px-0">
        {langContent.notification.notification}
      </div>
      <div className="pt-8 relative">
        <Dimmer
          className="dark:bg-darkMood-backgroundBlack"
          active={isLoading}
          inverted
        >
          <Loader active />
        </Dimmer>
        {data?.data?.length === 0 ? (
          <div className="my-16">
            <img
              className="mx-auto mt-8"
              src={notificationemty}
              alt="containeremtystat"
            />
            <p className="text-center py-8 font-normal text-3xl text-bordercontaner">
              {lang === "en"
                ? "Ops, No Notification "
                : "  عذرًا ، لا توجد إشعارات"}
            </p>
          </div>
        ) : (
          <>
            <Notificationrow data={data} />
            <div className="flex justify-end edit_for_Pagination">
              <Paginationapp totalPages={pagination?.totalPages} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Notification;
