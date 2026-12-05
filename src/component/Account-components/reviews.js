import React, { useEffect } from "react";
import { Dimmer, Loader, Segment } from "semantic-ui-react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";

import useAxios from "../../lib/use-axios";
import { content } from "../../localization/content";
import Avatar from "../common/Avatar/Avater";
import Paginationapp from "../common/pagination/pagination-app";
import RatingStare from "../common/rating-star/rating-star";
import Overallratingcard from "./overall-rating-card";
import Tablereview from "./table-review";
import reviwemtystat from "../../../src/assets/pic/reviw-emty-stat.svg";
import { useLanguage } from "../../context/language-context";

const Reviews = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const { run, isLoading, data, isError, error } = useAxios({});
  useEffect(() => {
    run(authAxios.get(api.Dashboard.reviews)).then((res) => {});
  }, [run]);

  return (
    <div className="animate-in">
      {data?.reviews?.length === 0 ? (
        <div className="my-16">
          <img
            className="mx-auto mt-8"
            src={reviwemtystat}
            alt="reviwemtystat"
          />
          <p className="text-center py-8 font-normal text-3xl text-bordercontaner">
            {lang === "en" ? "Ops, No Reviews " : "  عذرًا ، لا توجد تعليقات"}
          </p>
        </div>
      ) : (
        <div className="relative">
          <Dimmer
            className="dark:bg-darkMood-backgroundBlack"
            active={isLoading}
            inverted
          >
            <Loader active />
          </Dimmer>
          {/* Overall Rating */}
          <div>
            <h1 className="pb-4 text-base font-medium text-maintext">
              {langContent.Rating.overallRating}
            </h1>
            <Overallratingcard
              statistics={data}
              positiveSection={data?.statistics?.positiveSection}
              negativeSection={data?.statistics?.negativeSection}
            />
          </div>
          <p className="pt-8 text-base font-normal text-textGray2 mx-1 flex">
            {langContent.Rating.Showing}
            <p className="px-1">{data?.reviews?.length} </p>
            {langContent.Rating.of}
            <p className="px-1">{data?.pagination?.totalItems} </p>
            {langContent.Rating.reviews}
          </p>
          {/* table row */}
          {data?.reviews?.map((e) => (
            <div>
              <Tablereview
                id={e?.order?.id}
                name={e?.order?.user?.name}
                date={new Date(e?.order?.expairyDate).toLocaleDateString(
                  "en-GB"
                )}
                comments={e?.review}
                rate={e?.rate}
              />
            </div>
          ))}
          {/* Paginationapp */}
          <div className=" edit_for_Pagination flex justify-end">
            <Paginationapp totalPages={data?.pagination?.totalPages} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
