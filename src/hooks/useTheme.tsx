import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// Consume el contexto de tema. Lanza si se usa fuera del Provider
// para detectar errores de uso al instante.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de <ThemeProvider>");
  return ctx;
}
