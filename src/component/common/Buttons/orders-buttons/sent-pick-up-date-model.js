import React from "react";
import { Button, Modal } from "semantic-ui-react";
import { content } from "../../../../localization/content";
import { toast } from "react-toastify";
import useAxios from "../../../../lib/use-axios";
import { authAxios } from "../../../../config/axios-config";
import api from "../../../../api";
import { useLanguage } from "../../../../context/language-context";

function Sentpickupdatemodel({ orderId, onReload }) {
  const [open, setOpen] = React.useState(false);

  const [pickupDate, SetPickupDate] = React.useState(
    new Date()?.toLocaleDateString("en-CA")
  );

  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  const { run, isLoading, data, isError, error } = useAxios({});
  const setPickupDate = () => {
    const body = {
      orderId: parseInt(orderId),
      pickupDate: pickupDate,
    };
    run(authAxios.put(api.Dashboard.order.setPickupDate, body))
      .then((res) => {
        setOpen(false);
        onReload();
        toast.success(
          lang === "en" ? res?.data?.message?.en : res?.data?.message?.ar
        );
      })
      .catch(() => {
        toast.error(error.message);
      });
  };

  const dateOne = pickupDate;
  const dateTwo = new Date()?.toLocaleDateString("en-CA");

  return (
    <Modal
      className="rounded-xl w-fit scale-in"
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      closeIcon
      open={open}
      trigger={
        <Button
          basic
          color="yellow"
          className="bg-buttonYllow text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.sendPickupDate}
        </Button>
      }
    >
      <Modal.Content className="rounded-xl">
        {/* edit */}
        <div>
          <h1 className="text-textGray1 text-2xl font-bold text-center pb-8 ">
            {langContent.orders.sendPickupDate}
          </h1>
          <div className="text-center">
            <input
              className="border-2 rounded-2xl w-80 h-16 text-textGray2 mt-4 px-2 outline-none text-center mx-auto"
              type="date"
              value={pickupDate}
              onChange={(e) => SetPickupDate(e?.target?.value)}
            />
            <span className="h-4 mt-1 text-red-600  flex justify-center text-sm  ">
              {lang === "en" ? error?.message?.en : error?.message?.ar}
            </span>
            {dateOne < dateTwo ? (
              <p className="h-4  text-red-600  flex justify-center text-sm  ">
                {lang === "en"
                  ? "Please make sure you enter the date correctly."
                  : "من فضلك تأكد من ادخال التاريخ بالشكل الصحيح"}
              </p>
            ) : (
              ""
            )}
          </div>
        </div>
      </Modal.Content>
      <Modal.Actions className="rounded-b-xl">
        <Button
          onClick={() => setOpen(false)}
          basic
          color="green"
          className=" text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR "
        >
          {langContent.orders.back}
        </Button>
        <Button
          loading={isLoading}
          onClick={dateOne < dateTwo ? "" : setPickupDate}
          basic
          disabled={dateOne < dateTwo}
          color="yellow"
          className={`${
            dateOne < dateTwo ? "" : ""
          }  text-white text-base font-normal rounded-xl w-52 h-14 ltr:font-serifEN rtl:font-serifAR  `}
        >
          {langContent.orders.sendPickupDate}
        </Button>
      </Modal.Actions>
    </Modal>
  );
}

export default Sentpickupdatemodel;
