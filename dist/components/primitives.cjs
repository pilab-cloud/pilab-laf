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
var primitives_exports = {};
__export(primitives_exports, {
  AvatarGroup: () => AvatarGroup,
  ButtonGroup: () => ButtonGroup,
  IconButton: () => IconButton,
  RelativeTime: () => RelativeTime,
  SegmentedControl: () => SegmentedControl,
  SelectMenu: () => SelectMenu,
  SplitButton: () => SplitButton,
  StatusDot: () => StatusDot,
  formatRelative: () => formatRelative
});
module.exports = __toCommonJS(primitives_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var SelectPrimitive = __toESM(require("@radix-ui/react-select"), 1);
var ToggleGroupPrimitive = __toESM(require("@radix-ui/react-toggle-group"), 1);
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_ui = require("../messages/ui.en.cjs");
var import_button = require("./button.cjs");
var import_display = require("./display.cjs");
var import_overlay = require("./overlay.cjs");
function Tip({ content, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Provider, { delayDuration: 400, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipPrimitive.Root, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Trigger, { asChild: true, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      TooltipPrimitive.Content,
      {
        sideOffset: 6,
        className: "z-60 rounded-md border border-line-strong bg-menu px-2 py-1 text-xs text-fg shadow-[0_16px_32px_rgba(0,0,0,0.5)]",
        children: content
      }
    ) })
  ] }) });
}
const isGroup = (o) => "options" in o;
function SelectItem({ o }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    SelectPrimitive.Item,
    {
      value: o.value,
      disabled: o.disabled,
      textValue: typeof o.label === "string" ? o.label : void 0,
      className: "dropdown-item outline-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg",
      children: [
        o.icon,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.ItemText, { children: o.label }),
          o.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-muted", children: o.description })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "size-4", "aria-hidden": true }) })
      ]
    }
  );
}
function SelectMenu({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  invalid,
  disabled,
  name,
  id,
  className,
  "aria-label": ariaLabel
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectPrimitive.Root, { value, defaultValue, onValueChange, disabled, name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      SelectPrimitive.Trigger,
      {
        id,
        "aria-label": ariaLabel,
        "aria-invalid": invalid || void 0,
        className: (0, import_cn.cn)("form-input flex items-center justify-between gap-2 text-start", invalid && "error", className),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.Value, { placeholder }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.Icon, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4 text-muted", "aria-hidden": true }) })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      SelectPrimitive.Content,
      {
        position: "popper",
        sideOffset: 4,
        className: "dropdown-menu relative! top-auto! start-auto! z-60 max-h-72 min-w-(--radix-select-trigger-width) overflow-auto",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.Viewport, { children: options.map(
          (o, i) => isGroup(o) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectPrimitive.Group, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPrimitive.Label, { className: "dropdown-label", children: o.label }),
            o.options.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, { o: c }, c.value))
          ] }, `${o.label}-${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, { o }, o.value)
        ) })
      }
    ) })
  ] });
}
function SegmentedControl(props) {
  const { items, className, disabled, "aria-label": ariaLabel } = props;
  const common = {
    "aria-label": ariaLabel,
    disabled,
    className: (0, import_cn.cn)("inline-flex h-8 items-stretch rounded-md border border-line", className)
  };
  const children = items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    ToggleGroupPrimitive.Item,
    {
      value: it.value,
      disabled: it.disabled,
      "aria-label": it["aria-label"],
      className: "inline-flex items-center gap-1.5 border-s border-line px-3 text-sm text-muted outline-none first:border-s-0 first:rounded-s-md last:rounded-e-md hover:text-fg focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 data-[state=on]:bg-primary-light data-[state=on]:text-primary",
      children: [
        it.icon,
        it.label
      ]
    },
    it.value
  ));
  if (props.type === "multiple") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupPrimitive.Root, { type: "multiple", value: props.value, defaultValue: props.defaultValue, onValueChange: props.onValueChange, ...common, children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    ToggleGroupPrimitive.Root,
    {
      type: "single",
      value: props.value,
      defaultValue: props.defaultValue,
      onValueChange: (v) => v && props.onValueChange?.(v),
      ...common,
      children
    }
  );
}
function IconButton({ label, icon, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, { content: label, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", "aria-label": label, className: (0, import_cn.cn)("px-0", props.size === "sm" ? "w-7" : "w-8", className), ...props, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "inline-flex", children: icon }) }) });
}
const dotTone = {
  ok: "bg-ok",
  warn: "bg-warn",
  danger: "bg-danger",
  neutral: "bg-muted",
  primary: "bg-primary"
};
function StatusDot({
  tone = "neutral",
  pulse,
  label,
  srOnly,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: (0, import_cn.cn)("inline-flex items-center gap-1.5 text-sm", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "span",
      {
        "aria-hidden": true,
        className: (0, import_cn.cn)("inline-block size-2 shrink-0 rounded-xs", dotTone[tone], pulse && "animate-pulse motion-reduce:animate-none")
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)(srOnly && "sr-only"), children: label })
  ] });
}
const tickListeners = /* @__PURE__ */ new Set();
let tickTimer;
let tickNow = 0;
function subscribeTick(fn) {
  tickListeners.add(fn);
  if (!tickTimer) {
    tickTimer = setInterval(() => {
      tickNow = Date.now();
      tickListeners.forEach((l) => l());
    }, 3e4);
  }
  return () => {
    tickListeners.delete(fn);
    if (!tickListeners.size && tickTimer) {
      clearInterval(tickTimer);
      tickTimer = void 0;
    }
  };
}
const getTick = () => tickNow ||= Date.now();
const relUnits = [
  ["year", 31536e3],
  ["month", 2592e3],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1]
];
function formatRelative(date, now, locale) {
  const diff = Math.round((date.getTime() - now) / 1e3);
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  if (abs < 45) return rtf.format(0, "second");
  const [unit, secs] = relUnits.find(([, s]) => abs >= s) ?? relUnits[relUnits.length - 1];
  return rtf.format(Math.round(diff / secs), unit);
}
function RelativeTime({ value, className }) {
  const { locale } = (0, import_i18n.useLaf)();
  const now = React.useSyncExternalStore(subscribeTick, getTick, getTick);
  const date = new Date(value);
  const local = date.toLocaleString(locale);
  const utc = date.toLocaleString(locale, { timeZone: "UTC", timeZoneName: "short" });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    Tip,
    {
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "grid gap-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: local }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-muted", children: utc })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { dateTime: date.toISOString(), className, children: formatRelative(date, now, locale) })
    }
  );
}
function ButtonGroup({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      role: "group",
      className: (0, import_cn.cn)(
        "inline-flex items-stretch [&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none",
        className
      ),
      ...props
    }
  );
}
const lafDefaults = { ui: import_ui.uiEn };
function SplitButton({
  children,
  onClick,
  variant = "primary",
  size,
  disabled,
  menuLabel: menuLabelProp,
  menu,
  className
}) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const menuLabel = menuLabelProp ?? t.components.ui.splitButton.more;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonGroup, { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant, size, disabled, onClick, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenu, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant, size, disabled, "aria-label": menuLabel, className: "px-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { "aria-hidden": true }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuContent, { children: menu })
    ] })
  ] });
}
function AvatarGroup({
  users,
  max = 4,
  size = "md",
  className
}) {
  const shown = users.slice(0, max);
  const rest = users.slice(max);
  const ring = "ring-2 ring-surface";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": users.map((u) => u.name).join(", "), className: (0, import_cn.cn)("flex items-center", className), children: [
    shown.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Avatar, { name: u.name, src: u.src, size, className: (0, import_cn.cn)(ring, i > 0 && "-ms-2") }, `${u.name}-${i}`)),
    rest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tip, { content: rest.map((u) => u.name).join(", "), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "span",
      {
        tabIndex: 0,
        "aria-label": `+${rest.length}`,
        className: (0, import_cn.cn)("avatar -ms-2 outline-none focus-visible:ring-primary", ring, size === "sm" ? "size-5 text-[0.625rem]" : size === "lg" ? "size-10 text-base" : ""),
        children: [
          "+",
          rest.length
        ]
      }
    ) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AvatarGroup,
  ButtonGroup,
  IconButton,
  RelativeTime,
  SegmentedControl,
  SelectMenu,
  SplitButton,
  StatusDot,
  formatRelative
});
//# sourceMappingURL=primitives.cjs.map