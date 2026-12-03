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
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var chart_kit_exports = {};
__export(chart_kit_exports, {
  CHART_DASH: () => CHART_DASH,
  CHART_TONES: () => CHART_TONES,
  ChartFrame: () => ChartFrame,
  ChartLegend: () => ChartLegend,
  chartTone: () => chartTone,
  useActiveIndex: () => useActiveIndex,
  useChartLaf: () => useChartLaf,
  useChartWidth: () => useChartWidth
});
module.exports = __toCommonJS(chart_kit_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_button = require("../components/button.cjs");
var import_i18n = require("../i18n.cjs");
var import_dashboard = require("../messages/dashboard.en.cjs");
var import_chart_tooltip = require("./chart-tooltip.cjs");
__reExport(chart_kit_exports, require("./chart-motion.cjs"), module.exports);
__reExport(chart_kit_exports, require("./chart-tooltip.cjs"), module.exports);
const lafDefaults = { dashboard: import_dashboard.dashboardEn };
const useChartLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
const CHART_TONES = ["text-label-9", "text-label-5", "text-label-3", "text-label-1", "text-label-7", "text-label-11", "text-label-2", "text-label-6"];
const chartTone = (i) => CHART_TONES[i % CHART_TONES.length];
const CHART_DASH = [void 0, "6 3", "2 3", "8 3 2 3"];
function useChartWidth(fixed, initial = 480) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(initial);
  React.useEffect(() => {
    const el = ref.current;
    if (fixed !== void 0 || !el || typeof ResizeObserver === "undefined") return;
    const apply = () => el.clientWidth > 0 && setW(el.clientWidth);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixed]);
  return [ref, fixed ?? w];
}
function useActiveIndex(count, containerRef) {
  const [active, setActive] = React.useState(null);
  const [keyboard, setKeyboard] = React.useState(false);
  const fallback = React.useRef(null);
  (0, import_chart_tooltip.useTooltipDismiss)(active !== null, containerRef ?? fallback, () => (setActive(null), setKeyboard(false)));
  const onKeyDown = (e) => {
    if (!count) return;
    const cur = active ?? -1;
    const go = (i) => {
      e.preventDefault();
      setKeyboard(true);
      setActive(Math.min(count - 1, Math.max(0, i)));
    };
    const next = e.key === "ArrowDown" || e.key === "ArrowRight";
    const prev = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (next) go(cur + 1);
    else if (prev) go(cur < 0 ? count - 1 : cur - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(count - 1);
    else if (e.key === "Escape") setActive(null);
  };
  return { active, setActive, keyboard, setKeyboard, onKeyDown, onBlur: () => (setActive(null), setKeyboard(false)) };
}
function ChartLegend({ items, hidden = [], onToggle, onHover, label, className }) {
  const { t } = useChartLaf();
  const c = t.components.dashboard.chart;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-label": label ?? c.legend, className: (0, import_cn.cn)("m-0 flex list-none flex-wrap items-center gap-x-4 gap-y-1 p-0 text-xs text-muted", className), children: items.map((it) => {
    const off = hidden.includes(it.id);
    const swatch = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "8", "aria-hidden": true, className: (0, import_cn.cn)(it.tone, off && "opacity-40"), children: it.dash ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "0", x2: "14", y1: "4", y2: "4", stroke: "currentColor", strokeWidth: "2.5", strokeDasharray: it.dash }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { width: "14", height: "8", rx: "2", fill: "currentColor" }) });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: onToggle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", onPointerEnter: () => onHover?.(it.id), onPointerLeave: () => onHover?.(null), onFocus: () => onHover?.(it.id), onBlur: () => onHover?.(null), "aria-pressed": !off, "aria-label": c.toggleSeries(it.name), onClick: () => onToggle(it.id), className: (0, import_cn.cn)("inline-flex items-center gap-1.5 rounded-sm border-0 bg-transparent p-0.5 text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50", off && "line-through opacity-70"), children: [
      swatch,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.name }),
      it.value !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "font-mono text-fg", children: it.value })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
      swatch,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.name }),
      it.value !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "font-mono text-fg", children: it.value })
    ] }) }, it.id);
  }) });
}
function ChartFrame({
  label,
  plot,
  legend,
  table,
  announce,
  loading,
  empty,
  error,
  onRetry,
  height,
  plotRef,
  animate,
  className
}) {
  const { t } = useChartLaf();
  const c = t.components.dashboard.chart;
  const [showTable, setShowTable] = React.useState(false);
  const id = React.useId();
  const status = loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-label": c.loading, className: "size-full animate-pulse rounded-sm bg-muted-bg motion-reduce:animate-none" }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "alert", className: "grid size-full place-content-center justify-items-center gap-2 text-sm text-danger", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: typeof error === "string" ? error : c.error }),
    onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", onClick: onRetry, children: c.retry })
  ] }) : empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid size-full place-items-center text-sm text-muted", children: c.empty }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { "aria-label": label, "aria-busy": loading || void 0, "data-animate": animate === void 0 ? void 0 : animate ? "on" : "off", className: (0, import_cn.cn)("m-0 grid min-w-0 grid-cols-1 gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: plotRef, dir: "ltr", className: "relative min-w-0", style: { height }, children: status ?? plot }),
    !status && legend,
    !status && table && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", "aria-expanded": showTable, "aria-controls": `${id}-table`, onClick: () => setShowTable((v) => !v), className: "inline-flex items-center gap-1.5 justify-self-start border-0 bg-transparent p-0.5 text-xs text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50", children: [
        showTable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.BarChart3, { "aria-hidden": true, className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.TableProperties, { "aria-hidden": true, className: "size-3.5" }),
        showTable ? c.hideData : c.showData
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `${id}-table`, hidden: !showTable, className: "max-h-60 overflow-auto", children: showTable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full border-collapse text-xs tabular-nums", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { className: "sr-only", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: table.head.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", className: "border-b border-line px-2 py-1 text-start font-medium text-muted", children: h }, h)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: r.map(
          (cell, j) => j === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "row", className: "border-b border-line px-2 py-1 text-start font-normal", children: cell }, j) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-b border-line px-2 py-1 text-start", children: cell }, j)
        ) }, i)) })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sr-only", role: "status", "aria-live": "polite", children: announce })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CHART_DASH,
  CHART_TONES,
  ChartFrame,
  ChartLegend,
  chartTone,
  useActiveIndex,
  useChartLaf,
  useChartWidth,
  ...require("./chart-motion.cjs"),
  ...require("./chart-tooltip.cjs")
});
//# sourceMappingURL=chart-kit.cjs.map