import { NavLink } from "react-router-dom";
import styles from "./BottomNav.module.css";

const items = [
  { to: "/", label: "Partidos", icon: "sports_soccer", end: true },
  { to: "/dashboard", label: "Dashboard", icon: "dashboard", end: false },
  { to: "/ranking", label: "Ranking", icon: "leaderboard", end: false },
  { to: "/compare", label: "Comparador", icon: "compare_arrows", end: false },
];

// Barra de navegación inferior,solo visible en movil.
export function BottomNav() {
  return (
    <nav className={styles.bar}>
      {items.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          end={it.end}
          className={({ isActive }) => (isActive ? `${styles.item} ${styles.active}` : styles.item)}
        >
          <span className="material-symbols-outlined">{it.icon}</span>
          <span className={styles.label}>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
