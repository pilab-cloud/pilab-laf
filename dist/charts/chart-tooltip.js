"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../cn.js";
import { usePortalContainer } from "../i18n.js";
const tooltipEnabled = (o) => o !== false;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, Math.max(lo, hi)));
function ChartTooltip({
  x,
  y,
  title,
  rows = [],
  children,
  id,
  container,
  placement = "top",
  className
}) {
  const ref = React.useRef(null);
  const portal = usePortalContainer();
  const [pos, setPos] = React.useState(null);
  const [, setTick] = React.useState(0);
  const portalled = !!container;
  React.useEffect(() => {
    if (!portalled) return;
    const bump = () => setTick((t) => t + 1);
    window.addEventListener("scroll", bump, true);
    window.addEventListener("resize", bump);
    return () => {
      window.removeEventListener("scroll", bump, true);
      window.removeEventListener("resize", bump);
    };
  }, [portalled]);
  React.useLayoutEffect(() => {
    const el = ref.current;
    const box = container?.current;
    if (!el || !box) return;
    const r = box.getBoundingClientRect();
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const gap = 10;
    const ax = r.left + x;
    const ay = r.top + y;
    let left;
    let top;
    if (placement === "side") {
      left = ax + gap + w + 4 > vw ? ax - gap - w : ax + gap;
      top = ay;
    } else {
      left = ax - w / 2;
      top = ay - h - gap;
      if (top < 4) top = ay + gap;
    }
    const next = { left: clamp(left, 4, vw - w - 4), top: clamp(top, 4, vh - h - 4) };
    setPos((p) => p && p.left === next.left && p.top === next.top ? p : next);
  });
  const body = /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      id,
      role: "tooltip",
      dir: portalled && typeof document !== "undefined" ? document.documentElement.dir || void 0 : void 0,
      "data-chart-tooltip": "",
      className: cn(
        "pointer-events-none z-50 min-w-28 max-w-[min(20rem,calc(100vw-1rem))] rounded-sm border border-line-strong bg-menu px-2 py-1.5 text-xs text-fg shadow-(--shadow-card)",
        portalled ? "fixed" : "absolute -translate-x-1/2",
        className
      ),
      style: portalled ? { left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" } : { insetInlineStart: x, top: y },
      children: children ?? /* @__PURE__ */ jsxs(Fragment, { children: [
        title && /* @__PURE__ */ jsx("div", { className: "mb-1 font-medium", children: title }),
        rows.map((r) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 text-muted", children: [
            r.tone && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: cn("size-2 rounded-xs bg-current", r.tone) }),
            r.name
          ] }),
          /* @__PURE__ */ jsx("b", { className: "font-mono", children: r.value })
        ] }, r.name))
      ] })
    }
  );
  return portalled && typeof document !== "undefined" ? createPortal(body, portal ?? document.body) : body;
}
function ChartTooltipFor({
  option,
  ctx,
  x,
  y,
  id,
  container,
  placement
}) {
  if (!ctx || !tooltipEnabled(option)) return null;
  const common = { x, y, id, container, placement };
  if (typeof option === "function") return /* @__PURE__ */ jsx(ChartTooltip, { ...common, children: option(ctx) });
  const o = typeof option === "object" ? option : {};
  const title = typeof o.header === "function" ? o.header(ctx) : o.header ?? ctx.point.label;
  return /* @__PURE__ */ jsx(ChartTooltip, { ...common, title, rows: ctx.series.map((s) => ({ name: s.name, value: o.formatter ? o.formatter(s, ctx) : s.formatted, tone: s.tone })) });
}
function useTooltipDismiss(open, ref, dismiss) {
  const fn = React.useRef(dismiss);
  fn.current = dismiss;
  React.useEffect(() => {
    if (!open) return;
    const down = (e) => {
      if (ref.current && !ref.current.contains(e.target)) fn.current();
    };
    const key = (e) => e.key === "Escape" && fn.current();
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, ref]);
}
export {
  ChartTooltip,
  ChartTooltipFor,
  tooltipEnabled,
  useTooltipDismiss
};
//# sourceMappingURL=chart-tooltip.js.map