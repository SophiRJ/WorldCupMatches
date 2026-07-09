import type { Match } from "../types/match";

export interface Stats {
  totalMatches: number;
  totalGoals: number;
  avgGoals: number;
  topScoringTeam: { team: string; goals: number } | null;
  topAttendanceMatch: Match | null;
}

/**
 * Calcula el resumen estadístico en una sola pasada sobre los partidos.
 * Se ejecuta sobre la lista ya filtrada, así las estadísticas reflejan lo que ve el usuario.
 */
export function computeStats(matches: Match[]): Stats {
  const goalsByTeam = new Map<string, number>();
  let totalGoals = 0;
  let topAttendanceMatch: Match | null = null;

  for (const m of matches) {
    totalGoals += m.totalGoals;

    goalsByTeam.set(m.team1, (goalsByTeam.get(m.team1) ?? 0) + m.score1);
    goalsByTeam.set(m.team2, (goalsByTeam.get(m.team2) ?? 0) + m.score2);

    if (
      m.attendance != null &&
      (topAttendanceMatch == null ||
        m.attendance > (topAttendanceMatch.attendance ?? 0))
    ) {
      topAttendanceMatch = m;
    }
  }

  let topScoringTeam: Stats["topScoringTeam"] = null;
  for (const [team, goals] of goalsByTeam) {
    if (!topScoringTeam || goals > topScoringTeam.goals) {
      topScoringTeam = { team, goals };
    }
  }

  const totalMatches = matches.length;
  return {
    totalMatches,
    totalGoals,
    avgGoals: totalMatches ? totalGoals / totalMatches : 0,
    topScoringTeam,
    topAttendanceMatch,
  };
}
