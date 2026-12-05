import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { useHistory, useLocation } from "react-router-dom";
import { useLanguage } from "../../../context/language-context";
import { useQuery } from "../../../hooks/use-query";
import { content } from "../../../localization/content";
import routes from "../../../routes";
import Avatar from "../../common/Avatar/Avater";
import Navlinkedit from "./nav-link-edit";

const Sidebareedit = () => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const { pathname } = useLocation();
  const query = useQuery();
  const adminName = query.get("name");
  const [name, setName] = useState();
  useEffect(() => {
    window.localStorage.setItem("adminName", adminName);
    setName(window.localStorage.getItem("adminName"));
  }, [name]);
  const [sid, SetSid] = React.useState(false);
  const HandleSid = () => {
    SetSid(!sid);
  };
  return (
    // sidbare
    <div>
      <div
        className=" flex lg:hidden bg-maincolor w-fit py-2 px-2 rounded-lg  cursor-pointer relative z-50 m-4 "
        onClick={HandleSid}
      >
        {sid ? (
          <MdClose size={25} className="text-white " />
        ) : (
          <GiHamburgerMenu size={25} className="text-white " />
        )}
      </div>
      <div className="lg:flex hidden ">
        <div className="fixed  flex flex-col  h-screen w-80 overflow-hidden bg-backgroundGray dark:bg-darkMood-backgroundBlack ">
          {/* border white  */}
          <div className="">
            {/* img logo */}
            <Avatar
              name={name}
              className={"w-24 h-24 text-3xl mx-auto my-16"}
            />
          </div>
          <Navlinkedit
            title={langContent.criticalInfo.changeName}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.ediPersonalInfo.changeName)
            }
            onClick={() => history.push(routes.ediPersonalInfo.changeName)}
          />
          <Navlinkedit
            title={langContent.criticalInfo.changePassword}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.ediPersonalInfo.changePassword)
            }
            onClick={() => history.push(routes.ediPersonalInfo.changePassword)}
          />
          <Navlinkedit
            title={langContent.criticalInfo.changePhoneNumber}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.ediPersonalInfo.changePhoneNumber)
            }
            onClick={() =>
              history.push(routes.ediPersonalInfo.changePhoneNumber)
            }
          />
        </div>
      </div>
      <div
        className={
          sid
            ? "fixed z-[100] ltr:left-0 top-0 rtl:right-0 w-full h-full ease-in-out duration-500"
            : "ease-in-out duration-500 fixed ltr:left-[-100%] rtl:right-[-100%]  z-[500] "
        }
      >
        <div>
          <div className="fixed  flex flex-col  h-screen w-80 overflow-hidden bg-backgroundGray  dark:bg-darkMood-backgroundBlack">
            {/* border white  */}
            <div className="">
              {/* img logo */}
              <Avatar
                name={name}
                className={"w-24 h-24 text-3xl mx-auto my-16"}
              />
            </div>
            <Navlinkedit
              title={langContent.criticalInfo.changeName}
              isActive={
                pathname.length === 1 ||
                pathname.startsWith(routes.ediPersonalInfo.changeName)
              }
              onClick={() => {
                history.push(routes.ediPersonalInfo.changeName);
                HandleSid();
              }}
            />
            <Navlinkedit
              title={langContent.criticalInfo.changePassword}
              isActive={
                pathname.length === 1 ||
                pathname.startsWith(routes.ediPersonalInfo.changePassword)
              }
              onClick={() => {
                history.push(routes.ediPersonalInfo.changePassword);
                HandleSid();
              }}
            />
            <Navlinkedit
              title={langContent.criticalInfo.changePhoneNumber}
              isActive={
                pathname.length === 1 ||
                pathname.startsWith(routes.ediPersonalInfo.changePhoneNumber)
              }
              onClick={() => {
                history.push(routes.ediPersonalInfo.changePhoneNumber);
                HandleSid();
              }}
            />
          </div>
          <div className="w-full h-screen" onClick={HandleSid}></div>
        </div>
      </div>
    </div>
  );
};

export default Sidebareedit;
