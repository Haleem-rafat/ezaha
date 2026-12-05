import React from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import useFilter from "../../lib/use-filter";
import { content } from "../../localization/content";
import MultiButtonFilter from "../common/Buttons/Multi-Button-Filter";
import MultiSizeButtonFilter from "../common/Buttons/Multi-Size-Button-Filter";
import { FaFilter } from "react-icons/fa";
import { useHistory } from "react-router-dom";
import { useLanguage } from "../../context/language-context";

function Filterordersmodel({
  onReload,
  status_one,
  status_two,
  status_three,
  // status_four,
  history,
  lable_one,
  lable_two,
  lable_three,
  cancel,
}) {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const [open, setOpen] = React.useState(false);
  const [datefrom, setDatefrom] = useFilter("fromDate");
  const [dateto, setDateto] = useFilter("toDate");
  const historyy = useHistory();

  const transletContainerSiz = (size) => {
    if (size === "TINY") {
      return lang === "en" ? "6 yards " : " ٦ ياردة ";
    }
    if (size === "SMALL") {
      return lang === "en" ? "10~12 yards " : " ١٠~١٢ ياردة ";
    }
    if (size === "MEDIUM") {
      return lang === "en" ? "20 yards " : " ٢٠ ياردة ";
    }
    if (size === "LARGE") {
      return lang === "en" ? "30 yards " : " ٣٠ ياردة  ";
    }
  };
  const SizeFilter = (window.localStorage.getItem("SizeFilter") || "").split(",");
  const allValue = SizeFilter.map((e) => {
    return {
      name: transletContainerSiz(e),
      value: e,
    };
  });

  return (
    <Modal
      className="rounded-3xl sm:w-auto w-[28rem] md:h-[28rem] h-auto scale-in dark:bg-darkMood-whitBlack"
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      trigger={
        <Button className="bg-white dark:bg-zinc-700 dark:text-darkMood-textWhitDark rounded-xl shadow-md text-maintext flex gap-x-3 ltr:font-serifEN rtl:font-serifAR font-normal  ">
          <FaFilter />
          {langContent.orders.filter}
        </Button>
      }
    >
      {/* edit her */}
      <div>
        <div className="mt-8">
          <label className="text-textGray1 text-2xl font-bold ltr:ml-10 ltr:mr-20 rtl:mr-10 rtl:ml-20 ">
            {langContent.orders.filterBy}
          </label>
          <div className="flex  border-bordercontaner-50 border-b-[0.5px] mx-10 py-8">
            <label className="text-textGray1 text-lg font-medium ltr:mr-20 rtl:ml-20">
              {langContent.orders.status}
            </label>
            <MultiButtonFilter
              name="status"
              values={[
                {
                  name: lable_one,
                  value: status_one,
                },
                {
                  name: lable_two,
                  value: status_two,
                },
                history === true && {
                  name: `${lable_three}`,
                  value: `${status_three}`,
                },
              ].filter(Boolean)}
              history={history}
            />
          </div>
          {SizeFilter[0] ? (
            <div className="flex  border-bordercontaner-50 border-b-[0.5px] mx-10 py-8">
              <label className="text-textGray1 text-lg font-medium ltr:mr-20 rtl:ml-20">
                {langContent.orders.Size}
              </label>
              <MultiSizeButtonFilter name="sizes" values={allValue} />
            </div>
          ) : (
            ""
          )}
        </div>
        <div>
          <div className="flex  my-2 mt-8 mx-10">
            <label className="text-textGray1 text-lg font-medium ltr:mr-10 rtl:ml-10 mt-4">
              {langContent.orders.requestDate}
            </label>
            <div className="border-bordercontaner/60 border-[1px] rounded-xl text-textGray2">
              <input
                className="py-4 border-none px-4 mx-2 rounded-xl outline-none dark:bg-darkMood-whitBlack"
                type="date"
                onChange={(e) => setDatefrom(e.target.value)}
                value={datefrom}
              />
              -
              <input
                className="py-4 border-none px-4 mx-2 rounded-xl outline-none dark:bg-darkMood-whitBlack "
                type="date"
                onChange={(e) => setDateto(e.target.value)}
                value={dateto}
              />
            </div>
          </div>
        </div>
        <div
          className={`${
            SizeFilter[0] ? "mt-8" : "mt-28"
          } flex justify-end  mx-10 py-4 md:py-0`}
        >
          <button
            onClick={() => {
              setOpen(false);
              historyy.replace(cancel);
              onReload();
            }}
            className=" text-redBorder text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR"
          >
            {langContent.orders.clearAllFilters}
          </button>
          <Button
            onClick={() => {
              onReload();
              setOpen(false);
            }}
            className="bg-maincolor text-white text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR dark:text-darkMood-whitBlack "
          >
            {langContent.orders.applyFilter}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default Filterordersmodel;
