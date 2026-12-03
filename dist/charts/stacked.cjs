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
var stacked_exports = {};
__export(stacked_exports, {
  Heatmap: () => Heatmap,
  StackedBarChart: () => StackedBarChart
});
module.exports = __toCommonJS(stacked_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_group = require("@visx/group");
var import_scale = require("@visx/scale");
var import_shape = require("@visx/shape");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_chart_kit = require("./chart-kit.cjs");
var import_time_series = require("./time-series.cjs");
const TONES = import_time_series.SERIES_TONES;
function StackedBarChart({
  data,
  series,
  label,
  formatValue = (v) => String(v),
  width = 480,
  barHeight = 14,
  animate,
  tooltip = true,
  className
}) {
  const { t } = (0, import_chart_kit.useChartLaf)();
  const c = t.components.dashboard.chart;
  const motion = (0, import_chart_kit.useChartMotion)(animate);
  const box = React.useRef(null);
  const hintId = React.useId();
  const tipId = React.useId();
  const cells = data.flatMap((d, ri) => d.values.map((v, si) => ({ ri, si, v })));
  const nav = (0, import_chart_kit.useActiveIndex)(cells.length, box);
  const nameW = 96;
  const gap = 8;
  const rowH = barHeight + gap;
  const totals = data.map((d) => d.values.reduce((a, b) => a + b, 0));
  const max = Math.max(...totals, 1);
  const x = (0, import_scale.scaleLinear)({ domain: [0, max], range: [0, Math.max(width - nameW - 56, 10)], nice: true });
  const cur = nav.active === null ? null : cells[nav.active];
  let tipX = 0;
  if (cur) {
    let acc = 0;
    for (let k = 0; k < cur.si; k++) acc += data[cur.ri].values[k];
    tipX = (nameW + (x(acc) + x(acc + cur.v)) / 2) * ((box.current?.clientWidth || width) / width);
  }
  const segName = cur ? `${data[cur.ri].name} \xB7 ${series[cur.si]}` : "";
  const ctx = cur ? { point: { label: segName, x: data[cur.ri].name, value: cur.v, formatted: formatValue(cur.v) }, index: nav.active, series: [{ id: String(cur.si), name: String(series[cur.si]), value: cur.v, formatted: formatValue(cur.v), tone: TONES[cur.si % TONES.length] }] } : null;
  const tipOn = !!ctx && tooltip !== false;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { "aria-label": label, "data-animate": motion.enabled ? "on" : "off", className: (0, import_cn.cn)("m-0 grid gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: box, className: "relative", style: (0, import_chart_kit.motionVars)(motion), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "svg",
        {
          role: "img",
          "aria-label": label,
          "aria-describedby": tipOn ? `${hintId} ${tipId}` : hintId,
          tabIndex: 0,
          width: "100%",
          viewBox: `0 0 ${width} ${Math.max(data.length * rowH, 1)}`,
          className: "block text-muted outline-none focus-visible:outline-2 focus-visible:outline-primary",
          onKeyDown: nav.onKeyDown,
          onBlur: nav.onBlur,
          onPointerLeave: (e) => e.pointerType !== "touch" && !nav.keyboard && nav.setActive(null),
          children: data.map((d, ri) => {
            let acc = 0;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_group.Group, { top: ri * rowH, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: nameW - 8, y: barHeight / 2, dy: "0.33em", textAnchor: "end", fontSize: 11, fill: "currentColor", children: d.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: nameW, y: 0, width: x.range()[1], height: barHeight, rx: 2, className: "text-muted-bg", fill: "currentColor" }),
              d.values.map((v, i) => {
                const x0 = x(acc);
                acc += v;
                const flat = cells.findIndex((cc) => cc.ri === ri && cc.si === i);
                const enter = (0, import_chart_kit.entryAnim)(motion, "grow-x", ri);
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_shape.Bar,
                  {
                    x: nameW + x0,
                    y: 0,
                    width: Math.max(x(acc) - x0, 0),
                    height: barHeight,
                    fill: "currentColor",
                    className: (0, import_cn.cn)(TONES[i % TONES.length], (0, import_chart_kit.tweenClass)(motion), enter.className, nav.active !== null && nav.active !== flat && "opacity-40"),
                    style: enter.style,
                    onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(flat)),
                    onPointerDown: () => (nav.setKeyboard(false), nav.setActive(flat)),
                    children: tooltip === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: `${d.name} \xB7 ${series[i]}: ${formatValue(v)}` })
                  },
                  i
                );
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: nameW + x(totals[ri]) + 6, y: barHeight / 2, dy: "0.33em", fontSize: 11, fill: "currentColor", className: "font-mono", children: formatValue(totals[ri]) })
            ] }, d.name);
          })
        }
      ),
      tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: tipX, y: (cur.ri + 0.5) * rowH, id: tipId, container: box }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sr-only", role: "status", "aria-live": "polite", children: nav.keyboard && cur ? `${segName}: ${formatValue(cur.v)}` : "" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "flex flex-wrap gap-3 text-xs text-muted", children: series.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("size-2 rounded-sm bg-current", TONES[i % TONES.length]), "aria-hidden": true }),
      " ",
      s
    ] }, s)) })
  ] });
}
function Heatmap({
  rows,
  columns,
  values,
  label,
  max,
  formatValue = (v) => String(v),
  cell = 28,
  animate,
  tooltip = true,
  className
}) {
  const motion = (0, import_chart_kit.useChartMotion)(animate);
  const box = React.useRef(null);
  const tipId = React.useId();
  const [tip, setTip] = React.useState(null);
  (0, import_chart_kit.useTooltipDismiss)(tip !== null, box, () => setTip(null));
  const top = max ?? Math.max(...values.flat(), 1);
  const headW = 96;
  const headH = 20;
  const [active, setActive] = React.useState([0, 0]);
  const refs = React.useRef(/* @__PURE__ */ new Map());
  const move = (r, c) => {
    const nr = Math.min(rows.length - 1, Math.max(0, r));
    const nc = Math.min(columns.length - 1, Math.max(0, c));
    setActive([nr, nc]);
    refs.current.get(`${nr}:${nc}`)?.focus();
  };
  const onKey = (e, r, c) => {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const step = d[e.key];
    if (e.key === "Escape") setTip(null);
    else if (step) {
      e.preventDefault();
      move(r + step[0], c + step[1]);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(r, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      move(r, columns.length - 1);
    }
  };
  const tipValue = tip ? values[tip[0]]?.[tip[1]] ?? 0 : 0;
  const ctx = tip ? { point: { label: `${rows[tip[0]]} \xB7 ${columns[tip[1]]}`, x: columns[tip[1]], value: tipValue, formatted: formatValue(tipValue) }, index: tip[0] * columns.length + tip[1], series: [{ id: `${tip[0]}:${tip[1]}`, name: String(rows[tip[0]]), value: tipValue, formatted: formatValue(tipValue), tone: "text-primary" }] } : null;
  const tipOn = !!ctx && tooltip !== false;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: box, className: "relative inline-block max-w-full align-top", style: (0, import_chart_kit.motionVars)(motion), "data-animate": motion.enabled ? "on" : "off", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "svg",
      {
        role: "grid",
        "aria-label": label,
        "aria-rowcount": rows.length + 1,
        "aria-colcount": columns.length,
        width: headW + columns.length * cell,
        height: headH + rows.length * cell,
        className: (0, import_cn.cn)("block text-muted", className),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { role: "row", "aria-rowindex": 1, children: columns.map((c, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { role: "columnheader", x: headW + ci * cell + cell / 2, y: headH - 6, textAnchor: "middle", fontSize: 10, fill: "currentColor", children: c }, c)) }),
          rows.map((r, ri) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { role: "row", "aria-rowindex": ri + 2, transform: `translate(0 ${headH + ri * cell})`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { role: "rowheader", x: headW - 8, y: cell / 2, dy: "0.33em", textAnchor: "end", fontSize: 11, fill: "currentColor", children: r }),
            columns.map((c, ci) => {
              const v = values[ri]?.[ci] ?? 0;
              const text = `${r} ${c}: ${formatValue(v)}`;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "g",
                {
                  ref: (el) => {
                    if (el) refs.current.set(`${ri}:${ci}`, el);
                    else refs.current.delete(`${ri}:${ci}`);
                  },
                  role: "gridcell",
                  "aria-label": text,
                  "aria-describedby": tipOn && tip[0] === ri && tip[1] === ci ? tipId : void 0,
                  tabIndex: active[0] === ri && active[1] === ci ? 0 : -1,
                  onKeyDown: (e) => onKey(e, ri, ci),
                  onFocus: () => (setActive([ri, ci]), setTip([ri, ci])),
                  onBlur: () => setTip(null),
                  onPointerEnter: () => setTip([ri, ci]),
                  onPointerDown: () => setTip([ri, ci]),
                  onPointerLeave: (e) => e.pointerType !== "touch" && setTip(null),
                  className: "text-primary outline-none [&:focus-visible>rect]:stroke-[var(--primary)] [&:focus-visible>rect]:stroke-2",
                  children: [
                    tooltip === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: text }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "rect",
                      {
                        x: headW + ci * cell + 1,
                        y: 1,
                        width: cell - 2,
                        height: cell - 2,
                        rx: 2,
                        fill: "currentColor",
                        fillOpacity: 0.1 + 0.9 * Math.min(v / top, 1),
                        className: (0, import_cn.cn)((0, import_chart_kit.tweenClass)(motion), (0, import_chart_kit.entryAnim)(motion, "fade", ri + ci).className, tip && !(tip[0] === ri && tip[1] === ci) && "opacity-60"),
                        style: (0, import_chart_kit.entryAnim)(motion, "fade", ri + ci).style
                      }
                    )
                  ]
                },
                c
              );
            })
          ] }, r))
        ]
      }
    ),
    tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_kit.ChartTooltipFor, { option: tooltip, ctx, x: headW + tip[1] * cell + cell / 2, y: headH + tip[0] * cell, id: tipId, container: box })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Heatmap,
  StackedBarChart
});
//# sourceMappingURL=stacked.cjs.map