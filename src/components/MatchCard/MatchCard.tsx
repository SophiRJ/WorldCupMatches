import { Link } from "react-router-dom";
import type { Match } from "../../types/match";
import { formatShortDate } from "../../utils/format";
import { TeamCrest } from "../TeamCrest";
import styles from "./MatchCard.module.css";

const isFinal = (stage: string) => stage.toLowerCase() === "final";

// Extrae "4-2 pens" de las observaciones si mencionan penales.
function penaltyNote(obs: string | null): string | null {
  if (!obs) return null;
  const m = obs.match(/(\d+)\s*-\s*(\d+)\s*(?:en\s*)?pen/i);
  return m ? `(${m[1]}-${m[2]} pens)` : null;
}

export function MatchCard({ match: m }: { match: Match }) {
  const note = penaltyNote(m.obs);

  return (
    <Link to={`/match/${m.id}`} className={styles.card}>
      <div className={styles.top}>
        <span className={isFinal(m.stage) ? `${styles.badge} ${styles.badgeFinal}` : styles.badge}>
          {m.stage}
        </span>
        <span className={styles.date}>{formatShortDate(m.date)}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.team}>
          <TeamCrest team={m.team1} />
          <span className={styles.teamName}>{m.team1}</span>
        </div>

        <div className={styles.scoreBox}>
          <div className={styles.scoreLine}>
            <span className={styles.score}>{m.score1}</span>
            <span className={styles.dash}>-</span>
            <span className={styles.score}>{m.score2}</span>
          </div>
          {note && <span className={styles.note}>{note}</span>}
        </div>

        <div className={styles.team}>
          <TeamCrest team={m.team2} />
          <span className={styles.teamName}>{m.team2}</span>
        </div>
      </div>

      <div className={styles.footer}>
        <span className="material-symbols-outlined">stadium</span>
        <span className={styles.stadium}>{m.stadium}</span>
      </div>
    </Link>
  );
}
