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
var card_exports = {};
__export(card_exports, {
  Card: () => Card,
  CardActions: () => CardActions,
  CardBody: () => CardBody,
  CardDescription: () => CardDescription,
  CardFooter: () => CardFooter,
  CardGrid: () => CardGrid,
  CardHeader: () => CardHeader,
  CardTitle: () => CardTitle,
  ExpandableCard: () => ExpandableCard
});
module.exports = __toCommonJS(card_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_dashboard = require("../messages/dashboard.en.cjs");
var import_utils = require("../utils.cjs");
var import_feedback = require("./feedback.cjs");
const lafDefaults = { dashboard: import_dashboard.dashboardEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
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
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("card", className), onClick, onKeyDown, ...rest, children });
  }
  const interactive = !!onClick || !!selectable;
  const classes = (0, import_cn.cn)(
    "group/card relative flex min-w-0 flex-col rounded-md text-fg",
    variantClass[variant ?? "default"],
    status && accentClass[status],
    compact ? "gap-2 p-3" : "gap-4 p-4",
    (interactive || href) && "cursor-pointer outline-none transition-colors hover:border-line-strong hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50 motion-reduce:transition-none",
    selected && "border-primary bg-primary-light",
    className
  );
  const body = loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-2", role: "status", "aria-label": t.components.dashboard.card.loading, children: Array.from({ length: skeletonLines }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: i === 0 ? "h-5 w-1/2" : i === skeletonLines - 1 ? "w-2/3" : "w-full" }, i)) }) : children;
  if (href) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, className: classes, "aria-busy": loading || void 0, onClick, children: body });
  }
  const activate = (e) => {
    if (selectable) onSelectedChange?.(!selected);
    if (onClick) onClick(e);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex min-w-0 items-start justify-between gap-3", className), ...props });
}
function CardTitle({ as: Tag = "h3", className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: (0, import_cn.cn)("m-0 min-w-0 text-sm font-semibold text-fg", className), ...props });
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: (0, import_cn.cn)("m-0 text-xs text-muted", className), ...props });
}
function CardActions({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("ms-auto flex shrink-0 items-center gap-1.5", className), ...props });
}
function CardBody({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("min-w-0 flex-1", className), ...props });
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs text-muted", className), ...props });
}
function CardGrid({ min = "16rem", className, style, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: (0, import_cn.cn)("grid gap-4", className),
      style: { gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}), 1fr))`, ...style },
      ...props
    }
  );
}
function ExpandableCard({ title, description, actions, open: openProp, defaultOpen = false, onOpenChange, headingLevel = 3, footer, children, variant = "default", ...props }) {
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const uid = React.useId();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { variant, ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { as: `h${headingLevel}`, className: "flex-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          "aria-expanded": open,
          "aria-controls": `${uid}-body`,
          onClick: () => setOpen(!open),
          className: "flex w-full min-w-0 items-start gap-2 border-0 bg-transparent p-0 text-start font-[inherit] text-fg outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { "aria-hidden": true, className: (0, import_cn.cn)("mt-0.5 size-4 shrink-0 text-muted transition-transform motion-reduce:transition-none", !open && "-rotate-90 rtl:rotate-90") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0", children: title })
          ]
        }
      ) }),
      actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardActions, { children: actions })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { className: "-mt-2 ps-6", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: `${uid}-body`, hidden: !open, children: [
      open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardBody, { children }),
      open && footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFooter, { className: "mt-3", children: footer })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Card,
  CardActions,
  CardBody,
  CardDescription,
  CardFooter,
  CardGrid,
  CardHeader,
  CardTitle,
  ExpandableCard
});
//# sourceMappingURL=card.cjs.map