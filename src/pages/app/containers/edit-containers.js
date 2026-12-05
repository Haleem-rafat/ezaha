import React, { useState, useEffect } from "react";

import { CgMathMinus, CgMathPlus } from "react-icons/cg";
import { useHistory, useParams } from "react-router-dom";
import { Button, Dimmer, Loader, Segment } from "semantic-ui-react";
import api from "../../../api";
import { ContainersBreadcrumb } from "../../../component/common/Breadcrumb/Breadcrumb";
import Editimgcontaner from "../../../component/containers-components/edit-img-contaner";
import Sizeincminput from "../../../component/containers-components/size-in-cm-input";
import { authAxios } from "../../../config/axios-config";
import useAxios from "../../../lib/use-axios";
import { content } from "../../../localization/content";
import routes from "../../../routes";
import { toast } from "react-toastify";
import Sizeinyardsbuttonedit from "../../../component/common/Buttons/Size-in-yards-button-edit";
import { useLanguage } from "../../../context/language-context";

const Editcontainers = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const [sizeValue, setSizeValue] = useState(0);
  const [CapacityMin, SetCapacityMin] = useState(0);
  const [CapacityMax, SetCapacityMax] = useState(0);
  const [length, SetLength] = useState(0);
  const [width, SetWidth] = useState(0);
  const [height, SetHeight] = useState(0);
  const [num, SetNum] = useState(0);
  const handelplus = () => SetNum(num + 1);
  const handelnegt = () => SetNum(num - 1);

  const history = useHistory();
  const [data, setData] = useState();
  const { containerId } = useParams();

  const transletContainerSiz = (size) => {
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

  const { run, isLoading, isError, error } = useAxios([]);
  useEffect(() => {
    run(
      authAxios.get(api.Dashboard.singleContaner(containerId)).then((res) => {
        setData(res?.data);
        setSizeValue(transletContainerSiz(res?.data?.data?.size));
        SetLength(res?.data?.data?.size_long);
        SetWidth(res?.data?.data?.size_tall);
        SetHeight(res?.data?.data?.size_wide);
        SetCapacityMin(res?.data?.data?.capacity_min);
        SetCapacityMax(res?.data?.data?.capacity_max);
        SetNum(res?.data?.data?.availabile_amount);
      })
    );
  }, [containerId, history, run]);
  const {
    run: runPut,
    isLoading: isLoadingPut,
    error: errorPut,
  } = useAxios([]);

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
      updateAmuntContaner();
    }
  };

  const updateAmuntContaner = () => {
    const body = {
      availabile_amount: parseInt(num),
      capacity_max: parseInt(CapacityMax),
      capacity_min: parseInt(CapacityMin),
      size_long: parseInt(length),
      size_tall: parseInt(height),
      size_wide: parseInt(width),
    };
    runPut(
      authAxios
        .put(api.Dashboard.updateAmunt(containerId), body)
        .then((res) => {
          toast.success(
            lang === "en" ? res?.data?.message?.en : res?.data?.message?.ar
          );
          history.push(routes.Dashboard.containers.base);
        })
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-12 relative animate-in">
      <Dimmer
        className="dark:bg-darkMood-backgroundBlack"
        active={isLoading}
        inverted
      >
        <Loader active />
      </Dimmer>
      {/* ContainersBreadcrumb */}
      <div className="px-1">
        <ContainersBreadcrumb edit={containerId} />
      </div>
      {/* graid layout */}
      <div className="pt-8 grid md:grid-cols-2 grid-cols-1">
        {/* left  */}
        <div className="mx-auto md:mx-0">
          {/* heder */}
          <h1 className="pb-6 text-maintext text-base font-medium">
            {langContent.containers.containerDetails}
          </h1>
          {/* size in yards */}
          <div>
            <h2 className="pb-6 text-textGray2 text-sm font-normal">
              {langContent.containers.sizeInYards}
            </h2>
            <div className="flex gap-x-5 pb-8">
              <Sizeinyardsbuttonedit sizeValue={sizeValue} size={6} />
              <Sizeinyardsbuttonedit sizeValue={sizeValue} size={"10~12"} />
              <Sizeinyardsbuttonedit sizeValue={sizeValue} size={20} />
              <Sizeinyardsbuttonedit sizeValue={sizeValue} size={30} />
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
                length={length}
                width={width}
                height={height}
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
                <p className=" w-16 h-12 py-3 rounded-xl border-bordercontaner border-[1px] flex justify-center bg-white   dark:bg-darkMood-whitBlack">
                  <input
                    className=" bg-white dark:bg-darkMood-whitBlack outline-none  w-14 text-center appearance-none text-textGray1 "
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
            <div>
              <h1 className="pb-5 text-textGray2 text-sm font-normal">
                {langContent.containers.containerCapacity}
              </h1>
              <div className="flex gap-x-3">
                <input
                  className=" w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center "
                  type="number"
                  value={CapacityMin}
                  onChange={(e) => SetCapacityMin(e.target.value)}
                />
                <p className="text-xl pt-2 text-textGray1">
                  {langContent.containers.kg}
                </p>
                <input
                  className=" w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center"
                  type="number"
                  value={CapacityMax}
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
              {langContent.containers.containerPhotos}
            </h1>
            <h6 className="text-sm text-bordercontaner font-normal">
              {langContent.containers.photosMax3}
            </h6>
          </div>
          <div className="flex ">
            <div>
              {/* uploud img componend  */}
              <div>
                <Editimgcontaner imgData={data?.data?.images} />
              </div>
              {/* Buttons action cancel and add */}
              <div className="flex gap-x-3 pt-36">
                <Button
                  basic
                  color="green"
                  className="w-48 h-14 bg-backgroundGray dark:bg-darkMood-backgroundBlack text-maincolor text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR "
                  onClick={() => history.push(routes.Dashboard.containers.base)}
                >
                  {langContent.containers.back}
                </Button>
                <Button
                  loading={isLoadingPut}
                  onClick={() => {
                    onSave();
                  }}
                  className="w-48 h-14 bg-maincolor text-white  text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR "
                >
                  {langContent.containers.save}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {errorPut}
    </div>
  );
};

export default Editcontainers;
