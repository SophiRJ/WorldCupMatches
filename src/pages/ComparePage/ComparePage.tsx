import { useMatchesContext } from "../../context/MatchesContext";
import { TeamComparator } from "../../components/TeamComparator";
import { StateMessage } from "../../components/StateMessage";
import styles from "../../styles/page.module.css";

export function ComparePage() {
  const { matches, loading, error } = useMatchesContext();

  if (loading) return <StateMessage title="Cargando…" />;
  if (error) return <StateMessage title="Error" detail={error} />;

  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>Comparador de selecciones</h1>
      <TeamComparator matches={matches} />
    </div>
  );
}
