"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useLaf } from "../i18n.js";
import { cn } from "../cn.js";
import { Tooltip, TooltipProvider } from "./overlay.js";
import { Alert } from "./alerts.js";
const badgeClass = {
  neutral: "",
  ok: "badge-ok",
  warn: "badge-warn",
  danger: "badge-danger",
  primary: "badge-primary"
};
function Badge({
  tone = "neutral",
  plain,
  className,
  children
}) {
  return /* @__PURE__ */ jsx("span", { className: cn("badge", badgeClass[tone], plain && "plain", className), children });
}
function Avatar({
  name,
  src,
  size = "md",
  className
}) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  const sizing = size === "sm" ? "size-5 text-[0.625rem]" : size === "lg" ? "size-10 text-base" : "";
  return /* @__PURE__ */ jsx("span", { className: cn("avatar", sizing, className), title: name, role: "img", "aria-label": name, children: src ? /* @__PURE__ */ jsx("img", { src, alt: "", className: "size-full rounded-[inherit] object-cover" }) : initials });
}
import { Card } from "./card.js";
function Panel({
  title,
  actions,
  children,
  className,
  bodyClassName,
  headingLevel = 3
}) {
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ jsxs("section", { className: cn("panel", className), children: [
    (title || actions) && /* @__PURE__ */ jsxs("header", { className: "panel-head", children: [
      /* @__PURE__ */ jsx(Heading, { className: "panel-title", children: title }),
      actions
    ] }),
    /* @__PURE__ */ jsx("div", { className: cn("panel-body", bodyClassName), children })
  ] });
}
function Stat({
  label,
  value,
  delta,
  down
}) {
  return /* @__PURE__ */ jsxs("div", { className: "stat", children: [
    /* @__PURE__ */ jsx("div", { className: "stat-label", children: label }),
    /* @__PURE__ */ jsx("div", { className: "stat-value", children: value }),
    delta && /* @__PURE__ */ jsx("div", { className: cn("stat-delta", down && "down"), children: delta })
  ] });
}
function StatGrid({ children }) {
  return /* @__PURE__ */ jsx("div", { className: "stat-grid", children });
}
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /* @__PURE__ */ jsxs("div", { className: "empty", children: [
    icon,
    /* @__PURE__ */ jsx("h3", { children: title }),
    description && /* @__PURE__ */ jsx("p", { children: description }),
    action
  ] });
}
function TruncatedText({ children, text, className }) {
  const ref = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const full = text ?? (typeof children === "string" ? children : void 0);
  const span = /* @__PURE__ */ jsx("span", { ref, className: cn("block min-w-0 truncate", className), children: children ?? text });
  if (full === void 0) return span;
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsx(Tooltip, { content: full, open, onOpenChange: (o) => setOpen(o && !!ref.current && ref.current.scrollWidth > ref.current.clientWidth), children: span }) });
}
function Breadcrumb({
  items,
  maxItems,
  label,
  separator
}) {
  const { t: laf } = useLaf();
  const [expanded, setExpanded] = React.useState(false);
  const collapsed = !expanded && maxItems !== void 0 && maxItems >= 2 && items.length > maxItems;
  const hidden = collapsed ? items.length - (maxItems - 1) : 0;
  const entry = (it, i) => {
    const isCurrent = it.current ?? i === items.length - 1;
    const children = /* @__PURE__ */ jsxs(Fragment, { children: [
      it.icon,
      /* @__PURE__ */ jsx(TruncatedText, { text: it.label, className: "max-w-64" })
    ] });
    const cls = "inline-flex min-w-0 items-center gap-1.5";
    const aria = isCurrent ? { "aria-current": "page" } : {};
    if (it.render) return it.render({ className: cls, children, href: it.href, onClick: it.onClick, ...aria });
    if (it.href || it.onClick) {
      return /* @__PURE__ */ jsx("a", { href: it.href, onClick: it.onClick, className: cn(cls, isCurrent && "text-fg"), ...aria, children });
    }
    return /* @__PURE__ */ jsx("span", { className: cn(cls, isCurrent ? "text-fg" : "text-muted"), ...aria, children });
  };
  return /* @__PURE__ */ jsx("nav", { className: cn("breadcrumb flex-wrap", separator !== void 0 && "[&>span]:before:content-none"), "aria-label": label ?? laf.breadcrumb, children: items.map((it, i) => {
    if (collapsed && i > 0 && i <= hidden) {
      return i === 1 ? /* @__PURE__ */ jsxs("span", { children: [
        separator !== void 0 && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "me-1.5 text-subtle", children: separator }),
        /* @__PURE__ */ jsx("button", { type: "button", "aria-label": laf.showHiddenLevels(hidden), onClick: () => setExpanded(true), className: "border-0 bg-transparent p-0 text-muted", children: "\u2026" })
      ] }, "more") : null;
    }
    const key = `${i}-${it.label}`;
    return i === 0 ? /* @__PURE__ */ jsx(React.Fragment, { children: entry(it, i) }, key) : /* @__PURE__ */ jsxs("span", { className: "inline-flex min-w-0 items-center", children: [
      separator !== void 0 && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "me-1.5 text-subtle", children: separator }),
      entry(it, i)
    ] }, key);
  }) });
}
function PageHead({
  title,
  description,
  actions,
  breadcrumb
}) {
  return /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
    breadcrumb && /* @__PURE__ */ jsx("div", { className: "mb-2", children: breadcrumb }),
    /* @__PURE__ */ jsxs("div", { className: "page-head !mb-0", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { children: title }),
        description && /* @__PURE__ */ jsx("p", { children: description })
      ] }),
      actions && /* @__PURE__ */ jsx("div", { className: "flex gap-2.5", children: actions })
    ] })
  ] });
}
export {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Card,
  EmptyState,
  PageHead,
  Panel,
  Stat,
  StatGrid,
  TruncatedText
};
//# sourceMappingURL=display.js.map