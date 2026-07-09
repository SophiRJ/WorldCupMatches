import type { Stats } from "../../lib/computeStats";
import { formatAttendance } from "../../utils/format";
import styles from "./StatsSummary.module.css";

// Resumen estadístico, refleja los partidos ya filtrados.
// Cada tarjeta lleva una barra de acento cuyo ancho es proporcional al valor.
export function StatsSummary({ stats }: { stats: Stats }) {
  const cards = [
    { label: "Partidos", value: stats.totalMatches, tone: "primary" as const, fill: 0.66 },
    { label: "Goles totales", value: stats.totalGoals, tone: "secondary" as const, fill: 0.8 },
    { label: "Media goles/partido", value: stats.avgGoals.toFixed(2), tone: "primary" as const, fill: 0.5 },
    {
      label: "Máximo goleador",
      value: stats.topScoringTeam ? stats.topScoringTeam.team : "—",
      hint: stats.topScoringTeam ? `(${stats.topScoringTeam.goals})` : undefined,
      tone: "secondary" as const,
      fill: 1,
    },
    {
      label: "Mayor asistencia",
      value: stats.topAttendanceMatch ? formatAttendance(stats.topAttendanceMatch.attendance) : "—",
      hint: stats.topAttendanceMatch
        ? `${stats.topAttendanceMatch.team1} vs ${stats.topAttendanceMatch.team2}`
        : undefined,
      tone: "primary" as const,
      fill: 0.75,
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((c) => (
        <article key={c.label} className={styles.card} data-tone={c.tone}>
          <span className={styles.label}>{c.label}</span>
          <div className={styles.valueRow}>
            <span className={styles.value}>{c.value}</span>
            {c.hint && <span className={styles.hint}>{c.hint}</span>}
          </div>
          <div className={styles.accent}>
            <div className={styles.accentFill} style={{ width: `${c.fill * 100}%` }} />
          </div>
        </article>
      ))}
    </div>
  );
}
