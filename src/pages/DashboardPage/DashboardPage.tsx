import { useMatchesContext } from "../../context/MatchesContext";
import { computeStats } from "../../lib/computeStats";
import { Dashboard } from "../../components/Dashboard";
import { StatsSummary } from "../../components/StatsSummary";
import { StateMessage } from "../../components/StateMessage";
import { useMemo } from "react";
import styles from "../../styles/page.module.css";

export function DashboardPage() {
  const { matches, loading, error } = useMatchesContext();
  const stats = useMemo(() => computeStats(matches), [matches]);

  if (loading) return <StateMessage title="Cargando…" />;
  if (error) return <StateMessage title="Error" detail={error} />;

  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.h1}>Dashboard</h1>
        <p className={styles.sub}>Resumen estadístico y gráficas de los partidos del Mundial</p>
      </header>
      <StatsSummary stats={stats} />
      <Dashboard matches={matches} />
    </div>
  );
}
