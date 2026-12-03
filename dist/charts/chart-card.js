"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { Download, Eye, EyeOff, RefreshCw } from "lucide-react";
import { cn } from "../cn.js";
import { Button } from "../components/button.js";
import { Card, CardActions, CardBody, CardDescription, CardHeader, CardTitle } from "../components/card.js";
import { SegmentedControl } from "../components/primitives.js";
import { useControllableState } from "../utils.js";
import { useChartLaf } from "./chart-kit.js";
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
  const { t } = useChartLaf();
  const c = t.components.dashboard.chart;
  const [range, setRange] = useControllableState({ value: rangeProp, defaultValue: defaultRange ?? ranges?.[0]?.value, onChange: (v) => v !== void 0 && onRangeChange?.(v) });
  const [legend, setLegend] = useControllableState({ value: legendProp, defaultValue: true, onChange: onLegendChange });
  const state = loading ? /* @__PURE__ */ jsx("div", { role: "status", "aria-label": c.loading, className: "h-48 animate-pulse rounded-sm bg-muted-bg motion-reduce:animate-none" }) : error ? /* @__PURE__ */ jsxs("div", { role: "alert", className: "grid h-48 place-content-center justify-items-center gap-2 text-sm text-danger", children: [
    /* @__PURE__ */ jsx("span", { children: typeof error === "string" ? error : c.error }),
    onRetry && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onRetry, children: c.retry })
  ] }) : empty ? /* @__PURE__ */ jsx("div", { className: "grid h-48 place-items-center text-sm text-muted", children: c.empty }) : null;
  return /* @__PURE__ */ jsxs(Card, { variant: "default", ...rest, className: cn("gap-3", className), "aria-busy": loading || void 0, children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "flex-wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsx(CardTitle, { as: `h${headingLevel}`, children: title }),
        description && /* @__PURE__ */ jsx(CardDescription, { className: "mt-0.5", children: description })
      ] }),
      /* @__PURE__ */ jsxs(CardActions, { className: "flex-wrap", children: [
        actions,
        ranges && ranges.length > 0 && /* @__PURE__ */ jsx(SegmentedControl, { "aria-label": c.range, items: ranges.map((r) => ({ value: r.value, label: r.label })), value: range, onValueChange: setRange, className: "h-7" }),
        legendToggle && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-pressed": legend, "aria-label": legend ? c.hideLegend : c.showLegend, onClick: () => setLegend(!legend), className: "px-0 w-7", children: legend ? /* @__PURE__ */ jsx(Eye, { "aria-hidden": true }) : /* @__PURE__ */ jsx(EyeOff, { "aria-hidden": true }) }),
        onRefresh && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-label": c.refresh, disabled: refreshing, onClick: onRefresh, className: "px-0 w-7", children: /* @__PURE__ */ jsx(RefreshCw, { "aria-hidden": true, className: cn(refreshing && "animate-spin motion-reduce:animate-none") }) }),
        onExport && /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-label": c.export, onClick: onExport, className: "px-0 w-7", children: /* @__PURE__ */ jsx(Download, { "aria-hidden": true }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(CardBody, { children: state ?? (typeof children === "function" ? children({ range, legend }) : children) }),
    footer && /* @__PURE__ */ jsx("div", { className: "text-xs text-muted", children: footer })
  ] });
}
export {
  ChartCard
};
//# sourceMappingURL=chart-card.js.map