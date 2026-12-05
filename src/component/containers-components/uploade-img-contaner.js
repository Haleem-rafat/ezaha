import React, { useState, useEffect } from "react";
import { FileUploader } from "react-drag-drop-files";
import Addimageemtystat from "../../../src/assets/pic/Add-image-emty-stat.svg";
import { useLanguage } from "../../context/language-context";
import { content } from "../../localization/content";

const Uploadeimgcontaner = ({ SetPhotos }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const [fileOne, setFileOne] = useState(null);
  const handleChangeOne = (fileOne) => {
    setFileOne(fileOne);
  };
  const [fileTwo, setFileTwo] = useState(null);
  const handleChangeTwo = (fileTwo) => {
    setFileTwo(fileTwo);
  };
  const [fileThree, setFileThree] = useState(null);
  const handleChangeThree = (fileThree) => {
    setFileThree(fileThree);
  };

  useEffect(() => {
    SetPhotos([fileOne, fileTwo, fileThree]);
  }, [SetPhotos, fileOne, fileThree, fileTwo]);

  return (
    <div>
      <div className={`${fileOne ? "hidden delay-150 animate-pulse" : ""}`}>
        <FileUploader
          // multiple={true}
          handleChange={handleChangeOne}
          name="file"
          // types={fileTypes}
        >
          <div className="w-[25rem] h-48 rounded-2xl border-dashed border-border border-[1.5px] bg-dropgray">
            <img
              className="mx-auto pt-6"
              src={Addimageemtystat}
              alt="emty stat"
            />
            <p className="text-center text-textGray2 font-normal text-sm pt-1">
              {langContent.containers.Drag}
            </p>
            <p className="text-center text-textGray2 font-normal text-sm pt-1">
              {langContent.containers.or}
            </p>
            <p className="flex justify-center">
              <button className="px-10 py-1.5 border-[1px] border-dropborderyellow bg-dropyellow rounded-xl text-textGray2">
                {langContent.containers.Browse}
              </button>
            </p>
          </div>
        </FileUploader>
      </div>
      <div className={`${fileOne ? "" : "hidden"} w-[25rem]`}>
        <div className="grid grid-cols-2 grid-rows-2 gap-y-2  ">
          {fileOne && (
            <div className="object-cover rounded-xl row-span-2">
              <FileUploader handleChange={handleChangeOne} name="file">
                <img
                  className="w-[14.688rem] h-[11.438rem] object-cover rounded-xl row-span-2"
                  src={URL?.createObjectURL(fileOne)}
                  alt="img one"
                />
              </FileUploader>
            </div>
          )}
          {fileTwo ? (
            <div className="object-cover rounded-xl">
              <FileUploader handleChange={handleChangeTwo} name="file">
                <img
                  className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl mx-auto"
                  src={URL?.createObjectURL(fileTwo)}
                  alt="img two"
                />
              </FileUploader>
            </div>
          ) : (
            <FileUploader handleChange={handleChangeTwo} name="file">
              <div className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl border-dashed border-border border-[1.5px] bg-dropgray mx-auto">
                <img
                  className="mx-auto pt-4"
                  src={Addimageemtystat}
                  alt="emty stat"
                />
              </div>
            </FileUploader>
          )}
          {fileThree ? (
            <div className="object-cover rounded-xl">
              <FileUploader handleChange={handleChangeThree} name="file">
                <img
                  className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl mx-auto "
                  src={URL?.createObjectURL(fileThree)}
                  alt="img three"
                />
              </FileUploader>
            </div>
          ) : (
            <FileUploader handleChange={handleChangeThree} name="file">
              <div className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl border-dashed border-border border-[1.5px] bg-dropgray mx-auto">
                <img
                  className="mx-auto pt-4"
                  src={Addimageemtystat}
                  alt="emty stat"
                />
              </div>
            </FileUploader>
          )}
        </div>
      </div>
    </div>
  );
};

export default Uploadeimgcontaner;
