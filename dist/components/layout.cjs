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
var layout_exports = {};
__export(layout_exports, {
  DetailPage: () => DetailPage,
  FormFooter: () => FormFooter,
  FormPage: () => FormPage,
  FormSection: () => FormSection,
  MobileNav: () => MobileNav,
  SubNav: () => SubNav,
  TopBar: () => TopBar,
  UnsavedChangesDialog: () => UnsavedChangesDialog,
  useUnsavedChangesGuard: () => useUnsavedChangesGuard
});
module.exports = __toCommonJS(layout_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_ui = require("../messages/ui.en.cjs");
var import_button = require("./button.cjs");
var import_display = require("./display.cjs");
var import_extras = require("./extras.cjs");
var import_helpers = require("./helpers.cjs");
function useUnsavedChangesGuard(dirty) {
  const [queued, setQueued] = React.useState(null);
  React.useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
  const guard = React.useCallback(
    (action) => {
      if (!dirty) {
        action();
        return true;
      }
      setQueued(() => action);
      return false;
    },
    [dirty]
  );
  const confirm = React.useCallback(() => {
    const action = queued;
    setQueued(null);
    action?.();
  }, [queued]);
  const cancel = React.useCallback(() => setQueued(null), []);
  return { pending: queued !== null, dirty, guard, confirm, cancel };
}
function UnsavedChangesDialog({
  guard,
  title: titleProp,
  description: descriptionProp,
  confirmLabel: confirmLabelProp,
  cancelLabel: cancelLabelProp
}) {
  const u = (0, import_i18n.useLafDefaults)(lafDefaults).t.components.ui.unsavedChanges;
  const title = titleProp ?? u.title;
  const description = descriptionProp ?? u.description;
  const confirmLabel = confirmLabelProp ?? u.confirm;
  const cancelLabel = cancelLabelProp ?? u.cancel;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_helpers.ConfirmDialog,
    {
      open: guard.pending,
      onOpenChange: (o) => !o && guard.cancel(),
      title,
      description,
      confirmLabel,
      cancelLabel,
      onConfirm: guard.confirm
    }
  );
}
const lafDefaults = { ui: import_ui.uiEn };
function FormSection({
  title,
  description,
  columns = 2,
  children,
  className
}) {
  const id = React.useId();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { "aria-labelledby": `${id}-t`, className: (0, import_cn.cn)("grid gap-4 border-b border-line py-6 first:pt-0 last:border-b-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: `${id}-t`, className: "text-base font-semibold text-fg", children: title }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-0.5 text-sm text-muted", children: description })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("grid grid-cols-1 gap-4", columns === 2 && "md:grid-cols-2"), children })
  ] });
}
function FormFooter({
  onCancel,
  onSave,
  saveLabel: saveLabelProp,
  cancelLabel: cancelLabelProp,
  pending,
  dirty,
  guard,
  saveType = "button",
  sticky = true,
  children,
  className
}) {
  const f = (0, import_i18n.useLafDefaults)(lafDefaults).t.components.ui.formFooter;
  const saveLabel = saveLabelProp ?? f.save;
  const cancelLabel = cancelLabelProp ?? f.cancel;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: (0, import_cn.cn)(
        "flex items-center gap-2 border-t border-line bg-bg px-4 py-3",
        sticky && "sticky bottom-0 z-10",
        className
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 flex-1 text-sm text-muted", role: "status", children }),
        onCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", onClick: () => guard ? guard.guard(onCancel) : onCancel(), children: cancelLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { type: saveType, onClick: onSave, loading: pending, disabled: dirty === false, children: saveLabel })
      ]
    }
  );
}
function TopBar({
  logo,
  search,
  counters,
  notifications,
  userMenu,
  start,
  className,
  as: Tag = "header"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, { className: (0, import_cn.cn)("flex h-12 items-center gap-3 border-b border-line bg-surface px-3", className), children: [
    start,
    logo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex shrink-0 items-center font-semibold text-fg", children: logo }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto flex min-w-0 max-w-xl flex-1 items-center", children: search }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ms-auto flex items-center gap-1", children: [
      counters?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          onClick: c.onClick,
          "aria-label": `${c.label}: ${c.count}`,
          className: "btn btn-ghost btn-sm gap-1.5",
          children: [
            c.icon,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, children: c.count })
          ]
        },
        c.id
      )),
      notifications,
      userMenu
    ] })
  ] });
}
function DetailPage({
  breadcrumb,
  icon,
  title,
  status,
  actions,
  tabs,
  side,
  children,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-4", className), children: [
    breadcrumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Breadcrumb, { items: breadcrumb }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [
      icon,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "min-w-0 text-xl font-semibold text-fg", children: title }),
      status,
      actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ms-auto flex items-center gap-2", children: actions })
    ] }),
    tabs,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-4", side && "lg:grid-cols-[minmax(0,1fr)_20rem]"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0", children }),
      side && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", { className: "min-w-0", children: side })
    ] })
  ] });
}
function FormPage({
  breadcrumb,
  title,
  description,
  onSubmit,
  footer,
  children,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("mx-auto grid w-full max-w-3xl gap-4", className), children: [
    breadcrumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Breadcrumb, { items: breadcrumb }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-xl font-semibold text-fg", children: title }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 text-sm text-muted", children: description })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "form",
      {
        noValidate: true,
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit?.(e);
        },
        children: [
          children,
          footer
        ]
      }
    )
  ] });
}
function SubNav({
  groups,
  value,
  onSelect,
  label: labelProp,
  className
}) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const label = labelProp ?? t.components.ui.subNav.label;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": label, className: (0, import_cn.cn)("grid w-56 gap-4 text-sm", className), children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": g.label, children: [
    g.label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-1 px-2 text-[0.6875rem] tracking-wider text-subtle uppercase", "aria-hidden": true, children: g.label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "grid gap-0.5", children: g.items.map((it) => {
      const cls = (0, import_cn.cn)(
        "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-start text-muted hover:bg-hover hover:text-fg aria-[current=page]:bg-hover aria-[current=page]:text-fg",
        it.disabled && "pointer-events-none opacity-50"
      );
      const current = value === it.id ? "page" : void 0;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: it.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "a",
        {
          href: it.href,
          "aria-current": current,
          className: cls,
          onClick: (e) => {
            if (onSelect) {
              e.preventDefault();
              onSelect(it.id);
            }
          },
          children: [
            it.icon,
            it.label
          ]
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", "aria-current": current, disabled: it.disabled, className: cls, onClick: () => onSelect?.(it.id), children: [
        it.icon,
        it.label
      ] }) }, it.id);
    }) })
  ] }, g.id)) });
}
function MobileNav({
  children,
  title: titleProp,
  triggerLabel: triggerLabelProp,
  open,
  onOpenChange,
  className
}) {
  const m = (0, import_i18n.useLafDefaults)(lafDefaults).t.components.ui.mobileNav;
  const title = titleProp ?? m.title;
  const triggerLabel = triggerLabelProp ?? m.trigger;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_extras.Drawer, { open, onOpenChange, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.DrawerTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": triggerLabel, className: (0, import_cn.cn)("btn btn-ghost btn-sm min-[860px]:hidden", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Menu, { "aria-hidden": true }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.DrawerContent, { title, width: "sm", children })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DetailPage,
  FormFooter,
  FormPage,
  FormSection,
  MobileNav,
  SubNav,
  TopBar,
  UnsavedChangesDialog,
  useUnsavedChangesGuard
});
//# sourceMappingURL=layout.cjs.map