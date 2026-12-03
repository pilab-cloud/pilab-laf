"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { Group } from "@visx/group";
import { scaleLinear } from "@visx/scale";
import { Bar } from "@visx/shape";
import * as React from "react";
import { cn } from "../cn.js";
import { ChartTooltipFor, entryAnim, motionVars, tweenClass, useActiveIndex, useChartLaf, useChartMotion, useTooltipDismiss } from "./chart-kit.js";
import { SERIES_TONES } from "./time-series.js";
const TONES = SERIES_TONES;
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
  const { t } = useChartLaf();
  const c = t.components.dashboard.chart;
  const motion = useChartMotion(animate);
  const box = React.useRef(null);
  const hintId = React.useId();
  const tipId = React.useId();
  const cells = data.flatMap((d, ri) => d.values.map((v, si) => ({ ri, si, v })));
  const nav = useActiveIndex(cells.length, box);
  const nameW = 96;
  const gap = 8;
  const rowH = barHeight + gap;
  const totals = data.map((d) => d.values.reduce((a, b) => a + b, 0));
  const max = Math.max(...totals, 1);
  const x = scaleLinear({ domain: [0, max], range: [0, Math.max(width - nameW - 56, 10)], nice: true });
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
  return /* @__PURE__ */ jsxs("figure", { "aria-label": label, "data-animate": motion.enabled ? "on" : "off", className: cn("m-0 grid gap-2", className), children: [
    /* @__PURE__ */ jsxs("div", { ref: box, className: "relative", style: motionVars(motion), children: [
      /* @__PURE__ */ jsx(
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
            return /* @__PURE__ */ jsxs(Group, { top: ri * rowH, children: [
              /* @__PURE__ */ jsx("text", { x: nameW - 8, y: barHeight / 2, dy: "0.33em", textAnchor: "end", fontSize: 11, fill: "currentColor", children: d.name }),
              /* @__PURE__ */ jsx("rect", { x: nameW, y: 0, width: x.range()[1], height: barHeight, rx: 2, className: "text-muted-bg", fill: "currentColor" }),
              d.values.map((v, i) => {
                const x0 = x(acc);
                acc += v;
                const flat = cells.findIndex((cc) => cc.ri === ri && cc.si === i);
                const enter = entryAnim(motion, "grow-x", ri);
                return /* @__PURE__ */ jsx(
                  Bar,
                  {
                    x: nameW + x0,
                    y: 0,
                    width: Math.max(x(acc) - x0, 0),
                    height: barHeight,
                    fill: "currentColor",
                    className: cn(TONES[i % TONES.length], tweenClass(motion), enter.className, nav.active !== null && nav.active !== flat && "opacity-40"),
                    style: enter.style,
                    onPointerEnter: () => (nav.setKeyboard(false), nav.setActive(flat)),
                    onPointerDown: () => (nav.setKeyboard(false), nav.setActive(flat)),
                    children: tooltip === false && /* @__PURE__ */ jsx("title", { children: `${d.name} \xB7 ${series[i]}: ${formatValue(v)}` })
                  },
                  i
                );
              }),
              /* @__PURE__ */ jsx("text", { x: nameW + x(totals[ri]) + 6, y: barHeight / 2, dy: "0.33em", fontSize: 11, fill: "currentColor", className: "font-mono", children: formatValue(totals[ri]) })
            ] }, d.name);
          })
        }
      ),
      tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: tipX, y: (cur.ri + 0.5) * rowH, id: tipId, container: box }),
      /* @__PURE__ */ jsx("span", { id: hintId, className: "sr-only", children: c.keyboardHint })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: nav.keyboard && cur ? `${segName}: ${formatValue(cur.v)}` : "" }),
    /* @__PURE__ */ jsx("figcaption", { className: "flex flex-wrap gap-3 text-xs text-muted", children: series.map((s, i) => /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ jsx("span", { className: cn("size-2 rounded-sm bg-current", TONES[i % TONES.length]), "aria-hidden": true }),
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
  const motion = useChartMotion(animate);
  const box = React.useRef(null);
  const tipId = React.useId();
  const [tip, setTip] = React.useState(null);
  useTooltipDismiss(tip !== null, box, () => setTip(null));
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
  return /* @__PURE__ */ jsxs("div", { ref: box, className: "relative inline-block max-w-full align-top", style: motionVars(motion), "data-animate": motion.enabled ? "on" : "off", children: [
    /* @__PURE__ */ jsxs(
      "svg",
      {
        role: "grid",
        "aria-label": label,
        "aria-rowcount": rows.length + 1,
        "aria-colcount": columns.length,
        width: headW + columns.length * cell,
        height: headH + rows.length * cell,
        className: cn("block text-muted", className),
        children: [
          /* @__PURE__ */ jsx("g", { role: "row", "aria-rowindex": 1, children: columns.map((c, ci) => /* @__PURE__ */ jsx("text", { role: "columnheader", x: headW + ci * cell + cell / 2, y: headH - 6, textAnchor: "middle", fontSize: 10, fill: "currentColor", children: c }, c)) }),
          rows.map((r, ri) => /* @__PURE__ */ jsxs("g", { role: "row", "aria-rowindex": ri + 2, transform: `translate(0 ${headH + ri * cell})`, children: [
            /* @__PURE__ */ jsx("text", { role: "rowheader", x: headW - 8, y: cell / 2, dy: "0.33em", textAnchor: "end", fontSize: 11, fill: "currentColor", children: r }),
            columns.map((c, ci) => {
              const v = values[ri]?.[ci] ?? 0;
              const text = `${r} ${c}: ${formatValue(v)}`;
              return /* @__PURE__ */ jsxs(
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
                    tooltip === false && /* @__PURE__ */ jsx("title", { children: text }),
                    /* @__PURE__ */ jsx(
                      "rect",
                      {
                        x: headW + ci * cell + 1,
                        y: 1,
                        width: cell - 2,
                        height: cell - 2,
                        rx: 2,
                        fill: "currentColor",
                        fillOpacity: 0.1 + 0.9 * Math.min(v / top, 1),
                        className: cn(tweenClass(motion), entryAnim(motion, "fade", ri + ci).className, tip && !(tip[0] === ri && tip[1] === ci) && "opacity-60"),
                        style: entryAnim(motion, "fade", ri + ci).style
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
    tipOn && /* @__PURE__ */ jsx(ChartTooltipFor, { option: tooltip, ctx, x: headW + tip[1] * cell + cell / 2, y: headH + tip[0] * cell, id: tipId, container: box })
  ] });
}
export {
  Heatmap,
  StackedBarChart
};
//# sourceMappingURL=stacked.js.map