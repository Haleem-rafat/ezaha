import React from "react";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";
import Avatar from "../common/Avatar/Avater";
import Paginationapp from "../common/pagination/pagination-app";
import RatingStare from "../common/rating-star/rating-star";

const Tablereview = ({ id, date, comments, name, rate }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  return (
    <div>
      <div className="w-full h-auto bg-white dark:bg-darkMood-whitBlack rounded-3xl shadow-md hover:border-[1px] animate-in hover:border-maincolor my-8">
        <div className="py-7">
          <div className="flex justify-between flex-wrap mx-8 pb-3">
            {/* row one */}
            <div className="flex ">
              <Avatar className={"w-9 h-9 "} name={name} />
              <p className="ltr:ml-3 rtl:mr-3 ltr:mr-6 rtl:ml-6 text-maintext text-base font-bold">
                {name}
              </p>
              <p className="pt-0.5">
                <RatingStare max={rate} size={"small"} />
              </p>
            </div>
            {/* row two */}
            <div>
              <p className="text-base text-textGray1 font-bold">
                {langContent.Rating.orderID}
              </p>
              <p className="text-base text-textGray1 font-normal">#{id}</p>
            </div>
            {/* row three */}
            <div>
              <p className="text-base text-textGray1 font-bold">
                {langContent.Rating.pickUp}
              </p>
              <p className="text-base text-textGray1 font-normal">{date}</p>
            </div>
          </div>
          <div className="text-textGray1 text-sm font-normal mx-8 py-2 overflow-clip">
            {comments}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tablereview;
