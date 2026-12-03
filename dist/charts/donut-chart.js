"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { Pie } from "@visx/shape";
import * as React from "react";
import { cn } from "../cn.js";
import { chartTone, ChartFrame, ChartLegend, ChartTooltipFor, entryAnim, motionVars, tweenClass, useActiveIndex, useChartLaf, useChartMotion, useTweenedNumbers } from "./chart-kit.js";
function DonutChart({ data, centerLabel, centerValue, formatValue = (v) => String(Math.round(v * 10) / 10), label, size = 200, thickness = 28, legend = true, animate, tooltip = true, loading, error, onRetry, className }) {
  const { t, format } = useChartLaf();
  const c = t.components.dashboard.chart;
  const [hidden, setHidden] = React.useState([]);
  const shown = data.filter((d) => !hidden.includes(d.id) && d.value > 0);
  const total = shown.reduce((a, d) => a + d.value, 0);
  const box = React.useRef(null);
  const nav = useActiveIndex(shown.length, box);
  const motion = useChartMotion(animate);
  const tweened = useTweenedNumbers(shown.map((d) => d.value), motion);
  const drawn = shown.map((d, i) => ({ ...d, value: tweened[i] ?? d.value }));
  const hintId = React.useId();
  const tipId = React.useId();
  const maskId = `${React.useId().replace(/:/g, "")}-sweep`;
  const r = size / 2;
  const line = (d) => `${d.name}: ${formatValue(d.value)} (${format.percent(total ? d.value / total : 0, { fractionDigits: 1 })})`;
  const active = nav.active === null ? null : shown[nav.active];
  const toneOf = (d) => chartTone(data.findIndex((x) => x.id === d.id));
  const share = (d) => format.percent(total ? d.value / total : 0, { fractionDigits: 1 });
  const ctx = active ? { point: { label: active.name, x: active.id, value: active.value, formatted: formatValue(active.value) }, index: nav.active, series: [{ id: active.id, name: c.value, value: active.value, formatted: `${formatValue(active.value)} (${share(active)})`, tone: toneOf(active) }] } : null;
  const tipOn = !!ctx && tooltip !== false;
  let before = 0;
  for (let i = 0; i < (nav.active ?? 0); i++) before += shown[i].value;
  const mid = active && total ? (before + active.value / 2) / total * 2 * Math.PI : 0;
  const rm = r - thickness / 2;
  const legendItems = data.map((d, i) => ({ id: d.id, name: d.name, tone: chartTone(i), value: formatValue(d.value) }));
  return /* @__PURE__ */ jsx(
    ChartFrame,
    {
      label,
      className,
      height: size,
      animate: motion.enabled,
      loading,
      error,
      onRetry,
      empty: !data.length || data.every((d) => d.value <= 0),
      announce: nav.keyboard && active ? line(active) : "",
      legend: legend && /* @__PURE__ */ jsx(ChartLegend, { items: legendItems, hidden, onToggle: (id) => setHidden((h) => h.includes(id) ? h.filter((x) => x !== id) : [...h, id]) }),
      table: { head: [c.category, c.value, c.share], rows: data.map((d) => [d.name, formatValue(d.value), format.percent(total ? d.value / total : 0, { fractionDigits: 1 })]) },
      plot: /* @__PURE__ */ jsxs("div", { ref: box, className: "relative mx-auto", style: { width: size, height: size, ...motionVars(motion) }, children: [
        /* @__PURE__ */ jsxs(
          "svg",
          {
            width: size,
            height: size,
            role: "img",
            "aria-label": label,
            "aria-describedby": tipOn ? `${hintId} ${tipId}` : hintId,
            tabIndex: 0,
            className: "text-muted outline-none focus-visible:outline-2 focus-visible:outline-primary",
            onKeyDown: nav.onKeyDown,
            onBlur: nav.onBlur,
            onPointerLeave: (e) => e.pointerType !== "touch" && !nav.keyboard && nav.setActive(null),
            children: [
              motion.enabled && /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx("mask", { id: maskId, children: /* @__PURE__ */ jsx("circle", { r: r / 2, cx: r, cy: r, fill: "none", stroke: "white", strokeWidth: r + 4, pathLength: 100, strokeDasharray: "100 100", transform: `rotate(-90 ${r} ${r})`, ...entryAnim(motion, "sweep") }) }) }),
              /* @__PURE__ */ jsx("g", { transform: `translate(${r} ${r})`, mask: motion.enabled ? `url(#${maskId})` : void 0, children: /* @__PURE__ */ jsx(Pie, { data: drawn, pieValue: (d) => d.value, outerRadius: r - 2, innerRadius: r - thickness, padAngle: shown.length > 1 ? 0.02 : 0, pieSort: null, children: (pie) => pie.arcs.map((arc, i) => /* @__PURE__ */ jsx(
                "path",
                {
                  d: pie.path(arc) ?? void 0,
                  fill: "currentColor",
                  className: cn(toneOf(arc.data), tweenClass(motion), nav.active !== null && nav.active !== i && "opacity-40"),
                  onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(i)),
                  onPointerDown: () => (nav.setKeyboard(false), nav.setActive(i))
                },
                arc.data.id
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 grid place-content-center text-center leading-tight", children: [
          /* @__PURE__ */ jsx("span", { className: "text-xl font-semibold tabular-nums", children: active ? formatValue(active.value) : centerValue ?? formatValue(total) }),
          /* @__PURE__ */ jsx("span", { className: "max-w-24 truncate text-xs text-muted", children: active ? active.name : centerLabel ?? c.total })
        ] }),
        tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: r + Math.sin(mid) * rm, y: r - Math.cos(mid) * rm, id: tipId, container: box }),
        /* @__PURE__ */ jsx("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
      ] })
    }
  );
}
export {
  DonutChart
};
//# sourceMappingURL=donut-chart.js.map