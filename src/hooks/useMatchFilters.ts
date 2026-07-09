import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SORT_DIRS, SORT_KEYS } from "../types/match";
import type { Filters, SortDir, SortKey } from "../types/match";

const DEFAULTS: Filters = {
  year: "", team: "", stage: "", group: "", city: "", stadium: "", search: "",
};

/**
 * La URL es la única fuente de verdad de los filtros, el orden y la página.
 * Estado compartible por enlace, sobrevive a recargas y al volver
 * desde el detalle.
 */
export function useMatchFilters() {
  const [params, setParams] = useSearchParams();

  const filters: Filters = useMemo(
    () => ({
      year: params.get("year") ?? "",
      team: params.get("team") ?? "",
      stage: params.get("stage") ?? "",
      group: params.get("group") ?? "",
      city: params.get("city") ?? "",
      stadium: params.get("stadium") ?? "",
      search: params.get("q") ?? "",
    }),
    [params]
  );

  // Validamos contra los valores permitidos, la URL es entrada externa manipulable.
  const rawSort = params.get("sort") ?? "date";
  const sortKey: SortKey = SORT_KEYS.includes(rawSort as SortKey) ? (rawSort as SortKey) : "date";
  const rawDir = params.get("dir") ?? "desc";
  const sortDir: SortDir = SORT_DIRS.includes(rawDir as SortDir) ? (rawDir as SortDir) : "desc";

  const page = Math.max(1, parseInt(params.get("page") ?? "1", 10) || 1);

  const setFilter = useCallback(
    (key: keyof Filters, value: string) => {
      const paramKey = key === "search" ? "q" : key;
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) next.set(paramKey, value);
          else next.delete(paramKey);
          next.delete("page"); // cualquier cambio de filtro vuelve a la página 1
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  const setSort = useCallback(
    (key: SortKey, dir: SortDir) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set("sort", key);
          next.set("dir", dir);
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  const setPage = useCallback(
    (p: number) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (p > 1) next.set("page", String(p));
          else next.delete("page"); // la página 1 no ensucia la URL
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  const clearFilters = useCallback(() => setParams({}, { replace: true }), [setParams]);

  const hasActiveFilters = useMemo(
    () => (Object.keys(DEFAULTS) as (keyof Filters)[]).some((k) => filters[k] !== ""),
    [filters]
  );

  return { filters, sortKey, sortDir, page, setFilter, setSort, setPage, clearFilters, hasActiveFilters };
}
