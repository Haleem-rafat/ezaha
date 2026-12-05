import React, { useEffect } from "react";
import { MdClose, MdKeyboardArrowRight } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { useHistory } from "react-router-dom";
import api from "../../../api";
import { authAxios } from "../../../config/axios-config";
import useAxios from "../../../lib/use-axios";
import routes from "../../../routes";
import Avatar from "../Avatar/Avater";
import Swithcer from "../Swithcer-dark-mood/Swithcer";

const Navbare = ({ onClick, sid }) => {
  const history = useHistory();
  const { run, isLoading, data, isError, error } = useAxios({});
  useEffect(() => {
    run(authAxios.get(api.Dashboard.info)).then((res) => {});
  }, [run]);

  return (
    <div className=" mx-auto max-w-full flex lg:justify-end justify-between lg:px-12 px-0 ">
      <div
        className="  flex lg:hidden  bg-maincolor dark:bg-darkMood-greenBlack w-fit m-4 py-2 px-2 rounded-lg  cursor-pointer"
        onClick={onClick}
      >
        {sid ? (
          <MdClose size={25} className="text-white " />
        ) : (
          <GiHamburgerMenu size={25} className="text-white " />
        )}
      </div>
      {/* main graid lay out */}
      <div
        onClick={() => history.push(routes.Dashboard.account)}
        className="flex gap-x-4 cursor-pointer pt-4 px-2"
      >
        {/* left avatar */}
        <Avatar name={data?.name} className={"w-8 h-8 text-xs"} />
        {/* right name and supject */}
        <div>
          <p className="text-textGray1 font-normal text-xs flex">
            <p>{data?.name}</p>
            <MdKeyboardArrowRight size={15} className="rtl:rotate-180" />
          </p>
          <p className="text-maintext font-medium text-xs">Admin</p>
        </div>
      </div>
    </div>
  );
};

export default Navbare;
