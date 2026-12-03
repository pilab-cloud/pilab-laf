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
var extras_exports = {};
__export(extras_exports, {
  Accordion: () => Accordion,
  Banner: () => import_alerts.Banner,
  Chip: () => Chip,
  Drawer: () => Drawer,
  DrawerClose: () => DrawerClose,
  DrawerContent: () => DrawerContent,
  DrawerTrigger: () => DrawerTrigger,
  KeyValueEditor: () => KeyValueEditor,
  LineChart: () => LineChart,
  LogViewer: () => LogViewer,
  NumberInput: () => NumberInput,
  PermissionMatrix: () => PermissionMatrix,
  Slider: () => Slider,
  Sparkline: () => Sparkline,
  SplitPane: () => SplitPane,
  TagInput: () => TagInput,
  TenantSwitcher: () => TenantSwitcher,
  TimeRangePicker: () => TimeRangePicker
});
module.exports = __toCommonJS(extras_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_label_slot = require("./label-slot.cjs");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var CollapsiblePrimitive = __toESM(require("@radix-ui/react-collapsible"), 1);
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var SliderPrimitive = __toESM(require("@radix-ui/react-slider"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_form = require("./form.cjs");
var import_display = require("./display.cjs");
var import_button = require("./button.cjs");
var import_overlay = require("./overlay.cjs");
var import_combobox = require("./combobox.cjs");
var import_react_virtual = require("@tanstack/react-virtual");
var import_virtual = require("./virtual.cjs");
var import_chart_motion = require("../charts/chart-motion.cjs");
var import_chart_tooltip = require("../charts/chart-tooltip.cjs");
var import_i18n = require("../i18n.cjs");
var import_alerts = require("./alerts.cjs");
function Accordion({
  items,
  multiple,
  defaultOpen = [],
  open: openProp,
  onOpenChange,
  className
}) {
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const setItem = (id, next) => setOpen((o) => next ? multiple ? o.includes(id) ? o : [...o, id] : [id] : o.filter((x) => x !== id));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface", className), children: items.map((it) => {
    const isOpen = open.includes(it.id);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsiblePrimitive.Root, { open: isOpen, onOpenChange: (v) => setItem(it.id, v), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsiblePrimitive.Trigger, { className: "flex w-full items-center gap-2 px-4 py-3 text-start text-sm font-medium text-fg hover:bg-surface-hover", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1", children: it.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: (0, import_cn.cn)("size-4 transition-transform motion-reduce:transition-none", isOpen && "rotate-180"), "aria-hidden": true })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsiblePrimitive.Content, { className: "overflow-hidden border-t border-line text-sm text-muted data-[state=closed]:animate-[laf-collapse-up_150ms_ease-out] data-[state=open]:animate-[laf-collapse-down_150ms_ease-out] motion-reduce:animate-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-4 py-3", children: it.content }) })
    ] }, it.id);
  }) });
}
function readStored(key) {
  if (!key || typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(`laf:split:${key}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function SplitPane({
  start,
  end,
  orientation = "horizontal",
  primary = "start",
  defaultSize = 280,
  size: sizeProp,
  onSizeChange,
  min = 160,
  max = 600,
  collapsible,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  persistKey,
  label: labelProp,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const label = labelProp ?? laf.resizePanels;
  const stored = React.useMemo(() => readStored(persistKey), [persistKey]);
  const clamp = React.useCallback((n) => Math.min(max, Math.max(min, n)), [min, max]);
  const [size, setSizeRaw] = (0, import_utils.useControllableState)({
    value: sizeProp,
    defaultValue: clamp(stored.size ?? defaultSize),
    onChange: onSizeChange
  });
  const [collapsed, setCollapsed] = (0, import_utils.useControllableState)({
    value: collapsedProp,
    defaultValue: collapsible ? stored.collapsed ?? defaultCollapsed : false,
    onChange: onCollapsedChange
  });
  const setSize = (n) => setSizeRaw((p) => clamp(typeof n === "function" ? n(p) : n));
  React.useEffect(() => {
    if (!persistKey) return;
    try {
      window.localStorage.setItem(`laf:split:${persistKey}`, JSON.stringify({ size, collapsed }));
    } catch {
    }
  }, [persistKey, size, collapsed]);
  const vertical = orientation === "vertical";
  const sign = primary === "start" ? 1 : -1;
  const dirOf = (el) => !vertical && getComputedStyle(el).direction === "rtl" ? -1 : 1;
  const onPointerDown = (e) => {
    if (collapsed) return;
    const origin = vertical ? e.clientY : e.clientX;
    const startSize = size;
    const dir = dirOf(e.currentTarget);
    const move = (ev) => setSize(startSize + sign * dir * ((vertical ? ev.clientY : ev.clientX) - origin));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 50 : 10;
    const dir = dirOf(e.currentTarget);
    const grow = vertical ? "ArrowDown" : dir === 1 ? "ArrowRight" : "ArrowLeft";
    const shrink = vertical ? "ArrowUp" : dir === 1 ? "ArrowLeft" : "ArrowRight";
    if (e.key === "Enter" && collapsible) setCollapsed((c) => !c);
    else if (e.key === "Home") setSize(min);
    else if (e.key === "End") setSize(max);
    else if (e.key === grow) setSize((s) => s + sign * step);
    else if (e.key === shrink) setSize((s) => s - sign * step);
    else return;
    e.preventDefault();
  };
  const px = collapsed ? 0 : size;
  const fixedStyle = vertical ? { height: px } : { width: px };
  const Chevron = vertical ? primary === "start" ? import_lucide_react.ChevronUp : import_lucide_react.ChevronDown : primary === "start" ? import_lucide_react.ChevronLeft : import_lucide_react.ChevronRight;
  const paneCls = (fixed) => (0, import_cn.cn)("overflow-auto", fixed ? "shrink-0" : vertical ? "min-h-0 flex-1" : "min-w-0 flex-1", fixed && collapsed && "overflow-hidden");
  const fixedPane = (n) => (
    // dynamic user-resizable size
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: paneCls(true), style: fixedStyle, "aria-hidden": collapsed || void 0, inert: collapsed || void 0, children: n })
  );
  const separator = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("relative shrink-0", vertical ? "h-1" : "w-1"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        role: "separator",
        "aria-orientation": vertical ? "horizontal" : "vertical",
        "aria-label": label,
        "aria-valuenow": size,
        "aria-valuemin": min,
        "aria-valuemax": max,
        "data-collapsed": collapsible ? collapsed : void 0,
        tabIndex: 0,
        onPointerDown,
        onKeyDown,
        onDoubleClick: () => setSize(defaultSize),
        className: (0, import_cn.cn)(
          "size-full touch-none bg-line outline-none hover:bg-primary focus-visible:bg-primary",
          vertical ? "cursor-row-resize" : "cursor-col-resize"
        )
      }
    ),
    collapsible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        "aria-label": collapsed ? laf.vsExpandPane : laf.vsCollapsePane,
        "aria-expanded": !collapsed,
        onClick: () => setCollapsed((c) => !c),
        className: (0, import_cn.cn)(
          "absolute z-10 grid size-5 place-items-center rounded-sm border border-line bg-surface text-muted hover:text-fg",
          vertical ? "start-2 -top-2" : "top-2 -start-2"
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chevron, { className: (0, import_cn.cn)("size-3", collapsed && "rotate-180"), "aria-hidden": true })
      }
    )
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      "data-orientation": orientation,
      className: (0, import_cn.cn)("flex min-h-0 overflow-hidden rounded-lg border border-line bg-surface", vertical && "flex-col", className),
      children: [
        primary === "start" ? fixedPane(start) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: paneCls(false), children: start }),
        separator,
        primary === "start" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: paneCls(false), children: end }) : fixedPane(end)
      ]
    }
  );
}
const Drawer = DialogPrimitive.Root;
const DrawerTrigger = DialogPrimitive.Trigger;
const DrawerClose = DialogPrimitive.Close;
function DrawerContent({
  title,
  description,
  footer,
  width = "md",
  children
}) {
  const { t: laf, portalContainer } = (0, import_i18n.useLaf)();
  const w = { sm: "w-[360px]", md: "w-[480px]", lg: "w-[640px]" }[width];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Portal, { container: portalContainer, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      DialogPrimitive.Content,
      {
        ...description ? {} : { "aria-describedby": void 0 },
        className: (0, import_cn.cn)("fixed inset-y-0 end-0 z-50 flex max-w-full flex-col border-s border-line-strong bg-menu", w),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3 border-b border-line px-5 py-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Title, { className: "text-base font-semibold text-fg", children: title }),
              description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Description, { className: "text-sm text-muted", children: description })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Close, { "aria-label": laf.close, className: "popup-close", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 overflow-auto px-5 py-4 text-sm text-muted", children }),
          footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end gap-2.5 border-t border-line px-5 py-3.5", children: footer })
        ]
      }
    )
  ] });
}
function NumberInput({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  units,
  unit,
  onUnitChange,
  label
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const factor = units?.find((u) => u.label === unit)?.factor ?? 1;
  const shown = value / factor;
  const [text, setText] = React.useState(String(shown));
  React.useEffect(() => setText(String(shown)), [shown]);
  const commit = (n) => onChange(Math.min(max, Math.max(min, n * factor)));
  const bump = (d) => commit(shown + d * step);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-stretch gap-1.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "btn btn-secondary btn-sm auto", "aria-label": laf.decrease(label), disabled: value <= min, onClick: () => bump(-1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Minus, { "aria-hidden": true }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_form.Input,
      {
        inputMode: "decimal",
        "aria-label": label,
        className: "w-24 text-end font-mono tabular-nums",
        value: text,
        invalid: Number.isNaN(Number(text)) || Number(text) * factor < min || Number(text) * factor > max,
        onChange: (e) => setText(e.target.value),
        onBlur: () => {
          const n = Number(text);
          if (Number.isNaN(n)) setText(String(shown));
          else commit(n);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "btn btn-secondary btn-sm auto", "aria-label": laf.increase(label), disabled: value >= max, onClick: () => bump(1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Plus, { "aria-hidden": true }) }),
    units && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { className: "form-input w-20", "aria-label": laf.unitOf(label), value: unit, onChange: (e) => onUnitChange?.(e.target.value), children: units.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: u.label }, u.label)) })
  ] });
}
function Slider({
  value: valueProp,
  defaultValue,
  onValueChange,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  marks,
  withInput,
  disabled,
  className,
  "aria-label": ariaLabel
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const [value, setValue] = (0, import_utils.useControllableState)({
    value: valueProp,
    defaultValue: defaultValue ?? min,
    onChange: (v) => {
      onValueChange?.(v);
      if (typeof v === "number") onChange?.({ target: { value: String(v) } });
    }
  });
  const arr = Array.isArray(value) ? value : [value];
  const pct = (n) => `${(n - min) / (max - min || 1) * 100}%`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex w-full items-center gap-3", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        SliderPrimitive.Root,
        {
          className: "relative flex h-5 w-full touch-none items-center select-none data-[disabled]:opacity-50",
          value: arr,
          min,
          max,
          step,
          disabled,
          onValueChange: (v) => setValue(Array.isArray(value) ? [v[0], v[1]] : v[0]),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderPrimitive.Track, { className: "relative h-1 grow rounded-xs bg-muted-bg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderPrimitive.Range, { className: "absolute h-full rounded-xs bg-primary" }) }),
            arr.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              SliderPrimitive.Thumb,
              {
                "aria-label": arr.length > 1 && ariaLabel ? `${ariaLabel} ${i === 0 ? laf.minimum : laf.maximum}` : ariaLabel,
                className: "block size-4 rounded-sm border border-primary bg-surface outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              },
              i
            ))
          ]
        }
      ),
      marks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative mt-1 h-4 text-xs text-muted", "aria-hidden": true, children: marks.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -translate-x-1/2 rtl:translate-x-1/2", style: { insetInlineStart: pct(m.value) }, children: m.label ?? m.value }, m.value)) })
    ] }),
    withInput && typeof value === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, { label: ariaLabel ?? laf.value, value, min, max, step, onChange: (n) => setValue(n) })
  ] });
}
const chipTone = {
  neutral: "border-line bg-muted-bg text-fg",
  primary: "border-primary/35 bg-primary-light text-primary",
  ok: "border-ok-line bg-ok-bg text-ok",
  warn: "border-warn-line bg-warn-bg text-warn",
  danger: "border-danger-line bg-danger-bg text-danger"
};
function Chip({
  onRemove,
  removeLabel,
  tone = "neutral",
  color,
  icon,
  className,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "span",
    {
      className: (0, import_cn.cn)("inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border px-2 text-xs [&_svg]:size-3 [&_svg]:shrink-0", icon && "ps-1.5", !color && chipTone[tone], className),
      style: color ? (0, import_label_slot.labelSlotStyle)(color) : void 0,
      children: [
        icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "inline-flex shrink-0 items-center", children: icon }),
        children,
        onRemove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": removeLabel ?? "Remove", onClick: onRemove, className: "opacity-70 hover:opacity-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-3", "aria-hidden": true }) })
      ]
    }
  );
}
function TagInput({
  value,
  onChange,
  label,
  placeholder,
  max,
  validate
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState();
  const add = (raw) => {
    const tags = raw.split(/[,\s]+/).map((t) => t.trim()).filter(Boolean);
    let next = [...value];
    for (const t of tags) {
      const err = next.includes(t) ? `"${t}" already added` : validate?.(t);
      if (err) return setError(err);
      if (max === void 0 || next.length < max) next.push(t);
    }
    setError(void 0);
    onChange(next);
    setText("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("form-input flex flex-wrap items-center gap-1.5 focus-within:border-primary", error && "error"), children: [
      value.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { removeLabel: laf.removeItem(t), onRemove: () => onChange(value.filter((v) => v !== t)), children: t }, t)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          "aria-label": label,
          "aria-invalid": !!error || void 0,
          placeholder,
          className: "min-w-24 flex-1 border-0 bg-transparent p-0 text-fg outline-none",
          value: text,
          onChange: (e) => setText(e.target.value),
          onKeyDown: (e) => {
            if ((e.key === "Enter" || e.key === ",") && text) {
              e.preventDefault();
              add(text);
            } else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1));
          },
          onPaste: (e) => {
            e.preventDefault();
            add(e.clipboardData.getData("text"));
          }
        }
      )
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error", role: "alert", children: error })
  ] });
}
function KeyValueEditor({
  value,
  onChange,
  addLabel: addLabelProp,
  keyLabel: keyLabelProp,
  valueLabel: valueLabelProp,
  duplicateMessage: duplicateMessageProp
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const addLabel = addLabelProp ?? laf.add;
  const keyLabel = keyLabelProp ?? laf.key;
  const valueLabel = valueLabelProp ?? laf.value;
  const duplicateMessage = duplicateMessageProp ?? laf.duplicateKey;
  const ids = React.useRef([]);
  const next = React.useRef(0);
  while (ids.current.length < value.length) ids.current.push(next.current++);
  ids.current.length = value.length;
  const set = (i, patch) => onChange(value.map((r, j) => j === i ? { ...r, ...patch } : r));
  const dup = (i) => value[i].key !== "" && value.findIndex((r) => r.key === value[i].key) !== i;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    value.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-[1fr_1fr_auto] items-start gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { "aria-label": `${keyLabel} ${i + 1}`, className: "font-mono", invalid: dup(i), value: row.key, onChange: (e) => set(i, { key: e.target.value }) }),
        dup(i) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error", role: "alert", children: duplicateMessage })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { "aria-label": `${valueLabel} ${i + 1}`, className: "font-mono", value: row.value, onChange: (e) => set(i, { value: e.target.value }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "btn btn-ghost btn-sm auto", "aria-label": laf.removeRow(i + 1), onClick: () => {
        ids.current.splice(i, 1);
        onChange(value.filter((_, j) => j !== i));
      }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { "aria-hidden": true }) })
    ] }, ids.current[i])),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "btn btn-secondary btn-sm auto", onClick: () => onChange([...value, { key: "", value: "" }]), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Plus, { "aria-hidden": true }),
      addLabel
    ] }) })
  ] });
}
function Sparkline({ data, label, animate, tooltip = false, area, formatValue = (v) => String(Math.round(v * 100) / 100), xLabels, className }) {
  const w = 100;
  const h = 24;
  const motion = (0, import_chart_motion.useChartMotion)(animate);
  const box = React.useRef(null);
  const [hover, setHover] = React.useState(null);
  (0, import_chart_tooltip.useTooltipDismiss)(hover !== null, box, () => setHover(null));
  const tipId = React.useId();
  const min = Math.min(...data);
  const span = Math.max(...data) - min || 1;
  const xy = (d, i) => [i / Math.max(1, data.length - 1) * w, h - 2 - (d - min) / span * (h - 4)];
  const pts = data.map((d, i) => xy(d, i).join(","));
  const enter = (0, import_chart_motion.entryAnim)(motion, "reveal");
  const at = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(data.length - 1, Math.max(0, Math.round((e.clientX - r.left) / (r.width || 1) * (data.length - 1))));
  };
  const ctx = hover === null || data[hover] === void 0 ? null : { point: { label: xLabels?.[hover] ?? String(hover + 1), x: hover, value: data[hover], formatted: formatValue(data[hover]) }, index: hover, series: [{ id: "value", name: label, value: data[hover], formatted: formatValue(data[hover]), tone: "text-primary" }] };
  const tipOn = !!ctx && tooltip !== false;
  const [width, setWidth] = React.useState(96);
  React.useLayoutEffect(() => {
    if (box.current) setWidth(box.current.clientWidth || 96);
  }, [hover]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { ref: box, className: (0, import_cn.cn)("relative inline-block h-6 w-24 align-middle", className), "data-animate": motion.enabled ? "on" : "off", style: (0, import_chart_motion.motionVars)(motion), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "svg",
      {
        viewBox: `0 0 ${w} ${h}`,
        role: "img",
        "aria-label": label,
        "aria-describedby": tipOn ? tipId : void 0,
        className: "block size-full text-primary",
        preserveAspectRatio: "none",
        onPointerMove: tooltip === false ? void 0 : (e) => setHover(at(e)),
        onPointerDown: tooltip === false ? void 0 : (e) => setHover(at(e)),
        onPointerLeave: tooltip === false ? void 0 : (e) => e.pointerType !== "touch" && setHover(null),
        children: [
          area && data.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: `0,${h} ${pts.join(" ")} ${w},${h}`, fill: "currentColor", opacity: "0.15", stroke: "none", className: enter.className, style: enter.style }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: pts.join(" "), fill: "none", stroke: "currentColor", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke", className: enter.className, style: enter.style })
        ]
      }
    ),
    tipOn && hover !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_tooltip.ChartTooltipFor, { option: tooltip, ctx, x: xy(data[hover], hover)[0] / w * width, y: 0, id: tipId, container: box })
  ] });
}
const SERIES_COLORS = ["text-primary", "text-ok", "text-warn", "text-danger"];
const SERIES_DASH = [void 0, "4 2", "1 3", "6 2 1 2"];
function LineChart({
  series,
  xLabels,
  label,
  unit = "",
  className
}) {
  const w = 400;
  const h = 160;
  const pad = { l: 36, r: 8, t: 8, b: 20 };
  const all = series.flatMap((s) => s.data);
  const max = Math.max(...all, 1);
  const n = xLabels.length;
  const x = (i) => pad.l + i / Math.max(1, n - 1) * (w - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / max) * (h - pad.t - pad.b);
  const [hover, setHover] = React.useState();
  const ticks = [0, 0.5, 1].map((t) => t * max);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { className: (0, import_cn.cn)("m-0 max-w-xl", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "svg",
      {
        viewBox: `0 0 ${w} ${h}`,
        role: "img",
        "aria-label": `${label}: ${series.map((s) => `${s.name} latest ${s.data[s.data.length - 1]}${unit}`).join(", ")}`,
        className: "w-full",
        onMouseLeave: () => setHover(void 0),
        onMouseMove: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width * w;
          setHover(Math.min(n - 1, Math.max(0, Math.round((px - pad.l) / (w - pad.l - pad.r) * (n - 1)))));
        },
        children: [
          ticks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { className: "text-subtle", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: pad.l, x2: w - pad.r, y1: y(t), y2: y(t), stroke: "var(--border)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: pad.l - 4, y: y(t) + 3, textAnchor: "end", fontSize: "9", fill: "currentColor", children: Math.round(t) })
          ] }, t)),
          xLabels.map(
            (l, i) => i % Math.ceil(n / 6) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: x(i), y: h - 6, textAnchor: i === n - 1 ? "end" : i === 0 ? "start" : "middle", fontSize: "9", className: "fill-subtle", children: l }, i) : null
          ),
          series.map((s, si) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "polyline",
            {
              className: SERIES_COLORS[si % 4],
              points: s.data.map((d, i) => `${x(i)},${y(d)}`).join(" "),
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeDasharray: SERIES_DASH[si % 4]
            },
            s.name
          )),
          hover !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: x(hover), x2: x(hover), y1: pad.t, y2: h - pad.b, stroke: "var(--border-strong)" })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { className: "mt-1 flex flex-wrap items-center gap-x-4 text-xs text-muted", "aria-live": "off", children: [
      series.map((s, si) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "16", height: "4", className: SERIES_COLORS[si % 4], "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "0", x2: "16", y1: "2", y2: "2", stroke: "currentColor", strokeWidth: "2", strokeDasharray: SERIES_DASH[si % 4] }) }),
        s.name,
        hover !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { className: "font-mono text-fg", children: [
          s.data[hover],
          unit
        ] })
      ] }, s.name)),
      hover !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto font-mono text-subtle", children: xLabels[hover] })
    ] })
  ] });
}
function TimeRangePicker({
  value,
  onChange,
  presets = ["15m", "1h", "24h", "7d"],
  refresh,
  onRefreshChange,
  label: labelProp,
  range,
  onRangeChange,
  showTimeZone
}) {
  const { t: laf, timeZone } = (0, import_i18n.useLaf)();
  const label = labelProp ?? laf.timeRange;
  const [customOpen, setCustomOpen] = React.useState(false);
  const [draft, setDraft] = React.useState({ from: "", to: "" });
  const toLocal = (ms) => {
    const d = new Date(ms);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };
  const draftFrom = new Date(draft.from).getTime();
  const draftTo = new Date(draft.to).getTime();
  const draftValid = Number.isFinite(draftFrom) && Number.isFinite(draftTo) && draftFrom < draftTo;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": label, className: "inline-flex max-w-full flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex overflow-hidden rounded-md border border-line", children: [
      presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          "aria-pressed": value === p,
          onClick: () => onChange(p),
          className: (0, import_cn.cn)("border-0 border-e border-line bg-input px-3 py-1.5 text-sm text-muted last:border-e-0 hover:text-fg", value === p && "bg-primary-light text-primary"),
          children: p
        },
        p
      )),
      onRangeChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        import_overlay.Popover,
        {
          open: customOpen,
          onOpenChange: (o) => {
            setCustomOpen(o);
            if (o) {
              const now = Date.now();
              setDraft({ from: toLocal(range?.from ?? now - 36e5), to: toLocal(range?.to ?? now) });
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                "aria-pressed": value === "custom",
                className: (0, import_cn.cn)("border-0 bg-input px-3 py-1.5 text-sm text-muted hover:text-fg", value === "custom" && "bg-primary-light text-primary"),
                children: laf.customRange
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverContent, { className: "w-64", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "grid gap-1", children: [
                laf.rangeFrom,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "datetime-local", className: "form-input h-8 font-mono", value: draft.from, onChange: (e) => setDraft({ ...draft, from: e.target.value }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "grid gap-1", children: [
                laf.rangeTo,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "datetime-local", className: "form-input h-8 font-mono", value: draft.to, onChange: (e) => setDraft({ ...draft, to: e.target.value }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: timeZone }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_button.Button,
                {
                  size: "sm",
                  disabled: !draftValid,
                  onClick: () => {
                    onRangeChange({ from: draftFrom, to: draftTo });
                    onChange("custom");
                    setCustomOpen(false);
                  },
                  children: laf.applyRange
                }
              )
            ] }) })
          ]
        }
      )
    ] }),
    showTimeZone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: timeZone }),
    onRefreshChange && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { className: "form-input w-24", "aria-label": laf.autoRefresh, value: refresh, onChange: (e) => onRefreshChange(e.target.value), children: ["off", "5s", "30s", "1m"].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: r, children: r === "off" ? laf.off : r }, r)) })
  ] });
}
const levelCls = { info: "text-muted", warn: "text-warn", error: "text-danger" };
const defaultLogLabels = {
  search: "Search",
  level: "Level",
  all: "All levels",
  info: "Info",
  warn: "Warning",
  error: "Error",
  follow: "Follow",
  pause: "Pause",
  wrap: "Wrap",
  download: "Download",
  next: "Next match",
  previous: "Previous match",
  loadOlder: "Load older",
  noLines: "No log lines",
  invalidPattern: "Invalid regular expression",
  matches: (c, t) => `${t === 0 ? 0 : c} / ${t}`
};
function highlight(text, re) {
  if (!re) return text;
  const out = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m[0] === "") continue;
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", { className: "rounded-sm bg-warn-bg text-warn", children: m[0] }, i)
    );
    last = i + m[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}
const levelRank = { info: 0, warn: 1, error: 2 };
function LogViewer({
  lines,
  label,
  follow: followProp = true,
  height = 288,
  rowHeight = 20,
  onLoadOlder,
  downloadName = "log.txt",
  labels,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const l = { ...defaultLogLabels, search: laf.search, wrap: laf.wrap, noLines: laf.noLines, ...labels };
  const [query, setQuery] = React.useState("");
  const [wrap, setWrap] = React.useState(false);
  const [minLevel, setMinLevel] = React.useState("all");
  const [follow, setFollow] = React.useState(followProp);
  const [current, setCurrent] = React.useState(0);
  const box = React.useRef(null);
  const re = React.useMemo(() => {
    if (!query) return { re: null, bad: false };
    try {
      return { re: new RegExp(query, "gi"), bad: false };
    } catch {
      return { re: new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), bad: true };
    }
  }, [query]);
  const shown = React.useMemo(
    () => minLevel === "all" ? lines : lines.filter((x) => levelRank[x.level] >= levelRank[minLevel]),
    [lines, minLevel]
  );
  const matchIdx = React.useMemo(() => {
    if (!re.re) return [];
    const r = new RegExp(re.re.source, "i");
    const out = [];
    shown.forEach((x, i) => {
      if (r.test(x.text)) out.push(i);
    });
    return out;
  }, [re, shown]);
  const virt = (0, import_react_virtual.useVirtualizer)({
    count: shown.length,
    getScrollElement: () => box.current,
    estimateSize: () => rowHeight,
    overscan: 10,
    initialRect: { width: 0, height },
    observeElementRect: import_virtual.observeRectWithFallback
  });
  React.useEffect(() => {
    if (follow && shown.length > 0) virt.scrollToIndex(shown.length - 1, { align: "end" });
  }, [follow, shown.length, virt]);
  React.useEffect(() => setCurrent(0), [query, minLevel]);
  const goto = (n) => {
    if (matchIdx.length === 0) return;
    const next = (n + matchIdx.length) % matchIdx.length;
    setCurrent(next);
    setFollow(false);
    virt.scrollToIndex(matchIdx[next], { align: "center" });
  };
  const onScroll = (e) => {
    const el = e.currentTarget;
    const atEnd = el.scrollHeight - el.scrollTop - el.clientHeight < rowHeight;
    if (!atEnd && follow && el.clientHeight > 0) setFollow(false);
    if (el.scrollTop === 0 && el.clientHeight > 0) onLoadOlder?.();
  };
  const download = () => {
    const blob = new Blob([shown.map((x) => `${x.time} ${x.level.toUpperCase()} ${x.text}`).join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadName;
    a.click();
    URL.revokeObjectURL(url);
  };
  const items = virt.getVirtualItems();
  const width = String(shown.length).length;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("overflow-hidden rounded-lg border border-line", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-b border-line bg-surface px-3 py-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "search",
          "aria-label": `${l.search} ${label}`,
          placeholder: `${l.search}\u2026`,
          "aria-invalid": re.bad || void 0,
          title: re.bad ? l.invalidPattern : void 0,
          className: "form-input h-8 max-w-xs",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              goto(current + (e.shiftKey ? -1 : 1));
            }
          }
        }
      ),
      query && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted tabular-nums", "aria-live": "polite", children: l.matches(current + 1, matchIdx.length) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-label": l.previous, onClick: () => goto(current - 1), disabled: !matchIdx.length, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronUp, { "aria-hidden": true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-label": l.next, onClick: () => goto(current + 1), disabled: !matchIdx.length, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { "aria-hidden": true }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { "aria-label": l.level, className: "form-select h-8 w-auto", value: minLevel, onChange: (e) => setMinLevel(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "all", children: l.all }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: "info", children: [
          l.info,
          "+"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: "warn", children: [
          l.warn,
          "+"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "error", children: l.error })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ms-auto flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "check text-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: wrap, onChange: (e) => setWrap(e.target.checked) }),
          l.wrap
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", "aria-pressed": follow, onClick: () => setFollow((f) => !f), children: follow ? l.pause : l.follow }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", onClick: download, disabled: shown.length === 0, children: l.download })
      ] })
    ] }),
    onLoadOlder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "w-full border-b border-line bg-surface px-3 py-1 text-xs text-muted hover:text-fg", onClick: onLoadOlder, children: l.loadOlder }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        ref: box,
        role: "log",
        "aria-label": label,
        tabIndex: 0,
        onScroll,
        className: "overflow-auto bg-black/30 font-mono text-[0.8125rem]",
        style: { height },
        children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 text-subtle", children: l.noLines }) : (
          // dynamic total scroll height
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "list", className: "relative", style: { height: virt.getTotalSize() }, children: items.map((v) => {
            const x = shown[v.index];
            const active = matchIdx[current] === v.index;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                role: "listitem",
                "data-index": v.index,
                ref: wrap ? virt.measureElement : void 0,
                className: (0, import_cn.cn)("absolute inset-x-0 flex gap-3 px-3", levelCls[x.level], wrap ? "break-all" : "whitespace-nowrap", active && "bg-primary-light"),
                style: { top: 0, transform: `translateY(${v.start}px)`, ...wrap ? {} : { height: rowHeight } },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-subtle tabular-nums select-none", style: { minWidth: `${width}ch` }, children: v.index + 1 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-subtle select-none", children: x.time }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: highlight(x.text, re.re) })
                ]
              },
              v.key
            );
          }) })
        )
      }
    )
  ] });
}
function TenantSwitcher({
  tenants,
  current,
  onSwitch,
  label: labelProp
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const sel = tenants.filter((t) => t.value === current);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_combobox.Combobox, { label: labelProp ?? laf.tenant, options: tenants, value: sel, onChange: (v) => v[0] && onSwitch(v[0].value) });
}
const pmLabels = {
  search: "Search permissions",
  inheritedFrom: (from) => `Inherited from ${from}`,
  pending: (n) => `${n} pending change${n === 1 ? "" : "s"}`,
  save: "Save",
  discard: "Discard",
  noMatch: "No matching permissions"
};
function PermissionMatrix({
  roles,
  groups,
  value,
  onChange,
  readOnly,
  inherited,
  baseline,
  searchable,
  onSave,
  onDiscard,
  labels: labelsProp
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const L = { ...pmLabels, ...labelsProp };
  const [query, setQuery] = React.useState("");
  const inh = (r, p) => inherited?.[r]?.find((x) => x.permission === p);
  const has = (r, p) => (value[r]?.includes(p) ?? false) || !!inh(r, p);
  const was = (r, p) => baseline?.[r]?.includes(p) ?? false;
  const changed = (r, p) => !!baseline && (value[r]?.includes(p) ?? false) !== was(r, p);
  const set = (r, ps, on) => {
    const cur = new Set(value[r] ?? []);
    ps.forEach((p) => on ? cur.add(p) : cur.delete(p));
    onChange({ ...value, [r]: [...cur] });
  };
  const pending = baseline ? roles.reduce((n, r) => n + groups.reduce((m, g) => m + g.permissions.filter((p) => changed(r.id, p.id)).length, 0), 0) : 0;
  const q = query.trim().toLowerCase();
  const shown = groups.map((g) => ({ ...g, permissions: q && !g.label.toLowerCase().includes(q) ? g.permissions.filter((p) => p.label.toLowerCase().includes(q)) : g.permissions })).filter((g) => g.permissions.length > 0);
  const onKeyDown = (e) => {
    const dx = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const dy = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    const cell = e.target.closest("td");
    if (!dx && !dy || !cell || !e.target.matches("input[type=checkbox]")) return;
    const rows = [...e.currentTarget.querySelectorAll("tbody tr")];
    const row = cell.parentElement;
    const ri = rows.indexOf(row);
    const ci = [...row.children].indexOf(cell);
    const next = rows[ri + dy]?.children[ci + dx]?.querySelector("input[type=checkbox]");
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };
  const matrixBox = (r, label, p, ids) => {
    const src = p ? inh(r.id, p) : void 0;
    const n = ids.filter((x) => has(r.id, x)).length;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "checkbox",
          "aria-label": `${label} for ${r.label}`,
          title: src ? L.inheritedFrom(src.from) : void 0,
          disabled: readOnly || !!src,
          checked: p ? has(r.id, p) : n === ids.length,
          ref: (el) => {
            if (el && !p) el.indeterminate = n > 0 && n < ids.length;
          },
          onChange: (e) => set(r.id, ids, e.target.checked)
        }
      ),
      src && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: "neutral", children: src.from })
    ] });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
    (searchable || baseline) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [
      searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { type: "search", "aria-label": L.search, placeholder: L.search, value: query, onChange: (e) => setQuery(e.target.value), className: "max-w-xs" }),
      baseline && pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ms-auto flex items-center gap-2 text-sm", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-muted", children: L.pending(pending) }),
        onDiscard && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", onClick: onDiscard, children: L.discard }),
        onSave && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", onClick: onSave, children: L.save })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "table-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "table", onKeyDown, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: laf.permission }),
          roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "text-center", children: r.label }, r.id))
        ] }) }),
        shown.map((g) => {
          const ids = g.permissions.map((p) => p.id);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "rowgroup", className: "bg-muted-bg", children: g.label }),
              roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "bg-muted-bg text-center", children: matrixBox(r, g.label, void 0, ids) }, r.id))
            ] }),
            g.permissions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "ps-6", children: p.label }),
              roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: (0, import_cn.cn)("text-center", changed(r.id, p.id) && "bg-warn-bg"), "data-changed": changed(r.id, p.id) || void 0, children: matrixBox(r, p.label, p.id, [p.id]) }, r.id))
            ] }, p.id))
          ] }, g.id);
        })
      ] }),
      shown.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "p-4 text-sm text-muted", children: L.noMatch })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  Banner,
  Chip,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
  KeyValueEditor,
  LineChart,
  LogViewer,
  NumberInput,
  PermissionMatrix,
  Slider,
  Sparkline,
  SplitPane,
  TagInput,
  TenantSwitcher,
  TimeRangePicker
});
//# sourceMappingURL=extras.cjs.map