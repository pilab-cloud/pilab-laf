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
var alerts_exports = {};
__export(alerts_exports, {
  Alert: () => Alert,
  AlertGroup: () => AlertGroup,
  Banner: () => Banner
});
module.exports = __toCommonJS(alerts_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_dashboard = require("../messages/dashboard.en.cjs");
var import_utils = require("../utils.cjs");
const lafDefaults = { dashboard: import_dashboard.dashboardEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
const canon = (t) => t === "error" ? "danger" : t === "warn" ? "warning" : t;
const icons = { info: import_lucide_react.Info, success: import_lucide_react.CheckCircle2, warning: import_lucide_react.AlertTriangle, danger: import_lucide_react.XCircle, neutral: import_lucide_react.Megaphone };
const toneClass = {
  info: "border-primary/35 bg-primary-light text-primary",
  success: "alert-success",
  warning: "alert-warning",
  danger: "alert-error",
  neutral: "border-line bg-muted-bg text-fg"
};
function Alert({ tone = "info", variant, title, description, actions, onClose, closeLabel, compact, inline, detail, role, className, children }) {
  const { t } = useLaf();
  const c = canon(variant ?? tone);
  const Icon = icons[c];
  const [open, setOpen] = (0, import_utils.useControllableState)({ defaultValue: false });
  const uid = React.useId();
  const text = t.components.dashboard.alert;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: (0, import_cn.cn)("alert", toneClass[c], compact && "px-2.5 py-1.5 text-xs", inline && "mb-0! border-0 bg-transparent px-0 py-1", className),
      role: role ?? (c === "danger" || c === "warning" ? "alert" : "status"),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "alert-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1", children: [
          title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold", children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)(title && "mt-0.5", "text-fg/90"), children: description }),
          children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)((title || description) && "mt-0.5"), children }),
          detail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                type: "button",
                "aria-expanded": open,
                "aria-controls": `${uid}-detail`,
                onClick: () => setOpen(!open),
                className: "mt-1 inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium text-inherit underline outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { "aria-hidden": true, className: (0, import_cn.cn)("size-3.5 transition-transform motion-reduce:transition-none", open && "rotate-180") }),
                  open ? text.hideDetails : text.showDetails
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `${uid}-detail`, hidden: !open, className: "mt-1.5 text-fg/90", children: detail })
          ] }),
          actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 flex flex-wrap items-center gap-2", children: actions })
        ] }),
        onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": closeLabel ?? t.dismiss, onClick: onClose, className: "shrink-0 border-0 bg-transparent p-0.5 text-inherit opacity-80 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-primary/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
      ]
    }
  );
}
function AlertGroup({ max, label, className, children }) {
  const { t } = useLaf();
  const [all, setAll] = React.useState(false);
  const items = React.Children.toArray(children);
  const limited = max !== void 0 && !all && items.length > max;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": label, className: (0, import_cn.cn)("grid gap-2 [&_.alert]:mb-0", className), children: [
    limited ? items.slice(0, max) : items,
    max !== void 0 && items.length > max && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: () => setAll(!all), className: "justify-self-start border-0 bg-transparent p-0 text-xs font-medium text-primary hover:underline", children: all ? t.components.dashboard.alert.less : t.components.dashboard.alert.more(items.length - max) })
  ] });
}
const bannerTone = {
  info: "border-primary/35 bg-primary-light text-primary",
  success: "border-ok-line bg-ok-bg text-ok",
  warning: "border-warn-line bg-warn-bg text-warn",
  danger: "border-danger-line bg-danger-bg text-danger",
  neutral: "border-line bg-muted-bg text-fg"
};
function Banner({
  tone = "info",
  action,
  onDismiss,
  dismissLabel,
  sticky,
  className,
  children
}) {
  const c = canon(tone);
  const Icon = icons[c];
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: c === "danger" ? "alert" : "status", className: (0, import_cn.cn)("flex items-center gap-2.5 border-b px-4 py-2 text-sm", bannerTone[c], sticky && "sticky top-0 z-40", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0", "aria-hidden": true }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 flex-1", children }),
    action,
    onDismiss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": dismissLabel ?? t.dismiss, onClick: onDismiss, className: "opacity-80 hover:opacity-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Alert,
  AlertGroup,
  Banner
});
//# sourceMappingURL=alerts.cjs.map