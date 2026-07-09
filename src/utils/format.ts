// Formatea la asistencia con separador de miles; "N/D" si no hay dato.
export function formatAttendance(v: number | null): string {
  if (v == null) return "N/D";
  return v.toLocaleString("es-ES");
}

// Formatea una fecha ISO a algo legible en español.
export function formatDate(iso: string): string {
  if (!iso) return "Fecha desconocida";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "long", year: "numeric" });
}

// Fecha corta: "20 nov 2022".
export function formatShortDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d
    .toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" })
    .replace(".", "");
}
