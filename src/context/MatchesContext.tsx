import { createContext, useContext, useMemo } from "react";
import type { Match } from "../types/match";
import { useMatches } from "../hooks/useMatches";
import { getFilterOptions, type FilterOptions } from "../lib/getFilterOptions";

interface MatchesContextValue {
  matches: Match[];
  options: FilterOptions;
  loading: boolean;
  error: string | null;
}

const MatchesContext = createContext<MatchesContextValue | null>(null);

/**
 * Carga el JSON una sola vez,
 * y que todas las páginas (listado, detalle, dashboard, ranking, comparador)
 * lean los mismos datos sin volver a hacer fetch.
 */
export function MatchesProvider({ children }: { children: React.ReactNode }) {
  const { matches, loading, error } = useMatches();

  const value = useMemo<MatchesContextValue>(
    () => ({ matches, options: getFilterOptions(matches), loading, error }),
    [matches, loading, error]
  );

  return <MatchesContext.Provider value={value}>{children}</MatchesContext.Provider>;
}

export function useMatchesContext(): MatchesContextValue {
  const ctx = useContext(MatchesContext);
  if (!ctx) throw new Error("useMatchesContext debe usarse dentro de <MatchesProvider>");
  return ctx;
}
