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
var metrics_exports = {};
__export(metrics_exports, {
  GaugeCard: () => GaugeCard,
  MetricCard: () => MetricCard,
  MetricGrid: () => MetricGrid,
  ProgressCard: () => ProgressCard,
  RadialGauge: () => RadialGauge,
  StatusSummaryCard: () => StatusSummaryCard,
  gaugeTone: () => gaugeTone
});
module.exports = __toCommonJS(metrics_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_motion = require("../charts/chart-motion.cjs");
var import_i18n = require("../i18n.cjs");
var import_dashboard = require("../messages/dashboard.en.cjs");
var import_button = require("./button.cjs");
var import_card = require("./card.cjs");
var import_extras = require("./extras.cjs");
var import_feedback = require("./feedback.cjs");
var import_helpers = require("./helpers.cjs");
var import_primitives = require("./primitives.cjs");
const lafDefaults = { dashboard: import_dashboard.dashboardEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
function ErrorBlock({ message, onRetry }) {
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "alert", className: "flex flex-wrap items-center gap-2 text-sm text-danger", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0", children: message }),
    onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", onClick: onRetry, children: t.components.dashboard.metric.retry })
  ] });
}
function Delta({ delta, goodWhen, period }) {
  const { t, format } = useLaf();
  const d = typeof delta === "number" ? { value: delta } : delta;
  const trend = d.trend ?? (d.value > 0 ? "up" : d.value < 0 ? "down" : "neutral");
  const text = d.text ?? `${d.value > 0 ? "+" : ""}${format.percent(d.value / 100, { fractionDigits: 1 })}`;
  const good = trend === "neutral" ? void 0 : trend === goodWhen;
  const m = t.components.dashboard.metric;
  const Icon = trend === "up" ? import_lucide_react.ArrowUp : trend === "down" ? import_lucide_react.ArrowDown : import_lucide_react.Minus;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-x-1.5 text-xs", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { "data-trend": trend, "data-good": good === void 0 ? void 0 : String(good), className: (0, import_cn.cn)("inline-flex items-center gap-0.5 font-medium", good === void 0 ? "text-muted" : good ? "text-ok" : "text-danger"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": true, className: "size-3.5" }),
      text,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
        trend === "up" ? m.increase(text) : trend === "down" ? m.decrease(text) : m.unchanged,
        good !== void 0 && `, ${good ? m.good : m.bad}`
      ] })
    ] }),
    period && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-muted", children: period })
  ] });
}
function MetricCard({ label, value, unit, delta, goodWhen = "up", period, icon, sparkline, loading, error, onRetry, className, ...rest }) {
  const { t } = useLaf();
  const id = React.useId();
  const m = t.components.dashboard.metric;
  const interactive = !!rest.href || !!rest.onClick;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", compact: true, ...rest, loading: false, "aria-busy": loading || void 0, ...interactive ? {} : { role: "group", "aria-labelledby": id }, className: (0, import_cn.cn)("gap-1.5", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-xs text-muted", children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "inline-flex shrink-0 [&_svg]:size-4", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id, className: "min-w-0 truncate", children: label })
    ] }),
    loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "status", "aria-label": m.loading, className: "grid gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-7 w-24" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-3 w-32" })
    ] }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, { message: typeof error === "string" ? error : m.error, onRetry }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end justify-between gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 text-2xl leading-tight font-semibold tabular-nums", children: [
          value,
          unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-1 text-sm font-normal text-muted", children: unit })
        ] }),
        sparkline && sparkline.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Sparkline, { data: sparkline, label: m.trend(label), className: "shrink-0" })
      ] }),
      delta !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delta, { delta, goodWhen, period }),
      delta === void 0 && period && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: period })
    ] })
  ] });
}
function MetricGrid({ min = "13rem", label, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: label ? "group" : void 0, "aria-label": label, className: (0, import_cn.cn)("grid gap-3", className), style: { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))` }, children });
}
const toneStroke = { ok: "text-ok", warn: "text-warn", danger: "text-danger", primary: "text-primary" };
function gaugeTone(value, thresholds = []) {
  let tone = "primary";
  for (const th of [...thresholds].sort((a, b) => a.value - b.value)) if (value >= th.value) tone = th.tone;
  return tone;
}
const ARC = 0.75;
const R = 42;
const C = 2 * Math.PI * R;
function RadialGauge({ value, min = 0, max = 100, unit, label, thresholds, formatValue = (v) => String(Math.round(v * 10) / 10), size = 128, animate, className }) {
  const motion = (0, import_chart_motion.useChartMotion)(animate);
  const sweep = (0, import_chart_motion.entryAnim)(motion, "sweep");
  const { t } = useLaf();
  const g = t.components.dashboard.gauge;
  const frac = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
  const tone = gaugeTone(value, thresholds);
  const stateText = thresholds?.length && tone !== "primary" ? g[tone] : void 0;
  const text = `${formatValue(value)}${unit ?? ""}`;
  const mark = (v) => {
    const a = (135 + 270 * ((v - min) / (max - min))) * Math.PI / 180;
    return { x1: 50 + (R - 6) * Math.cos(a), y1: 50 + (R - 6) * Math.sin(a), x2: 50 + (R + 6) * Math.cos(a), y2: 50 + (R + 6) * Math.sin(a) };
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      role: "meter",
      "aria-label": label,
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuenow": value,
      "aria-valuetext": `${g.valueText(text, `${formatValue(max)}${unit ?? ""}`)}${stateText ? `, ${stateText}` : ""}`,
      "data-animate": motion.enabled ? "on" : "off",
      className: (0, import_cn.cn)("relative inline-grid shrink-0 place-items-center", className),
      style: { width: size, height: size, ...(0, import_chart_motion.motionVars)(motion) },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 100 100", "aria-hidden": true, className: "absolute inset-0 size-full", "data-tone": tone, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: R, fill: "none", stroke: "var(--bg-muted)", strokeWidth: "8", strokeLinecap: "butt", strokeDasharray: `${ARC * C} ${C}`, transform: "rotate(135 50 50)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "circle",
            {
              cx: "50",
              cy: "50",
              r: R,
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "8",
              strokeLinecap: "butt",
              strokeDasharray: `${ARC * C * frac} ${C}`,
              transform: "rotate(135 50 50)",
              className: (0, import_cn.cn)(toneStroke[tone], (0, import_chart_motion.tweenClass)(motion), sweep.className),
              style: sweep.style
            }
          ),
          thresholds?.map((th) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { ...mark(th.value), stroke: "var(--border-strong)", strokeWidth: "1.5" }, `${th.tone}-${th.value}`))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative grid place-items-center text-center leading-tight", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-semibold tabular-nums", children: text }),
          stateText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("text-xs font-medium", toneStroke[tone]), children: stateText })
        ] })
      ]
    }
  );
}
function GaugeCard({ title, description, loading, error, onRetry, value, min, max, unit, thresholds, formatValue, size, animate, className, ...rest }) {
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { children: title }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardBody, { className: "grid place-items-center gap-2", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "size-28 rounded-full" }) }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, { message: typeof error === "string" ? error : t.components.dashboard.metric.error, onRetry }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadialGauge, { value, min, max, unit, label: title, thresholds, formatValue, size, animate }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardDescription, { className: "text-center", children: description })
    ] })
  ] });
}
function ProgressCard({ title, description, value, max = 100, unit, meter, warnAt, dangerAt, formatValue = (v) => String(Math.round(v * 10) / 10), loading, error, onRetry, actions, className, ...rest }) {
  const { t, format } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { children: title }),
      actions
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardBody, { className: "grid gap-2", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, className: "grid gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-6 w-32" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-1.5 w-full" })
      ] }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, { message: typeof error === "string" ? error : t.components.dashboard.metric.error, onRetry }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-baseline justify-between gap-2 tabular-nums", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-semibold", children: [
            formatValue(value),
            unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-1 text-sm font-normal text-muted", children: unit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-muted", children: [
            max > 0 ? format.percent(value / max, { fractionDigits: 0 }) : "",
            " \xB7 ",
            formatValue(max),
            unit ? ` ${unit}` : ""
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.Progress, { label: title, value, max, meter, warnAt, dangerAt })
      ] }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardDescription, { children: description })
    ] })
  ] });
}
const barTone = { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger", neutral: "bg-muted", primary: "bg-primary" };
function StatusSummaryCard({ title, items, loading, headingLevel = 3, className, ...rest }) {
  const { t } = useLaf();
  const total = items.reduce((a, i) => a + i.count, 0);
  const rowCls = "flex w-full items-center justify-between gap-3 rounded-sm px-1.5 py-1 text-sm";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { as: `h${headingLevel}`, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-muted tabular-nums", children: [
        t.components.dashboard.status.total,
        ": ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "text-fg", children: total })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardBody, { className: "grid gap-2", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, className: "grid gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-2 w-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "w-2/3" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "w-1/2" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: "flex h-2 overflow-hidden rounded-sm bg-muted-bg", children: items.map((i) => i.count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: barTone[i.tone ?? "neutral"], style: { width: `${i.count / total * 100}%` } }, i.id) : null) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none gap-0.5 p-0", children: items.map((i) => {
        const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.StatusDot, { tone: i.tone, label: i.label }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "tabular-nums", children: i.count })
        ] });
        const action = "border-0 bg-transparent text-fg no-underline hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50 outline-none";
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: i.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: i.href, className: (0, import_cn.cn)(rowCls, action), onClick: i.onClick, children: inner }) : i.onClick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: (0, import_cn.cn)(rowCls, action), onClick: i.onClick, children: inner }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: rowCls, children: inner }) }, i.id);
      }) })
    ] }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  GaugeCard,
  MetricCard,
  MetricGrid,
  ProgressCard,
  RadialGauge,
  StatusSummaryCard,
  gaugeTone
});
//# sourceMappingURL=metrics.cjs.map