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
var more_exports = {};
__export(more_exports, {
  AlarmList: () => AlarmList,
  BarChart: () => BarChart,
  DateTimeInput: () => DateTimeInput,
  Donut: () => Donut,
  ErrorSummary: () => ErrorSummary,
  FileDropzone: () => FileDropzone,
  FormField: () => FormField,
  Gauge: () => Gauge,
  InlineEdit: () => InlineEdit,
  Kbd: () => Kbd
});
module.exports = __toCommonJS(more_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_display = require("./display.cjs");
var import_form = require("./form.cjs");
var import_primitives = require("./primitives.cjs");
var import_chart_motion = require("../charts/chart-motion.cjs");
var import_i18n = require("../i18n.cjs");
function Kbd({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "kbd",
    {
      className: (0, import_cn.cn)("inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-line bg-muted-bg px-1 font-mono text-[0.6875rem] text-muted", className),
      ...props
    }
  );
}
function InlineEdit({
  value,
  onSave,
  label,
  validate,
  as = "text",
  options,
  min,
  max
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const [editing, setEditing] = React.useState(false);
  const [text, setText] = React.useState(value);
  const [error, setError] = React.useState();
  const [pending, setPending] = React.useState(false);
  const cancelled = React.useRef(false);
  const saving = React.useRef(false);
  const shown = as === "select" ? options?.find((o) => o.value === value)?.label ?? value : value;
  const save = async (next = text) => {
    if (cancelled.current || saving.current) return;
    if (next === value) return setEditing(false);
    const err = validate?.(next);
    if (err) return setError(err);
    setPending(true);
    saving.current = true;
    try {
      await onSave(next);
      setEditing(false);
    } finally {
      saving.current = false;
      setPending(false);
    }
  };
  if (!editing) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        "aria-label": `${label}: ${shown}. ${laf.edit}`,
        className: "group inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-fg",
        onClick: () => {
          cancelled.current = false;
          setText(value);
          setError(void 0);
          setEditing(true);
        },
        children: [
          shown,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Pencil, { className: "size-3.5 text-subtle opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100", "aria-hidden": true })
        ]
      }
    );
  }
  const onKeyDown = (e) => {
    if (e.key === "Enter") save();
    else if (e.key === "Escape") {
      cancelled.current = true;
      setEditing(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-grid gap-1", children: [
    as === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "select",
      {
        autoFocus: true,
        "aria-label": label,
        className: "form-select",
        value: text,
        disabled: pending,
        "aria-busy": pending || void 0,
        "aria-invalid": !!error || void 0,
        onChange: (e) => {
          setText(e.target.value);
          void save(e.target.value);
        },
        onBlur: () => void save(),
        onKeyDown: (e) => e.key === "Escape" && onKeyDown(e),
        children: options?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: o.value, children: o.label }, o.value))
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_form.Input,
      {
        autoFocus: true,
        "aria-label": label,
        type: as === "number" ? "number" : void 0,
        min: as === "number" ? min : void 0,
        max: as === "number" ? max : void 0,
        value: text,
        invalid: !!error,
        disabled: pending,
        "aria-busy": pending || void 0,
        onChange: (e) => setText(e.target.value),
        onBlur: () => void save(),
        onKeyDown
      }
    ),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "field-error", role: "alert", children: error })
  ] });
}
function FileDropzone({
  files,
  onFiles,
  onRemove,
  accept,
  maxSize,
  multiple = true,
  label: labelProp
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const label = labelProp ?? laf.dropFiles;
  const input = React.useRef(null);
  const [over, setOver] = React.useState(false);
  const [rejected, setRejected] = React.useState();
  const take = (list) => {
    if (!list) return;
    const all = [...list];
    const typed = all.filter((f) => (0, import_utils.matchesAccept)(f, accept));
    const ok = maxSize ? typed.filter((f) => f.size <= maxSize) : typed;
    const badType = all.length - typed.length;
    const tooBig = typed.length - ok.length;
    setRejected(
      [badType && laf.unsupportedType(badType), tooBig && laf.exceedsSize(tooBig)].filter(Boolean).join("; ") || void 0
    );
    if (ok.length) onFiles(ok);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        onClick: () => input.current?.click(),
        onDragOver: (e) => {
          e.preventDefault();
          setOver(true);
        },
        onDragLeave: () => setOver(false),
        onDrop: (e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files);
        },
        className: (0, import_cn.cn)(
          "flex flex-col items-center gap-2 rounded-md border border-dashed border-line-strong bg-muted-bg px-6 py-8 text-sm text-muted hover:text-fg",
          over && "border-primary bg-primary-light text-fg"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.UploadCloud, { className: "size-6", "aria-hidden": true }),
          label
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref: input, type: "file", hidden: true, accept, multiple, onChange: (e) => take(e.target.files) }),
    rejected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error", role: "alert", children: rejected }),
    files.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "divide-y divide-line rounded-md border border-line text-sm", children: files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-3 px-3 py-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate text-fg", children: f.name }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs text-subtle", children: import_utils.format.bytes(f.size) }),
      f.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-danger", children: f.error }) : f.progress !== void 0 && f.progress < 100 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-mono text-xs text-muted", children: [
        f.progress,
        "%"
      ] }) : null,
      onRemove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": laf.removeItem(f.name), onClick: () => onRemove(f.id), className: "text-muted hover:text-fg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
    ] }, f.id)) })
  ] });
}
const alarmTone = { critical: "danger", warning: "warn", info: "neutral" };
function AlarmList({
  alarms,
  onAcknowledge,
  onReset,
  onOpenEntity,
  selectable,
  empty: emptyProp
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const empty = emptyProp ?? laf.noActiveAlarms;
  const [selected, setSelected] = React.useState(() => /* @__PURE__ */ new Set());
  const chosen = alarms.filter((a) => selected.has(a.id));
  const toggle = (id) => setSelected((s) => {
    const n = new Set(s);
    if (!n.delete(id)) n.add(id);
    return n;
  });
  const allOn = alarms.length > 0 && chosen.length === alarms.length;
  if (alarms.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "px-4 py-6 text-center text-sm text-muted", children: empty });
  const linkBtn = "border-0 bg-transparent p-0 text-primary hover:underline";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 px-1 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "checkbox",
          "aria-label": laf.vsSelectAllAlarms,
          checked: allOn,
          onChange: () => setSelected(allOn ? /* @__PURE__ */ new Set() : new Set(alarms.map((a) => a.id)))
        }
      ),
      onAcknowledge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: "btn btn-ghost btn-sm",
          disabled: chosen.length === 0,
          onClick: () => chosen.filter((a) => !a.acknowledged).forEach((a) => onAcknowledge(a.id)),
          children: laf.vsAcknowledgeSelected
        }
      ),
      onReset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: "btn btn-ghost btn-sm",
          disabled: chosen.length === 0,
          onClick: () => chosen.forEach((a) => onReset(a.id)),
          children: laf.vsResetAlarm
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface", children: alarms.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-3 px-4 py-3 text-sm", children: [
      selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", "aria-label": `${laf.vsSelectAlarm}: ${a.name}`, checked: selected.has(a.id), onChange: () => toggle(a.id) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: alarmTone[a.severity], children: a.severity }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "font-semibold text-fg", children: a.name }),
        onOpenEntity ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: (0, import_cn.cn)(linkBtn, "ms-2"), onClick: () => onOpenEntity(a), children: a.entity }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-2 text-muted", children: a.entity })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs text-subtle", children: a.triggeredAt !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: a.triggeredAt }) : a.triggered }),
      onAcknowledge && !a.acknowledged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: linkBtn, onClick: () => onAcknowledge(a.id), children: laf.acknowledge }),
      onReset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: linkBtn, onClick: () => onReset(a.id), children: laf.vsResetAlarm })
    ] }, a.id)) })
  ] });
}
function Gauge({ value, max = 100, label, warnAt = 70, dangerAt = 90, animate }) {
  const motion = (0, import_chart_motion.useChartMotion)(animate);
  const sweep = (0, import_chart_motion.entryAnim)(motion, "sweep");
  const pct = Math.min(100, Math.max(0, value / max * 100));
  const tone = pct >= dangerAt ? "text-danger" : pct >= warnAt ? "text-warn" : "text-ok";
  const r = 40;
  const c = Math.PI * r;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { className: "m-0 inline-block text-center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 100 56", style: (0, import_chart_motion.motionVars)(motion), "data-animate": motion.enabled ? "on" : "off", role: "meter", "aria-label": label, "aria-valuenow": value, "aria-valuemin": 0, "aria-valuemax": max, className: "w-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 50 A40 40 0 0 1 90 50", fill: "none", stroke: "var(--bg-muted)", strokeWidth: "8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 50 A40 40 0 0 1 90 50", fill: "none", stroke: "currentColor", strokeWidth: "8", strokeDasharray: `${pct / 100 * c} ${c}`, className: (0, import_cn.cn)(tone, (0, import_chart_motion.tweenClass)(motion), sweep.className), style: sweep.style })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { className: "-mt-3 font-mono text-lg text-fg", children: [
      Math.round(pct),
      "%"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted", children: label })
  ] });
}
const SLICE = ["text-primary", "text-ok", "text-warn", "text-danger", "text-muted"];
function Donut({ slices, label }) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const r = 15.9155;
  let offset = 25;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { className: "m-0 flex items-center gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 42 42", role: "img", "aria-label": `${label}: ${slices.map((s) => `${s.name} ${s.value}`).join(", ")}`, className: "size-28", children: slices.map((s, i) => {
      const len = s.value / total * 100;
      const el = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "21", cy: "21", r, fill: "none", stroke: "currentColor", strokeWidth: "5", strokeDasharray: `${len} ${100 - len}`, strokeDashoffset: offset, className: SLICE[i % 5] }, s.name);
      offset -= len;
      return el;
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "grid gap-1 text-xs text-muted", children: slices.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("size-2.5 rounded-sm bg-current", SLICE[i % 5]), "aria-hidden": true }),
      s.name,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "font-mono text-fg", children: s.value })
    ] }, s.name)) })
  ] });
}
function BarChart({ data, label }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-label": label, className: "m-0 grid list-none gap-2 p-0", children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "grid grid-cols-[6rem_1fr_3rem] items-center gap-2 text-xs text-muted", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: d.name }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 overflow-hidden rounded-sm bg-muted-bg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-full rounded-sm bg-primary", style: { width: `${d.value / max * 100}%` } }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-end font-mono text-fg", children: d.value })
  ] }, d.name)) });
}
function DateTimeInput({ mode = "date", className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { type: mode, className: (0, import_cn.cn)("font-mono [color-scheme:dark]", className), ...props });
}
function FormField({
  id: idProp,
  label,
  description,
  error,
  children
}) {
  const generated = React.useId();
  const id = idProp ?? generated;
  const descId = `${id}-d`;
  const errId = `${id}-e`;
  const describedBy = [error && errId, description && descId].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "form-group", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "form-label", htmlFor: id, children: label }),
    children({ id, "aria-invalid": error ? true : void 0, "aria-describedby": describedBy }),
    description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: descId, className: "field-hint", children: description }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: errId, className: "field-error", role: "alert", children: error })
  ] });
}
function ErrorSummary({ errors, title: titleProp }) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const title = titleProp ?? laf.fixFollowing;
  if (errors.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "alert", className: "alert alert-error", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 ps-5", children: errors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: `#${e.id}`, children: e.message }) }, e.id)) })
  ] }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AlarmList,
  BarChart,
  DateTimeInput,
  Donut,
  ErrorSummary,
  FileDropzone,
  FormField,
  Gauge,
  InlineEdit,
  Kbd
});
//# sourceMappingURL=more.cjs.map