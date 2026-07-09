import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

// Ruta comodín: comunica que la URL no existe en vez de mostrar contenido normal.
export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>Página no encontrada</h1>
      <p className={styles.text}>La ruta que buscas no existe o se ha movido.</p>
      <Link to="/" className={styles.link}>
        <span className="material-symbols-outlined">arrow_back</span>
        Volver a Partidos
      </Link>
    </div>
  );
}
