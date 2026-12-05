import React from "react";
import { Player, Controls } from "@lottiefiles/react-lottie-player";
import { useLanguage } from "../../context/language-context";

const Success = () => {
  const [lang] = useLanguage("");
  return (
    <div className="w-full mt-32 center-abs ">
      <div className="w-full ">
        <Player
          autoplay
          speed={1.5}
          loop
          src="https://assets2.lottiefiles.com/packages/lf20_pqnfmone.json"
        >
          <Controls
            visible={false}
            buttons={[
              "play",
              "repeat",
              "frame",
              "debug",
              "snapshot",
              "background",
            ]}
          />
        </Player>
      </div>
      <h1 className="text-3xl font-medium text-center py-2">
        {lang === "en" ? "payment successful" : "تم الدفع بنجاح"}
      </h1>
      <p className="text-xl  text-center text-subtext py-2 ">
        {lang === "en"
          ? "your payment has been successfully processed"
          : "تمت معالجة الدفع الخاص بك بنجاح"}
      </p>
    </div>
  );
};

export default Success;
