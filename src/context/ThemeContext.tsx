import { createContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";
export interface ThemeCtx {
  theme: Theme;
  toggle: () => void;
}

// Sin valor por defecto silencioso: null y guard en el hook.
export const ThemeContext = createContext<ThemeCtx | null>(null);

// Preferencia inicial: guardada > sistema > claro.
function getInitialTheme(): Theme {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Refleja el tema en <html data-theme> y lo persiste.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}
