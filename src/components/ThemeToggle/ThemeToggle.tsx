import { useTheme } from "../../hooks/useTheme";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      className={styles.toggle}
      onClick={toggle}
      aria-label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
      title="Cambiar tema"
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
