import type { Match, RawMatch } from "../types/match";
import { normalizeMatches } from "./normalizeMatch";

/**
 * Capa de acceso a datos. Encapsula de dónde y cómo se obtienen los partidos,
 * para que hooks y contexto no hagan fetch directamente.
 * Hoy lee un JSON estático, si mañana tuviera que leer una API, solo cambia este archivo.
 */
export async function getMatches(): Promise<Match[]> {
  const res = await fetch(`${import.meta.env.BASE_URL}data/worldcup_matches.json`);
  if (!res.ok) throw new Error(`Error ${res.status} al cargar los datos`);
  const raw: RawMatch[] = await res.json();
  return normalizeMatches(raw);
}
