"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var toolbar_exports = {};
__export(toolbar_exports, {
  Toolbar: () => Toolbar,
  ToolbarActions: () => ToolbarActions,
  ToolbarBulk: () => ToolbarBulk,
  ToolbarContent: () => ToolbarContent,
  ToolbarDivider: () => ToolbarDivider,
  ToolbarFilterChips: () => ToolbarFilterChips,
  ToolbarGroup: () => ToolbarGroup,
  ToolbarItem: () => ToolbarItem,
  ToolbarSpacer: () => ToolbarSpacer
});
module.exports = __toCommonJS(toolbar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_content = require("../messages/content.en.cjs");
var import_button = require("./button.cjs");
var import_extras = require("./extras.cjs");
var import_action_bar = require("./action-bar.cjs");
const lafDefaults = { content: import_content.contentEn };
const FOCUSABLE = 'a[href],button,input:not([type="hidden"]),select,textarea,[role="button"],[role="combobox"],[role="radio"],[role="switch"],[role="checkbox"],[role="tab"],[tabindex]';
const TEXT_ENTRY = 'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]),textarea,select,[contenteditable="true"]';
function navigable(root) {
  return [...root.querySelectorAll(FOCUSABLE)].filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-disabled") !== "true" && !el.closest("[hidden],[aria-hidden='true']") && el.closest('[role="toolbar"]') === root
  );
}
function Toolbar({ className, sticky, selectedCount = 0, bulkActions, onClearSelection, labels, children, onKeyDown, ...props }) {
  const isToolbar = !!props["aria-label"] || !!props["aria-labelledby"];
  const bulk = selectedCount > 0;
  const keyDown = (e) => {
    onKeyDown?.(e);
    const root = e.currentTarget;
    if (!isToolbar || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target;
    if (!root.contains(target) || target.closest('[role="toolbar"]') !== root || target.matches(TEXT_ENTRY)) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const items = navigable(root);
    const i = items.indexOf(target.closest(FOCUSABLE) ?? target);
    if (i < 0) return;
    const rtl = getComputedStyle(root).direction === "rtl";
    const step = e.key === "ArrowRight" ? rtl ? -1 : 1 : e.key === "ArrowLeft" ? rtl ? 1 : -1 : 0;
    const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + step + items.length) % items.length;
    e.preventDefault();
    items[next]?.focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      role: isToolbar ? "toolbar" : void 0,
      className: (0, import_cn.cn)("toolbar", sticky && "sticky top-0 z-10 border-b border-line bg-[var(--bg)] py-2", bulk && "bg-primary-light", className),
      onKeyDown: keyDown,
      ...props,
      children: [
        bulk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolbarBulk, { count: selectedCount, onClear: onClearSelection, labels, children: bulkActions }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { hidden: bulk, className: "contents [&[hidden]]:hidden", children })
      ]
    }
  );
}
function ToolbarContent({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex w-full min-w-0 flex-wrap items-center gap-2.5", className), ...props });
}
function ToolbarGroup({ variant, align, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      "data-variant": variant,
      className: (0, import_cn.cn)(
        "flex min-w-0 flex-wrap items-center gap-2",
        (variant === "pagination" || align === "end") && "ms-auto",
        variant === "pagination" && "[&_.pagination]:p-0",
        className
      ),
      ...props
    }
  );
}
function ToolbarItem({ grow, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex min-w-0 items-center", grow && "min-w-56 flex-1", className), ...props });
}
function ToolbarSpacer({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: (0, import_cn.cn)("flex-1", className), ...props });
}
function ToolbarDivider({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "separator", "aria-orientation": "vertical", className: (0, import_cn.cn)("h-5 w-px shrink-0 self-center bg-line", className), ...props });
}
function ToolbarActions({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_action_bar.ActionBar, { className: (0, import_cn.cn)("min-w-0 flex-1", className), ...props });
}
function ToolbarFilterChips({ filters, onRemove, onClearAll, className, labels }) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const m = t.components.content.toolbar;
  if (filters.length === 0) return null;
  const groups = /* @__PURE__ */ new Map();
  for (const f of filters) groups.set(f.category ?? "", [...groups.get(f.category ?? "") ?? [], f]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": labels?.activeFilters ?? m.activeFilters, className: (0, import_cn.cn)("flex w-full flex-wrap items-center gap-x-4 gap-y-2", className), children: [
    [...groups].map(([category, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: category ? "group" : void 0, "aria-label": category || void 0, className: "flex flex-wrap items-center gap-1.5", children: [
      category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "text-xs text-muted", children: category }),
      list.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Chip, { onRemove: onRemove ? () => onRemove(f) : void 0, removeLabel: (labels?.removeFilter ?? m.removeFilter)(f.label), children: f.label }, f.id))
    ] }, category)),
    onClearAll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", onClick: onClearAll, children: labels?.clearAll ?? m.clearAll })
  ] });
}
function ToolbarBulk({ count, onClear, children, className, labels }) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const m = t.components.content.toolbar;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex w-full min-w-0 flex-wrap items-center gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "status", className: "me-1 text-sm font-medium text-fg", children: (labels?.selected ?? m.selected)(count) }),
    children,
    onClear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", className: "ms-auto", onClick: onClear, children: labels?.clearSelection ?? m.clearSelection })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Toolbar,
  ToolbarActions,
  ToolbarBulk,
  ToolbarContent,
  ToolbarDivider,
  ToolbarFilterChips,
  ToolbarGroup,
  ToolbarItem,
  ToolbarSpacer
});
//# sourceMappingURL=toolbar.cjs.map