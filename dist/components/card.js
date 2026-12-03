"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { dashboardEn } from "../messages/dashboard.en.js";
import { useControllableState } from "../utils.js";
import { Skeleton } from "./feedback.js";
const lafDefaults = { dashboard: dashboardEn };
const useLaf = () => useLafDefaults(lafDefaults);
const variantClass = {
  default: "border border-line bg-surface",
  outlined: "border border-line-strong bg-transparent",
  elevated: "border border-line bg-surface shadow-(--shadow-card)",
  flat: "border border-transparent bg-muted-bg"
};
const accentClass = {
  ok: "border-s-4 border-s-ok",
  warn: "border-s-4 border-s-warn",
  danger: "border-s-4 border-s-danger",
  info: "border-s-4 border-s-primary",
  neutral: "border-s-4 border-s-line-strong"
};
const isNew = (p) => p.variant !== void 0 || p.compact !== void 0 || p.status !== void 0 || p.selectable !== void 0 || p.href !== void 0 || p.loading !== void 0;
function Card(props) {
  const { variant, compact, status, selectable, selected, onSelectedChange, href, loading, skeletonLines = 3, className, children, onClick, onKeyDown, ...rest } = props;
  const { t } = useLaf();
  if (!isNew(props)) {
    return /* @__PURE__ */ jsx("div", { className: cn("card", className), onClick, onKeyDown, ...rest, children });
  }
  const interactive = !!onClick || !!selectable;
  const classes = cn(
    "group/card relative flex min-w-0 flex-col rounded-md text-fg",
    variantClass[variant ?? "default"],
    status && accentClass[status],
    compact ? "gap-2 p-3" : "gap-4 p-4",
    (interactive || href) && "cursor-pointer outline-none transition-colors hover:border-line-strong hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50 motion-reduce:transition-none",
    selected && "border-primary bg-primary-light",
    className
  );
  const body = loading ? /* @__PURE__ */ jsx("div", { className: "grid gap-2", role: "status", "aria-label": t.components.dashboard.card.loading, children: Array.from({ length: skeletonLines }, (_, i) => /* @__PURE__ */ jsx(Skeleton, { className: i === 0 ? "h-5 w-1/2" : i === skeletonLines - 1 ? "w-2/3" : "w-full" }, i)) }) : children;
  if (href) {
    return /* @__PURE__ */ jsx("a", { href, className: classes, "aria-busy": loading || void 0, onClick, children: body });
  }
  const activate = (e) => {
    if (selectable) onSelectedChange?.(!selected);
    if (onClick) onClick(e);
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      ...rest,
      className: classes,
      "aria-busy": loading || void 0,
      role: selectable ? "checkbox" : onClick ? "button" : rest.role,
      "aria-checked": selectable ? !!selected : void 0,
      tabIndex: interactive ? 0 : rest.tabIndex,
      onClick: interactive ? activate : void 0,
      onKeyDown: (e) => {
        onKeyDown?.(e);
        if (interactive && !e.defaultPrevented && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          activate(e);
        }
      },
      children: body
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("flex min-w-0 items-start justify-between gap-3", className), ...props });
}
function CardTitle({ as: Tag = "h3", className, ...props }) {
  return /* @__PURE__ */ jsx(Tag, { className: cn("m-0 min-w-0 text-sm font-semibold text-fg", className), ...props });
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx("p", { className: cn("m-0 text-xs text-muted", className), ...props });
}
function CardActions({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("ms-auto flex shrink-0 items-center gap-1.5", className), ...props });
}
function CardBody({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("min-w-0 flex-1", className), ...props });
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs text-muted", className), ...props });
}
function CardGrid({ min = "16rem", className, style, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn("grid gap-4", className),
      style: { gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}), 1fr))`, ...style },
      ...props
    }
  );
}
function ExpandableCard({ title, description, actions, open: openProp, defaultOpen = false, onOpenChange, headingLevel = 3, footer, children, variant = "default", ...props }) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const uid = React.useId();
  return /* @__PURE__ */ jsxs(Card, { variant, ...props, children: [
    /* @__PURE__ */ jsxs(CardHeader, { children: [
      /* @__PURE__ */ jsx(CardTitle, { as: `h${headingLevel}`, className: "flex-1", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "aria-expanded": open,
          "aria-controls": `${uid}-body`,
          onClick: () => setOpen(!open),
          className: "flex w-full min-w-0 items-start gap-2 border-0 bg-transparent p-0 text-start font-[inherit] text-fg outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          children: [
            /* @__PURE__ */ jsx(ChevronDown, { "aria-hidden": true, className: cn("mt-0.5 size-4 shrink-0 text-muted transition-transform motion-reduce:transition-none", !open && "-rotate-90 rtl:rotate-90") }),
            /* @__PURE__ */ jsx("span", { className: "min-w-0", children: title })
          ]
        }
      ) }),
      actions && /* @__PURE__ */ jsx(CardActions, { children: actions })
    ] }),
    description && /* @__PURE__ */ jsx(CardDescription, { className: "-mt-2 ps-6", children: description }),
    /* @__PURE__ */ jsxs("div", { id: `${uid}-body`, hidden: !open, children: [
      open && /* @__PURE__ */ jsx(CardBody, { children }),
      open && footer && /* @__PURE__ */ jsx(CardFooter, { className: "mt-3", children: footer })
    ] })
  ] });
}
export {
  Card,
  CardActions,
  CardBody,
  CardDescription,
  CardFooter,
  CardGrid,
  CardHeader,
  CardTitle,
  ExpandableCard
};
//# sourceMappingURL=card.js.map