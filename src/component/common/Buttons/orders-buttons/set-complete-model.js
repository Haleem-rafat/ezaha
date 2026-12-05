import React from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";
import api from "../../../../api";
import { authAxios } from "../../../../config/axios-config";
import useAxios from "../../../../lib/use-axios";
import { content } from "../../../../localization/content";
import { toast } from "react-toastify";
import { useLanguage } from "../../../../context/language-context";

function Setcompletemodel({ orderId, onReload }) {
  const [open, setOpen] = React.useState(false);

  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const { run, isLoading, data, isError, error } = useAxios({});
  const SetCompleted = () => {
    const body = {
      orderId: parseInt(orderId),
    };
    run(authAxios.post(api.Dashboard.order.setCompleted, body))
      .then(() => {
        setOpen(false);
        onReload();
        toast.success(
          lang === "en"
            ? "Set a Completed in this orders "
            : "قم تعين هذا الطلب كمكتمل "
        );
      })
      .catch(() => {
        toast.error(error.message);
      });
  };

  return (
    <Modal
      className="rounded-xl w-fit scale-in "
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      trigger={
        <Button className="bg-maincolor text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR ">
          {langContent.orders.setComplete}
        </Button>
      }
    >
      <Modal.Content className="rounded-xl ">
        {/* edit  */}
        <div>
          <h1 className="text-textGray1 text-2xl font-bold text-center pb-8 ">
            {langContent.orders.setComplete}
          </h1>
          <div className="text-center text-xl ">
            {langContent.orders.areYousuresetComplete}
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
          onClick={SetCompleted}
          className="bg-maincolor text-white text-base font-normal rounded-xl sm:w-52 w-44 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.setComplete}
        </Button>
      </Modal.Actions>
    </Modal>
  );
}

export default Setcompletemodel;
