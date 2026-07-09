import type { Filters, Match } from "../types/match";

// Aplica todos los filtros + el buscador de texto. 
export function filterMatches(matches: Match[], f: Filters): Match[] {
  const search = f.search.trim().toLowerCase();

  return matches.filter((m) => {
    if (f.year && String(m.year) !== f.year) return false;
    if (f.stage && m.stage !== f.stage) return false;
    if (f.group && m.group !== f.group) return false;
    if (f.city && m.city !== f.city) return false;
    if (f.stadium && m.stadium !== f.stadium) return false;

    // Filtro por equipo: coincide si juega como team1 o team2.
    if (f.team && m.team1 !== f.team && m.team2 !== f.team) return false;

    // Buscador libre por nombre de equipo, cualquiera de los dos.
    if (search) {
      const hit =
        m.team1.toLowerCase().includes(search) ||
        m.team2.toLowerCase().includes(search);
      if (!hit) return false;
    }
    return true;
  });
}
