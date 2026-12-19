import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(undefined);
const STORAGE_KEY_MODE = "theme-mode";

function readMode() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_MODE);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* ignore */
  }
  return "dark";
}

function applyMode(mode) {
  document.documentElement.setAttribute("data-mode", mode);
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    const initial = typeof document !== "undefined" ? readMode() : "dark";
    if (typeof document !== "undefined") applyMode(initial);
    return initial;
  });

  useEffect(() => {
    applyMode(mode);
    try {
      localStorage.setItem(STORAGE_KEY_MODE, mode);
    } catch {
      /* ignore */
    }
  }, [mode]);

  const setMode = (next) => {
    if (next === "dark" || next === "light") setModeState(next);
  };

  const toggleMode = () => setModeState((m) => (m === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme needs ThemeProvider");
  return ctx;
}
