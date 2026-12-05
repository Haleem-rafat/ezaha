import React, { useState } from "react";
import { FileUploader } from "react-drag-drop-files";
import { BsPencil } from "react-icons/bs";
import { useParams } from "react-router-dom";
import { Segment } from "semantic-ui-react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import { content } from "../../localization/content";
import { toast } from "react-toastify";
import { useLanguage } from "../../context/language-context";

const Editimgcontaner = ({ imgData }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const { containerId } = useParams();
  const fileTypes = ["JPEG", "PNG", "GIF", "jpg"];
  const [isLoadingpost, setIsLoadingpost] = useState("");
  const success = (content) => toast.success(content, {});

  const [files, setFiles] = useState();
  imgData && !files && setFiles(imgData);

  const handleChangeById = ({ replacedImageId, imageIdx }) => {
    const handleChangeOptions = { replacedImageId, imageIdx };
    return handleChange.bind(handleChangeOptions);
  };

  const handleChange = function (file) {
    setIsLoadingpost(this.imageIdx);
    UploadImg(this.replacedImageId, file, this.imageIdx);
  };

  const { run, isLoading, isError, error } = useAxios();
  const UploadImg = (replaceImageId, photo, imageIdx) => {
    const formData = new FormData();
    formData.append("oldImageId", replaceImageId);
    formData.append("image", photo);
    run(
      authAxios
        .post(api.Dashboard.contanerImg(containerId), formData)
        .then((res) => {
          setFileById(imageIdx, res.data.data);
          success(
            lang === "en" ? res?.data?.message?.en : res?.data?.message?.ar
          );
        })
    ).finally(() => {
      setIsLoadingpost("");
    });
  };

  const setFileById = (imageIdx, file) => {
    files[imageIdx] = {
      id: file.id,
      link: file.link,
    };
    setFiles(files);
  };

  return (
    <div className="animate-in">
      <div className="w-[25rem]">
        <div className="grid grid-cols-2 grid-rows-2 gap-y-2  ">
          <div className="object-cover rounded-xl row-span-2">
            <Segment
              className="border-none shadow-none p-0 m-0 -z-1 bg-transparent rounded-3xl "
              loading={isLoadingpost === 0}
            >
              <FileUploader
                types={fileTypes}
                handleChange={handleChangeById({
                  replacedImageId: files && files[0]?.id,
                  imageIdx: 0,
                })}
                name="file"
              >
                <div className="object-cover rounded-xl row-span-2 relative">
                  <div className="absolute z-10 w-full h-[11.438rem] object-cover rounded-xl hover:bg-gradient-to-t hover:from-black/50 text-transparent hover:text-maincolor flex items-end justify-center py-2 cursor-pointer  ">
                    <div className="flex gap-x-1 text-xs font-normal    ">
                      <BsPencil className="mt-0.5" />
                      <p>Edit</p>
                    </div>
                  </div>
                  <img
                    className="w-[14.688rem] h-[11.438rem] object-cover rounded-xl row-span-2 "
                    src={files && files[0].link}
                    alt="img one"
                  />
                </div>
              </FileUploader>
            </Segment>
          </div>
          <div className="object-cover rounded-xl mx-auto">
            <Segment
              className="border-none shadow-none p-0 m-0 -z-1 bg-transparent rounded-3xl"
              loading={isLoadingpost === 1}
            >
              <FileUploader
                types={fileTypes}
                handleChange={handleChangeById({
                  replacedImageId: files && files[1]?.id,
                  imageIdx: 1,
                })}
                name="file"
              >
                <div className="object-cover rounded-xl mx-auto relative">
                  <div className="absolute z-10 w-[9.5rem] h-[5.438rem] object-cover rounded-xl hover:bg-gradient-to-t hover:from-black/50 text-transparent hover:text-maincolor flex items-end justify-center py-2 cursor-pointer  ">
                    <div className="flex gap-x-1 text-xs font-normal    ">
                      <BsPencil className="mt-0.5" />
                      <p>Edit</p>
                    </div>
                  </div>
                  <img
                    className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl mx-auto"
                    src={files && files[1].link}
                    alt="img two"
                  />
                </div>
              </FileUploader>
            </Segment>
          </div>
          <div className="object-cover rounded-xl mx-auto">
            <FileUploader
              types={fileTypes}
              handleChange={handleChangeById({
                replacedImageId: files && files[2]?.id,
                imageIdx: 2,
              })}
              name="file"
            >
              <Segment
                className="border-none shadow-none p-0 m-0 -z-1 bg-transparent rounded-3xl"
                loading={isLoadingpost === 2}
              >
                <div className="object-cover rounded-xl mx-auto relative">
                  <div className="absolute z-10 w-[9.5rem] h-[5.438rem] object-cover rounded-xl hover:bg-gradient-to-t hover:from-black/50 text-transparent hover:text-maincolor flex items-end justify-center py-2 cursor-pointer  ">
                    <div className="flex gap-x-1 text-xs font-normal    ">
                      <BsPencil className="mt-0.5" />
                      <p>Edit</p>
                    </div>
                  </div>
                  <img
                    className="w-[9.5rem] h-[5.438rem] object-cover rounded-xl mx-auto "
                    src={files && files[2].link}
                    alt="img three"
                  />
                </div>
              </Segment>
            </FileUploader>
          </div>
        </div>
      </div>
      <div>{error}</div>
    </div>
  );
};

export default Editimgcontaner;
