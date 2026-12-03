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
var chart_tooltip_exports = {};
__export(chart_tooltip_exports, {
  ChartTooltip: () => ChartTooltip,
  ChartTooltipFor: () => ChartTooltipFor,
  tooltipEnabled: () => tooltipEnabled,
  useTooltipDismiss: () => useTooltipDismiss
});
module.exports = __toCommonJS(chart_tooltip_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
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
  const portal = (0, import_i18n.usePortalContainer)();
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
  const body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      ref,
      id,
      role: "tooltip",
      dir: portalled && typeof document !== "undefined" ? document.documentElement.dir || void 0 : void 0,
      "data-chart-tooltip": "",
      className: (0, import_cn.cn)(
        "pointer-events-none z-50 min-w-28 max-w-[min(20rem,calc(100vw-1rem))] rounded-sm border border-line-strong bg-menu px-2 py-1.5 text-xs text-fg shadow-(--shadow-card)",
        portalled ? "fixed" : "absolute -translate-x-1/2",
        className
      ),
      style: portalled ? { left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" } : { insetInlineStart: x, top: y },
      children: children ?? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-1 font-medium", children: title }),
        rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1.5 text-muted", children: [
            r.tone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: (0, import_cn.cn)("size-2 rounded-xs bg-current", r.tone) }),
            r.name
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "font-mono", children: r.value })
        ] }, r.name))
      ] })
    }
  );
  return portalled && typeof document !== "undefined" ? (0, import_react_dom.createPortal)(body, portal ?? document.body) : body;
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
  if (typeof option === "function") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { ...common, children: option(ctx) });
  const o = typeof option === "object" ? option : {};
  const title = typeof o.header === "function" ? o.header(ctx) : o.header ?? ctx.point.label;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { ...common, title, rows: ctx.series.map((s) => ({ name: s.name, value: o.formatter ? o.formatter(s, ctx) : s.formatted, tone: s.tone })) });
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ChartTooltip,
  ChartTooltipFor,
  tooltipEnabled,
  useTooltipDismiss
});
//# sourceMappingURL=chart-tooltip.cjs.map