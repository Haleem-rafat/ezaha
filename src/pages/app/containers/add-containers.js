import React, { useState } from "react";
import { CgMathPlus, CgMathMinus } from "react-icons/cg";
import { useHistory, useLocation } from "react-router-dom";
import { Button } from "semantic-ui-react";
import api from "../../../api";
import { ContainersBreadcrumb } from "../../../component/common/Breadcrumb/Breadcrumb";
import Sizeinyardsbutton from "../../../component/common/Buttons/size-in-yards-button";
import Sizeincminput from "../../../component/containers-components/size-in-cm-input";
import Uploadeimgcontaner from "../../../component/containers-components/uploade-img-contaner";
import { authAxios } from "../../../config/axios-config";
import useAxios from "../../../lib/use-axios";
import { content } from "../../../localization/content";
import routes from "../../../routes";
import { toast } from "react-toastify";
import { useLanguage } from "../../../context/language-context";

const Addcontainers = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const [sizeValue, setSizeValue] = useState(0);
  const [CapacityMin, SetCapacityMin] = useState(0);
  const [CapacityMax, SetCapacityMax] = useState(0);
  const [length, SetLength] = useState(0);
  const [width, SetWidth] = useState(0);
  const [height, SetHeight] = useState(0);
  const [num, SetNum] = useState(0);
  const [photos, SetPhotos] = useState([]);
  const handelplus = () => SetNum(num + 1);
  const handelnegt = () => SetNum(num - 1);
  const history = useHistory();

  const number = (t) => /^(?:[1-9]\d*)$/.test(t);

  const onSave = () => {
    if (
      sizeValue &&
      num > 0 &&
      number(width) &&
      number(width) &&
      number(length) &&
      number(CapacityMin) &&
      number(CapacityMax)
    ) {
      addContaner();
    }
  };

  const transletContainerSize = (size) => {
    if (size === "TINY") {
      return 6;
    }
    if (size === "SMALL") {
      return "10~12";
    }
    if (size === "MEDIUM") {
      return 20;
    }
    if (size === "LARGE") {
      return 30;
    }
  };
  const { state } = useLocation();
  const containersSizes = state?.containersSizes;
  const sizingControl = containersSizes.map((size) =>
    transletContainerSize(size)
  );

  const transletContainerSizConvert = (size) => {
    if (size === 6) {
      return "TINY";
    }
    if (size === "10~12") {
      return "SMALL";
    }
    if (size === 20) {
      return "MEDIUM";
    }
    if (size === 30) {
      return "LARGE";
    }
  };

  const { run, isLoading, isError, error, data } = useAxios();
  const addContaner = () => {
    const productimages = [];
    for (let i = 0; i < photos?.length; i++) {
      productimages.push(photos[i]);
    }
    const formData = new FormData();
    formData.append("availabile_amount", num);
    formData.append("size", transletContainerSizConvert(sizeValue));
    formData.append("capacity_min", CapacityMin);
    formData.append("capacity_max", CapacityMax);
    formData.append("size_wide", width);
    formData.append("size_tall", length);
    formData.append("size_long", height);
    for (let photo of photos) formData.append("images", photo);

    run(
      authAxios
        .post(api.Dashboard.addContaner, formData)
        .then((res) => {
          toast.success(
            lang === "en"
              ? "Container was Add successfully"
              : "تم إضافة الحاوية بنجاح"
          );
          history.push(routes.Dashboard.containers.base);
        })
        .catch((err) => {
          toast.error(
            lang === "en"
              ? err?.response?.data?.message?.en
              : err.response?.data?.message?.ar
          );
        })
    ).finally(() => {});
  };

  return (
    <div className="max-w-7xl mx-auto py-12 animate-in">
      {/* ContainersBreadcrumb */}
      <div className="px-1">
        <ContainersBreadcrumb />
      </div>
      {/* graid layout */}
      <div className="pt-8 grid md:grid-cols-2 grid-cols-1">
        {/* left  */}
        <div className="mx-auto md:mx-0">
          {/* heder */}
          <h1 className="pb-6 text-maintext text-base font-medium">
            {langContent.containers.addContainerDdetails}
          </h1>
          {/* size in yards */}
          <div>
            <h2 className="pb-6 text-textGray2 text-sm font-normal">
              {langContent.containers.sizeInYards}
            </h2>
            <div className="flex gap-x-5 pb-8">
              <Sizeinyardsbutton
                sizingControl={sizingControl}
                setSizeValue={setSizeValue}
                sizeValue={sizeValue}
                size={6}
              />
              <Sizeinyardsbutton
                sizingControl={sizingControl}
                sizeValue={sizeValue}
                setSizeValue={setSizeValue}
                size={"10~12"}
              />
              <Sizeinyardsbutton
                sizingControl={sizingControl}
                setSizeValue={setSizeValue}
                sizeValue={sizeValue}
                size={20}
              />
              <Sizeinyardsbutton
                sizingControl={sizingControl}
                setSizeValue={setSizeValue}
                sizeValue={sizeValue}
                size={30}
              />
            </div>
          </div>
          {/* Size in cm */}
          <div>
            <h2 className="pb-6 text-textGray2 text-sm font-normal">
              {langContent.containers.SizeInCm}
            </h2>
            <div className="pb-8">
              <Sizeincminput
                SetLength={SetLength}
                SetWidth={SetWidth}
                SetHeight={SetHeight}
              />
            </div>
          </div>
          {/* Numbers of container  and Container capacity */}
          <div className="flex gap-x-14">
            {/* left Numbers of container */}
            <div>
              <h1 className="pb-5 text-textGray2 text-sm font-normal">
                {langContent.containers.numbersOfContainer}
              </h1>
              <div className="flex">
                <button
                  className="text-maincolor text-3xl"
                  onClick={num <= 0 ? "" : handelnegt}
                >
                  <CgMathMinus />
                </button>
                <p className=" w-16 h-12 py-3 rounded-xl border-bordercontaner border-[1px] flex justify-center bg-white dark:bg-darkMood-whitBlack">
                  <input
                    className=" bg-white  dark:bg-darkMood-whitBlack outline-none  w-14 text-center appearance-none text-textGray1 "
                    type="number"
                    value={num <= 0 ? 0 : num}
                    onChange={(e) => SetNum(parseInt(e.target.value))}
                  />
                </p>
                <button
                  className="text-maincolor text-3xl"
                  onClick={handelplus}
                >
                  <CgMathPlus />
                </button>
              </div>
            </div>
            {/* right Container capacity */}
            <div className="">
              <h1 className="pb-5 text-textGray2 text-sm font-normal">
                {langContent.containers.containerCapacity}
              </h1>
              <div className="flex gap-x-3">
                <input
                  className=" w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center "
                  type="number"
                  onChange={(e) => SetCapacityMin(e.target.value)}
                />
                <p className="text-xl pt-2 text-textGray1">
                  {langContent.containers.kg}
                </p>
                <input
                  className=" w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center"
                  type="number"
                  onChange={(e) => SetCapacityMax(e.target.value)}
                />
                <p className="text-xl pt-2 text-textGray1">
                  {langContent.containers.kg}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* right */}
        <div className="mx-auto md:mx-0 mt-12 md:mt-0">
          <div className="flex  gap-x-40">
            <h1 className="pb-2 text-maintext text-base font-medium">
              {langContent.containers.addContainerPhoto}
            </h1>
            <h6 className="text-sm text-bordercontaner font-normal">
              {langContent.containers.photosMax3}
            </h6>
          </div>
          <div className="flex ">
            <div>
              {/* uploud img componend  */}
              <div className="pb-28">
                <Uploadeimgcontaner SetPhotos={SetPhotos} />
              </div>
              <p className="text-red-500 py-2">
                {lang === "en"
                  ? error?.message?.en || error?.message[0] || error?.message[1]
                  : error?.message?.ar}
              </p>
              {/* Buttons action cancel and add */}
              <div className="flex gap-x-3 ">
                <Button
                  basic
                  color="green"
                  className="w-48 h-14 bg-backgroundGray dark:bg-darkMood-backgroundBlack text-maincolor text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR "
                  onClick={() => history.push(routes.Dashboard.containers.base)}
                >
                  {langContent.containers.back}
                </Button>
                <Button
                  loading={isLoading}
                  onClick={() => {
                    onSave();
                  }}
                  className={`${
                    sizeValue &&
                    num > 0 &&
                    number(width) &&
                    number(width) &&
                    number(length) &&
                    number(CapacityMin) &&
                    number(CapacityMax)
                      ? "bg-maincolor text-white "
                      : "bg-maincolor/60 text-white "
                  } w-48 h-14  text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR `}
                >
                  {langContent.containers.add_Container}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addcontainers;
