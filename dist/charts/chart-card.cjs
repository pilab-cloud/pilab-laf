"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var chart_card_exports = {};
__export(chart_card_exports, {
  ChartCard: () => ChartCard
});
module.exports = __toCommonJS(chart_card_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_button = require("../components/button.cjs");
var import_card = require("../components/card.cjs");
var import_primitives = require("../components/primitives.cjs");
var import_utils = require("../utils.cjs");
var import_chart_kit = require("./chart-kit.cjs");
function ChartCard({
  title,
  description,
  headingLevel = 3,
  ranges,
  range: rangeProp,
  defaultRange,
  onRangeChange,
  legendToggle,
  legend: legendProp,
  onLegendChange,
  onExport,
  onRefresh,
  refreshing,
  loading,
  error,
  onRetry,
  empty,
  actions,
  footer,
  children,
  className,
  ...rest
}) {
  const { t } = (0, import_chart_kit.useChartLaf)();
  const c = t.components.dashboard.chart;
  const [range, setRange] = (0, import_utils.useControllableState)({ value: rangeProp, defaultValue: defaultRange ?? ranges?.[0]?.value, onChange: (v) => v !== void 0 && onRangeChange?.(v) });
  const [legend, setLegend] = (0, import_utils.useControllableState)({ value: legendProp, defaultValue: true, onChange: onLegendChange });
  const state = loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-label": c.loading, className: "h-48 animate-pulse rounded-sm bg-muted-bg motion-reduce:animate-none" }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "alert", className: "grid h-48 place-content-center justify-items-center gap-2 text-sm text-danger", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: typeof error === "string" ? error : c.error }),
    onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", onClick: onRetry, children: c.retry })
  ] }) : empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid h-48 place-items-center text-sm text-muted", children: c.empty }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", ...rest, className: (0, import_cn.cn)("gap-3", className), "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardHeader, { className: "flex-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { as: `h${headingLevel}`, children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardDescription, { className: "mt-0.5", children: description })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardActions, { className: "flex-wrap", children: [
        actions,
        ranges && ranges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SegmentedControl, { "aria-label": c.range, items: ranges.map((r) => ({ value: r.value, label: r.label })), value: range, onValueChange: setRange, className: "h-7" }),
        legendToggle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-pressed": legend, "aria-label": legend ? c.hideLegend : c.showLegend, onClick: () => setLegend(!legend), className: "px-0 w-7", children: legend ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Eye, { "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.EyeOff, { "aria-hidden": true }) }),
        onRefresh && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-label": c.refresh, disabled: refreshing, onClick: onRefresh, className: "px-0 w-7", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { "aria-hidden": true, className: (0, import_cn.cn)(refreshing && "animate-spin motion-reduce:animate-none") }) }),
        onExport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-label": c.export, onClick: onExport, className: "px-0 w-7", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Download, { "aria-hidden": true }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardBody, { children: state ?? (typeof children === "function" ? children({ range, legend }) : children) }),
    footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted", children: footer })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ChartCard
});
//# sourceMappingURL=chart-card.cjs.map