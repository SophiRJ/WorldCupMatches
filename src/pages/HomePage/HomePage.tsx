import { useMemo, useState } from "react";
import { useMatchesContext } from "../../context/MatchesContext";
import { useMatchFilters } from "../../hooks/useMatchFilters";
import { filterMatches } from "../../lib/filterMatches";
import { sortMatches } from "../../lib/sortMatches";
import { SortPills } from "../../components/SortPills";
import { SearchBar } from "../../components/SearchBar";
import { MatchCard } from "../../components/MatchCard";
import { FilterDrawer } from "../../components/FilterDrawer";
import { Pagination } from "../../components/Pagination";
import { StateMessage } from "../../components/StateMessage";
import styles from "./HomePage.module.css";

const PAGE_SIZE = 12;

export function HomePage() {
  const { matches, options, loading, error } = useMatchesContext();
  const { filters, sortKey, sortDir, page, setFilter, setSort, setPage, clearFilters, hasActiveFilters } =
    useMatchFilters();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible = useMemo(() => {
    const filtered = filterMatches(matches, filters);
    return sortMatches(filtered, sortKey, sortDir);
  }, [matches, filters, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [visible, currentPage]
  );

  const goToPage = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <StateMessage title="Cargando partidos…" />;
  if (error) return <StateMessage title="No se pudieron cargar los datos" detail={error} />;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1 className={styles.title}>Explorador de partidos</h1>
          <p className={styles.subtitle}>Consulta los resultados históricos del Mundial</p>
        </div>

        <div className={styles.headControls}>
          <SearchBar
            className={styles.search}
            value={filters.search}
            onChange={(v) => setFilter("search", v)}
          />
          <button className={styles.filterBtn} onClick={() => setDrawerOpen(true)}>
            <span className="material-symbols-outlined">filter_list</span>
            Filtros
            {hasActiveFilters && <span className={styles.dot} />}
          </button>
        </div>
      </header>

      <div className={styles.sortRow}>
        <SortPills sortKey={sortKey} sortDir={sortDir} onChange={setSort} />
        <span className={styles.count}>{visible.length} resultado{visible.length === 1 ? "" : "s"}</span>
      </div>

      {pageItems.length === 0 ? (
        <StateMessage title="Sin resultados" detail="Prueba a ajustar los filtros o la búsqueda." />
      ) : (
        <div className={styles.grid}>
          {pageItems.map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />

      {/* Botón flotante de filtros (móvil) */}
      <button className={styles.fab} onClick={() => setDrawerOpen(true)} aria-label="Filtros">
        <span className="material-symbols-outlined">tune</span>
      </button>

      <FilterDrawer
        isOpen={drawerOpen}
        toggle={() => setDrawerOpen((v) => !v)}
        filters={filters}
        options={options}
        onChange={setFilter}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />
    </div>
  );
}
