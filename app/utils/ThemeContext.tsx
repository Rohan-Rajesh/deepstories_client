import { createContext, useContext } from "react";

const ThemeContext = createContext({
  colors: {
    background: "#1a1a1a",
    text: "#f5f5f5",
  },
});

export const ThemeProvider = ({ children }) => (
  <ThemeContext.Provider
    value={{ colors: { background: "#1E1E1E", text: "#ffffff" } }}
  >
    {children}
  </ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
