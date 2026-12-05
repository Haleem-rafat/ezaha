import React from "react";

const InputForm = ({
  type,
  placeholder,
  label,
  width,
  value,
  icon,
  className,
  login,
  ...props
}) => {
  return (
    <div className="mx-2">
      <div className="flex flex-col-reverse ">
        <div
          dir="ltr"
          className={`${className} flex  rtl:flex-row-reverse  justify-between rounded-xl  border-2 outline-none  bg-[#FFFFFFD9] drop-shadow-md shadow-inner shadow-[#DEFFDC4D] `}
        >
          <input
            className={`outline-none px-2 py-2  rounded-xl bg-transparent  w-full  rtl:text-right ltr:text-left `}
            type={type}
            placeholder={placeholder}
            value={value}
            {...props}
          />
          <div className="flex mx-8 items-center ">{icon}</div>
        </div>
        <label className="my-2 mx-10 text-label">{label}</label>
      </div>
    </div>
  );
};

export default InputForm;
