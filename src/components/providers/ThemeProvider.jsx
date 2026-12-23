"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

const ThemeContext = createContext({
  theme: "cream",
  toggleTheme: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = "ayush-portfolio-theme";

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("cream");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "cream" || saved === "dark") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
    } catch {
      // Ignore storage access errors
    }
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "cream" || attr === "dark") {
      setThemeState(attr);
    } else {
      document.documentElement.setAttribute("data-theme", "cream");
    }
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === "cream" ? "cream" : "dark";
    setThemeState(resolved);
    document.documentElement.setAttribute("data-theme", resolved);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "cream" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
