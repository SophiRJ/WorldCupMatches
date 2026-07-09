import type { SortDir, SortKey } from "../../types/match";
import styles from "./SortPills.module.css";

interface Props {
  sortKey: SortKey;
  sortDir: SortDir;
  onChange: (key: SortKey, dir: SortDir) => void;
}

const keys: { value: SortKey; label: string }[] = [
  { value: "date", label: "Fecha" },
  { value: "year", label: "Año" },
  { value: "goals", label: "Goles" },
];

// Ordenación en formato píldoras y botón de dirección.
export function SortPills({ sortKey, sortDir, onChange }: Props) {
  return (
    <div className={styles.wrap}>
      <span className={styles.label}>Ordenar:</span>
      {keys.map((k) => (
        <button
          key={k.value}
          className={k.value === sortKey ? `${styles.pill} ${styles.active}` : styles.pill}
          onClick={() => onChange(k.value, sortDir)}
        >
          {k.label}
        </button>
      ))}
      <button
        className={styles.dir}
        title="Invertir orden"
        aria-label="Invertir orden"
        onClick={() => onChange(sortKey, sortDir === "asc" ? "desc" : "asc")}
      >
        <span className="material-symbols-outlined">
          {sortDir === "asc" ? "arrow_upward" : "arrow_downward"}
        </span>
      </button>
    </div>
  );
}
