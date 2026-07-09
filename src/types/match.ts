// Estructura tal cual viene en el JSON (datos "crudos", pueden traer nulos/huecos).
export interface RawMatch {
  world_cup_year: number;
  match_id: number;
  date: string;
  team1: string;
  team2: string;
  score1: number | null;
  score2: number | null;
  stage: string;
  stadium: string;
  city: string;
  group: string | null;
  attendance: number | null;
  obs: string | null;
}

// Estructura ya normalizada que usa toda la app (campos derivados y saneados).
export interface Match {
  id: number;
  year: number;
  date: string;              
  timestamp: number;         
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  totalGoals: number;        
  stage: string;
  stadium: string;
  city: string;
  group: string | null;
  attendance: number | null; 
  obs: string | null;
}

// Estado de los filtros. Todo string vacío = "sin filtro".
export interface Filters {
  year: string;
  team: string;
  stage: string;
  group: string;
  city: string;
  stadium: string;
  search: string;
}

// Fuente única: el array existe en runtime (para validar) y el tipo se deriva de él.
export const SORT_KEYS = ["date", "year", "goals"] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export const SORT_DIRS = ["asc", "desc"] as const;
export type SortDir = (typeof SORT_DIRS)[number];
