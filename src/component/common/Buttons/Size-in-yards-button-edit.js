import React from "react";

const Sizeinyardsbuttonedit = ({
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
          sizingControl === size
            ? "cursor-not-allowed text-textGray2"
            : sizeValue === size
            ? "bg-maincolor text-white"
            : " text-textGray2 cursor-not-allowed"
        } w-16 h-12 rounded-xl  border-bordercontaner border-[1px] text-center `}
      >
        {size}
      </button>
    </div>
  );
};

export default Sizeinyardsbuttonedit;
