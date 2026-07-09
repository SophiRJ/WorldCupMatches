import type { Match } from "../types/match";

export interface TeamRankingRow {
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number; // 3 por victoria, 1 por empate
}

// Ranking histórico de selecciones agregando todos los partidos.
export function buildRanking(matches: Match[]): TeamRankingRow[] {
  const table = new Map<string, TeamRankingRow>();

  const row = (team: string): TeamRankingRow => {
    let r = table.get(team);
    if (!r) {
      r = { team, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0 };
      table.set(team, r);
    }
    return r;
  };

  for (const m of matches) {
    const a = row(m.team1);
    const b = row(m.team2);
    a.played++; b.played++;
    a.goalsFor += m.score1; a.goalsAgainst += m.score2;
    b.goalsFor += m.score2; b.goalsAgainst += m.score1;

    if (m.score1 > m.score2) { a.wins++; a.points += 3; b.losses++; }
    else if (m.score1 < m.score2) { b.wins++; b.points += 3; a.losses++; }
    else { a.draws++; b.draws++; a.points++; b.points++; }
  }

  const rows = [...table.values()];
  rows.forEach((r) => (r.goalDiff = r.goalsFor - r.goalsAgainst));
  rows.sort((x, y) => y.points - x.points || y.goalDiff - x.goalDiff || y.goalsFor - x.goalsFor);
  return rows;
}
