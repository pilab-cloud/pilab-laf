"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { entryAnim, motionVars, tweenClass, useChartMotion } from "../charts/chart-motion.js";
import { useLafDefaults } from "../i18n.js";
import { dashboardEn } from "../messages/dashboard.en.js";
import { Button } from "./button.js";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "./card.js";
import { Sparkline } from "./extras.js";
import { Skeleton } from "./feedback.js";
import { Progress } from "./helpers.js";
import { StatusDot } from "./primitives.js";
const lafDefaults = { dashboard: dashboardEn };
const useLaf = () => useLafDefaults(lafDefaults);
function ErrorBlock({ message, onRetry }) {
  const { t } = useLaf();
  return /* @__PURE__ */ jsxs("div", { role: "alert", className: "flex flex-wrap items-center gap-2 text-sm text-danger", children: [
    /* @__PURE__ */ jsx("span", { className: "min-w-0", children: message }),
    onRetry && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onRetry, children: t.components.dashboard.metric.retry })
  ] });
}
function Delta({ delta, goodWhen, period }) {
  const { t, format } = useLaf();
  const d = typeof delta === "number" ? { value: delta } : delta;
  const trend = d.trend ?? (d.value > 0 ? "up" : d.value < 0 ? "down" : "neutral");
  const text = d.text ?? `${d.value > 0 ? "+" : ""}${format.percent(d.value / 100, { fractionDigits: 1 })}`;
  const good = trend === "neutral" ? void 0 : trend === goodWhen;
  const m = t.components.dashboard.metric;
  const Icon = trend === "up" ? ArrowUp : trend === "down" ? ArrowDown : Minus;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-x-1.5 text-xs", children: [
    /* @__PURE__ */ jsxs("span", { "data-trend": trend, "data-good": good === void 0 ? void 0 : String(good), className: cn("inline-flex items-center gap-0.5 font-medium", good === void 0 ? "text-muted" : good ? "text-ok" : "text-danger"), children: [
      /* @__PURE__ */ jsx(Icon, { "aria-hidden": true, className: "size-3.5" }),
      text,
      /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
        trend === "up" ? m.increase(text) : trend === "down" ? m.decrease(text) : m.unchanged,
        good !== void 0 && `, ${good ? m.good : m.bad}`
      ] })
    ] }),
    period && /* @__PURE__ */ jsx("span", { className: "text-muted", children: period })
  ] });
}
function MetricCard({ label, value, unit, delta, goodWhen = "up", period, icon, sparkline, loading, error, onRetry, className, ...rest }) {
  const { t } = useLaf();
  const id = React.useId();
  const m = t.components.dashboard.metric;
  const interactive = !!rest.href || !!rest.onClick;
  return /* @__PURE__ */ jsxs(Card, { variant: "default", compact: true, ...rest, loading: false, "aria-busy": loading || void 0, ...interactive ? {} : { role: "group", "aria-labelledby": id }, className: cn("gap-1.5", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs text-muted", children: [
      icon && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "inline-flex shrink-0 [&_svg]:size-4", children: icon }),
      /* @__PURE__ */ jsx("span", { id, className: "min-w-0 truncate", children: label })
    ] }),
    loading ? /* @__PURE__ */ jsxs("div", { role: "status", "aria-label": m.loading, className: "grid gap-2", children: [
      /* @__PURE__ */ jsx(Skeleton, { className: "h-7 w-24" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-3 w-32" })
    ] }) : error ? /* @__PURE__ */ jsx(ErrorBlock, { message: typeof error === "string" ? error : m.error, onRetry }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 text-2xl leading-tight font-semibold tabular-nums", children: [
          value,
          unit && /* @__PURE__ */ jsx("span", { className: "ms-1 text-sm font-normal text-muted", children: unit })
        ] }),
        sparkline && sparkline.length > 1 && /* @__PURE__ */ jsx(Sparkline, { data: sparkline, label: m.trend(label), className: "shrink-0" })
      ] }),
      delta !== void 0 && /* @__PURE__ */ jsx(Delta, { delta, goodWhen, period }),
      delta === void 0 && period && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted", children: period })
    ] })
  ] });
}
function MetricGrid({ min = "13rem", label, className, children }) {
  return /* @__PURE__ */ jsx("div", { role: label ? "group" : void 0, "aria-label": label, className: cn("grid gap-3", className), style: { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))` }, children });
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
  const motion = useChartMotion(animate);
  const sweep = entryAnim(motion, "sweep");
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
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "meter",
      "aria-label": label,
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuenow": value,
      "aria-valuetext": `${g.valueText(text, `${formatValue(max)}${unit ?? ""}`)}${stateText ? `, ${stateText}` : ""}`,
      "data-animate": motion.enabled ? "on" : "off",
      className: cn("relative inline-grid shrink-0 place-items-center", className),
      style: { width: size, height: size, ...motionVars(motion) },
      children: [
        /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 100 100", "aria-hidden": true, className: "absolute inset-0 size-full", "data-tone": tone, children: [
          /* @__PURE__ */ jsx("circle", { cx: "50", cy: "50", r: R, fill: "none", stroke: "var(--bg-muted)", strokeWidth: "8", strokeLinecap: "butt", strokeDasharray: `${ARC * C} ${C}`, transform: "rotate(135 50 50)" }),
          /* @__PURE__ */ jsx(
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
              className: cn(toneStroke[tone], tweenClass(motion), sweep.className),
              style: sweep.style
            }
          ),
          thresholds?.map((th) => /* @__PURE__ */ jsx("line", { ...mark(th.value), stroke: "var(--border-strong)", strokeWidth: "1.5" }, `${th.tone}-${th.value}`))
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative grid place-items-center text-center leading-tight", children: [
          /* @__PURE__ */ jsx("span", { className: "text-xl font-semibold tabular-nums", children: text }),
          stateText && /* @__PURE__ */ jsx("span", { className: cn("text-xs font-medium", toneStroke[tone]), children: stateText })
        ] })
      ]
    }
  );
}
function GaugeCard({ title, description, loading, error, onRetry, value, min, max, unit, thresholds, formatValue, size, animate, className, ...rest }) {
  const { t } = useLaf();
  return /* @__PURE__ */ jsxs(Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: title }) }),
    /* @__PURE__ */ jsxs(CardBody, { className: "grid place-items-center gap-2", children: [
      loading ? /* @__PURE__ */ jsx("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, children: /* @__PURE__ */ jsx(Skeleton, { className: "size-28 rounded-full" }) }) : error ? /* @__PURE__ */ jsx(ErrorBlock, { message: typeof error === "string" ? error : t.components.dashboard.metric.error, onRetry }) : /* @__PURE__ */ jsx(RadialGauge, { value, min, max, unit, label: title, thresholds, formatValue, size, animate }),
      description && /* @__PURE__ */ jsx(CardDescription, { className: "text-center", children: description })
    ] })
  ] });
}
function ProgressCard({ title, description, value, max = 100, unit, meter, warnAt, dangerAt, formatValue = (v) => String(Math.round(v * 10) / 10), loading, error, onRetry, actions, className, ...rest }) {
  const { t, format } = useLaf();
  return /* @__PURE__ */ jsxs(Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ jsxs(CardHeader, { children: [
      /* @__PURE__ */ jsx(CardTitle, { children: title }),
      actions
    ] }),
    /* @__PURE__ */ jsxs(CardBody, { className: "grid gap-2", children: [
      loading ? /* @__PURE__ */ jsxs("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, className: "grid gap-2", children: [
        /* @__PURE__ */ jsx(Skeleton, { className: "h-6 w-32" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-1.5 w-full" })
      ] }) : error ? /* @__PURE__ */ jsx(ErrorBlock, { message: typeof error === "string" ? error : t.components.dashboard.metric.error, onRetry }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between gap-2 tabular-nums", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-xl font-semibold", children: [
            formatValue(value),
            unit && /* @__PURE__ */ jsx("span", { className: "ms-1 text-sm font-normal text-muted", children: unit })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted", children: [
            max > 0 ? format.percent(value / max, { fractionDigits: 0 }) : "",
            " \xB7 ",
            formatValue(max),
            unit ? ` ${unit}` : ""
          ] })
        ] }),
        /* @__PURE__ */ jsx(Progress, { label: title, value, max, meter, warnAt, dangerAt })
      ] }),
      description && /* @__PURE__ */ jsx(CardDescription, { children: description })
    ] })
  ] });
}
const barTone = { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger", neutral: "bg-muted", primary: "bg-primary" };
function StatusSummaryCard({ title, items, loading, headingLevel = 3, className, ...rest }) {
  const { t } = useLaf();
  const total = items.reduce((a, i) => a + i.count, 0);
  const rowCls = "flex w-full items-center justify-between gap-3 rounded-sm px-1.5 py-1 text-sm";
  return /* @__PURE__ */ jsxs(Card, { variant: "default", compact: true, ...rest, className, "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ jsxs(CardHeader, { children: [
      /* @__PURE__ */ jsx(CardTitle, { as: `h${headingLevel}`, children: title }),
      /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted tabular-nums", children: [
        t.components.dashboard.status.total,
        ": ",
        /* @__PURE__ */ jsx("b", { className: "text-fg", children: total })
      ] })
    ] }),
    /* @__PURE__ */ jsx(CardBody, { className: "grid gap-2", children: loading ? /* @__PURE__ */ jsxs("div", { role: "status", "aria-label": t.components.dashboard.metric.loading, className: "grid gap-2", children: [
      /* @__PURE__ */ jsx(Skeleton, { className: "h-2 w-full" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "w-2/3" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "w-1/2" })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("div", { "aria-hidden": true, className: "flex h-2 overflow-hidden rounded-sm bg-muted-bg", children: items.map((i) => i.count > 0 ? /* @__PURE__ */ jsx("span", { className: barTone[i.tone ?? "neutral"], style: { width: `${i.count / total * 100}%` } }, i.id) : null) }),
      /* @__PURE__ */ jsx("ul", { className: "m-0 grid list-none gap-0.5 p-0", children: items.map((i) => {
        const inner = /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(StatusDot, { tone: i.tone, label: i.label }),
          /* @__PURE__ */ jsx("b", { className: "tabular-nums", children: i.count })
        ] });
        const action = "border-0 bg-transparent text-fg no-underline hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50 outline-none";
        return /* @__PURE__ */ jsx("li", { children: i.href ? /* @__PURE__ */ jsx("a", { href: i.href, className: cn(rowCls, action), onClick: i.onClick, children: inner }) : i.onClick ? /* @__PURE__ */ jsx("button", { type: "button", className: cn(rowCls, action), onClick: i.onClick, children: inner }) : /* @__PURE__ */ jsx("div", { className: rowCls, children: inner }) }, i.id);
      }) })
    ] }) })
  ] });
}
export {
  GaugeCard,
  MetricCard,
  MetricGrid,
  ProgressCard,
  RadialGauge,
  StatusSummaryCard,
  gaugeTone
};
//# sourceMappingURL=metrics.js.map