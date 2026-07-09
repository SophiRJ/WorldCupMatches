import styles from "./StateMessage.module.css";

// Mensaje de estado para mostrar en la pantalla cuando no hay contenido que mostrar.
export function StateMessage({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className={styles.box}>
      <p className={styles.title}>{title}</p>
      {detail && <p className={styles.detail}>{detail}</p>}
    </div>
  );
}
