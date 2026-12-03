"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as SelectPrimitive from "@radix-ui/react-select";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { Check, ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLaf, useLafDefaults } from "../i18n.js";
import { uiEn } from "../messages/ui.en.js";
import { Button } from "./button.js";
import { Avatar } from "./display.js";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./overlay.js";
function Tip({ content, children }) {
  return /* @__PURE__ */ jsx(TooltipPrimitive.Provider, { delayDuration: 400, children: /* @__PURE__ */ jsxs(TooltipPrimitive.Root, { children: [
    /* @__PURE__ */ jsx(TooltipPrimitive.Trigger, { asChild: true, children }),
    /* @__PURE__ */ jsx(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsxs(
    SelectPrimitive.Item,
    {
      value: o.value,
      disabled: o.disabled,
      textValue: typeof o.label === "string" ? o.label : void 0,
      className: "dropdown-item outline-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg",
      children: [
        o.icon,
        /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsx(SelectPrimitive.ItemText, { children: o.label }),
          o.description && /* @__PURE__ */ jsx("span", { className: "block text-xs text-muted", children: o.description })
        ] }),
        /* @__PURE__ */ jsx(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "size-4", "aria-hidden": true }) })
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
  return /* @__PURE__ */ jsxs(SelectPrimitive.Root, { value, defaultValue, onValueChange, disabled, name, children: [
    /* @__PURE__ */ jsxs(
      SelectPrimitive.Trigger,
      {
        id,
        "aria-label": ariaLabel,
        "aria-invalid": invalid || void 0,
        className: cn("form-input flex items-center justify-between gap-2 text-start", invalid && "error", className),
        children: [
          /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: /* @__PURE__ */ jsx(SelectPrimitive.Value, { placeholder }) }),
          /* @__PURE__ */ jsx(SelectPrimitive.Icon, { children: /* @__PURE__ */ jsx(ChevronDown, { className: "size-4 text-muted", "aria-hidden": true }) })
        ]
      }
    ),
    /* @__PURE__ */ jsx(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsx(
      SelectPrimitive.Content,
      {
        position: "popper",
        sideOffset: 4,
        className: "dropdown-menu relative! top-auto! start-auto! z-60 max-h-72 min-w-(--radix-select-trigger-width) overflow-auto",
        children: /* @__PURE__ */ jsx(SelectPrimitive.Viewport, { children: options.map(
          (o, i) => isGroup(o) ? /* @__PURE__ */ jsxs(SelectPrimitive.Group, { children: [
            /* @__PURE__ */ jsx(SelectPrimitive.Label, { className: "dropdown-label", children: o.label }),
            o.options.map((c) => /* @__PURE__ */ jsx(SelectItem, { o: c }, c.value))
          ] }, `${o.label}-${i}`) : /* @__PURE__ */ jsx(SelectItem, { o }, o.value)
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
    className: cn("inline-flex h-8 items-stretch rounded-md border border-line", className)
  };
  const children = items.map((it) => /* @__PURE__ */ jsxs(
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
    return /* @__PURE__ */ jsx(ToggleGroupPrimitive.Root, { type: "multiple", value: props.value, defaultValue: props.defaultValue, onValueChange: props.onValueChange, ...common, children });
  }
  return /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Tip, { content: label, children: /* @__PURE__ */ jsx(Button, { variant: "ghost", "aria-label": label, className: cn("px-0", props.size === "sm" ? "w-7" : "w-8", className), ...props, children: /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "inline-flex", children: icon }) }) });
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
  return /* @__PURE__ */ jsxs("span", { className: cn("inline-flex items-center gap-1.5 text-sm", className), children: [
    /* @__PURE__ */ jsx(
      "span",
      {
        "aria-hidden": true,
        className: cn("inline-block size-2 shrink-0 rounded-xs", dotTone[tone], pulse && "animate-pulse motion-reduce:animate-none")
      }
    ),
    /* @__PURE__ */ jsx("span", { className: cn(srOnly && "sr-only"), children: label })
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
  const { locale } = useLaf();
  const now = React.useSyncExternalStore(subscribeTick, getTick, getTick);
  const date = new Date(value);
  const local = date.toLocaleString(locale);
  const utc = date.toLocaleString(locale, { timeZone: "UTC", timeZoneName: "short" });
  return /* @__PURE__ */ jsx(
    Tip,
    {
      content: /* @__PURE__ */ jsxs("span", { className: "grid gap-0.5", children: [
        /* @__PURE__ */ jsx("span", { children: local }),
        /* @__PURE__ */ jsx("span", { className: "text-muted", children: utc })
      ] }),
      children: /* @__PURE__ */ jsx("time", { dateTime: date.toISOString(), className, children: formatRelative(date, now, locale) })
    }
  );
}
function ButtonGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      role: "group",
      className: cn(
        "inline-flex items-stretch [&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none",
        className
      ),
      ...props
    }
  );
}
const lafDefaults = { ui: uiEn };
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
  const { t } = useLafDefaults(lafDefaults);
  const menuLabel = menuLabelProp ?? t.components.ui.splitButton.more;
  return /* @__PURE__ */ jsxs(ButtonGroup, { className, children: [
    /* @__PURE__ */ jsx(Button, { variant, size, disabled, onClick, children }),
    /* @__PURE__ */ jsxs(DropdownMenu, { children: [
      /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(Button, { variant, size, disabled, "aria-label": menuLabel, className: "px-2", children: /* @__PURE__ */ jsx(ChevronDown, { "aria-hidden": true }) }) }),
      /* @__PURE__ */ jsx(DropdownMenuContent, { children: menu })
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
  return /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": users.map((u) => u.name).join(", "), className: cn("flex items-center", className), children: [
    shown.map((u, i) => /* @__PURE__ */ jsx(Avatar, { name: u.name, src: u.src, size, className: cn(ring, i > 0 && "-ms-2") }, `${u.name}-${i}`)),
    rest.length > 0 && /* @__PURE__ */ jsx(Tip, { content: rest.map((u) => u.name).join(", "), children: /* @__PURE__ */ jsxs(
      "span",
      {
        tabIndex: 0,
        "aria-label": `+${rest.length}`,
        className: cn("avatar -ms-2 outline-none focus-visible:ring-primary", ring, size === "sm" ? "size-5 text-[0.625rem]" : size === "lg" ? "size-10 text-base" : ""),
        children: [
          "+",
          rest.length
        ]
      }
    ) })
  ] });
}
export {
  AvatarGroup,
  ButtonGroup,
  IconButton,
  RelativeTime,
  SegmentedControl,
  SelectMenu,
  SplitButton,
  StatusDot,
  formatRelative
};
//# sourceMappingURL=primitives.js.map