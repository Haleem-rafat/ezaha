import { Controls, Player } from "@lottiefiles/react-lottie-player";
import React from "react";
import { useLanguage } from "../../context/language-context";

const Failed = () => {
  const [lang] = useLanguage("");
  return (
    <div className="w-full mt-32">
      <div className="w-full ">
        <Player
          autoplay
          speed={1.5}
          loop
          src="https://assets6.lottiefiles.com/packages/lf20_qpwbiyxf.json"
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
        {lang === "en" ? "payment Failed" : "فشل في عملية الدفع "}
      </h1>
      <p className="text-xl  text-center text-subtext py-2 ">
        {lang === "en"
          ? "your payment has been Failed "
          : "فشل معالجة الدفع الخاص بك "}
      </p>
    </div>
  );
};

export default Failed;
