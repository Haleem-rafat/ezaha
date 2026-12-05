import React from "react";
import { useLanguage } from "../../context/language-context";

import { content } from "../../localization/content";

const Sizeincminput = ({
  length,
  width,
  height,
  SetLength,
  SetWidth,
  SetHeight,
  className,
}) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];
  return (
    <div className="flex gap-x-5">
      <div>
        <h1 className="text-textGray2 text-xs font-normal px-1 pb-3">
          {langContent.containers.length}
        </h1>
        <input
          className={`${className} w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center`}
          type="number"
          value={length}
          onChange={(e) => SetLength(e.target.value)}
        />
      </div>
      <div>
        <h1 className="text-textGray2 text-xs font-normal px-1 pb-3">
          {langContent.containers.width}
        </h1>
        <input
          className={`${className} w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center`}
          type="number"
          value={width}
          onChange={(e) => SetWidth(e.target.value)}
        />
      </div>
      <div>
        <h1 className="text-textGray2 text-xs font-normal px-1 pb-3">
          {langContent.containers.height}
        </h1>
        <input
          className={`${className} w-16 h-12 px-1 rounded-xl border-bordercontaner border-[1px] text-textGray1 outline-none text-center`}
          type="number"
          value={height}
          onChange={(e) => SetHeight(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Sizeincminput;
