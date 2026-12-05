import React from "react";

const Navlink = ({ icon, title, onClick, isActive }) => {
  return (
    <div
      onClick={onClick}
      className="w-[18.3rem] overflow-hidden cursor-pointer"
    >
      <div
        className={`${
          isActive
            ? "relative ltr:bg-gradient-to-l rtl:bg-gradient-to-r from-white/50 dark:from-darkMood-whitBlack/50  px-11 text-white dark:text-darkMood-backgroundBlack"
            : "px-11 text-white dark:text-darkMood-backgroundBlack"
        }`}
      >
        <div
          className={`${
            isActive
              ? "z-1 absolute ltr:-right-3 rtl:-left-3  h-full w-6 rounded-3xl  bg-backgroundGray dark:bg-darkMood-backgroundBlack"
              : ""
          }`}
        ></div>
        <div className="flex gap-5 py-4">
          <img src={icon} alt="icon" />
          <p>{title}</p>
        </div>
      </div>
    </div>
  );
};

export default Navlink;
