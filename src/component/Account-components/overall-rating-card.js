import React from "react";
import RatingStare from "../common/rating-star/rating-star";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import { BiMinus } from "react-icons/bi";
import { content } from "../../localization/content";
import { useLanguage } from "../../context/language-context";

const Overallratingcard = ({
  positiveSection,
  negativeSection,
  statistics,
}) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  return (
    <div className="bg-white dark:bg-darkMood-whitBlack rounded-xl sm:w-[30rem] w-auto h-48 animate-in ">
      <div className="flex justify-between mx-10 pt-10 text-textGray1 text-sm font-medium">
        <p className="my-auto">
          {statistics?.statistics?.averageRating}
          <span> {langContent.Rating.of}</span> 5
        </p>
        <p>
          <RatingStare
            max={statistics?.statistics?.averageRating}
            size={"huge"}
          />
        </p>
        <p className="my-auto">
          {statistics?.statistics?.numberOfReviews}
          <span className="px-1">{langContent.Rating.CustomersRating}</span>
        </p>
      </div>
      {/*  */}
      <div className="flex justify-between mx-10 pt-7">
        {/* postive  */}
        <div>
          <p className="text-maintext text-2xl font-medium">
            {positiveSection?.numberOfReviews}
          </p>
          <p className="flex text-textGray1 text-sm font-normal pt-3">
            <span
              className={`${
                positiveSection?.color === "green"
                  ? "text-maincolor"
                  : positiveSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } `}
            >
              {positiveSection?.dir === "up" ? (
                <GoTriangleUp size={17} />
              ) : positiveSection?.dir === "down" ? (
                <GoTriangleDown size={17} />
              ) : (
                <BiMinus size={17} />
              )}
            </span>
            <span
              className={`${
                positiveSection?.color === "green"
                  ? "text-maincolor"
                  : positiveSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } `}
            >
              {positiveSection?.percentage}
            </span>
            <span
              className={`${
                positiveSection?.color === "green"
                  ? "text-maincolor"
                  : positiveSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } ltr:mr-1 rtl:ml-1 `}
            >
              %
            </span>
            {langContent.Rating.from}
          </p>
        </div>
        {/* neqtive */}
        <div>
          <p className="text-maintext text-2xl font-medium">
            {negativeSection?.numberOfReviews}
          </p>
          <p className="flex text-textGray1 text-sm font-normal pt-3">
            <span
              className={`${
                negativeSection?.color === "green"
                  ? "text-maincolor"
                  : negativeSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } `}
            >
              {negativeSection?.dir === "up" ? (
                <GoTriangleUp size={17} />
              ) : negativeSection?.dir === "down" ? (
                <GoTriangleDown size={17} />
              ) : (
                <BiMinus size={17} />
              )}
            </span>
            <span
              className={`${
                negativeSection?.color === "green"
                  ? "text-maincolor"
                  : negativeSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } `}
            >
              {negativeSection?.percentage}
            </span>
            <span
              className={`${
                negativeSection?.color === "green"
                  ? "text-maincolor"
                  : negativeSection?.color === "gray"
                  ? "text-textGray1"
                  : "text-redBorder"
              } ltr:mr-1 rtl:ml-1 `}
            >
              %
            </span>
            {langContent.Rating.from}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Overallratingcard;
