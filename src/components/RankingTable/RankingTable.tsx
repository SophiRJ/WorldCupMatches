import type { TeamRankingRow } from "../../lib/ranking";
import { TeamCrest } from "../TeamCrest";
import styles from "./RankingTable.module.css";

// Ranking histórico con podio
export function RankingTable({ rows }: { rows: TeamRankingRow[] }) {
  return (
    <div className={styles.panel}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Pos</th>
              <th>Selección</th>
              <th className={styles.center}>PJ</th>
              <th className={styles.center}>G</th>
              <th className={styles.center}>E</th>
              <th className={styles.center}>P</th>
              <th className={styles.center}>GF</th>
              <th className={styles.center}>GC</th>
              <th className={styles.center}>Dif</th>
              <th className={`${styles.center} ${styles.ptsHead}`}>Pts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const rank = i + 1;
              const podiumClass =
                rank === 1 ? styles.podium1 :
                rank === 2 ? styles.podium2 :
                rank === 3 ? styles.podium3 : "";
              return (
                <tr key={r.team} className={`${styles.row} ${podiumClass}`}>
                  <td className={styles.pos}>{rank}</td>
                  <td>
                    <div className={styles.team}>
                      <TeamCrest team={r.team} size={30} />
                      <span className={styles.teamName}>{r.team}</span>
                    </div>
                  </td>
                  <td className={styles.center}>{r.played}</td>
                  <td className={styles.center}>{r.wins}</td>
                  <td className={styles.center}>{r.draws}</td>
                  <td className={styles.center}>{r.losses}</td>
                  <td className={styles.center}>{r.goalsFor}</td>
                  <td className={styles.center}>{r.goalsAgainst}</td>
                  <td className={`${styles.center} ${r.goalDiff >= 0 ? styles.diffPos : styles.diffNeg}`}>
                    {r.goalDiff > 0 ? `+${r.goalDiff}` : r.goalDiff}
                  </td>
                  <td className={`${styles.center} ${styles.pts}`}>{r.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
