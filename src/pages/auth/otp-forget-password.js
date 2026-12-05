import React, { useState } from "react";
import smallWaveLogin from "../../../src/assets/pic/small-wave-login.svg";
import logoAuth from "../../../src/assets/pic/logo-auth.svg";
import containerwithshadowandwave from "../../../src/assets/pic/container-with-shadow-and-wave.png";
import "../../../src/assets/style/blur-style.css";
import { content } from "../../localization/content";
import { useHistory } from "react-router-dom";
import { getTimeFromSeconds } from "../../utils/time";
import { Button } from "semantic-ui-react";
import routes from "../../routes";
import { useLanguage } from "../../context/language-context";

const Otpforgetpassword = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const [remaining, setRemaining] = useState(0);
  const [allTimeData, setAllTimeData] = useState({});
  const [showResendBtn, setShowResendBtn] = useState(false);

  const tabChange = function (val) {
    const ele = document.querySelectorAll("input");
    if (ele[val - 1]?.value !== "") {
      ele[val]?.focus();
    } else if (ele[val - 1]?.value === "") {
      ele[val - 2]?.focus();
    }
  };

  // ------------------------------------------------------------- //
  // timer
  React.useEffect(() => {
    if (!window.localStorage.getItem("endTime")) {
      if (!showResendBtn) {
        createEndTime();
      }
    } else {
      setInterval(function () {
        var remaining = localStorage.endTime - new Date();
        if (remaining >= 0) {
          setRemaining(remaining);
        } else {
          localStorage.endTime = "";
          window.localStorage.removeItem("endTime");
          setShowResendBtn(true);
        }
      }, 100);
    }
  }, [showResendBtn]);

  React.useEffect(() => {
    if (remaining > 0) {
      let tdata = getTimeFromSeconds(Number(remaining / 1000).toFixed(0));
      setAllTimeData(tdata);
    }
  }, [remaining]);

  const createEndTime = () => {
    localStorage.endTime = +new Date() + 120000;

    setInterval(function () {
      var remaining = localStorage.endTime - new Date();
      if (remaining >= 0) {
        setRemaining(remaining);
      } else {
        localStorage.endTime = "";
        window.localStorage.removeItem("endTime");
        setShowResendBtn(true);
      }
    }, 100);
  };
  // ------------------------------------------------------------- //

  const [numone, SetNumOne] = useState("");
  const [numtwo, SetNumTwo] = useState("");
  const [numthree, SetNumThree] = useState("");
  const [numfour, SetNumFour] = useState("");
  const [numfive, SetNumFive] = useState("");
  const [numsix, SetNumSix] = useState("");
  const AllOtp = numone + numtwo + numthree + numfour + numfive + numsix;

  return (
    <div className="flex overflow-hidden ">
      {/* left */}
      <div className="-500 lg:w-9/12 w-full h-screen relative">
        <div>
          <div className="flex ">
            <img
              className=" fixed -bottom-[8rem] ltr:-left-[42rem] rtl:-right-[42rem]"
              src={smallWaveLogin}
              alt="smallWaveLogin"
            />
            {/* blur */}
            <div className=" edit_center-login z-50 lg:mx-10 ">
              <div className="background"></div>
              <div className="foreground ">
                <div className="py-2 border-[1px] border-border rounded-3xl  bg-white/20 dark:bg-darkMood-whitBlack/20 w-[31rem] h-[40rem] ">
                  <div>
                    <img
                      className="mx-12 mb-8 mt-12"
                      src={logoAuth}
                      alt="logoAuth"
                    />
                  </div>
                  <div className="mx-12 mb-16 text-white/80">
                    <p className="text-3xl text-white font-bold my-1">
                      {langContent.auth.forget}
                    </p>
                    <p>
                      {langContent.auth.Please}
                      +20102549520 ..
                    </p>
                  </div>
                  {/* Otp */}
                  <div className="flex justify-center">
                    <input
                      onChange={(e) => SetNumOne(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(1)}
                      maxLength="1"
                    />
                    <input
                      onChange={(e) => SetNumTwo(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(2)}
                      maxLength="1"
                    />
                    <input
                      onChange={(e) => SetNumThree(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(3)}
                      maxLength="1"
                    />
                    <input
                      onChange={(e) => SetNumFour(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(4)}
                      maxLength="1"
                    />
                    <input
                      onChange={(e) => SetNumFive(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(5)}
                      maxLength={1}
                    />
                    <input
                      onChange={(e) => SetNumSix(e.target.value)}
                      className="w-16 h-14 otp mx-2 text-2xl ltr:pl-5 rtl:pr-5 outline-none border-2 rounded-xl focus:border-maincolor"
                      type="tel"
                      onKeyUp={() => tabChange(6)}
                      maxLength="1"
                    />
                  </div>
                  {/* counter 2 min */}
                  <div className="flex mx-auto justify-center text-white px-2 mt-12 ">
                    {showResendBtn ? (
                      <div
                        className={`${showResendBtn ? "mt-6" : "mt-0"}`}
                      ></div>
                    ) : (
                      <div className="flex gap-0.5">
                        <p className="pt-0.5">{allTimeData?.minutes}</p> :
                        <p className="pt-0.5">{allTimeData?.seconds}</p>
                      </div>
                    )}
                  </div>
                  {/* resent otp */}
                  <div className="flex justify-center text-white">
                    <p>{langContent.auth.Didn}</p>
                    <Button
                      onClick={() => {
                        setShowResendBtn(false);
                      }}
                      className="bg-transparent underline p-0 px-2 text-white ltr:font-serifEN rtl:font-serifAR "
                    >
                      {langContent.auth.Resend}
                    </Button>
                  </div>
                  {/* button */}
                  <div className="flex justify-center my-20 gap-10  ">
                    <Button
                      onClick={() =>
                        history.push(routes.auth.Createnewpassword)
                      }
                      type="submit"
                      className="bg-buttonYllow drop-shadow-xl rounded-xl shadow-shadow text-white  w-[25rem] h-[3rem]ltr:font-serifEN rtl:font-serifAR "
                    >
                      {langContent.auth.Submit}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* right */}
      <div className="lg:w-10/12 w-auto relative marker">
        <div className=" left-[44%]  absolute bottom-44 z-0 "></div>
        <div className="">
          {/* backreounf wave */}
          <div className="w-full">
            <img
              className="edit_center-login max-w-4xl"
              src={containerwithshadowandwave}
              alt="yellow-contaner"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otpforgetpassword;
