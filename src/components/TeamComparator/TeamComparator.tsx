import { useMemo, useState } from "react";
import type { Match } from "../../types/match";
import { headToHead } from "../../lib/compareTeams";
import { getFilterOptions } from "../../lib/getFilterOptions";
import { formatDate } from "../../utils/format";
import { StateMessage } from "../StateMessage";
import styles from "./TeamComparator.module.css";

// Comparador de enfrentamientos directos entre dos selecciones.
export function TeamComparator({ matches }: { matches: Match[] }) {
  const teams = useMemo(() => getFilterOptions(matches).teams, [matches]);
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");

  const h2h = useMemo(() => headToHead(matches, t1, t2), [matches, t1, t2]);

  return (
    <div>
      <div className={styles.pickers}>
        <TeamSelect value={t1} onChange={setT1} teams={teams} exclude={t2} />
        <span className={styles.vs}>VS</span>
        <TeamSelect value={t2} onChange={setT2} teams={teams} exclude={t1} />
      </div>

      {!t1 || !t2 ? (
        <StateMessage title="Elige dos selecciones" detail="Selecciona dos equipos para ver su historial de enfrentamientos." />
      ) : h2h.matches.length === 0 ? (
        <StateMessage title="Sin enfrentamientos" detail={`${t1} y ${t2} no se han enfrentado en los datos disponibles.`} />
      ) : (
        <>
          <div className={styles.score}>
            <Side team={t1} wins={h2h.team1Wins} goals={h2h.team1Goals} />
            <div className={styles.draws}>
              <strong>{h2h.draws}</strong>
              <span>empates</span>
            </div>
            <Side team={t2} wins={h2h.team2Wins} goals={h2h.team2Goals} />
          </div>

          <ul className={styles.list}>
            {h2h.matches.map((m) => (
              <li key={m.id}>
                <span>{formatDate(m.date)} · {m.stage} {m.year}</span>
                <span className={styles.result}>{m.team1} {m.score1} - {m.score2} {m.team2}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function TeamSelect({ value, onChange, teams, exclude }: {
  value: string; onChange: (v: string) => void; teams: string[]; exclude: string;
}) {
  return (
    <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">— Selección —</option>
      {teams.filter((t) => t !== exclude).map((t) => <option key={t} value={t}>{t}</option>)}
    </select>
  );
}

function Side({ team, wins, goals }: { team: string; wins: number; goals: number }) {
  return (
    <div className={styles.side}>
      <span className={styles.team}>{team}</span>
      <strong className={styles.wins}>{wins}</strong>
      <span className={styles.sub}>victorias · {goals} goles</span>
    </div>
  );
}
