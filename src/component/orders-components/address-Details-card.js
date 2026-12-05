import React, { useState } from "react";

import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";
import Picordersmodel from "./pic-arders-model";

const Addressdetailscard = ({
  streetName,
  buildingName,
  city,
  nearestLandmark,
  houseImage,
}) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const download = () => {
    var element = document.createElement("a");
    var file = new Blob([houseImage], { type: "image/*" });
    element.href = URL.createObjectURL(file);
    element.download = "House-Image.png";
    element.click();
  };

  const [imgsize, setImgSize] = useState();

  function getMeta(url) {
    const img = new Image();
    img.addEventListener("load", function () {
      setImgSize(this.naturalWidth + this.naturalHeight);
    });
    img.src = url;
  }
  getMeta(houseImage);

  return (
    <div className="bg-white dark:bg-darkMood-whitBlack shadow-md rounded-xl w-full h-auto px-6">
      <h1 className="text-textGray1 text-lg font-bold pt-6">
        {langContent.orders.addressDetails}
      </h1>
      {/* row one */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.streetName}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">{streetName}</p>
      </div>
      {/* row two */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.buildingName}
        </p>
        <p className="text-textGray1 text-lg font-normal pt-2">
          {buildingName}
        </p>
      </div>
      {/* row three */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.city}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3">{city}</p>
      </div>
      {/* row foure */}
      <div className="border-b-[1px] flex justify-between">
        <p className="text-textGray1 text-lg font-medium py-3">
          {langContent.orders.nearestLandmark}
        </p>
        <p className="text-textGray1 text-lg font-normal py-3">
          {nearestLandmark}
        </p>
      </div>
      {/* row five */}
      <div className="  pb-6">
        <p className="text-textGray1 text-lg font-medium py-5 pb-4 flex flex-col">
          {langContent.orders.houseImage}
          <p className="border-maincolor/70 border-2 rounded-xl mt-4  w-full py-2 px-3  flex justify-between">
            <div className="flex text-[#828282] text-sm font-normal ">
              <Picordersmodel pic={houseImage} />
              <p className="px-8">house-image.jpg</p>
            </div>
            <div className="">
              <p
                dir="ltr"
                className="text-xs text-[#B3B3B3] lrt:text-end rtl:text-start font-normal pb-2"
              >
                {imgsize} KB
              </p>
              <button
                className="text-xs text-textGray2 border-textGray2 border-b-[.5px] w-fit p-0 "
                onClick={download}
              >
                {langContent.orders.downloadImage}
              </button>
            </div>
          </p>
        </p>
      </div>
    </div>
  );
};

export default Addressdetailscard;
