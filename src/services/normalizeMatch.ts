import type { Match, RawMatch } from "../types/match";

// Limpia un texto: quita espacios sobrantes; devuelve "" si es nulo/vacío.
const clean = (v: string | null | undefined): string => (v ?? "").trim();

// Convierte un marcador que puede venir null a un número seguro (0).
const safeScore = (v: number | null | undefined): number =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

// El campo "group" del JSON mezcla grupos reales con etiquetas de eliminatoria
// Solo consideramos grupo un valor de grupo real:
// una letra A–H o un dígito 1–8.
function cleanGroup(raw: string | null | undefined): string | null {
  const g = clean(raw).toUpperCase();
  if (/^[A-H]$/.test(g) || /^[1-8]$/.test(g)) return g;
  return null;
}

// El campo "stage" viene con formatos/mayúsculas inconsistentes
// Lo canonizamos a una etiqueta única por fase.
const STAGE_CANON: Record<string, string> = {
  "first group stage": "First Group Stage",
  "second group stage": "Second Group Stage",
  "group stage": "Group Stage",
  "round of 16": "Round of 16",
  "quarter-final": "Quarter-final",
  "semi-final": "Semi-final",
  "third place play-off": "Third place play-off",
  "final": "Final",
};

// Convierte un valor de stage crudo a su forma canonizada.
function cleanStage(raw: string | null | undefined): string {
  const s = clean(raw);
  if (!s) return "Desconocida";
  return STAGE_CANON[s.toLowerCase()] ?? s;
}

/**
 * Transforma un registro crudo del JSON en un Match saneado.
 * Aquí centralizamos todo el tratamiento de datos vacíos o inconsistentes.
 * `index` da un id único interno, el match_id del json no es unico, así que no sirve para identificar un partido.
 */
export function normalizeMatch(raw: RawMatch, index: number): Match {
  const score1 = safeScore(raw.score1);
  const score2 = safeScore(raw.score2);
  const date = clean(raw.date);
  const ts = Date.parse(date);

  return {
    id: index,
    year: raw.world_cup_year,
    date,
    timestamp: Number.isNaN(ts) ? 0 : ts,
    team1: clean(raw.team1),
    team2: clean(raw.team2),
    score1,
    score2,
    totalGoals: score1 + score2,
    stage: cleanStage(raw.stage),
    stadium: clean(raw.stadium) || "Desconocido",
    city: clean(raw.city) || "Desconocida",
    group: cleanGroup(raw.group),
    // attendance se mantiene null si no hay dato (la UI mostrará "N/D").
    attendance:
      typeof raw.attendance === "number" && raw.attendance > 0
        ? raw.attendance
        : null,
    obs: clean(raw.obs) === "" ? null : clean(raw.obs),
  };
}

// Normaliza el array completo y descarta registros claramente inválidos.
export function normalizeMatches(raw: RawMatch[]): Match[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((m) => m && typeof m.match_id === "number")
    .map((m, i) => normalizeMatch(m, i));
}
