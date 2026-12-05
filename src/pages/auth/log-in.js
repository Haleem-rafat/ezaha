import { Form, Formik } from "formik";
import React, { useState, useEffect } from "react";
import { Button, Checkbox } from "semantic-ui-react";
import * as Yup from "yup";
import smallWaveLogin from "../../../src/assets/pic/small-wave-login.svg";
import logoAuth from "../../../src/assets/pic/logo-auth.svg";
import containerwithshadowandwave from "../../../src/assets/pic/container-with-shadow-and-wave.png";
import "../../../src/assets/style/blur-style.css";
import { RiEyeCloseLine } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import FormikInput from "../../component/common/formik/formik-input";
import { useHistory } from "react-router-dom";
import routes from "../../routes";
import { content } from "../../localization/content";
import useAxios from "../../lib/use-axios";
import auth from "../../utils/auth";
import axios from "axios";
import api from "../../api";
import { authAxios, useMocks } from "../../config/axios-config";
import Requestaneditmodel from "../../component/Account-components/request-an-edit-model";
import Timer from "../../component/common/timer/timer";
import useLocalStorage from "../../lib/use-localstorage";
import { useLanguage } from "../../context/language-context";

const Login = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();

  const [openAcceptModal, setOpenAcceptModal] = useState(false);
  const [sucssmsg, setSucssmsg] = useState();

  const [canSendResendRequest, setCanSendResendRequest] = useLocalStorage(
    "canSendResendRequest",
    true,
    undefined,
    (val) => JSON.parse(val)
  );

  const [passwordType, setPasswordType] = useState("password");
  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };
  const loginSchema = Yup.object({
    name: Yup.string()
      .min(6, `${langContent.auth.Adminnamemustne6}`)
      .max(20, `${langContent.auth.Adminnamemustne20}`)
      .required(`${langContent.auth.Adminname}`),
    password: Yup.string()
      .min(8, `${langContent.auth.enterPassmustbe8}`)
      .max(20, `${langContent.auth.enterPassmustbe20}`)
      .required(`${langContent.auth.enterPass}`),
  });

  const [showElementone, setShowElementone] = useState(false);
  const [showElementtwo, setShowElementtwo] = useState(false);
  const [showElementthree, setShowElementthree] = useState(false);

  useEffect(() => {
    setInterval(() => {
      setShowElementone((p) => !p);
      setTimeout(() => {
        setShowElementtwo((p) => !p);
      }, 1000);
      setTimeout(() => {
        setShowElementthree((p) => !p);
      }, 2000);
    }, 3000);
  }, []);

  const { run, isLoading, isError, error, data, status } = useAxios();
  const Login = (values) => {
    run(axios.post(api.auth.login, values))
      .then((res) => {
        const { access_token, refresh_token } = res.data.data;
        auth.setToken({
          newAccessToken: access_token,
          newRefreshToken: refresh_token,
        });
        history.push(routes.Dashboard.containers.base);
      })
      .catch((err) => {});
  };
  const {
    run: runForget,
    isLoading: isLoadingForget,
    isError: isErrorForget,
    error: errForget,
    data: dataForget,
    status: statusForget,
  } = useAxios();

  const requestForget = () => {
    runForget(authAxios.get(api.criticalinfo.forgetPassword)).then((res) => {
      setSucssmsg(res?.data?.message);
      setOpenAcceptModal(true);
      setCanSendResendRequest(false);
    });
  };

  return (
    <div className="flex overflow-hidden animate-in">
      {/* left */}
      <div className=" lg:w-9/12 w-full h-screen relative">
        <div>
          <div className="flex ">
            <img
              className=" fixed -bottom-[8rem] ltr:-left-[42rem] rtl:-right-[42rem]"
              src={smallWaveLogin}
              alt="smallWaveLogin"
            />
            <div className=" edit_center-login z-50 lg:mx-10  ">
              <div className="background"></div>
              <div className="foreground ">
                <div className="py-2 border-[1px] border-border rounded-3xl bg-white/20  dark:bg-darkMood-whitBlack/20 w-[31rem]  ">
                  <div>
                    <img
                      className="mx-12 mb-5 mt-12"
                      src={logoAuth}
                      alt="logoAuth"
                    />
                  </div>
                  <div className="mx-12 text-white/80">
                    <p className="text-3xl text-white font-bold my-1">
                      {langContent?.auth?.welcomeBack}
                    </p>
                    <p>
                      {langContent.auth.nice} <br></br>
                      {langContent.auth.your}
                    </p>
                  </div>
                  <Formik
                    // demo build: any credentials work, so prefill them
                    initialValues={{
                      name: useMocks ? "rawasi-admin" : "",
                      password: useMocks ? "demo1234" : "",
                    }}
                    onSubmit={Login}
                    validationSchema={loginSchema}
                  >
                    {(formik) => (
                      <Form onSubmit={formik.handleSubmit}>
                        <div className="mt-2">
                          <FormikInput
                            label={langContent.auth.adminName}
                            placeholder={langContent.auth.adminName}
                            name="name"
                            className={"gap-3 w-[25rem] mx-auto"}
                          />
                        </div>
                        <div className="my-7">
                          <FormikInput
                            label={langContent.auth.password}
                            placeholder={langContent.auth.password}
                            name="password"
                            type={passwordType}
                            className={" gap-3 w-[25rem] mx-auto "}
                            icon={
                              <div
                                className="cursor-pointer "
                                onClick={togglePassword}
                              >
                                {passwordType === "password" ? (
                                  <RiEyeCloseLine className="md:text-2xl text-xl" />
                                ) : (
                                  <FaEye className="md:text-2xl text-xl" />
                                )}
                              </div>
                            }
                          />
                          {useMocks && (
                            <p className="text-white/80 text-sm px-12 pt-3">
                              {lang === "en"
                                ? "Demo mode: press log in, any name and password work."
                                : "وضع العرض: اضغط تسجيل الدخول، أي اسم وكلمة مرور تعمل."}
                            </p>
                          )}
                          <p className="text-red-500 px-12 pt-2 ">
                            {lang === "en"
                              ? error?.message?.en
                              : error?.message?.ar}
                          </p>
                        </div>
                        <div className="flex mx-12 my-14 justify-between text-white text-sm font-normal">
                          <Checkbox
                            className="bg-transparent"
                            label={langContent.auth.rememberPassword}
                          />

                          {canSendResendRequest ? (
                            <Button
                              loading={isLoadingForget}
                              as="div"
                              onClick={() => {
                                requestForget();
                              }}
                              className="bg-transparent text-white text-sm font-normal p-0 rtl:font-serifAR ltr:font-serifEN"
                            >
                              {langContent.auth.forgetPassword}
                            </Button>
                          ) : (
                            <div>
                              <Timer
                                canSendResendRequest={canSendResendRequest}
                                setCanSendResendRequest={
                                  setCanSendResendRequest
                                }
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex justify-center my-8 gap-10  ">
                          <Button
                            loading={isLoading || isErrorForget}
                            type="submit"
                            className="bg-buttonYllow drop-shadow-xl rounded-xl shadow-shadow text-white  w-[25rem] h-[3rem]  ltr:font-serifEN rtl:font-serifAR "
                          >
                            {langContent.auth.lgoIn}
                          </Button>
                        </div>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* right */}
      <div className="lg:w-10/12 w-auto relative marker">
        <div className="">
          {/* backreounf wave */}
          <div className=" edit_center-login">
            <img
              className=" max-w-4xl"
              src={containerwithshadowandwave}
              alt="yellow-contaner"
            />
            <div className="  flex justify-center ">
              <div className="flex gap-5">
                <div
                  className={
                    showElementone
                      ? "bg-buttonYllow rounded-full w-3 h-3"
                      : "bg-white dark:bg-darkMood-whitBlack rounded-full w-3 h-3"
                  }
                ></div>
                <div
                  className={
                    showElementtwo
                      ? "bg-buttonYllow rounded-full w-3 h-3"
                      : "bg-white dark:bg-darkMood-whitBlack rounded-full w-3 h-3"
                  }
                ></div>
                <div
                  className={
                    showElementthree
                      ? "bg-buttonYllow rounded-full w-3 h-3"
                      : "bg-white  dark:bg-darkMood-whitBlack rounded-full w-3 h-3"
                  }
                ></div>
              </div>
            </div>
            {showElementone ? (
              <div className="absolute top-[24%] left-[8%] z-40">
                <div className="background"></div>
                <div className="foreground bg-white/50 dark:bg-darkMood-whitBlack/50 m-8 w-fit rounded-lg p-2 px-16">
                  <p className="py-1 text-maintext font-bold text-lg">
                    {langContent.auth.Check}
                  </p>
                </div>
              </div>
            ) : (
              ""
            )}
            {showElementtwo ? (
              <div className="absolute top-[43%] left-[46%] z-40">
                <div className="background"></div>
                <div className="foreground bg-white/50  dark:bg-darkMood-whitBlack/50 m-8 w-fit rounded-lg p-2 px-20">
                  <p className="py-1 text-maintext font-bold text-lg">
                    {langContent.auth.Edit}
                  </p>
                </div>
              </div>
            ) : (
              ""
            )}
            {showElementthree ? (
              <div className="absolute top-[60%] left-1  z-40 ">
                <div className="background"></div>
                <div className="foreground bg-white/50 dark:bg-darkMood-whitBlack/50 m-8 w-fit rounded-lg p-2 px-10">
                  <p className="py-1 text-maintext font-bold text-lg">
                    {langContent.auth.Track}
                  </p>
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      {openAcceptModal && (
        <Requestaneditmodel
          open={openAcceptModal}
          onClose={() => setOpenAcceptModal(false)}
          massg={lang === "en" ? sucssmsg.en : sucssmsg.ar}
        />
      )}
    </div>
  );
};

export default Login;
