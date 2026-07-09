import { useEffect, useState } from "react";
import type { Match } from "../types/match";
import { getMatches } from "../services/matchesService";

interface MatchesState {
  matches: Match[];
  loading: boolean;
  error: string | null;
}

/**
 * Carga los partidos a través de la capa de servicios (una sola vez).
 * El hook solo se ocupa del estado de React (loading / error / datos);
 * el "cómo se traen los datos" vive en services/matchesService.
 */
export function useMatches(): MatchesState {
  const [state, setState] = useState<MatchesState>({
    matches: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true; // evita actualizar el estado si el componente se desmonta

    getMatches()
      .then((matches) => {
        if (active) setState({ matches, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : "Error desconocido";
        setState({ matches: [], loading: false, error: message });
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
