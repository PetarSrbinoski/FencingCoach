"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = { day: string; value: number | null };
const dayMs = 86_400_000;
const dateFormat = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 3 });

function calendarDays(points: Point[]): Point[] {
  if (points.length === 0) return points;
  const byDay = new Map(points.map((point) => [point.day, point]));
  const start = Date.parse(points[0].day);
  const end = Date.parse(points[points.length - 1].day);
  return Array.from({ length: (end - start) / dayMs + 1 }, (_, index) => {
    const day = new Date(start + index * dayMs).toISOString().slice(0, 10);
    return byDay.get(day) ?? { day, value: null };
  });
}

function describe(value: number | null, unit?: string) {
  return value === null ? "No reading" : [numberFormat.format(value), unit].filter(Boolean).join(" ");
}

export function Sparkline({
  points,
  label,
  unit,
}: {
  points: Point[];
  label: string;
  unit?: string;
}) {
  return (
    <div className="metric-trend min-w-0">
      <span className="sr-only">{label}: {points.map((point) => `${point.day}: ${describe(point.value, unit)}`).join("; ")}</span>
      <div aria-hidden="true">
        <ResponsiveContainer width="100%" height={36}>
          <LineChart data={calendarDays(points)} accessibilityLayer={false} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <YAxis hide domain={["dataMin - 1", "dataMax + 1"]} />
            <Line dataKey="value" stroke="hsl(var(--chart))" strokeWidth={1.75} connectNulls={false} isAnimationActive={false} dot={{ r: 2, strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TrendChart({
  points,
  title,
  unit,
  bars = false,
}: {
  points: Point[];
  title: string;
  unit?: string;
  bars?: boolean;
}) {
  const [day, setDay] = useState("");
  const values = calendarDays(points);
  const lastReading = values.findLast((point) => point.value !== null);
  const selected = values.find((point) => point.day === day) ?? lastReading ?? values.at(-1);
  if (!selected) return <p className="py-8 text-sm text-muted-foreground">No values in this period.</p>;

  const color = "hsl(var(--chart))";
  const Chart = bars ? BarChart : LineChart;
  return (
    <div className="min-w-0">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0" aria-live="polite">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight">{describe(selected.value, unit)}</p>
        </div>
        <label className="grid gap-1 text-xs font-semibold text-muted-foreground">
          Reading date
          <select
            className="min-h-11 rounded-lg border border-border bg-input px-2 text-base text-foreground"
            value={selected.day}
            onChange={(event) => setDay(event.target.value)}
          >
            {values.map((point) => <option key={point.day} value={point.day}>{dateFormat.format(new Date(point.day))}</option>)}
          </select>
        </label>
      </div>
      {lastReading && (
        <div className="trend-plot" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <Chart
              data={values}
              accessibilityLayer={false}
              margin={{ left: 0, right: 14, top: 8, bottom: 0 }}
              onClick={({ activeLabel }) => { if (typeof activeLabel === "string") setDay(activeLabel); }}
            >
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tickFormatter={(value: string) => dateFormat.format(new Date(value))} tickLine={false} axisLine={false} minTickGap={34} tickMargin={8} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis width={44} domain={bars ? [0, "auto"] : ["auto", "auto"]} allowDecimals={!bars} tickCount={5} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip trigger="click" cursor={false} content={() => null} />
              <ReferenceLine x={selected.day} stroke={color} strokeDasharray="3 4" />
              {bars ? (
                <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} maxBarSize={42} isAnimationActive={false} />
              ) : (
                <Line dataKey="value" stroke={color} strokeWidth={2.5} connectNulls={false} isAnimationActive={false} dot={{ r: 2.5, fill: color, strokeWidth: 0 }} />
              )}
              {!bars && selected.value !== null && <ReferenceDot x={selected.day} y={selected.value} r={6} fill={color} stroke="hsl(var(--card))" strokeWidth={2} />}
            </Chart>
          </ResponsiveContainer>
        </div>
      )}
      <details className="mt-3 border-t border-border text-sm">
        <summary>Explore exact values</summary>
        <table className="w-full text-left">
          <thead><tr><th scope="col">Date</th><th scope="col" className="text-right">{title}</th></tr></thead>
          <tbody>
            {values.map((point) => (
              <tr key={point.day} className="border-t border-border">
                <td className="py-2"><time dateTime={point.day}>{dateFormat.format(new Date(point.day))}</time></td>
                <td className="text-right">{describe(point.value, unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

interface GaugeProps {
  score: number;
  size?: number;
  label?: string;
}

export function Gauge({ score, size = 120, label = "readiness" }: GaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const strokeWidth = size * 0.1;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const arcColor =
    clamped < 40
      ? "hsl(var(--destructive))"
      : clamped <= 65
        ? "hsl(var(--warning))"
        : "hsl(var(--success))";

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg
        role="img"
        aria-label={`${label}: ${Math.round(clamped)} out of 100`}
        width={size}
        height={size * 0.6}
        viewBox={`0 0 ${size} ${size * 0.6}`}
        className="overflow-visible"
      >
        {/* background track */}
        <path
          d={`M ${strokeWidth / 2} ${size * 0.55} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size * 0.55}`}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* foreground arc */}
        <path
          d={`M ${strokeWidth / 2} ${size * 0.55} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size * 0.55}`}
          fill="none"
          stroke={arcColor}
          strokeWidth={strokeWidth}
          visibility={clamped === 0 ? "hidden" : undefined}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />

        {/* score text */}
        <text
          x={size / 2}
          y={size * 0.42}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-foreground font-sans"
          style={{ fontSize: size * 0.32, fontWeight: 800 }}
        >
          {Math.round(clamped)}
        </text>
      </svg>

      <span className="text-xs font-medium text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

interface MacroProgressProps {
  label: string;
  actual: number;
  target: number;
  unit?: string;
  color?: string;
}

export function MacroProgress({
  label,
  actual,
  target,
  unit = "g",
  color,
}: MacroProgressProps) {
  const pct = target > 0 ? (actual / target) * 100 : 0;
  const clampedWidth = Math.min(pct, 100);

  const barColor =
    color ??
    (pct < 70
      ? "hsl(var(--warning))"
      : pct <= 115
        ? "hsl(var(--success))"
        : "hsl(var(--accent))");

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-1 text-sm">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="text-foreground font-sans font-medium">
          {actual} / {target} {unit}{" "}
          <span className="text-muted-foreground">({Math.round(pct)}%)</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={target > 0 ? target : 100}
        aria-valuenow={Math.min(actual, target > 0 ? target : 100)}
        aria-valuetext={`${actual} of ${target} ${unit}`}
        className="h-2.5 w-full overflow-hidden rounded-sm bg-muted"
      >
        <div
          className="h-full rounded-sm"
          style={{
            width: `${clampedWidth}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
}
