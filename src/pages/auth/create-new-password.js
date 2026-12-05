import { Form, Formik } from "formik";
import React, { useState, useEffect } from "react";
import { Button, Checkbox } from "semantic-ui-react";
import * as Yup from "yup";
import smallWaveLogin from "../../../src/assets/pic/small-wave-login.svg";
import logoAuth from "../../../src/assets/pic/logo-auth.svg";
import containerwithshadowandwave from "../../../src/assets/pic/container-with-shadow-and-wave.png";
import "../../../src/assets/style/blur-style.css";
import { RiEye2Line, RiEyeCloseLine } from "react-icons/ri";
import FormikInput from "../../component/common/formik/formik-input";
import { useHistory } from "react-router-dom";
import { content } from "../../localization/content";
import { useLanguage } from "../../context/language-context";

const Createnewpassword = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();

  const [passwordType, setPasswordType] = useState("password");
  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };
  const loginSchema = Yup.object({
    password: Yup.string().min(3, "").max(20, "").required("req"),
    confarmpassword: Yup.string().min(8, "").max(20, "").required("req"),
  });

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
            <div className=" edit_center-login z-50 lg:mx-10 ">
              <div className="background"></div>
              <div className="foreground ">
                <div className="py-2 border-[1px] border-border rounded-3xl  bg-white/20  dark:bg-darkMood-whitBlack/20 w-[31rem] h-[40rem] ">
                  <div>
                    <img
                      className="mx-12 mb-15 mt-12 "
                      src={logoAuth}
                      alt="logoAuth"
                    />
                  </div>
                  <div className="text-white text-3xl font-bold text-center my-8">
                    {langContent.auth.PleaseSet}
                  </div>
                  <Formik
                    initialValues={{
                      password: "",
                      confarmpassword: "",
                    }}
                    // onSubmit={Login}
                    validationSchema={loginSchema}
                  >
                    {(formik) => (
                      <Form onSubmit={formik.handleSubmit}>
                        <div className="my-4 ">
                          <FormikInput
                            label={langContent.auth.newPassword}
                            placeholder={langContent.auth.newPassword}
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
                                  <RiEye2Line className="md:text-2xl text-xl" />
                                )}
                              </div>
                            }
                          />
                        </div>
                        <div className="my-4">
                          <FormikInput
                            label={langContent.auth.Renter}
                            placeholder={langContent.auth.Renter}
                            name="confarmpassword"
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
                                  <RiEye2Line className="md:text-2xl text-xl" />
                                )}
                              </div>
                            }
                          />
                        </div>
                        <div className="flex justify-center my-28 gap-10  ">
                          <Button
                            type="submit"
                            className="bg-buttonYllow drop-shadow-xl rounded-xl shadow-shadow text-white  w-[25rem] h-[3rem]  ltr:font-serifEN rtl:font-serifAR "
                          >
                            {langContent.auth.Reset}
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

export default Createnewpassword;
