import React, { useEffect, useState } from "react";
import patternEdit from "../../../src/assets/pic/Pattern-edit.svg";
import logoEdit from "../../../src/assets/pic/Logo-edit.svg";
import * as Yup from "yup";
import { content } from "../../localization/content";
import { Form, Formik } from "formik";
import FormikInput from "../../component/common/formik/formik-input";
import { Button } from "semantic-ui-react";
import { useHistory, useLocation } from "react-router-dom";
import routes from "../../routes";
import { useQuery } from "../../hooks/use-query";
import useLocalStorage from "../../lib/use-localstorage";
import useAxios from "../../lib/use-axios";
import axios from "axios";
import api from "../../api";
import { toast } from "react-toastify";
import { useLanguage } from "../../context/language-context";

const Changename = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const query = useQuery();
  const tokenEdit = query.get("token");
  const [token, setToken] = useLocalStorage("tokenEdit", tokenEdit);
  const success = (content) => toast.success(content, {});
  const changeNameSchema = Yup.object({
    firstName: Yup.string()
      .min(3, `${langContent.auth.firstMustbe3}`)
      .max(20, `${langContent.auth.firstMustbe20}`)
      .required(`${langContent.auth.enterFName}`),
    secoundName: Yup.string()
      .min(3, `${langContent.auth.secoundMustbe3}`)
      .max(20, `${langContent.auth.secoundMustbe20}`)
      .required(`${langContent.auth.enterSName}`),
  });
  const { run, isLoading, isError, error, data, status } = useAxios();
  const changeName = (values) => {
    const body = {
      token: token,
      infoType: "name",
      infoData: `${values.firstName.trim()} ${values.secoundName.trim()}`,
    };
    run(axios.post(api.criticalinfo.updateCriticalInfo, body))
      .then((res) => {
        success(lang === "en" ? res?.data?.data?.en : res?.data?.data?.ar);
      })
      .catch((err) => {});
  };
  return (
    <div className="mx-auto max-w-7xl animate-in">
      <div className="relative ">
        <img src={patternEdit} alt="patternEdit" />
        <div className="absolute sm:py-4 py-6 sm:px-12 px-20 bottom-0 ">
          <img className="py-4" src={logoEdit} alt="logo edit" />
          <p className="py-2 text-textGray1">
            {langContent.criticalInfo.editPersonal}
          </p>
        </div>
      </div>
      <div>
        <Formik
          initialValues={{
            firstName: "",
            secoundName: "",
          }}
          onSubmit={changeName}
          validationSchema={changeNameSchema}
        >
          {(formik) => (
            <Form onSubmit={formik.handleSubmit}>
              <div className="flex flex-wrap gap-x-10 pt-8 ">
                <div className="">
                  <FormikInput
                    label={
                      <p className="text-textGray1">
                        {langContent.auth.firstName}
                      </p>
                    }
                    placeholder={langContent.auth.firstName}
                    name="firstName"
                    className={"gap-3 sm:w-[30rem] w-full mx-10"}
                  />
                </div>
                <div className="">
                  <FormikInput
                    label={
                      <p className="text-textGray1">
                        {langContent.auth.secoundName}
                      </p>
                    }
                    placeholder={langContent.auth.secoundName}
                    name="secoundName"
                    className={"gap-3 sm:w-[30rem] w-full mx-10"}
                  />
                </div>
              </div>
              <div className="flex md:justify-end justify-center px-0 md:px-32">
                <div className="flex gap-x-3 pt-40">
                  <Button
                    basic
                    color="green"
                    onClick={() => history.push(routes.auth.logIn)}
                    className="w-48 h-14 bg-backgroundGray dark:bg-darkMood-backgroundBlack text-maincolor text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR "
                  >
                    {langContent.criticalInfo.login}
                  </Button>
                  <Button
                    loading={isLoading}
                    type="submit"
                    className="w-48 h-14 bg-maincolor text-white  text-base font-medium rounded-xl ltr:font-serifEN rtl:font-serifAR "
                  >
                    {langContent.criticalInfo.saveChanges}
                  </Button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Changename;
