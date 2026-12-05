import React, { useState } from "react";

import { DarkModeSwitch } from "react-toggle-dark-mode";
import useDarkSide from "../../../hooks/use-darkSide";

export default function Swithcer() {
  const [colorTheme, setTheme] = useDarkSide();
  const [darkSide, setDarkSide] = useState(
    colorTheme === "light" ? true : false
  );

  const toggleDarkMode = (checked) => {
    setTheme(colorTheme);
    setDarkSide(checked);
  };
  return (
    <>
      <div className="flex gap-x-5">
        <DarkModeSwitch
          checked={darkSide}
          onChange={toggleDarkMode}
          size={40}
          moonColor="white"
          sunColor="white"
        />
        {/* <p className="text-2xl pt-2">{colorTheme}</p> */}
      </div>
    </>
  );
}
