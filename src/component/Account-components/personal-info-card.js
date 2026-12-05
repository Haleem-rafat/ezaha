import React, { useState, useEffect } from "react";
import Avatar from "../common/Avatar/Avater";
import { BsPencil } from "react-icons/bs";
import useAxios from "../../lib/use-axios";
import { authAxios } from "../../config/axios-config";
import api from "../../api";
import Requestaneditmodel from "./request-an-edit-model";
import { content } from "../../localization/content";
import { Button, Dimmer, Loader, Segment } from "semantic-ui-react";
import useLocalStorage from "../../lib/use-localstorage";
import Timer from "../common/timer/timer";
import { useLanguage } from "../../context/language-context";

const Personalinfocard = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const [openAcceptModal, setOpenAcceptModal] = useState(false);
  const [sucssmsg, setSucssmsg] = useState();
  const { run, isLoading, data, isError, error } = useAxios({});

  const [canSendResendRequest, setCanSendResendRequest] = useLocalStorage(
    "canSendResendRequest",
    true,
    undefined,
    (val) => JSON.parse(val)
  );

  const requestNnEdit = () => {
    run(authAxios.get(api.criticalinfo.updateCriticalInfo)).then((res) => {
      setCanSendResendRequest(false);
      setOpenAcceptModal(true);
      setSucssmsg(res?.data?.message);
    });
  };
  const {
    run: runGetInfo,
    isLoading: loadingGetInfo,
    data: dataGetInfo,
    isError: isErrorGetInfo,
    error: errorGetInfo,
  } = useAxios({});

  useEffect(() => {
    runGetInfo(authAxios.get(api.Dashboard.info)).then((res) => {});
  }, [run, runGetInfo]);

  useEffect(() => {
    if (lang === "en" ? error?.message.en : error?.message.ar) {
    }
  }, [error?.message.ar, error?.message.en, lang]);

  return (
    <div className="mx-auto max-w-7xl mt-4  animate-in relative">
      <Dimmer
        className="dark:bg-darkMood-backgroundBlack"
        active={isLoading}
        inverted
      >
        <Loader active />
      </Dimmer>
      <div className="text-maincolor flex justify-end pb-8 sm:pb-0 ">
        {canSendResendRequest ? (
          <Button
            className="bg-subgreen w-fit flex gap-2 px-5 py-1.5 rounded-xl cursor-pointer mb-6 hover:bg-subgreen text-maincolor font-normal"
            loading={isLoading}
            onClick={() => {
              requestNnEdit();
            }}
          >
            <div className="flex gap-x-1">
              <BsPencil size={16} />
              <p>{langContent.acount.requestAnEdit}</p>
            </div>
          </Button>
        ) : (
          <div className="bg-subgreen w-fit flex gap-2 px-5 py-1.5 rounded-xl cursor-pointer mb-6 hover:bg-subgreen text-maincolor font-normal">
            <Timer
              className={"text-maincolor"}
              canSendResendRequest={canSendResendRequest}
              setCanSendResendRequest={setCanSendResendRequest}
            />
          </div>
        )}
      </div>
      <div className="bg-white dark:bg-darkMood-whitBlack w-full rounded-xl  shadow-lg relative">
        <div className="absolute flex justify-center items-center -top-16 bg-backgroundGray dark:bg-darkMood-backgroundBlack w-36 h-36 rounded-full center-avatar-account ">
          <Avatar name={dataGetInfo?.name} className={"w-24 h-24 text-4xl "} />
        </div>
        <div className="mx-6  py-6 text-textGray1 text-lg font-bold"></div>
        <div className="flex justify-between mx-6 border-b-2  py-6 ">
          <p className="text-textGray1 text-lg font-medium">
            {langContent.acount.Name}
          </p>
          <p className="text-textGray1 text-lg font-normal">
            {dataGetInfo?.name}
          </p>
        </div>
        <div className="flex justify-between mx-6 border-b-2  py-6 ">
          <p className="text-textGray1 text-lg font-medium">
            {langContent.acount.email}
          </p>
          <p className="text-textGray1 text-lg font-normal">
            {dataGetInfo?.email}
          </p>
        </div>
        <div className="flex justify-between mx-6 py-6 ">
          <p className="text-textGray1 text-lg font-medium">
            {langContent.acount.Phone}
          </p>
          <p dir="ltr" className="text-textGray1 text-lg font-normal">
            {dataGetInfo?.customerSupportNumber}
          </p>
        </div>
        {/* <div className="flex justify-between mx-6 py-6 ">
            <p className="text-textGray1 text-lg font-medium">Gender :</p>
            <p className="text-textGray1 text-lg font-normal">male</p>
          </div> */}
      </div>
      {openAcceptModal && (
        <Requestaneditmodel
          open={openAcceptModal}
          onClose={() => setOpenAcceptModal(false)}
          massg={lang === "en" ? sucssmsg?.en : sucssmsg?.ar}
        />
      )}
    </div>
  );
};

export default Personalinfocard;
