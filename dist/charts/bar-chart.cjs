"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var bar_chart_exports = {};
__export(bar_chart_exports, {
  BarChart: () => BarChart
});
module.exports = __toCommonJS(bar_chart_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_axis = require("@visx/axis");
var import_group = require("@visx/group");
var import_scale = require("@visx/scale");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_kit = require("./chart-kit.cjs");
const M = { top: 8, right: 12, bottom: 24, left: 44 };
const tick = { fill: "currentColor", fontSize: 10 };
function BarChart({ categories, series, stacked, orientation = "vertical", formatValue = (v) => String(Math.round(v * 10) / 10), label, height = 240, width: widthProp, legend = true, animate, tooltip = true, loading, error, onRetry, className }) {
  const { t } = (0, import_chart_kit.useChartLaf)();
  const c = t.components.dashboard.chart;
  const [wrap, width] = (0, import_chart_kit.useChartWidth)(widthProp);
  const [hidden, setHidden] = React.useState([]);
  const svgRef = React.useRef(null);
  const hintId = React.useId();
  const nav = (0, import_chart_kit.useActiveIndex)(categories.length, wrap);
  const motion = (0, import_chart_kit.useChartMotion)(animate);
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
  const band = (0, import_scale.scaleBand)({ domain: categories, range: [0, along], padding: 0.25 });
  const inner = (0, import_scale.scaleBand)({ domain: shown.map((s) => s.id), range: [0, band.bandwidth()], padding: 0.1 });
  const val = (0, import_scale.scaleLinear)({ domain: [0, maxV], range: horizontal ? [0, across] : [across, 0], nice: true });
  const tones = (s) => (0, import_chart_kit.chartTone)(series.indexOf(s));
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
  const legendItems = series.map((s, i) => ({ id: s.id, name: s.name, tone: (0, import_chart_kit.chartTone)(i) }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_chart_kit.ChartFrame,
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
      legend: legend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartLegend, { items: legendItems, hidden, onHover: setEmph, onToggle: (id) => setHidden((h) => h.includes(id) ? h.filter((x) => x !== id) : [...h, id]) }),
      table: { head: [c.category, ...series.map((s) => s.name)], rows: categories.map((name, i) => [name, ...series.map((s) => formatValue(s.data[i] ?? 0))]) },
      plot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "svg",
          {
            ref: svgRef,
            width,
            height,
            role: "img",
            "aria-label": label,
            "aria-describedby": tipOn ? `${hintId} ${tipId}` : hintId,
            tabIndex: 0,
            style: (0, import_chart_kit.motionVars)(motion),
            className: "text-muted outline-none select-none focus-visible:outline-2 focus-visible:outline-primary",
            onKeyDown: nav.onKeyDown,
            onBlur: nav.onBlur,
            onPointerDown: onPointerMove,
            onPointerMove,
            onPointerLeave: (e) => e.pointerType !== "touch" && !nav.keyboard && nav.setActive(null),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_group.Group, { left: margin.left, top: margin.top, children: [
              val.ticks(4).map((tv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: horizontal ? val(tv) : 0, x2: horizontal ? val(tv) : innerW, y1: horizontal ? 0 : val(tv), y2: horizontal ? innerH : val(tv), stroke: "var(--border)" }, tv)),
              nav.active !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { "data-active": categories[nav.active], x: horizontal ? 0 : band(categories[nav.active]) - 2, y: horizontal ? band(categories[nav.active]) - 2 : 0, width: horizontal ? innerW : band.bandwidth() + 4, height: horizontal ? band.bandwidth() + 4 : innerH, fill: "var(--bg-muted)", opacity: 0.6 }),
              rects.map((r) => {
                const enter = (0, import_chart_kit.entryAnim)(motion, horizontal ? "grow-x" : "grow-y", r.ci);
                const dim = nav.active !== null && nav.active !== r.ci || emph !== null && emph !== r.s.id;
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { "data-bar": r.key, x: r.x, y: r.y, width: Math.max(r.w, 0), height: Math.max(r.h, 0), rx: 1, fill: "currentColor", className: (0, import_cn.cn)(tones(r.s), (0, import_chart_kit.tweenClass)(motion), enter.className, dim && "opacity-40"), style: enter.style }, r.key);
              }),
              horizontal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisLeft, { scale: band, stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "end", dy: "0.33em" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisBottom, { top: innerH, scale: val, numTicks: 4, tickFormat: (v) => formatValue(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "middle" } })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisBottom, { top: innerH, scale: band, stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "middle" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisLeft, { scale: val, numTicks: 4, tickFormat: (v) => formatValue(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { ...tick, textAnchor: "end", dy: "0.33em" } })
              ] })
            ] })
          }
        ),
        tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: tipX, y: tipY, id: tipId, container: wrap }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
      ] })
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BarChart
});
//# sourceMappingURL=bar-chart.cjs.map