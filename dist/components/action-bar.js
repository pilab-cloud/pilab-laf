"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { MenuSpecItems } from "./menu-spec.js";
const btn = "btn btn-ghost btn-sm shrink-0";
function Menu({ trigger, items, aria }) {
  return /* @__PURE__ */ jsxs(DropdownPrimitive.Root, { children: [
    /* @__PURE__ */ jsx(DropdownPrimitive.Trigger, { className: btn, "aria-label": aria, children: trigger }),
    /* @__PURE__ */ jsx(DropdownPrimitive.Portal, { children: /* @__PURE__ */ jsx(DropdownPrimitive.Content, { align: "end", sideOffset: 4, className: "dropdown-menu relative! top-auto! start-auto! z-30 min-w-48", children: /* @__PURE__ */ jsx(MenuSpecItems, { items }) }) })
  ] });
}
function BarItem({ it }) {
  switch (it.type) {
    case "separator":
      return /* @__PURE__ */ jsx("span", { role: "separator", "aria-orientation": "vertical", className: "mx-1 h-5 w-px shrink-0 bg-line" });
    case "label":
      return /* @__PURE__ */ jsx("span", { className: "shrink-0 px-1 text-xs text-muted", children: it.label });
    case "checkbox":
      return /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": it.checked, className: cn(btn, it.checked && "bg-primary-light"), onClick: () => it.onCheckedChange(!it.checked), children: it.label });
    case "radio":
      return /* @__PURE__ */ jsx("span", { role: "group", className: "flex shrink-0 gap-0.5", children: it.options.map((o) => /* @__PURE__ */ jsx("button", { type: "button", className: btn, "aria-pressed": false, onClick: () => it.onValueChange(o.value), children: o.label }, o.value)) });
    case "submenu":
      return /* @__PURE__ */ jsx(Menu, { items: it.items, trigger: /* @__PURE__ */ jsxs(Fragment, { children: [
        it.icon,
        it.label
      ] }) });
    default:
      return /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: cn(btn, it.danger && "text-danger"),
          disabled: !!it.disabled,
          title: typeof it.disabled === "string" ? it.disabled : void 0,
          onClick: () => it.onSelect(),
          children: [
            it.icon,
            it.label
          ]
        }
      );
  }
}
const keyOf = (it, i) => "id" in it ? it.id : `${it.type}-${i}`;
function ActionBar({ items, label, className, labels }) {
  const actions = labels?.actions ?? "Actions";
  const ref = React.useRef(null);
  const widths = React.useRef([]);
  const moreW = React.useRef(0);
  const [visible, setVisible] = React.useState(items.length);
  const measure = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll("[data-ab]").forEach((c) => {
      widths.current[Number(c.dataset.ab)] = c.offsetWidth;
    });
    const more = el.querySelector("[data-ab-more]");
    if (more) moreW.current = more.offsetWidth;
    const avail = el.clientWidth;
    const total = widths.current.slice(0, items.length).reduce((a, b) => a + b + 4, 0);
    if (total <= avail || avail === 0) return setVisible(items.length);
    let used = moreW.current + 4;
    let n = 0;
    for (; n < items.length; n++) {
      used += (widths.current[n] ?? 0) + 4;
      if (used > avail) break;
    }
    setVisible(n);
  }, [items.length]);
  React.useLayoutEffect(() => {
    widths.current = [];
    setVisible(items.length);
  }, [items]);
  React.useLayoutEffect(() => {
    measure();
  });
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setVisible(items.length));
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);
  const shown = items.slice(0, visible);
  const hidden = items.slice(visible);
  return /* @__PURE__ */ jsxs("div", { ref, role: "toolbar", "aria-label": label, className: cn("flex min-w-0 items-center gap-1 overflow-hidden", className), children: [
    shown.map((it, i) => /* @__PURE__ */ jsx("span", { "data-ab": i, className: "flex shrink-0 items-center", children: /* @__PURE__ */ jsx(BarItem, { it }) }, keyOf(it, i))),
    hidden.length > 0 && /* @__PURE__ */ jsx("span", { "data-ab-more": true, className: "ms-auto flex shrink-0", children: /* @__PURE__ */ jsx(Menu, { aria: actions, trigger: /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(MoreHorizontal, { className: "size-4", "aria-hidden": true }),
      actions
    ] }), items: hidden }) })
  ] });
}
export {
  ActionBar
};
//# sourceMappingURL=action-bar.js.map