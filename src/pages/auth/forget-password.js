import { Form, Formik } from "formik";
import React from "react";
import { Button } from "semantic-ui-react";
import * as Yup from "yup";
import smallWaveLogin from "../../../src/assets/pic/small-wave-login.svg";
import logoAuth from "../../../src/assets/pic/logo-auth.svg";
import containerwithshadowandwave from "../../../src/assets/pic/container-with-shadow-and-wave.png";
import "../../../src/assets/style/blur-style.css";
import FormikInput from "../../component/common/formik/formik-input";
import { content } from "../../localization/content";
import { useHistory } from "react-router-dom";
import routes from "../../routes";
import { useLanguage } from "../../context/language-context";

const Forgetpassword = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();

  const loginSchema = Yup.object({
    PhoneNumber: Yup.string().min(3, "").max(20, "").required("req"),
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
                      {langContent.auth.enter}
                      <br></br>
                      {langContent.auth.verification}
                    </p>
                  </div>
                  <Formik
                    initialValues={{
                      PhoneNumber: "",
                    }}
                    // onSubmit={Login}
                    validationSchema={loginSchema}
                  >
                    {(formik) => (
                      <Form onSubmit={formik.handleSubmit}>
                        <div className="mt-2">
                          <FormikInput
                            label={langContent.auth.phoneNumber}
                            placeholder={langContent.auth.phoneNumber}
                            name="PhoneNumber"
                            className={"gap-3 w-[25rem] mx-auto"}
                          />
                        </div>
                        <div className="flex justify-center my-10 gap-10  ">
                          <Button
                            onClick={() =>
                              history.push(routes.auth.forgetPasswordOtp)
                            }
                            type="submit"
                            className="bg-buttonYllow drop-shadow-xl rounded-xl shadow-shadow text-white  w-[25rem] h-[3rem] ltr:font-serifEN rtl:font-serifAR "
                          >
                            {langContent.auth.send}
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

export default Forgetpassword;
