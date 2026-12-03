"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { contentEn } from "../messages/content.en.js";
import { Button } from "./button.js";
import { Chip } from "./extras.js";
import { ActionBar } from "./action-bar.js";
const lafDefaults = { content: contentEn };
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
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: isToolbar ? "toolbar" : void 0,
      className: cn("toolbar", sticky && "sticky top-0 z-10 border-b border-line bg-[var(--bg)] py-2", bulk && "bg-primary-light", className),
      onKeyDown: keyDown,
      ...props,
      children: [
        bulk && /* @__PURE__ */ jsx(ToolbarBulk, { count: selectedCount, onClear: onClearSelection, labels, children: bulkActions }),
        /* @__PURE__ */ jsx("div", { hidden: bulk, className: "contents [&[hidden]]:hidden", children })
      ]
    }
  );
}
function ToolbarContent({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("flex w-full min-w-0 flex-wrap items-center gap-2.5", className), ...props });
}
function ToolbarGroup({ variant, align, className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-variant": variant,
      className: cn(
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
  return /* @__PURE__ */ jsx("div", { className: cn("flex min-w-0 items-center", grow && "min-w-56 flex-1", className), ...props });
}
function ToolbarSpacer({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "aria-hidden": true, className: cn("flex-1", className), ...props });
}
function ToolbarDivider({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { role: "separator", "aria-orientation": "vertical", className: cn("h-5 w-px shrink-0 self-center bg-line", className), ...props });
}
function ToolbarActions({ className, ...props }) {
  return /* @__PURE__ */ jsx(ActionBar, { className: cn("min-w-0 flex-1", className), ...props });
}
function ToolbarFilterChips({ filters, onRemove, onClearAll, className, labels }) {
  const { t } = useLafDefaults(lafDefaults);
  const m = t.components.content.toolbar;
  if (filters.length === 0) return null;
  const groups = /* @__PURE__ */ new Map();
  for (const f of filters) groups.set(f.category ?? "", [...groups.get(f.category ?? "") ?? [], f]);
  return /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": labels?.activeFilters ?? m.activeFilters, className: cn("flex w-full flex-wrap items-center gap-x-4 gap-y-2", className), children: [
    [...groups].map(([category, list]) => /* @__PURE__ */ jsxs("div", { role: category ? "group" : void 0, "aria-label": category || void 0, className: "flex flex-wrap items-center gap-1.5", children: [
      category && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "text-xs text-muted", children: category }),
      list.map((f) => /* @__PURE__ */ jsx(Chip, { onRemove: onRemove ? () => onRemove(f) : void 0, removeLabel: (labels?.removeFilter ?? m.removeFilter)(f.label), children: f.label }, f.id))
    ] }, category)),
    onClearAll && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: onClearAll, children: labels?.clearAll ?? m.clearAll })
  ] });
}
function ToolbarBulk({ count, onClear, children, className, labels }) {
  const { t } = useLafDefaults(lafDefaults);
  const m = t.components.content.toolbar;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex w-full min-w-0 flex-wrap items-center gap-2", className), children: [
    /* @__PURE__ */ jsx("span", { role: "status", className: "me-1 text-sm font-medium text-fg", children: (labels?.selected ?? m.selected)(count) }),
    children,
    onClear && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "ms-auto", onClick: onClear, children: labels?.clearSelection ?? m.clearSelection })
  ] });
}
export {
  Toolbar,
  ToolbarActions,
  ToolbarBulk,
  ToolbarContent,
  ToolbarDivider,
  ToolbarFilterChips,
  ToolbarGroup,
  ToolbarItem,
  ToolbarSpacer
};
//# sourceMappingURL=toolbar.js.map