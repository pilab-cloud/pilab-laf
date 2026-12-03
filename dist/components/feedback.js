"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AlertTriangle, CheckCircle2, Info, Loader2, X, XCircle } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLaf, useLafDefaults } from "../i18n.js";
import { dashboardEn } from "../messages/dashboard.en.js";
function Spinner({
  size = "md",
  label: labelProp,
  className
}) {
  const { t: laf } = useLaf();
  const label = labelProp ?? laf.loading;
  const sizing = size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-5";
  return /* @__PURE__ */ jsxs("span", { role: "status", className: cn("inline-flex", className), children: [
    /* @__PURE__ */ jsx(Loader2, { className: cn("animate-spin text-primary motion-reduce:animate-none", sizing), "aria-hidden": true }),
    /* @__PURE__ */ jsx("span", { className: "sr-only", children: label })
  ] });
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "aria-hidden": true,
      className: cn("h-4 animate-pulse rounded-sm bg-muted-bg motion-reduce:animate-none", className),
      ...props
    }
  );
}
const toastIcon = {
  success: { Icon: CheckCircle2, className: "text-ok" },
  error: { Icon: XCircle, className: "text-danger" },
  warning: { Icon: AlertTriangle, className: "text-warn" },
  info: { Icon: Info, className: "text-primary" }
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
const toastDefaults = { dashboard: dashboardEn };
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
  const { t } = useLafDefaults(toastDefaults);
  React.useEffect(() => {
    if (paused || duration === 0) return;
    const t2 = window.setTimeout(() => onDismiss(item.id), duration);
    return () => window.clearTimeout(t2);
  }, [paused, duration, item.id, onDismiss]);
  const { Icon, className } = toastIcon[tone];
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "toast pointer-events-auto",
      role: tone === "error" ? "alert" : "status",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      children: [
        /* @__PURE__ */ jsx(Icon, { className: cn("size-4 shrink-0", className), "aria-hidden": true }),
        /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsx("span", { className: "block", children: item.title }),
          item.description && /* @__PURE__ */ jsx("span", { className: "mt-0.5 block text-xs text-muted", children: item.description })
        ] }),
        item.action && /* @__PURE__ */ jsx(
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
        item.dismissible !== false && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t.components.dashboard.toast.dismiss, className: "shrink-0 border-0 bg-transparent p-0.5 text-muted hover:text-fg", onClick: () => onDismiss(item.id), children: /* @__PURE__ */ jsx(X, { className: "size-4", "aria-hidden": true }) })
      ]
    }
  );
}
function ToastProvider(props) {
  const parent = React.useContext(ToastContext);
  return parent ? /* @__PURE__ */ jsx(Fragment, { children: props.children }) : /* @__PURE__ */ jsx(ToastProviderRoot, { ...props });
}
function ToastProviderRoot({
  children,
  max = 5,
  position = "bottom-end",
  label
}) {
  const { t } = useLafDefaults(toastDefaults);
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
  return /* @__PURE__ */ jsxs(ToastContext.Provider, { value, children: [
    children,
    /* @__PURE__ */ jsx("div", { role: "region", "aria-label": label ?? t.components.dashboard.toast.region, className: cn("pointer-events-none fixed z-50 flex w-80 max-w-[calc(100vw-2rem)] gap-2", positionClass[position]), children: visible.map((item) => /* @__PURE__ */ jsx(ToastView, { item, onDismiss: dismiss }, item.id)) })
  ] });
}
export {
  Skeleton,
  Spinner,
  ToastProvider,
  useToast,
  useToasts
};
//# sourceMappingURL=feedback.js.map