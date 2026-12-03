"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
import { ChartLegend, ChartTooltipFor, entryAnim, motionVars, tweenClass, useChartLaf, useChartMotion, useTooltipDismiss } from "./chart-kit.js";
function thresholdTone(pct, warnAt, dangerAt) {
  return pct >= dangerAt ? "danger" : pct >= warnAt ? "warn" : "ok";
}
const toneClasses = { primary: { ok: "text-primary", warn: "text-warn", danger: "text-danger" }, ok: { ok: "text-ok", warn: "text-warn", danger: "text-danger" } };
function ThresholdDonut({ value, max = 100, warnAt = 60, dangerAt = 90, subtext, label, size = 160, legend = true, centerText, okTone = "primary", animate, tooltip = true, className }) {
  const { t, format } = useChartLaf();
  const toneClass = toneClasses[okTone];
  const u = t.components.dashboard.utilization;
  const pct = max > 0 ? Math.min(100, Math.max(0, value / max * 100)) : 0;
  const tone = thresholdTone(pct, warnAt, dangerAt);
  const pctText = format.percent(pct / 100, { fractionDigits: 0 });
  const summary = `${u.donutSummary(label, pctText, typeof subtext === "string" ? subtext : "", format.percent(warnAt / 100, { fractionDigits: 0 }), format.percent(dangerAt / 100, { fractionDigits: 0 }))} ${u.status[tone]}.`.replace(/\s+\./g, ".");
  const motion = useChartMotion(animate);
  const box = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  useTooltipDismiss(open, box, () => setOpen(false));
  const tipId = React.useId();
  const c = size / 2;
  const outerW = Math.max(4, size / 20);
  const innerW = Math.max(8, size / 10);
  const rOuter = c - outerW / 2;
  const rInner = rOuter - outerW / 2 - 4 - innerW / 2;
  const arc = (r, w, from, to, cls, anim) => /* @__PURE__ */ jsx("circle", { cx: c, cy: c, r, fill: "none", stroke: "currentColor", strokeWidth: w, pathLength: 100, strokeDasharray: `${Math.max(0, to - from)} ${100 - Math.max(0, to - from)}`, strokeDashoffset: -from, transform: `rotate(-90 ${c} ${c})`, className: cn(cls, anim?.className), style: anim?.style });
  const pctOf = (n) => format.percent(n / 100, { fractionDigits: 0 });
  const ctx = {
    point: { label, value: pct, formatted: pctText },
    index: 0,
    series: [
      { id: "usage", name: u.capacity, value: pct, formatted: pctText, tone: toneClass[tone] },
      { id: "warn", name: u.warning, value: warnAt, formatted: pctOf(warnAt), tone: "text-warn" },
      { id: "danger", name: u.danger, value: dangerAt, formatted: pctOf(dangerAt), tone: "text-danger" }
    ]
  };
  const tipOn = open && tooltip !== false;
  const items = [
    { id: "warn", name: u.warning, tone: "text-warn opacity-50", value: pctOf(warnAt) },
    { id: "danger", name: u.danger, tone: "text-danger opacity-50", value: pctOf(dangerAt) },
    { id: "usage", name: u.capacity, tone: toneClass[tone], value: pctText }
  ];
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-wrap items-center gap-4", className), children: [
    /* @__PURE__ */ jsxs("div", { ref: box, dir: "ltr", "data-animate": motion.enabled ? "on" : "off", className: "relative shrink-0", style: { width: size, height: size, ...motionVars(motion) }, children: [
      /* @__PURE__ */ jsxs(
        "svg",
        {
          width: size,
          height: size,
          role: "img",
          "aria-label": summary,
          "aria-describedby": tipOn ? tipId : void 0,
          tabIndex: tooltip === false ? void 0 : 0,
          className: "block outline-none focus-visible:outline-2 focus-visible:outline-primary",
          onPointerEnter: () => setOpen(true),
          onPointerDown: () => setOpen(true),
          onPointerLeave: (e) => e.pointerType !== "touch" && setOpen(false),
          onFocus: () => setOpen(true),
          onBlur: () => setOpen(false),
          children: [
            arc(rOuter, outerW, 0, 100, "text-line"),
            arc(rOuter, outerW, warnAt, dangerAt, "text-warn opacity-50", entryAnim(motion, "fade", 1)),
            arc(rOuter, outerW, dangerAt, 100, "text-danger opacity-50", entryAnim(motion, "fade", 2)),
            arc(rInner, innerW, 0, 100, "text-muted-bg"),
            arc(rInner, innerW, 0, pct, toneClass[tone], { ...entryAnim(motion, "sweep"), className: cn(tweenClass(motion), entryAnim(motion, "sweep").className) })
          ]
        }
      ),
      tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: c, y: 0, id: tipId, container: box }),
      /* @__PURE__ */ jsxs("div", { "aria-hidden": true, className: "absolute inset-0 grid place-content-center text-center", children: [
        /* @__PURE__ */ jsx("span", { className: "text-2xl leading-tight text-fg tabular-nums", children: centerText ?? pctText }),
        subtext && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted", children: subtext })
      ] })
    ] }),
    legend && /* @__PURE__ */ jsx(
      ChartLegend,
      {
        items: items.map((i) => ({ ...i, name: `${i.name}:`, value: i.value })),
        label: u.segments,
        className: "flex-col items-start"
      }
    )
  ] });
}
export {
  ThresholdDonut,
  thresholdTone
};
//# sourceMappingURL=threshold-donut.js.map