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
var calendar_exports = {};
__export(calendar_exports, {
  DatePicker: () => DatePicker,
  Heatmap: () => Heatmap,
  StackedBarChart: () => StackedBarChart
});
module.exports = __toCommonJS(calendar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_button = require("./button.cjs");
var import_overlay = require("./overlay.cjs");
var import_i18n = require("../i18n.cjs");
const pad = (n) => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
function DatePicker(props) {
  const { label: labelProp, placeholder: placeholderProp, min, max, disabledDates, showTimeZone } = props;
  const mode = props.mode ?? "date";
  const { t: laf, timeZone } = (0, import_i18n.useLaf)();
  const label = labelProp ?? laf.chooseDate;
  const placeholder = placeholderProp ?? laf.datePlaceholder;
  const [open, setOpen] = React.useState(false);
  const range = mode === "range" ? props.value ?? {} : {};
  const single = mode === "range" ? void 0 : props.value;
  const day = mode === "range" ? range.from : single?.slice(0, 10);
  const time = mode === "datetime" ? single?.slice(11, 16) || "00:00" : "00:00";
  const base = day ? /* @__PURE__ */ new Date(`${day}T00:00:00`) : /* @__PURE__ */ new Date();
  const [view, setView] = React.useState({ y: base.getFullYear(), m: base.getMonth() });
  const [typed, setTyped] = React.useState(null);
  const first = new Date(view.y, view.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) => i - offset + 1);
  const shift = (delta) => {
    const d = new Date(view.y, view.m + delta, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };
  const title = first.toLocaleDateString(void 0, { month: "long", year: "numeric" });
  const isDisabled = (v) => min !== void 0 && v < min || max !== void 0 && v > max || !!disabledDates?.(v);
  const commitDay = (v) => {
    if (props.mode === "range") {
      if (!range.from || range.to) {
        props.onChange({ from: v });
      } else {
        props.onChange(v < range.from ? { from: v, to: range.from } : { from: range.from, to: v });
        setOpen(false);
      }
    } else if (props.mode === "datetime") {
      props.onChange(`${v}T${time}`);
    } else {
      props.onChange(v);
      setOpen(false);
    }
  };
  const commitTyped = () => {
    if (typed !== null && ISO_DATE.test(typed) && !isDisabled(typed) && !Number.isNaN((/* @__PURE__ */ new Date(`${typed}T00:00:00`)).getTime())) {
      commitDay(typed);
      const d = /* @__PURE__ */ new Date(`${typed}T00:00:00`);
      setView({ y: d.getFullYear(), m: d.getMonth() });
    }
    setTyped(null);
  };
  const text = mode === "range" ? range.from && `${range.from} \u2013 ${range.to ?? "\u2026"}` : mode === "datetime" ? single && single.replace("T", " ") : single;
  const inRange = (v) => mode === "range" && !!range.from && !!range.to && v >= range.from && v <= range.to;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": `${label}: ${text || placeholder}`, className: (0, import_cn.cn)("input inline-flex items-center text-start font-mono", mode === "date" ? "w-44" : "w-56"), children: text || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-muted", children: placeholder }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.PopoverContent, { className: "w-64", children: [
      mode !== "range" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": label,
          placeholder: laf.datePlaceholder,
          className: "form-input mb-2 h-8 font-mono",
          value: typed ?? day ?? "",
          onChange: (e) => setTyped(e.target.value),
          onBlur: commitTyped,
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitTyped();
            }
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-2 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", "aria-label": laf.previousMonth, onClick: () => shift(-1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronLeft, { size: 14 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", "aria-live": "polite", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", "aria-label": laf.nextMonth, onClick: () => shift(1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { size: 14 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "grid", "aria-label": title, className: "grid grid-cols-7 gap-0.5 text-center text-xs", children: [
        laf.weekdaysShort.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "columnheader", className: "py-1 text-muted", children: d }, d)),
        cells.map((d, i) => {
          if (d < 1 || d > days) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "gridcell" }, i);
          const v = iso(view.y, view.m, d);
          const selected = v === day || mode === "range" && v === range.to;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              role: "gridcell",
              disabled: isDisabled(v),
              "aria-selected": selected || inRange(v),
              "aria-label": v,
              onClick: () => commitDay(v),
              className: (0, import_cn.cn)(
                "h-8 rounded-sm border-0 bg-transparent font-mono text-fg hover:bg-muted-bg disabled:opacity-40",
                inRange(v) && "bg-primary-light",
                selected && "bg-primary text-primary-fg hover:bg-primary"
              ),
              children: d
            },
            i
          );
        })
      ] }),
      mode === "datetime" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "time",
          "aria-label": laf.timeOfDay,
          className: "form-input mt-2 h-8 font-mono",
          value: time,
          onChange: (e) => props.onChange(`${day ?? iso(base.getFullYear(), base.getMonth(), base.getDate())}T${e.target.value || "00:00"}`)
        }
      ),
      (showTimeZone ?? mode !== "date") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-xs text-muted", children: timeZone })
    ] })
  ] });
}
function StackedBarChart({
  data,
  series,
  label
}) {
  const max = Math.max(...data.map((d) => d.values.reduce((a, b) => a + b, 0)), 1);
  const tones = ["bg-primary", "bg-ok", "bg-warn", "bg-danger"];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { "aria-label": label, className: "m-0 grid gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none gap-2 p-0", children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "grid grid-cols-[6rem_1fr] items-center gap-2 text-xs text-muted", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: d.name }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex h-3 overflow-hidden rounded-sm bg-muted-bg", children: d.values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "span",
        {
          title: `${series[i]}: ${v}`,
          className: (0, import_cn.cn)("block h-full", tones[i % tones.length]),
          style: { width: `${v / max * 100}%` }
        },
        i
      )) })
    ] }, d.name)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "flex gap-3 text-xs text-muted", children: series.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("size-2 rounded-sm", tones[i % tones.length]), "aria-hidden": true }),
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
  max
}) {
  const top = max ?? Math.max(...values.flat(), 1);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "table", "aria-label": label, className: "inline-grid gap-0.5 text-xs text-muted", style: { gridTemplateColumns: `6rem repeat(${columns.length}, 2rem)` }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "row", className: "contents", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true }),
      columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "columnheader", className: "text-center", children: c }, c))
    ] }),
    rows.map((r, ri) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "row", className: "contents", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "rowheader", className: "truncate", children: r }),
      columns.map((c, ci) => {
        const v = values[ri]?.[ci] ?? 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            role: "cell",
            title: `${r} ${c}: ${v}`,
            "aria-label": `${r} ${c}: ${v}`,
            className: "h-6 rounded-sm bg-primary",
            style: { opacity: 0.1 + 0.9 * (v / top) }
          },
          c
        );
      })
    ] }, r))
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DatePicker,
  Heatmap,
  StackedBarChart
});
//# sourceMappingURL=calendar.cjs.map