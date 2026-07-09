import { useMemo } from "react";
import { useMatchesContext } from "../../context/MatchesContext";
import { buildRanking } from "../../lib/ranking";
import { RankingTable } from "../../components/RankingTable";
import { StateMessage } from "../../components/StateMessage";
import styles from "./RankingPage.module.css";

const INFO = [
  {
    icon: "history_edu",
    title: "Metodología",
    text: "Los puntos se calculan otorgando 3 por victoria y 1 por empate, agregando todos los partidos disponibles.",
  },
  {
    icon: "sort",
    title: "Desempate",
    text: "En caso de igualdad de puntos, se ordena por diferencia de goles y, después, por goles a favor.",
  },
  {
    icon: "database",
    title: "Sobre los datos",
    text: "La tabla se genera en el navegador a partir del fichero de partidos cargado, sin ningún backend.",
  },
];

export function RankingPage() {
  const { matches, loading, error } = useMatchesContext();
  const rows = useMemo(() => buildRanking(matches), [matches]);

  if (loading) return <StateMessage title="Cargando…" />;
  if (error) return <StateMessage title="Error" detail={error} />;

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Ranking histórico de selecciones</h1>
        <p className={styles.subtitle}>Clasificación de todos los tiempos según el desempeño en los Mundiales</p>
      </header>

      <RankingTable rows={rows} />

      <div className={styles.cards}>
        {INFO.map((c) => (
          <article key={c.title} className={styles.card}>
            <div className={styles.cardHead}>
              <span className="material-symbols-outlined">{c.icon}</span>
              <h3 className={styles.cardTitle}>{c.title}</h3>
            </div>
            <p className={styles.cardText}>{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
