import { useEffect } from "react";
import useLocalStorage from "../lib/use-localstorage";

export default function useDarkSide() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const colorTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(colorTheme);
    root.classList.add(theme);
    setTheme(theme);
  }, [theme, colorTheme, setTheme]);
  return [colorTheme, setTheme];
}
