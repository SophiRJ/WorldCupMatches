import type { Match } from "../types/match";

export interface FilterOptions {
  years: number[];
  teams: string[];
  stages: string[];
  groups: string[];
  cities: string[];
  stadiums: string[];
}

// Genera los valores únicos para poblar los desplegables directamente desde los datos.
// Así los filtros se adaptan solos si cambia el JSON.
export function getFilterOptions(matches: Match[]): FilterOptions {
  const years = new Set<number>();
  const teams = new Set<string>();
  const stages = new Set<string>();
  const groups = new Set<string>();
  const cities = new Set<string>();
  const stadiums = new Set<string>();

  for (const m of matches) {
    years.add(m.year);
    teams.add(m.team1);
    teams.add(m.team2);
    stages.add(m.stage);
    if (m.group) groups.add(m.group);
    cities.add(m.city);
    stadiums.add(m.stadium);
  }

  return {
    years: [...years].sort((a, b) => b - a),
    teams: [...teams].sort((a, b) => a.localeCompare(b)),
    stages: [...stages],
    groups: [...groups].sort(),
    cities: [...cities].sort((a, b) => a.localeCompare(b)),
    stadiums: [...stadiums].sort((a, b) => a.localeCompare(b)),
  };
}
