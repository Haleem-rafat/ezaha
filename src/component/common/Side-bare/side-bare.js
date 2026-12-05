import React from "react";
import { useHistory, useLocation } from "react-router-dom";
import { content } from "../../../localization/content";
import routes from "../../../routes";
import Containericon from "../../../../src/assets/pic/Container-icon.svg";
import Notificationicon from "../../../../src/assets/pic/Notification-icon.svg";
import ordersicon from "../../../../src/assets/pic/orders-icon.svg";
import paymenticon from "../../../../src/assets/pic/payment-icon.svg";
import logosidebare from "../../../../src/assets/pic/logo-auth.svg";
import logouticon from "../../../../src/assets/pic/Logout-icon.svg";
import bgundersidebare from "../../../../src/assets/pic/bg-under-sidebare.svg";
import Navlink from "./nav-link";
import { Dropdown } from "semantic-ui-react";
import { useAuthState } from "../../../context/auth-context";
import Sidebarmob from "./side-bare-mob";
import Swithcer from "../Swithcer-dark-mood/Swithcer";
import { useLanguage } from "../../../context/language-context";

const Sidebare = ({ HandleSid, sid }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  const history = useHistory();
  const { pathname } = useLocation();
  const { logout } = useAuthState();

  return (
    // sidbare
    <div>
      <div className="lg:flex hidden ">
        <div className="fixed  flex flex-col  h-screen w-80 overflow-hidden bg-maincolor dark:bg-darkMood-greenBlack ">
          {/* border white  */}
          <div className="absolute ltr:-right-5 rtl:-left-5  h-screen w-12 rounded-full bg-backgroundGray dark:bg-darkMood-backgroundBlack"></div>
          <div className="">
            {/* img logo */}
            <img
              className="py-16  px-8 text-center text-4xl text-white"
              src={logosidebare}
              alt="main logo"
            />
            {/* flex col aliment side bare */}
            <p className="text-backgroundGray/50 px-11 py-6 text-sm font-normal ">
              {langContent.sidebare.dashboard}
            </p>
          </div>
          {/* <div className=" flex flex-col bg-yellow-500"> */}
          {/* <div className="bg-blue-500"> */}
          <Navlink
            icon={Containericon}
            title={langContent.sidebare.myContainer}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.Dashboard.containers.base)
            }
            onClick={() => {
              history.push(routes.Dashboard.containers.base);
            }}
          />
          <Navlink
            icon={Notificationicon}
            title={langContent.sidebare.notification}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.Dashboard.notifications)
            }
            onClick={() => history.push(routes.Dashboard.notifications)}
          />
          <Navlink
            icon={ordersicon}
            title={langContent.sidebare.order}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.Dashboard.orders.base)
            }
            onClick={() => history.push(routes.Dashboard.orders.base)}
          />
          <Navlink
            icon={paymenticon}
            title={langContent.sidebare.payment}
            isActive={
              pathname.length === 1 ||
              pathname.startsWith(routes.Dashboard.payments)
            }
            onClick={() => history.push(routes.Dashboard.payments)}
          />
          <div className=" text-white mt-auto mb-10 w-[18.3rem]">
            {/* when fix color */}
            {/* <div className="mx-10">
            <Swithcer />
          </div> */}
            <div className="border-b-2 mx-10">
              <Dropdown
                className="text-xl py-6"
                text={lang === "en" ? "Language" : "اللغة"}
              >
                <Dropdown.Menu>
                  <Dropdown.Item
                    onClick={() => {
                      setLang("en");
                    }}
                  >
                    {lang === "en" ? "English" : "الانجليزية"}
                  </Dropdown.Item>
                  <hr />
                  <Dropdown.Item
                    onClick={() => {
                      setLang("ar");
                    }}
                  >
                    {lang === "en" ? "Arabic" : "العربية"}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="relative">
              <img
                className="absolute -z-10 -bottom-32 ltr:right-1/3 rtl:left-1/3 dark:hidden"
                src={bgundersidebare}
                alt="bg-under-sidebare"
              />
              <div
                onClick={() => {
                  logout();
                  history.push(routes.auth.logIn);
                }}
                className="bg-white/20 dark:bg-darkMood-whitBlack/20 rounded-full px-4 py-2 w-fit mx-8 my-2 flex gap-x-4 cursor-pointer"
              >
                <img src={logouticon} alt="" />
                <p>{langContent.sidebare.signOut}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          sid
            ? "fixed z-[100] ltr:left-0 top-0 rtl:right-0 w-full h-full ease-in-out duration-500"
            : "ease-in-out duration-500 fixed ltr:left-[-100%] rtl:right-[-100%]  z-[500] "
        }
      >
        <div className="flex justify-between ">
          <Sidebarmob HandleSid={HandleSid} />
          <button
            onClick={HandleSid}
            className="bg-backgroundGray dark:bg-darkMood-backgroundBlack w-full h-screen"
          ></button>
        </div>
      </div>
    </div>
  );
};

export default Sidebare;
