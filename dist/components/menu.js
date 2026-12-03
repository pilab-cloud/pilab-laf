"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import * as ContextPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";
import { cn } from "../cn.js";
import { Kbd } from "./more.js";
const contentCls = "dropdown-menu relative! top-auto! start-auto! z-50 min-w-48";
const itemCls = "dropdown-item cursor-default outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50";
function MenuShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsx(Kbd, { className: cn("ms-auto", className), ...props });
}
function disabledProps(d) {
  return d ? { disabled: true, title: typeof d === "string" ? d : void 0 } : {};
}
function renderItems(P, items) {
  const X = P;
  return items.map((it, i) => {
    const key = "id" in it && it.id || `${it.type}-${i}`;
    switch (it.type) {
      case "separator":
        return /* @__PURE__ */ jsx(X.Separator, { className: "dropdown-sep" }, key);
      case "label":
        return /* @__PURE__ */ jsx(X.Label, { className: "dropdown-label", children: it.label }, key);
      case "checkbox":
        return /* @__PURE__ */ jsxs(X.CheckboxItem, { className: cn(itemCls, "relative ps-8"), checked: it.checked, onCheckedChange: it.onCheckedChange, ...disabledProps(it.disabled), children: [
          /* @__PURE__ */ jsx(X.ItemIndicator, { className: "absolute start-3 inline-flex", children: /* @__PURE__ */ jsx(Check, { className: "size-3.5", "aria-hidden": true }) }),
          it.label
        ] }, key);
      case "radio":
        return /* @__PURE__ */ jsx(X.RadioGroup, { value: it.value, onValueChange: it.onValueChange, children: it.options.map((o) => /* @__PURE__ */ jsxs(X.RadioItem, { value: o.value, className: cn(itemCls, "relative ps-8"), children: [
          /* @__PURE__ */ jsx(X.ItemIndicator, { className: "absolute start-3.5 inline-flex", children: /* @__PURE__ */ jsx(Circle, { className: "size-2 fill-current", "aria-hidden": true }) }),
          o.label
        ] }, o.value)) }, key);
      case "submenu":
        return /* @__PURE__ */ jsxs(X.Sub, { children: [
          /* @__PURE__ */ jsxs(X.SubTrigger, { className: itemCls, ...disabledProps(it.disabled), children: [
            it.icon,
            it.label,
            /* @__PURE__ */ jsx(ChevronRight, { className: "ms-auto size-3.5 rtl:rotate-180", "aria-hidden": true })
          ] }),
          /* @__PURE__ */ jsx(X.Portal, { children: /* @__PURE__ */ jsx(X.SubContent, { sideOffset: 2, alignOffset: -4, className: contentCls, children: renderItems(P, it.items) }) })
        ] }, key);
      default:
        return /* @__PURE__ */ jsxs(X.Item, { className: cn(itemCls, it.danger && "danger"), onSelect: () => it.onSelect(), ...disabledProps(it.disabled), children: [
          it.icon,
          it.label,
          it.shortcut && /* @__PURE__ */ jsx(MenuShortcut, { children: it.shortcut })
        ] }, key);
    }
  });
}
function Menu({
  items,
  trigger,
  align = "end",
  open,
  onOpenChange
}) {
  return /* @__PURE__ */ jsxs(DropdownPrimitive.Root, { open, onOpenChange, children: [
    /* @__PURE__ */ jsx(DropdownPrimitive.Trigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ jsx(DropdownPrimitive.Portal, { children: /* @__PURE__ */ jsx(DropdownPrimitive.Content, { align, sideOffset: 4, collisionPadding: 8, className: contentCls, children: renderItems(DropdownPrimitive, items) }) })
  ] });
}
function ContextMenuFor({ items, children, disabled }) {
  return /* @__PURE__ */ jsxs(ContextPrimitive.Root, { children: [
    /* @__PURE__ */ jsx(ContextPrimitive.Trigger, { asChild: true, disabled, children }),
    /* @__PURE__ */ jsx(ContextPrimitive.Portal, { children: /* @__PURE__ */ jsx(ContextPrimitive.Content, { collisionPadding: 8, className: contentCls, children: renderItems(ContextPrimitive, items) }) })
  ] });
}
export {
  ContextMenuFor,
  Menu,
  MenuShortcut
};
//# sourceMappingURL=menu.js.map