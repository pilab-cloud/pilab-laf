"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Button } from "../components/button.js";
import { Combobox } from "../components/combobox.js";
import { TimeRangePicker } from "../components/extras.js";
import { useLafDefaults } from "../i18n.js";
import { chartsEn } from "../messages/charts.en.js";
import { cn } from "../cn.js";
import { useControllableState } from "../utils.js";
import { formatUnit, TimeSeriesChart } from "./time-series.js";
const lafDefaults = { charts: chartsEn };
const useLaf = () => useLafDefaults(lafDefaults);
const UNIT_MS = { m: 6e4, h: 36e5, d: 864e5 };
function presetToMs(preset) {
  const m = /^(\d+)([mhd])$/.exec(preset);
  return m ? Number(m[1]) * UNIT_MS[m[2]] : void 0;
}
const csvCell = (v) => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
function seriesToCsv(series, timeLabel = "time") {
  const maps = series.map((s) => new Map(s.points));
  const stamps = [...new Set(series.flatMap((s) => s.points.map((p) => p[0])))].sort((a, b) => a - b);
  const lines = [[timeLabel, ...series.map((s) => s.name)].map(csvCell).join(",")];
  for (const t of stamps) lines.push([new Date(t).toISOString(), ...maps.map((m) => m.get(t) ?? "")].join(","));
  return lines.join("\n");
}
function PerfPanel({
  metrics,
  selected: selectedProp,
  onSelectedChange,
  timeRange: rangeProp,
  onTimeRangeChange,
  presets = ["15m", "1h", "24h", "7d"],
  now: nowProp,
  label,
  height,
  loading,
  type,
  thresholds,
  onExport,
  labels: labelsProp,
  className
}) {
  const { format, t: laf } = useLaf();
  const l = { ...laf.components.charts.perfPanel, ...labelsProp };
  const [selected, setSelected] = useControllableState({
    value: selectedProp,
    defaultValue: metrics.length ? [metrics[0].id] : [],
    onChange: onSelectedChange
  });
  const [preset, setPreset] = useControllableState({ value: rangeProp, defaultValue: presets.includes("1h") ? "1h" : presets[0], onChange: onTimeRangeChange });
  const [custom, setCustom] = React.useState();
  const newest = React.useMemo(() => nowProp ?? metrics.reduce((m, s) => s.points.reduce((a, p) => Math.max(a, p[0]), m), -Infinity), [metrics, nowProp]);
  const win = React.useMemo(() => {
    if (preset === "custom" && custom) return custom;
    const ms = presetToMs(preset);
    return ms && Number.isFinite(newest) ? { from: newest - ms, to: newest } : void 0;
  }, [preset, custom, newest]);
  const options = React.useMemo(() => metrics.map((m) => ({ value: m.id, label: m.name, group: m.group })), [metrics]);
  const chosen = React.useMemo(() => options.filter((o) => selected.includes(o.value)), [options, selected]);
  const active = React.useMemo(() => metrics.filter((m) => selected.includes(m.id)), [metrics, selected]);
  const inWin = (t) => !win || t >= win.from && t <= win.to;
  const stats = React.useMemo(
    () => active.map((m) => {
      const vs = m.points.filter(([t, v]) => v !== null && inWin(t)).map((p) => p[1]);
      if (!vs.length) return { m, empty: true };
      return { m, empty: false, latest: vs[vs.length - 1], min: Math.min(...vs), max: Math.max(...vs), avg: vs.reduce((a, b) => a + b, 0) / vs.length };
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [active, win]
  );
  const doExport = () => {
    const csv = seriesToCsv(active.map((m) => ({ ...m, points: m.points.filter(([t]) => inWin(t)) })));
    if (onExport) return onExport(csv);
    if (typeof URL === "undefined" || !URL.createObjectURL) return;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "metrics.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const zoomTo = (r) => {
    setCustom(r);
    setPreset("custom");
  };
  return /* @__PURE__ */ jsxs("section", { "aria-label": label, className: cn("grid gap-3", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsx(
        Combobox,
        {
          multiple: true,
          label: l.metrics,
          placeholder: l.pickMetrics,
          options,
          value: chosen,
          onChange: (v) => setSelected(v.map((o) => o.value)),
          className: "min-w-56"
        }
      ),
      /* @__PURE__ */ jsx(TimeRangePicker, { value: preset, onChange: setPreset, presets, range: win, onRangeChange: zoomTo, showTimeZone: true }),
      /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "ms-auto", onClick: doExport, disabled: !active.length, children: l.exportCsv })
    ] }),
    active.length || loading ? /* @__PURE__ */ jsx(TimeSeriesChart, { label, series: active, type, thresholds, height, loading, range: win, onRangeChange: zoomTo }) : /* @__PURE__ */ jsx("p", { className: "m-0 text-sm text-muted", children: l.noMetrics }),
    stats.length > 0 && /* @__PURE__ */ jsxs("table", { "aria-label": l.summary, className: "w-full border-collapse text-xs", children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "text-muted", children: [
        /* @__PURE__ */ jsx("th", { scope: "col", className: "py-1 text-start font-medium", children: l.metric }),
        [l.latest, l.min, l.avg, l.max].map((h) => /* @__PURE__ */ jsx("th", { scope: "col", className: "py-1 text-end font-medium", children: h }, h))
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: stats.map((s) => /* @__PURE__ */ jsxs("tr", { className: "border-t border-line", children: [
        /* @__PURE__ */ jsx("th", { scope: "row", className: "py-1 text-start font-normal", children: s.m.name }),
        s.empty ? /* @__PURE__ */ jsx("td", { colSpan: 4, className: "py-1 text-end text-muted", children: "\u2013" }) : [s.latest, s.min, s.avg, s.max].map((v, i) => /* @__PURE__ */ jsx("td", { className: "py-1 text-end font-mono", children: formatUnit(format, s.m.unit, v) }, i))
      ] }, s.m.id)) })
    ] })
  ] });
}
export {
  PerfPanel,
  presetToMs,
  seriesToCsv
};
//# sourceMappingURL=perf-panel.js.map