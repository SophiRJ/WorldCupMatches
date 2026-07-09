import { Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap";
import { SearchBar } from "../SearchBar";
import type { Filters } from "../../types/match";
import type { FilterOptions } from "../../lib/getFilterOptions";
import styles from "./FilterDrawer.module.css";

interface Props {
  isOpen: boolean;
  toggle: () => void;
  filters: Filters;
  options: FilterOptions;
  onChange: (key: keyof Filters, value: string) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}

// Cajón lateral de filtros.
export function FilterDrawer({
  isOpen, toggle, filters, options, onChange, onClear, hasActiveFilters,
}: Props) {
  return (
    <Offcanvas isOpen={isOpen} toggle={toggle} direction="start" className={styles.drawer}>
      <OffcanvasHeader toggle={toggle} className={styles.header}>
        Filtrar archivo
      </OffcanvasHeader>
      <OffcanvasBody className={styles.body}>
        <Field label="Buscar equipo">
          <SearchBar
            variant="field"
            placeholder="Nombre de equipo…"
            value={filters.search}
            onChange={(v) => onChange("search", v)}
          />
        </Field>

        <Select label="Año" value={filters.year} onChange={(v) => onChange("year", v)}
          opts={options.years.map((y) => String(y))} />
        <Select label="Equipo" value={filters.team} onChange={(v) => onChange("team", v)}
          opts={options.teams} />
        <Select label="Fase" value={filters.stage} onChange={(v) => onChange("stage", v)}
          opts={options.stages} />
        <Select label="Grupo" value={filters.group} onChange={(v) => onChange("group", v)}
          opts={options.groups} />
        <Select label="Ciudad" value={filters.city} onChange={(v) => onChange("city", v)}
          opts={options.cities} />
        <Select label="Estadio" value={filters.stadium} onChange={(v) => onChange("stadium", v)}
          opts={options.stadiums} />

        {hasActiveFilters && (
          <button className={styles.clear} onClick={onClear}>
            <span className="material-symbols-outlined">close</span>
            Limpiar filtros
          </button>
        )}
      </OffcanvasBody>
    </Offcanvas>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
    </label>
  );
}

function Select({ label, value, onChange, opts }: {
  label: string; value: string; onChange: (v: string) => void; opts: string[];
}) {
  return (
    <Field label={label}>
      <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Todos</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Field>
  );
}
