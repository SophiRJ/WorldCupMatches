import type { Match } from "../types/match";

export interface HeadToHead {
  matches: Match[];
  team1Wins: number;
  team2Wins: number;
  draws: number;
  team1Goals: number;
  team2Goals: number;
}

// Enfrentamientos directos entre dos selecciones.
export function headToHead(matches: Match[], t1: string, t2: string): HeadToHead {
  const result: HeadToHead = {
    matches: [], team1Wins: 0, team2Wins: 0, draws: 0, team1Goals: 0, team2Goals: 0,
  };
  if (!t1 || !t2 || t1 === t2) return result;

  for (const m of matches) {
    const isPair =
      (m.team1 === t1 && m.team2 === t2) || (m.team1 === t2 && m.team2 === t1);
    if (!isPair) continue;

    result.matches.push(m);
    // Goles vistos desde la perspectiva de t1.
    const g1 = m.team1 === t1 ? m.score1 : m.score2;
    const g2 = m.team1 === t1 ? m.score2 : m.score1;
    result.team1Goals += g1;
    result.team2Goals += g2;
    if (g1 > g2) result.team1Wins++;
    else if (g1 < g2) result.team2Wins++;
    else result.draws++;
  }
  return result;
}
