import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import type { Match } from "../../types/match";
import styles from "./Dashboard.module.css";

const COLORS = ["#7b1e3b", "#1f7a5c", "#c98b1e", "#3a6ea5", "#8e4585", "#4a7c59"];
const RADIAN = Math.PI / 180;

const tooltipStyle = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  color: "var(--text)",
};

// Etiqueta dibujada dentr de cada porción.
function renderPieLabel(props: {
  cx: number; cy: number; midAngle: number; outerRadius: number; value: number; percent: number;
}) {
  const { cx, cy, midAngle, outerRadius, value, percent } = props;
  if (percent < 0.04) return null; // no etiquetar porciones diminutas
  const r = outerRadius * 0.62;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={700}>
      {value}
    </text>
  );
}

// Dashboard con gráficas derivadas de los datos filtrados.
export function Dashboard({ matches }: { matches: Match[] }) {
  const goalsByYear = useMemo(() => {
    const map = new Map<number, number>();
    for (const m of matches) map.set(m.year, (map.get(m.year) ?? 0) + m.totalGoals);
    return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([year, goals]) => ({ year: String(year), goals }));
  }, [matches]);

  const byStage = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of matches) map.set(m.stage, (map.get(m.stage) ?? 0) + 1);
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [matches]);

  const topScorers = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of matches) {
      map.set(m.team1, (map.get(m.team1) ?? 0) + m.score1);
      map.set(m.team2, (map.get(m.team2) ?? 0) + m.score2);
    }
    return [...map.entries()].map(([team, goals]) => ({ team, goals }))
      .sort((a, b) => b.goals - a.goals).slice(0, 6);
  }, [matches]);

  return (
    <div className={styles.grid}>
      <ChartCard title="Goles por Mundial">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={goalsByYear}>
            <XAxis dataKey="year" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "var(--text)" }} itemStyle={{ color: "var(--text)" }} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
            <Bar dataKey="goals" fill="var(--primary)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Máximos goleadores (Top 6)">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={topScorers} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" stroke="var(--text-muted)" />
            <YAxis type="category" dataKey="team" width={90} stroke="var(--text-muted)" />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "var(--text)" }} itemStyle={{ color: "var(--text)" }} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
            <Bar dataKey="goals" fill="var(--accent)" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Partidos por fase">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart margin={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Pie
              data={byStage}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius={82}
              labelLine={false}
              label={renderPieLabel}
            >
              {byStage.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />)}
            </Pie>
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "var(--text)" }} itemStyle={{ color: "var(--text)" }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      {children}
    </section>
  );
}
