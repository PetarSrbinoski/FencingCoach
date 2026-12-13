"use client";

import { PageHeading } from "@/components/page-heading";

import { TrendChart } from "@/components/charts";
import { ErrorNotice, ViewTabs, useView } from "@/components/mobile-ui";
import { Card, StatRow } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Activity, MetricSeries, NutritionLog, api } from "@/lib/api";
import { useEffect, useState } from "react";

export default function WeeklyPage() {
  const [view, setView] = useView(
    ["recovery", "training", "nutrition"] as const,
    "recovery",
  );
  const [metric, setMetric] = useView(["Training Readiness", "HRV", "Sleep", "Sleep Score", "Resting HR"] as const, "Training Readiness", undefined, "metric");
  const [errors, setErrors] = useState<string[]>([]);
  const [reload, setReload] = useState(0);
  const [hrv, setHrv] = useState<MetricSeries | null>(null);
  const [sleep, setSleep] = useState<MetricSeries | null>(null);
  const [sleepScore, setSleepScore] = useState<MetricSeries | null>(null);
  const [rhr, setRhr] = useState<MetricSeries | null>(null);
  const [readinessSeries, setReadinessSeries] = useState<MetricSeries | null>(
    null,
  );
  const [activities, setActivities] = useState<Activity[]>([]);
  const [logs, setLogs] = useState<NutritionLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setErrors([]);
    Promise.allSettled([
      api.metrics.series("hrv", 28).then(setHrv),
      api.metrics.series("sleep", 28).then(setSleep),
      api.metrics.series("sleep_score", 28).then(setSleepScore),
      api.metrics.series("resting_hr", 28).then(setRhr),
      api.metrics.series("training_readiness", 28).then(setReadinessSeries),
      api.activities.recent(28).then(setActivities),
      api.nutrition.list(28).then(setLogs),
    ])
      .then((results) =>
        setErrors(
          results.flatMap((result, index) =>
            result.status === "rejected"
              ? [
                  `Could not load ${["HRV", "sleep", "sleep score", "resting heart rate", "readiness", "activities", "nutrition"][index]}.`,
                ]
              : [],
          ),
        ),
      )
      .finally(() => setLoading(false));
  }, [reload]);

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() + index - 6);
    return date.toISOString().slice(0, 10);
  });
  const last7Days = days.map((day) => {
    const sessions = activities.filter((activity) => activity.start_time.slice(0, 10) === day);
    return {
      day,
      value: sessions.length > 0 && sessions.every((activity) => activity.training_load == null)
        ? null
        : sessions.reduce((sum, activity) => sum + (activity.training_load ?? 0), 0),
    };
  });
  const last7Kcal = days.map((day) => {
    const entries = logs.filter((log) => log.day === day && log.kcal != null);
    return { day, value: entries.length ? entries.reduce((sum, log) => sum + (log.kcal ?? 0), 0) : null };
  });
  const totalLoad7 = last7Days.reduce((sum, day) => sum + (day.value ?? 0), 0);
  const sessions7 = activities.filter((a) => {
    const since = new Date();
    since.setDate(since.getDate() - 7);
    return new Date(a.start_time) >= since;
  }).length;

  const loggedDays = last7Kcal.filter((day) => day.value !== null);
  const avgKcal = loggedDays.length
    ? (loggedDays.reduce((sum, day) => sum + (day.value ?? 0), 0) / loggedDays.length).toFixed(0)
    : null;

  function latestValue(series: MetricSeries | null): string {
    if (!series) return "—";
    const pts = series.points.filter((p) => p.value != null);
    if (pts.length === 0) return "—";
    const v = pts[pts.length - 1].value!;
    return Number.isInteger(v) ? v.toString() : v.toFixed(1);
  }

  function avgValue(series: MetricSeries | null): string {
    if (!series) return "—";
    const vals = series.points
      .filter((p) => p.value != null)
      .map((p) => p.value!);
    if (vals.length === 0) return "—";
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return Number.isInteger(avg) ? avg.toString() : avg.toFixed(1);
  }

  const metrics = {
    "Training Readiness": { series: readinessSeries },
    HRV: { series: hrv, unit: "ms" },
    Sleep: { series: sleep, unit: "hrs" },
    "Sleep Score": { series: sleepScore },
    "Resting HR": { series: rhr, unit: "bpm" },
  } satisfies Record<typeof metric, { series: MetricSeries | null; unit?: string }>;
  const selected: { series: MetricSeries | null; unit?: string } = metrics[metric];
  return (
    <div className="space-y-6">
      <PageHeading title="Trends" eyebrow="Training & recovery" />
      {errors.length > 0 && (
        <ErrorNotice
          message={`${errors.join(" ")} Some summaries may be incomplete.`}
          retry={() => setReload((value) => value + 1)}
        />
      )}
      <ViewTabs
        label="Trend views"
        value={view}
        onChange={setView}
        items={[
          { value: "recovery", label: "Recovery" },
          { value: "training", label: "Training" },
          { value: "nutrition", label: "Nutrition" },
        ]}
      />
      {view === "recovery" && (
        <Card title="Recovery · 28 days">
          <label className="mb-5 block max-w-xs text-sm font-semibold">
            Recovery metric
            <select
              className="mt-2 block min-h-12 w-full rounded-xl border border-border bg-input px-3 text-base"
              value={metric}
              onChange={(event) => setMetric(event.target.value as typeof metric)}
            >
              {Object.keys(metrics).map((title) => <option key={title}>{title}</option>)}
            </select>
          </label>
          {loading ? (
            <Skeleton className="h-40 w-full" />
          ) : (
            <>
              <TrendChart key={metric} points={selected.series?.points ?? []} title={metric} unit={selected.unit} />
              <div className="mt-3 flex flex-wrap justify-between gap-3 text-sm">
                <p>
                  Latest:{" "}
                  <strong>
                    {latestValue(selected.series)} {selected.unit}
                  </strong>
                </p>
                <p>
                  28-day average:{" "}
                  <strong>
                    {avgValue(selected.series)} {selected.unit}
                  </strong>
                </p>
              </div>
            </>
          )}
        </Card>
      )}
      {view === "training" && (
        <>
          <Card title="Training load · 7 days">
            {loading ? (
              <Skeleton className="h-40 w-full" />
            ) : errors.some((error) => error.includes("activities")) ? (
              <p className="text-sm">Training load unavailable. Retry above.</p>
            ) : (
              <TrendChart title="Training load" points={last7Days} bars />
            )}
          </Card>
          <Card title="Activities · last 28 days">
            {loading ? (
              <Skeleton className="h-24 w-full" />
            ) : activities.length === 0 ? (
              <>
                <p className="text-sm text-muted-foreground">
                  {errors.some((error) => error.includes("activities"))
                    ? "Activities could not be loaded."
                    : "No activities synced yet."}
                </p>
                <Button variant="outline" className="mt-3" asChild>
                  <a href="/garmin">Open Garmin</a>
                </Button>
              </>
            ) : (
              <>
                <div className="divide-y divide-border lg:hidden">
                  {activities.slice(0, 30).map((activity) => (
                    <details key={activity.id}>
                      <summary className="text-sm">
                        <span className="font-medium">
                          {activity.name ||
                            activity.activity_type ||
                            "Activity"}
                        </span>
                        <span className="block text-muted-foreground">
                          {new Date(activity.start_time).toLocaleDateString()} ·{" "}
                          {activity.duration_s
                            ? `${Math.round(activity.duration_s / 60)} min`
                            : "Duration unknown"}
                        </span>
                      </summary>
                      <div className="pb-3">
                        <StatRow
                          label="When"
                          value={new Date(activity.start_time).toLocaleString()}
                        />
                        <StatRow
                          label="Type"
                          value={activity.activity_type ?? "Unknown"}
                        />
                        <StatRow
                          label="Heart rate · avg/max"
                          value={`${activity.avg_hr ?? "—"}/${activity.max_hr ?? "—"} bpm`}
                        />
                        <StatRow
                          label="Load"
                          value={activity.training_load?.toFixed(0) ?? "—"}
                        />
                      </div>
                    </details>
                  ))}
                </div>
                <div className="hidden lg:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>When</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Duration</TableHead>
                        <TableHead className="text-right">HR avg/max</TableHead>
                        <TableHead className="text-right">Load</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {activities.slice(0, 30).map((activity) => (
                        <TableRow key={activity.id}>
                          <TableCell>
                            {new Date(activity.start_time).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            {activity.activity_type ?? "Unknown"}
                          </TableCell>
                          <TableCell className="text-right">
                            {activity.duration_s
                              ? `${Math.round(activity.duration_s / 60)}m`
                              : "—"}
                          </TableCell>
                          <TableCell className="text-right">
                            {activity.avg_hr ?? "—"}/{activity.max_hr ?? "—"}
                          </TableCell>
                          <TableCell className="text-right">
                            {activity.training_load?.toFixed(0) ?? "—"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </>
            )}
          </Card>
        </>
      )}
      {view === "nutrition" && (
        <Card title="Calories logged · 7 days">
          <p className="mb-4 text-sm text-muted-foreground">
            Recorded intake only. An incomplete diary can understate what you
            ate.
          </p>
          {loading ? (
            <Skeleton className="h-40 w-full" />
          ) : errors.some((error) => error.includes("nutrition")) ? (
            <p className="text-sm">Recorded intake unavailable. Retry above.</p>
          ) : (
            <TrendChart title="Logged calories" points={last7Kcal} bars unit="kcal" />
          )}
        </Card>
      )}
      <Card title="Weekly summary" className="weekly-summary">
        {loading ? (
          <Skeleton className="h-20 w-full" />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Sessions · 7 days
                </p>
                <p className="text-2xl font-semibold">
                  {errors.some((error) => error.includes("activities"))
                    ? "Unavailable"
                    : sessions7}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Training load · 7 days
                </p>
                <p className="text-2xl font-semibold">
                  {errors.some((error) => error.includes("activities"))
                    ? "Unavailable"
                    : totalLoad7.toFixed(0)}
                </p>
              </div>
            </div>
            <details className="mt-3">
              <summary className="text-sm">All weekly statistics</summary>
              <StatRow
                label="Average logged calories"
                value={
                  errors.some((error) => error.includes("nutrition"))
                    ? "Unavailable"
                    : avgKcal === null ? "No days logged" : `${avgKcal} kcal per logged day`
                }
              />
              <StatRow label="Latest HRV" value={latestValue(hrv)} />
              <StatRow
                label="Average readiness · 28 days"
                value={avgValue(readinessSeries)}
              />
            </details>
          </>
        )}
      </Card>
    </div>
  );
}
