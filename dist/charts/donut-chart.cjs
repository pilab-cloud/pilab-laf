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
var donut_chart_exports = {};
__export(donut_chart_exports, {
  DonutChart: () => DonutChart
});
module.exports = __toCommonJS(donut_chart_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_shape = require("@visx/shape");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_kit = require("./chart-kit.cjs");
function DonutChart({ data, centerLabel, centerValue, formatValue = (v) => String(Math.round(v * 10) / 10), label, size = 200, thickness = 28, legend = true, animate, tooltip = true, loading, error, onRetry, className }) {
  const { t, format } = (0, import_chart_kit.useChartLaf)();
  const c = t.components.dashboard.chart;
  const [hidden, setHidden] = React.useState([]);
  const shown = data.filter((d) => !hidden.includes(d.id) && d.value > 0);
  const total = shown.reduce((a, d) => a + d.value, 0);
  const box = React.useRef(null);
  const nav = (0, import_chart_kit.useActiveIndex)(shown.length, box);
  const motion = (0, import_chart_kit.useChartMotion)(animate);
  const tweened = (0, import_chart_kit.useTweenedNumbers)(shown.map((d) => d.value), motion);
  const drawn = shown.map((d, i) => ({ ...d, value: tweened[i] ?? d.value }));
  const hintId = React.useId();
  const tipId = React.useId();
  const maskId = `${React.useId().replace(/:/g, "")}-sweep`;
  const r = size / 2;
  const line = (d) => `${d.name}: ${formatValue(d.value)} (${format.percent(total ? d.value / total : 0, { fractionDigits: 1 })})`;
  const active = nav.active === null ? null : shown[nav.active];
  const toneOf = (d) => (0, import_chart_kit.chartTone)(data.findIndex((x) => x.id === d.id));
  const share = (d) => format.percent(total ? d.value / total : 0, { fractionDigits: 1 });
  const ctx = active ? { point: { label: active.name, x: active.id, value: active.value, formatted: formatValue(active.value) }, index: nav.active, series: [{ id: active.id, name: c.value, value: active.value, formatted: `${formatValue(active.value)} (${share(active)})`, tone: toneOf(active) }] } : null;
  const tipOn = !!ctx && tooltip !== false;
  let before = 0;
  for (let i = 0; i < (nav.active ?? 0); i++) before += shown[i].value;
  const mid = active && total ? (before + active.value / 2) / total * 2 * Math.PI : 0;
  const rm = r - thickness / 2;
  const legendItems = data.map((d, i) => ({ id: d.id, name: d.name, tone: (0, import_chart_kit.chartTone)(i), value: formatValue(d.value) }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_chart_kit.ChartFrame,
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
      legend: legend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartLegend, { items: legendItems, hidden, onToggle: (id) => setHidden((h) => h.includes(id) ? h.filter((x) => x !== id) : [...h, id]) }),
      table: { head: [c.category, c.value, c.share], rows: data.map((d) => [d.name, formatValue(d.value), format.percent(total ? d.value / total : 0, { fractionDigits: 1 })]) },
      plot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: box, className: "relative mx-auto", style: { width: size, height: size, ...(0, import_chart_kit.motionVars)(motion) }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
              motion.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mask", { id: maskId, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { r: r / 2, cx: r, cy: r, fill: "none", stroke: "white", strokeWidth: r + 4, pathLength: 100, strokeDasharray: "100 100", transform: `rotate(-90 ${r} ${r})`, ...(0, import_chart_kit.entryAnim)(motion, "sweep") }) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: `translate(${r} ${r})`, mask: motion.enabled ? `url(#${maskId})` : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_shape.Pie, { data: drawn, pieValue: (d) => d.value, outerRadius: r - 2, innerRadius: r - thickness, padAngle: shown.length > 1 ? 0.02 : 0, pieSort: null, children: (pie) => pie.arcs.map((arc, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "path",
                {
                  d: pie.path(arc) ?? void 0,
                  fill: "currentColor",
                  className: (0, import_cn.cn)(toneOf(arc.data), (0, import_chart_kit.tweenClass)(motion), nav.active !== null && nav.active !== i && "opacity-40"),
                  onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(i)),
                  onPointerDown: () => (nav.setKeyboard(false), nav.setActive(i))
                },
                arc.data.id
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 grid place-content-center text-center leading-tight", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-semibold tabular-nums", children: active ? formatValue(active.value) : centerValue ?? formatValue(total) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "max-w-24 truncate text-xs text-muted", children: active ? active.name : centerLabel ?? c.total })
        ] }),
        tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: r + Math.sin(mid) * rm, y: r - Math.cos(mid) * rm, id: tipId, container: box }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
      ] })
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DonutChart
});
//# sourceMappingURL=donut-chart.cjs.map