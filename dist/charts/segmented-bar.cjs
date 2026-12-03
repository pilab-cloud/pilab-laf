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
var segmented_bar_exports = {};
__export(segmented_bar_exports, {
  SegmentedBar: () => SegmentedBar
});
module.exports = __toCommonJS(segmented_bar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_kit = require("./chart-kit.cjs");
function SegmentedBar({ segments, label, formatValue = (v) => String(v), legend = true, height = 16, animate, tooltip = true, className }) {
  const { t, format } = (0, import_chart_kit.useChartLaf)();
  const u = t.components.dashboard.utilization;
  const c = t.components.dashboard.chart;
  const motion = (0, import_chart_kit.useChartMotion)(animate);
  const box = React.useRef(null);
  const hintId = React.useId();
  const tipId = React.useId();
  const total = segments.reduce((a, s) => a + Math.max(0, s.value), 0);
  const toneOf = (s, i) => s.tone ?? (0, import_chart_kit.chartTone)(i);
  const visible = segments.map((s, i) => ({ s, i })).filter(({ s }) => s.value > 0);
  const nav = (0, import_chart_kit.useActiveIndex)(visible.length, box);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid min-w-0 gap-2", className), "data-animate": motion.enabled ? "on" : "off", style: (0, import_chart_kit.motionVars)(motion), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: box, className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
            const enter = (0, import_chart_kit.entryAnim)(motion, "grow-x", k);
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                "aria-hidden": true,
                "data-segment": s.id,
                className: (0, import_cn.cn)("h-full bg-current", toneOf(s, i), (0, import_chart_kit.tweenClass)(motion), enter.className, nav.active !== null && nav.active !== k && "opacity-40"),
                style: { flexGrow: s.value, flexBasis: 0, ...enter.style },
                onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(k)),
                onPointerDown: () => (nav.setKeyboard(false), nav.setActive(k))
              },
              s.id
            );
          })
        }
      ),
      tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: anchorX, y: 0, id: tipId, container: box }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: hintId, className: "sr-only", children: c.keyboardHint }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", role: "status", "aria-live": "polite", children: nav.keyboard && cur ? `${cur.s.name}: ${formatValue(cur.s.value)} (${share(cur.s.value)})` : "" })
    ] }),
    legend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartLegend, { items, label: u.segments })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SegmentedBar
});
//# sourceMappingURL=segmented-bar.cjs.map