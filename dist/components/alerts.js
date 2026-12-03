"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AlertTriangle, CheckCircle2, ChevronDown, Info, Megaphone, X, XCircle } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { dashboardEn } from "../messages/dashboard.en.js";
import { useControllableState } from "../utils.js";
const lafDefaults = { dashboard: dashboardEn };
const useLaf = () => useLafDefaults(lafDefaults);
const canon = (t) => t === "error" ? "danger" : t === "warn" ? "warning" : t;
const icons = { info: Info, success: CheckCircle2, warning: AlertTriangle, danger: XCircle, neutral: Megaphone };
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
  const [open, setOpen] = useControllableState({ defaultValue: false });
  const uid = React.useId();
  const text = t.components.dashboard.alert;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("alert", toneClass[c], compact && "px-2.5 py-1.5 text-xs", inline && "mb-0! border-0 bg-transparent px-0 py-1", className),
      role: role ?? (c === "danger" || c === "warning" ? "alert" : "status"),
      children: [
        /* @__PURE__ */ jsx("span", { className: "alert-icon", children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": true }) }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
          title && /* @__PURE__ */ jsx("div", { className: "font-semibold", children: title }),
          description && /* @__PURE__ */ jsx("div", { className: cn(title && "mt-0.5", "text-fg/90"), children: description }),
          children && /* @__PURE__ */ jsx("div", { className: cn((title || description) && "mt-0.5"), children }),
          detail && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                "aria-expanded": open,
                "aria-controls": `${uid}-detail`,
                onClick: () => setOpen(!open),
                className: "mt-1 inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium text-inherit underline outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                children: [
                  /* @__PURE__ */ jsx(ChevronDown, { "aria-hidden": true, className: cn("size-3.5 transition-transform motion-reduce:transition-none", open && "rotate-180") }),
                  open ? text.hideDetails : text.showDetails
                ]
              }
            ),
            /* @__PURE__ */ jsx("div", { id: `${uid}-detail`, hidden: !open, className: "mt-1.5 text-fg/90", children: detail })
          ] }),
          actions && /* @__PURE__ */ jsx("div", { className: "mt-2 flex flex-wrap items-center gap-2", children: actions })
        ] }),
        onClose && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": closeLabel ?? t.dismiss, onClick: onClose, className: "shrink-0 border-0 bg-transparent p-0.5 text-inherit opacity-80 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-primary/50", children: /* @__PURE__ */ jsx(X, { className: "size-4", "aria-hidden": true }) })
      ]
    }
  );
}
function AlertGroup({ max, label, className, children }) {
  const { t } = useLaf();
  const [all, setAll] = React.useState(false);
  const items = React.Children.toArray(children);
  const limited = max !== void 0 && !all && items.length > max;
  return /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": label, className: cn("grid gap-2 [&_.alert]:mb-0", className), children: [
    limited ? items.slice(0, max) : items,
    max !== void 0 && items.length > max && /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setAll(!all), className: "justify-self-start border-0 bg-transparent p-0 text-xs font-medium text-primary hover:underline", children: all ? t.components.dashboard.alert.less : t.components.dashboard.alert.more(items.length - max) })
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
  return /* @__PURE__ */ jsxs("div", { role: c === "danger" ? "alert" : "status", className: cn("flex items-center gap-2.5 border-b px-4 py-2 text-sm", bannerTone[c], sticky && "sticky top-0 z-40", className), children: [
    /* @__PURE__ */ jsx(Icon, { className: "size-4 shrink-0", "aria-hidden": true }),
    /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1", children }),
    action,
    onDismiss && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": dismissLabel ?? t.dismiss, onClick: onDismiss, className: "opacity-80 hover:opacity-100", children: /* @__PURE__ */ jsx(X, { className: "size-4", "aria-hidden": true }) })
  ] });
}
export {
  Alert,
  AlertGroup,
  Banner
};
//# sourceMappingURL=alerts.js.map