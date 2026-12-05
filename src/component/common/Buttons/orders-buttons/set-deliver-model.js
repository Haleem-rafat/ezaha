import React from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import api from "../../../../api";
import { authAxios } from "../../../../config/axios-config";
import useAxios from "../../../../lib/use-axios";
import { content } from "../../../../localization/content";
import { toast } from "react-toastify";
import { useLanguage } from "../../../../context/language-context";

function Setdelivermodel({ orderId, onReload }) {
  const [open, setOpen] = React.useState(false);

  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const { run, isLoading, data, isError, error } = useAxios({});
  const SetDelivered = () => {
    const body = {
      orderId: parseInt(orderId),
    };
    run(authAxios.post(api.Dashboard.order.setDelivered, body))
      .then(() => {
        setOpen(false);
        onReload();
        toast.success(
          lang === "en"
            ? "Set a Delivered in this orders "
            : "قم تعين هذا الطلب للوصول "
        );
      })
      .catch(() => {
        toast.error(error.message);
      });
  };

  return (
    <Modal
      className="rounded-xl w-fit scale-in"
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      trigger={
        <Button className="bg-maincolor text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR">
          {langContent.orders.setDelever}
        </Button>
      }
    >
      <Modal.Content className="rounded-xl ">
        {/* edit  */}
        <div>
          <h1 className="text-textGray1 text-2xl font-bold text-center pb-8 ">
            {langContent.orders.setDelever}
          </h1>
          <div className="text-center text-xl ">
            {langContent.orders.areYousuresetDelever}
          </div>
        </div>
      </Modal.Content>
      <Modal.Actions className="rounded-b-xl">
        <Button
          onClick={() => setOpen(false)}
          basic
          color="green"
          className=" text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.back}
        </Button>
        <Button
          loading={isLoading}
          onClick={SetDelivered}
          className="bg-maincolor text-white text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.setDelever}
        </Button>
      </Modal.Actions>
    </Modal>
  );
}

export default Setdelivermodel;
