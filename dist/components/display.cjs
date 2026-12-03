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
var display_exports = {};
__export(display_exports, {
  Alert: () => import_alerts.Alert,
  Avatar: () => Avatar,
  Badge: () => Badge,
  Breadcrumb: () => Breadcrumb,
  Card: () => import_card.Card,
  EmptyState: () => EmptyState,
  PageHead: () => PageHead,
  Panel: () => Panel,
  Stat: () => Stat,
  StatGrid: () => StatGrid,
  TruncatedText: () => TruncatedText
});
module.exports = __toCommonJS(display_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_cn = require("../cn.cjs");
var import_overlay = require("./overlay.cjs");
var import_alerts = require("./alerts.cjs");
var import_card = require("./card.cjs");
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("badge", badgeClass[tone], plain && "plain", className), children });
}
function Avatar({
  name,
  src,
  size = "md",
  className
}) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  const sizing = size === "sm" ? "size-5 text-[0.625rem]" : size === "lg" ? "size-10 text-base" : "";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("avatar", sizing, className), title: name, role: "img", "aria-label": name, children: src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src, alt: "", className: "size-full rounded-[inherit] object-cover" }) : initials });
}
function Panel({
  title,
  actions,
  children,
  className,
  bodyClassName,
  headingLevel = 3
}) {
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: (0, import_cn.cn)("panel", className), children: [
    (title || actions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "panel-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, { className: "panel-title", children: title }),
      actions
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("panel-body", bodyClassName), children })
  ] });
}
function Stat({
  label,
  value,
  delta,
  down
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "stat", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stat-label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stat-value", children: value }),
    delta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("stat-delta", down && "down"), children: delta })
  ] });
}
function StatGrid({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stat-grid", children });
}
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "empty", children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
    description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description }),
    action
  ] });
}
function TruncatedText({ children, text, className }) {
  const ref = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const full = text ?? (typeof children === "string" ? children : void 0);
  const span = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { ref, className: (0, import_cn.cn)("block min-w-0 truncate", className), children: children ?? text });
  if (full === void 0) return span;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.Tooltip, { content: full, open, onOpenChange: (o) => setOpen(o && !!ref.current && ref.current.scrollWidth > ref.current.clientWidth), children: span }) });
}
function Breadcrumb({
  items,
  maxItems,
  label,
  separator
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const [expanded, setExpanded] = React.useState(false);
  const collapsed = !expanded && maxItems !== void 0 && maxItems >= 2 && items.length > maxItems;
  const hidden = collapsed ? items.length - (maxItems - 1) : 0;
  const entry = (it, i) => {
    const isCurrent = it.current ?? i === items.length - 1;
    const children = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      it.icon,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TruncatedText, { text: it.label, className: "max-w-64" })
    ] });
    const cls = "inline-flex min-w-0 items-center gap-1.5";
    const aria = isCurrent ? { "aria-current": "page" } : {};
    if (it.render) return it.render({ className: cls, children, href: it.href, onClick: it.onClick, ...aria });
    if (it.href || it.onClick) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: it.href, onClick: it.onClick, className: (0, import_cn.cn)(cls, isCurrent && "text-fg"), ...aria, children });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)(cls, isCurrent ? "text-fg" : "text-muted"), ...aria, children });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: (0, import_cn.cn)("breadcrumb flex-wrap", separator !== void 0 && "[&>span]:before:content-none"), "aria-label": label ?? laf.breadcrumb, children: items.map((it, i) => {
    if (collapsed && i > 0 && i <= hidden) {
      return i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
        separator !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "me-1.5 text-subtle", children: separator }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": laf.showHiddenLevels(hidden), onClick: () => setExpanded(true), className: "border-0 bg-transparent p-0 text-muted", children: "\u2026" })
      ] }, "more") : null;
    }
    const key = `${i}-${it.label}`;
    return i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: entry(it, i) }, key) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex min-w-0 items-center", children: [
      separator !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "me-1.5 text-subtle", children: separator }),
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6", children: [
    breadcrumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2", children: breadcrumb }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "page-head !mb-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
      ] }),
      actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2.5", children: actions })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
//# sourceMappingURL=display.cjs.map