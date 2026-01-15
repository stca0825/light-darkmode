/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { THEMES } from "../Theme/theme";

const ThemeContext = createContext(null);

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        colors: THEMES[theme],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
