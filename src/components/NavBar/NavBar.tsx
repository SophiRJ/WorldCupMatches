import { NavLink } from "react-router-dom";
import { ThemeToggle } from "../ThemeToggle";
import styles from "./NavBar.module.css";

const links = [
  { to: "/", label: "Partidos", end: true },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/ranking", label: "Ranking" },
  { to: "/compare", label: "Comparador" },
];

export function NavBar() {
  return (
    <header className={styles.bar}>
      <NavLink to="/" className={styles.brand}>FIFA ARCHIVE</NavLink>

      <nav className={styles.nav}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <ThemeToggle />
    </header>
  );
}
