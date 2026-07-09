import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMatchesContext } from "../../context/MatchesContext";
import { formatAttendance, formatDate } from "../../utils/format";
import { StateMessage } from "../../components/StateMessage";
import styles from "./MatchDetailPage.module.css";

// Vista de detalle de un partido (ruta /match/:id) con cabecera tipo póster.
export function MatchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { matches, loading } = useMatchesContext();

  const match = useMemo(
    () => matches.find((m) => String(m.id) === id),
    [matches, id]
  );

  if (loading) return <StateMessage title="Cargando…" />;
  if (!match) return <StateMessage title="Partido no encontrado" detail="El identificador no existe." />;

  const winner =
    match.score1 > match.score2 ? match.team1 :
    match.score2 > match.score1 ? match.team2 : null;

  const rows: [string, string][] = [
    ["Mundial", String(match.year)],
    ["Fecha", formatDate(match.date)],
    ["Fase", match.stage],
    ["Grupo", match.group ?? "N/D"],
    ["Estadio", match.stadium],
    ["Ciudad", match.city],
    ["Asistencia", formatAttendance(match.attendance)],
    ["Resultado", winner ? `Ganó ${winner}` : "Empate"],
  ];

  return (
    <div className={styles.page}>
      <button type="button" className={styles.back} onClick={() => navigate(-1)}>
        <span className="material-symbols-outlined">arrow_back</span>
        Volver al listado
      </button>

      <header className={styles.hero}>
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <span className={styles.badge}>{match.stage} · {match.year}</span>

          <div className={styles.teams}>
            <span className={styles.teamHome}>{match.team1}</span>
            <span className={styles.teamAway}>{match.team2}</span>
          </div>

          <span className={styles.score}>{match.score1} - {match.score2}</span>
        </div>
      </header>

      <div className={styles.details}>
        <dl className={styles.detailList}>
          {rows.map(([k, v]) => (
            <div key={k} className={styles.detailRow}>
              <dt>{k}</dt><dd>{v}</dd>
            </div>
          ))}
        </dl>
        {match.obs && (
          <p className={styles.obs}>
            <span className="material-symbols-outlined">sticky_note_2</span>
            {match.obs}
          </p>
        )}
      </div>
    </div>
  );
}
