import styles from "./SearchBar.module.css";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  /** "pill" para la cabecera; "field" para encajar con los campos del cajón. */
  variant?: "pill" | "field";
}

// Buscador reutilizable.
export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar equipo…",
  className,
  variant = "pill",
}: Props) {
  return (
    <div className={className ? `${styles.wrap} ${className}` : styles.wrap}>
      <span className={`material-symbols-outlined ${styles.icon}`}>search</span>
      <input
        className={`${styles.input} ${variant === "field" ? styles.field : ""}`}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
