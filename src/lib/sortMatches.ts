import type { Match, SortDir, SortKey } from "../types/match";

// Ordena por fecha, año o número de goles. Devuelve una copia (no muta el original).
export function sortMatches(matches: Match[], key: SortKey, dir: SortDir): Match[] {
  const factor = dir === "asc" ? 1 : -1;
  const copy = [...matches];

  copy.sort((a, b) => {
    let diff = 0;
    if (key === "date") diff = a.timestamp - b.timestamp;
    else if (key === "year") diff = a.year - b.year;
    else if (key === "goals") diff = a.totalGoals - b.totalGoals;
    // Desempate estable por id para un orden determinista.
    if (diff === 0) diff = a.id - b.id;
    return diff * factor;
  });

  return copy;
}
