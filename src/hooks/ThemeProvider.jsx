import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./themeContext.js";
import { readStorage, writeStorage } from "../lib/storage.js";

const THEME_KEY = "aw-theme";
const QUERY = "(prefers-color-scheme: dark)";

const systemTheme = () =>
  window.matchMedia && window.matchMedia(QUERY).matches ? "dark" : "light";

function initialTheme() {
  const stored = readStorage(THEME_KEY);
  return stored === "dark" || stored === "light" ? stored : null;
}

export default function ThemeProvider({ children }) {
  // `choice` = choix explicite de la personne (null tant qu'elle n'a rien choisi)
  const [choice, setChoice] = useState(initialTheme);
  const [system, setSystem] = useState(systemTheme);

  // Tant qu'il n'y a pas de choix mémorisé, on suit le système en direct
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(QUERY);
    const onChange = (e) => setSystem(e.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const theme = choice ?? system;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setChoice(next);
    writeStorage(THEME_KEY, next);
  }, [theme]);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
