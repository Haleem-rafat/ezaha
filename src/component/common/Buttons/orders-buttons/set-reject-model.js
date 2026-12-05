import React, { useState } from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import api from "../../../../api";
import { authAxios } from "../../../../config/axios-config";
import useAxios from "../../../../lib/use-axios";
import { content } from "../../../../localization/content";
import { toast } from "react-toastify";
import AnimatedModal from "../../timer/animated-model/animated-model";
import { useLanguage } from "../../../../context/language-context";

function Setrejectmodel({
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

  const { run, isLoading, data, isError, error } = useAxios({});
  const SetRejectRequst = () => {
    const body = {
      requestId: requestId,
    };
    run(authAxios.put(api.Dashboard.order.setRejectRequest, body)).then(() => {
      setOpen(false);
      onReload();
      toast.error(
        lang === "en"
          ? "Set Reject Requst in this orders "
          : "قم رفض هذا الطلب "
      );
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
    <AnimatedModal
      className="rounded-xl w-fit scale-in "
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      closeIcon
      trigger={
        <Button
          basic
          color="red"
          className=" text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.rejectRequest}
        </Button>
      }
    >
      <Modal.Content className="rounded-xl">
        {/* edit  */}
        <div>
          <h1 className="text-textGray1 text-2xl font-bold text-center pb-8 ">
            {langContent.orders.setRejectRequest}
          </h1>
          <div className="text-center text-xl ">
            {langContent.orders.areYousureRejectRequest}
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
          onClick={SetRejectRequst}
          basic
          color="red"
          className=" text-white text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.rejectRequest}
        </Button>
      </Modal.Actions>
    </AnimatedModal>
  );
}

export default Setrejectmodel;
