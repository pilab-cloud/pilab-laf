"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
import { ChartLegend, ChartTooltipFor, chartTone, entryAnim, motionVars, tweenClass, useActiveIndex, useChartLaf, useChartMotion } from "./chart-kit.js";
function SegmentedBar({ segments, label, formatValue = (v) => String(v), legend = true, height = 16, animate, tooltip = true, className }) {
  const { t, format } = useChartLaf();
  const u = t.components.dashboard.utilization;
  const c = t.components.dashboard.chart;
  const motion = useChartMotion(animate);
  const box = React.useRef(null);
  const hintId = React.useId();
  const tipId = React.useId();
  const total = segments.reduce((a, s) => a + Math.max(0, s.value), 0);
  const toneOf = (s, i) => s.tone ?? chartTone(i);
  const visible = segments.map((s, i) => ({ s, i })).filter(({ s }) => s.value > 0);
  const nav = useActiveIndex(visible.length, box);
  const cur = nav.active === null ? null : visible[nav.active];
  const share = (v) => format.percent(total ? v / total : 0, { fractionDigits: 1 });
  const ctx = cur ? { point: { label: cur.s.name, x: cur.s.id, value: cur.s.value, formatted: formatValue(cur.s.value) }, index: nav.active, series: [{ id: cur.s.id, name: c.value, value: cur.s.value, formatted: `${formatValue(cur.s.value)} (${share(cur.s.value)})`, tone: toneOf(cur.s, cur.i) }] } : null;
  const tipOn = !!ctx && tooltip !== false;
  const [anchorX, setAnchorX] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = cur && Array.from(box.current?.querySelectorAll("[data-segment]") ?? []).find((e) => e.dataset.segment === cur.s.id);
    if (el) setAnchorX(el.offsetLeft + el.offsetWidth / 2);
  }, [cur]);
  const summary = u.barSummary(label, formatValue(total), segments.map((s) => u.percentLine(s.name, formatValue(s.value))).join(", "));
  const items = segments.map((s, i) => ({ id: s.id, name: s.name, tone: toneOf(s, i) }));
  return /* @__PURE__ */ jsxs("div", { className: cn("grid min-w-0 gap-2", className), "data-animate": motion.enabled ? "on" : "off", style: motionVars(motion), children: [
    /* @__PURE__ */ jsxs("div", { ref: box, className: "relative", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          role: "img",
          "aria-label": summary,
          "aria-describedby": tipOn ? `${hintId} ${tipId}` : hintId,
          tabIndex: 0,
          className: "flex w-full overflow-hidden rounded-sm bg-muted-bg outline-none focus-visible:outline-2 focus-visible:outline-primary",
          style: { height },
          onKeyDown: nav.onKeyDown,
          onBlur: nav.onBlur,
          onPointerLeave: (e) => e.pointerType !== "touch" && !nav.keyboard && nav.setActive(null),
          children: segments.map((s, i) => {
            if (s.value <= 0) return null;
            const k = visible.findIndex((v) => v.s === s);
            const enter = entryAnim(motion, "grow-x", k);
            return /* @__PURE__ */ jsx(
              "div",
              {
                "aria-hidden": true,
                "data-segment": s.id,
                className: cn("h-full bg-current", toneOf(s, i), tweenClass(motion), enter.className, nav.active !== null && nav.active !== k && "opacity-40"),
                style: { flexGrow: s.value, flexBasis: 0, ...enter.style },
                onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(k)),
                onPointerDown: () => (nav.setKeyboard(false), nav.setActive(k))
              },
              s.id
            );
          })
        }
      ),
      tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: anchorX, y: 0, id: tipId, container: box }),
      /* @__PURE__ */ jsx("span", { id: hintId, className: "sr-only", children: c.keyboardHint }),
      /* @__PURE__ */ jsx("span", { className: "sr-only", role: "status", "aria-live": "polite", children: nav.keyboard && cur ? `${cur.s.name}: ${formatValue(cur.s.value)} (${share(cur.s.value)})` : "" })
    ] }),
    legend && /* @__PURE__ */ jsx(ChartLegend, { items, label: u.segments })
  ] });
}
export {
  SegmentedBar
};
//# sourceMappingURL=segmented-bar.js.map