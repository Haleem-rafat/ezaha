import React from "react";
import useFilter from "../../../lib/use-filter";

const removeFromArray = (arr, v) => arr.filter((a) => a !== v);

const MultiSizeButtonFilter = ({ name, values, history }) => {
  const [filter, setFilter] = useFilter(name, []);

  return (
    <div className="flex flex-wrap md:flex-nowrap mt-1">
      {values.map((v) => (
        <div className="flex gap-x-3">
          <button
            className={`${
              filter?.includes(v?.value)
                ? "bg-maincolor text-white border-[1px] border-maincolor"
                : "bg-white dark:bg-darkMood-whitBlack  text-maincolor border-[1px] border-bordercontaner"
            }  w-5 h-5 rounded-full `}
            onClick={() =>
              setFilter(
                filter.includes(v?.value)
                  ? removeFromArray(filter, v?.value)
                  : [...filter, v?.value]
              )
            }
          ></button>
          <p className="text-textGray2 text-base font-normal px-2  ltr:mr-12 rtl:ml-12">
            {v?.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MultiSizeButtonFilter;
