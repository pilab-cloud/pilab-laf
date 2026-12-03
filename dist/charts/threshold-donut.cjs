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
var threshold_donut_exports = {};
__export(threshold_donut_exports, {
  ThresholdDonut: () => ThresholdDonut,
  thresholdTone: () => thresholdTone
});
module.exports = __toCommonJS(threshold_donut_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_kit = require("./chart-kit.cjs");
function thresholdTone(pct, warnAt, dangerAt) {
  return pct >= dangerAt ? "danger" : pct >= warnAt ? "warn" : "ok";
}
const toneClasses = { primary: { ok: "text-primary", warn: "text-warn", danger: "text-danger" }, ok: { ok: "text-ok", warn: "text-warn", danger: "text-danger" } };
function ThresholdDonut({ value, max = 100, warnAt = 60, dangerAt = 90, subtext, label, size = 160, legend = true, centerText, okTone = "primary", animate, tooltip = true, className }) {
  const { t, format } = (0, import_chart_kit.useChartLaf)();
  const toneClass = toneClasses[okTone];
  const u = t.components.dashboard.utilization;
  const pct = max > 0 ? Math.min(100, Math.max(0, value / max * 100)) : 0;
  const tone = thresholdTone(pct, warnAt, dangerAt);
  const pctText = format.percent(pct / 100, { fractionDigits: 0 });
  const summary = `${u.donutSummary(label, pctText, typeof subtext === "string" ? subtext : "", format.percent(warnAt / 100, { fractionDigits: 0 }), format.percent(dangerAt / 100, { fractionDigits: 0 }))} ${u.status[tone]}.`.replace(/\s+\./g, ".");
  const motion = (0, import_chart_kit.useChartMotion)(animate);
  const box = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  (0, import_chart_kit.useTooltipDismiss)(open, box, () => setOpen(false));
  const tipId = React.useId();
  const c = size / 2;
  const outerW = Math.max(4, size / 20);
  const innerW = Math.max(8, size / 10);
  const rOuter = c - outerW / 2;
  const rInner = rOuter - outerW / 2 - 4 - innerW / 2;
  const arc = (r, w, from, to, cls, anim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: c, cy: c, r, fill: "none", stroke: "currentColor", strokeWidth: w, pathLength: 100, strokeDasharray: `${Math.max(0, to - from)} ${100 - Math.max(0, to - from)}`, strokeDashoffset: -from, transform: `rotate(-90 ${c} ${c})`, className: (0, import_cn.cn)(cls, anim?.className), style: anim?.style });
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex flex-wrap items-center gap-4", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: box, dir: "ltr", "data-animate": motion.enabled ? "on" : "off", className: "relative shrink-0", style: { width: size, height: size, ...(0, import_chart_kit.motionVars)(motion) }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
            arc(rOuter, outerW, warnAt, dangerAt, "text-warn opacity-50", (0, import_chart_kit.entryAnim)(motion, "fade", 1)),
            arc(rOuter, outerW, dangerAt, 100, "text-danger opacity-50", (0, import_chart_kit.entryAnim)(motion, "fade", 2)),
            arc(rInner, innerW, 0, 100, "text-muted-bg"),
            arc(rInner, innerW, 0, pct, toneClass[tone], { ...(0, import_chart_kit.entryAnim)(motion, "sweep"), className: (0, import_cn.cn)((0, import_chart_kit.tweenClass)(motion), (0, import_chart_kit.entryAnim)(motion, "sweep").className) })
          ]
        }
      ),
      tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: c, y: 0, id: tipId, container: box }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "aria-hidden": true, className: "absolute inset-0 grid place-content-center text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl leading-tight text-fg tabular-nums", children: centerText ?? pctText }),
        subtext && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: subtext })
      ] })
    ] }),
    legend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_chart_kit.ChartLegend,
      {
        items: items.map((i) => ({ ...i, name: `${i.name}:`, value: i.value })),
        label: u.segments,
        className: "flex-col items-start"
      }
    )
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ThresholdDonut,
  thresholdTone
});
//# sourceMappingURL=threshold-donut.cjs.map