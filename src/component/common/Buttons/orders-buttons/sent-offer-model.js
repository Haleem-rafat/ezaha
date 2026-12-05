import React, { useState } from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import api from "../../../../api";
import { authAxios } from "../../../../config/axios-config";
import useAxios from "../../../../lib/use-axios";
import { content } from "../../../../localization/content";
import { toast } from "react-toastify";
import { useLanguage } from "../../../../context/language-context";

function Sentoffermodel({
  requestId,
  onReload,
  numberOfContainers,
  containerSize,
  address,
}) {
  const [open, setOpen] = React.useState(false);
  const [offer, setoffer] = React.useState();
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const number = (t) => /^(?:[1-9]\d*)$/.test(t);
  const { run, isLoading, data, isError, error } = useAxios({});
  const SentOffer = () => {
    const body = {
      requestId: requestId,
      price: parseInt(offer),
    };
    run(authAxios.post(api.Dashboard.order.sentOffer, body)).then(() => {
      setOpen(false);
      onReload();
      toast
        .success(
          lang === "en" ? "sent offer successfully " : "تم إرسل العرض بنجاح"
        )
        .catch();
    });
  };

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

  return (
    <Modal
      className="rounded-xl w-fit scale-in "
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      closeIcon
      trigger={
        <Button className="bg-maincolor text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR">
          {langContent.orders.sendOffer}
        </Button>
      }
    >
      <Modal.Content className="rounded-xl">
        {/* edit  */}
        <div>
          <h1 className="text-textGray1 text-2xl font-bold text-center pb-8 ">
            {langContent.orders.sendOffer}
          </h1>
          <div className="text-center">
            <div className="border-2 rounded-xl flex justify-center gap-x-5 w-80 h-16 mx-auto ">
              <input
                className=" text-maincolor my-0  outline-none text-lg text-center"
                type="number"
                onChange={(e) => {
                  number(e?.target?.value);
                  setoffer(e?.target?.value);
                }}
                placeholder=""
              />
              <p className="text-maincolor my-auto px-1 text-xl">
                {lang === "en" ? "S.R" : "ر.س"}
              </p>
            </div>

            <span className="h-4 my-4 text-red-600  flex flex-col justify-center text-sm   ">
              <p>{lang === "en" ? error?.message?.en : error?.message?.ar}</p>
              {number(offer) === true
                ? ""
                : lang === "en"
                ? "Please make sure you enter the number correctly."
                : "من فضلك تأكد من ادخال الرقم بالشكل الصحيح"}
            </span>
          </div>
        </div>
      </Modal.Content>
      <Modal.Actions className="rounded-b-xl">
        <Button
          onClick={() => setOpen(false)}
          basic
          color="green"
          className=" text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR"
        >
          {langContent.orders.back}
        </Button>
        <Button
          loading={isLoading}
          onClick={number(offer) === true ? SentOffer : ""}
          className={`${
            number(offer) === true ? "bg-maincolor" : "bg-maincolor/50 "
          } text-white text-base font-normal rounded-xl sm:w-52 w-44  h-14 ltr:font-serifEN rtl:font-serifAR `}
        >
          {langContent.orders.sendOffer}
        </Button>
      </Modal.Actions>
    </Modal>
  );
}

export default Sentoffermodel;
