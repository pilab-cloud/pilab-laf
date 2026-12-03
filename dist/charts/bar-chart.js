"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { Group } from "@visx/group";
import { scaleBand, scaleLinear } from "@visx/scale";
import * as React from "react";
import { cn } from "../cn.js";
import { chartTone, ChartFrame, ChartLegend, ChartTooltipFor, entryAnim, motionVars, tweenClass, useActiveIndex, useChartLaf, useChartMotion, useChartWidth } from "./chart-kit.js";
const M = { top: 8, right: 12, bottom: 24, left: 44 };
const tick = { fill: "currentColor", fontSize: 10 };
function BarChart({ categories, series, stacked, orientation = "vertical", formatValue = (v) => String(Math.round(v * 10) / 10), label, height = 240, width: widthProp, legend = true, animate, tooltip = true, loading, error, onRetry, className }) {
  const { t } = useChartLaf();
  const c = t.components.dashboard.chart;
  const [wrap, width] = useChartWidth(widthProp);
  const [hidden, setHidden] = React.useState([]);
  const svgRef = React.useRef(null);
  const hintId = React.useId();
  const nav = useActiveIndex(categories.length, wrap);
  const motion = useChartMotion(animate);
  const [emph, setEmph] = React.useState(null);
  const tipId = React.useId();
  const horizontal = orientation === "horizontal";
  const margin = { ...M, left: horizontal ? 72 : M.left };
  const shown = series.filter((s) => !hidden.includes(s.id));
  const innerW = Math.max(width - margin.left - margin.right, 10);
  const innerH = Math.max(height - margin.top - margin.bottom, 10);
  const along = horizontal ? innerH : innerW;
  const across = horizontal ? innerW : innerH;
  const totals = categories.map((_, i) => shown.reduce((a, s) => a + (s.data[i] ?? 0), 0));
  const maxV = Math.max(1, ...stacked ? totals : shown.flatMap((s) => s.data));
  const band = scaleBand({ domain: categories, range: [0, along], padding: 0.25 });
  const inner = scaleBand({ domain: shown.map((s) => s.id), range: [0, band.bandwidth()], padding: 0.1 });
  const val = scaleLinear({ domain: [0, maxV], range: horizontal ? [0, across] : [across, 0], nice: true });
  const tones = (s) => chartTone(series.indexOf(s));
  const rects = categories.flatMap((cat2, ci) => {
    let acc = 0;
    return shown.map((s, si) => {
      const v = s.data[ci] ?? 0;
      const lo = stacked ? acc : 0;
      if (stacked) acc += v;
      const hi = lo + v;
      const pos = band(cat2) + (stacked ? 0 : inner(s.id) ?? 0);
      const thick = stacked ? band.bandwidth() : inner.bandwidth();
      const a = val(lo);
      const b = val(hi);
      return {
        key: `${cat2}-${s.id}`,
        s,
        si,
        ci,
        v,
        x: horizontal ? Math.min(a, b) : pos,
        y: horizontal ? pos : Math.min(a, b),
        w: horizontal ? Math.abs(b - a) : thick,
        h: horizontal ? thick : Math.abs(b - a)
      };
    });
  });
  const rows = (i) => shown.map((s) => ({ name: s.name, value: formatValue(s.data[i] ?? 0), tone: tones(s) }));
  const cat = nav.active === null ? null : categories[nav.active];
  const announce = cat === null || cat === void 0 ? "" : `${cat}: ${rows(nav.active).map((r) => c.point(r.name, r.value)).join(", ")}`;
  const ctx = nav.active === null || cat === null || cat === void 0 ? null : {
    point: { label: cat, x: cat },
    index: nav.active,
    series: shown.map((s) => ({ id: s.id, name: s.name, value: s.data[nav.active] ?? 0, formatted: formatValue(s.data[nav.active] ?? 0), tone: tones(s) }))
  };
  const tipOn = !!ctx && tooltip !== false;
  const bandCenter = nav.active === null ? 0 : (band(categories[nav.active]) ?? 0) + band.bandwidth() / 2;
  const tipX = horizontal ? margin.left + innerW / 2 : margin.left + bandCenter;
  const tipY = horizontal ? margin.top + bandCenter + 8 : margin.top;
  const onPointerMove = (e) => {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = horizontal ? e.clientY - r.top - margin.top : e.clientX - r.left - margin.left;
    const i = Math.floor(p / (along / categories.length));
    nav.setKeyboard(false);
    nav.setActive(i >= 0 && i < categories.length ? i : null);
  };
  const legendItems = series.map((s, i) => ({ id: s.id, name: s.name, tone: chartTone(i) }));
  return /* @__PURE__ */ jsx(
    ChartFrame,
    {
      label,
      className,
      height,
      plotRef: wrap,
      animate: motion.enabled,
      loading,
      error,
      onRetry,
      empty: !categories.length || !series.length,
      announce: nav.keyboard ? announce : "",
      legend: legend && /* @__PURE__ */ jsx(ChartLegend, { items: legendItems, hidden, onHover: setEmph, onToggle: (id) => setHidden((h) => h.includes(id) ? h.filter((x) => x !== id) : [...h, id]) }),
      table: { head: [c.category, ...series.map((s) => s.name)], rows: categories.map((name, i) => [name, ...series.map((s) => formatValue(s.data[i] ?? 0))]) },
      plot: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "svg",
          {
            ref: svgRef,
            width,
            height,
            role: "img",
            "aria-label": label,
            "aria-describedby": tipOn ? `${hintId} ${tipId}` : hintId,
            tabIndex: 0,
            style: motionVars(motion),
            className: "text-muted outline-none select-none focus-visible:outline-2 focus-visible:outline-primary",
            onKeyDown: nav.onKeyDown,
            onBlur: nav.onBlur,
            onPointerDown: onPointerMove,
            onPointerMove,
            onPointerLeave: (e) => e.pointerType !== "touch" && !nav.keyboard && nav.setActive(null),
            children: /* @__PURE__ */ jsxs(Group, { left: margin.left, top: margin.top, children: [
              val.ticks(4).map((tv) => /* @__PURE__ */ jsx("line", { x1: horizontal ? val(tv) : 0, x2: horizontal ? val(tv) : innerW, y1: horizontal ? 0 : val(tv), y2: horizontal ? innerH : val(tv), stroke: "var(--border)" }, tv)),
              nav.active !== null && /* @__PURE__ */ jsx("rect", { "data-active": categories[nav.active], x: horizontal ? 0 : band(categories[nav.active]) - 2, y: horizontal ? band(categories[nav.active]) - 2 : 0, width: horizontal ? innerW : band.bandwidth() + 4, height: horizontal ? band.bandwidth() + 4 : innerH, fill: "var(--bg-muted)", opacity: 0.6 }),
              rects.map((r) => {
                const enter = entryAnim(motion, horizontal ? "grow-x" : "grow-y", r.ci);
                const dim = nav.active !== null && nav.active !== r.ci || emph !== null && emph !== r.s.id;
                return /* @__PURE__ */ jsx("rect", { "data-bar": r.key, x: r.x, y: r.y, width: Math.max(r.w, 0), height: Math.max(r.h, 0), rx: 1, fill: "currentColor", className: cn(tones(r.s), tweenClass(motion), enter.className, dim && "opacity-40"), style: enter.style }, r.key);
              }),
              horizontal ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx(AxisLeft, { scale: band, stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "end", dy: "0.33em" } }),
                /* @__PURE__ */ jsx(AxisBottom, { top: innerH, scale: val, numTicks: 4, tickFormat: (v) => formatValue(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "middle" } })
              ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx(AxisBottom, { top: innerH, scale: band, stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "middle" } }),
                /* @__PURE__ */ jsx(AxisLeft, { scale: val, numTicks: 4, tickFormat: (v) => formatValue(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "end", dy: "0.33em" } })
              ] })
            ] })
          }
        ),
        tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: tipX, y: tipY, id: tipId, container: wrap }),
        /* @__PURE__ */ jsx("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
      ] })
    }
  );
}
export {
  BarChart
};
//# sourceMappingURL=bar-chart.js.map