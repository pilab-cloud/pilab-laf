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
var feedback_exports = {};
__export(feedback_exports, {
  Skeleton: () => Skeleton,
  Spinner: () => Spinner,
  ToastProvider: () => ToastProvider,
  useToast: () => useToast,
  useToasts: () => useToasts
});
module.exports = __toCommonJS(feedback_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_dashboard = require("../messages/dashboard.en.cjs");
function Spinner({
  size = "md",
  label: labelProp,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const label = labelProp ?? laf.loading;
  const sizing = size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-5";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { role: "status", className: (0, import_cn.cn)("inline-flex", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Loader2, { className: (0, import_cn.cn)("animate-spin text-primary motion-reduce:animate-none", sizing), "aria-hidden": true }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: label })
  ] });
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      "aria-hidden": true,
      className: (0, import_cn.cn)("h-4 animate-pulse rounded-sm bg-muted-bg motion-reduce:animate-none", className),
      ...props
    }
  );
}
const toastIcon = {
  success: { Icon: import_lucide_react.CheckCircle2, className: "text-ok" },
  error: { Icon: import_lucide_react.XCircle, className: "text-danger" },
  warning: { Icon: import_lucide_react.AlertTriangle, className: "text-warn" },
  info: { Icon: import_lucide_react.Info, className: "text-primary" }
};
const ToastContext = React.createContext(null);
function useToasts() {
  return useToast();
}
function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
const toastDefaults = { dashboard: import_dashboard.dashboardEn };
const positionClass = {
  "bottom-end": "end-4 bottom-4 flex-col",
  "bottom-start": "start-4 bottom-4 flex-col",
  "top-end": "end-4 top-4 flex-col-reverse",
  "top-start": "start-4 top-4 flex-col-reverse"
};
function ToastView({ item, onDismiss }) {
  const tone = item.tone ?? "info";
  const duration = item.duration ?? (tone === "error" ? 8e3 : 4e3);
  const [paused, setPaused] = React.useState(false);
  const { t } = (0, import_i18n.useLafDefaults)(toastDefaults);
  React.useEffect(() => {
    if (paused || duration === 0) return;
    const t2 = window.setTimeout(() => onDismiss(item.id), duration);
    return () => window.clearTimeout(t2);
  }, [paused, duration, item.id, onDismiss]);
  const { Icon, className } = toastIcon[tone];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: "toast pointer-events-auto",
      role: tone === "error" ? "alert" : "status",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: (0, import_cn.cn)("size-4 shrink-0", className), "aria-hidden": true }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block", children: item.title }),
          item.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 block text-xs text-muted", children: item.description })
        ] }),
        item.action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "font-medium text-primary hover:underline",
            onClick: () => {
              item.action.onClick();
              onDismiss(item.id);
            },
            children: item.action.label
          }
        ),
        item.dismissible !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": t.components.dashboard.toast.dismiss, className: "shrink-0 border-0 bg-transparent p-0.5 text-muted hover:text-fg", onClick: () => onDismiss(item.id), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
      ]
    }
  );
}
function ToastProvider(props) {
  const parent = React.useContext(ToastContext);
  return parent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: props.children }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastProviderRoot, { ...props });
}
function ToastProviderRoot({
  children,
  max = 5,
  position = "bottom-end",
  label
}) {
  const { t } = (0, import_i18n.useLafDefaults)(toastDefaults);
  const [items, setItems] = React.useState([]);
  const nextId = React.useRef(0);
  const closers = React.useRef(/* @__PURE__ */ new Map());
  const dismiss = React.useCallback((id) => {
    setItems((list) => list.filter((t2) => t2.id !== id));
    const cb = closers.current.get(id);
    closers.current.delete(id);
    cb?.();
  }, []);
  const dismissAll = React.useCallback(() => {
    setItems([]);
    const all = [...closers.current.values()];
    closers.current.clear();
    all.forEach((cb) => cb?.());
  }, []);
  const toast = React.useCallback((options) => {
    const id = ++nextId.current;
    closers.current.set(id, options.onClose);
    setItems((list) => [...list, { ...options, id }]);
    return id;
  }, []);
  const value = React.useMemo(() => ({ toast, dismiss, dismissAll }), [toast, dismiss, dismissAll]);
  const visible = items.slice(0, Math.max(1, max));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToastContext.Provider, { value, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "region", "aria-label": label ?? t.components.dashboard.toast.region, className: (0, import_cn.cn)("pointer-events-none fixed z-50 flex w-80 max-w-[calc(100vw-2rem)] gap-2", positionClass[position]), children: visible.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastView, { item, onDismiss: dismiss }, item.id)) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Skeleton,
  Spinner,
  ToastProvider,
  useToast,
  useToasts
});
//# sourceMappingURL=feedback.cjs.map