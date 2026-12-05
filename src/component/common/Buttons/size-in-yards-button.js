import React from "react";

const Sizeinyardsbutton = ({
  size,
  sizeValue,
  setSizeValue,
  sizingControl,
  sizingControlEdit,
}) => {
  return (
    <div>
      <button
        onClick={() => setSizeValue(size)}
        className={`${
          sizingControl.includes(size)
            ? "cursor-not-allowed text-textGray2"
            : sizeValue === size
            ? "bg-maincolor text-white"
            : "bg-white dark:bg-darkMood-whitBlack text-textGray2 hover:bg-greenhover"
        } w-16 h-12 rounded-xl  border-bordercontaner border-[1px] text-center `}
      >
        {size}
      </button>
    </div>
  );
};

export default Sizeinyardsbutton;
