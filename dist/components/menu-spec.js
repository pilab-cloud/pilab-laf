"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { cn } from "../cn.js";
const itemCls = "dropdown-item flex items-center gap-2 outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg data-[disabled]:opacity-50";
function MenuSpecItems({ items }) {
  return /* @__PURE__ */ jsx(Fragment, { children: items.map((it, i) => {
    switch (it.type) {
      case "separator":
        return /* @__PURE__ */ jsx(DropdownPrimitive.Separator, { className: "dropdown-sep" }, `sep-${i}`);
      case "label":
        return /* @__PURE__ */ jsx(DropdownPrimitive.Label, { className: "dropdown-label", children: it.label }, `lbl-${i}`);
      case "checkbox":
        return /* @__PURE__ */ jsxs(DropdownPrimitive.CheckboxItem, { checked: it.checked, onCheckedChange: it.onCheckedChange, className: itemCls, children: [
          /* @__PURE__ */ jsx("span", { className: "flex size-4 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "size-4", "aria-hidden": true }) }) }),
          it.label
        ] }, it.id);
      case "radio":
        return /* @__PURE__ */ jsx(DropdownPrimitive.RadioGroup, { onValueChange: it.onValueChange, children: it.options.map((o) => /* @__PURE__ */ jsxs(DropdownPrimitive.RadioItem, { value: o.value, className: itemCls, children: [
          /* @__PURE__ */ jsx("span", { className: "flex size-4 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "size-4", "aria-hidden": true }) }) }),
          o.label
        ] }, o.value)) }, it.id);
      case "submenu":
        return /* @__PURE__ */ jsxs(DropdownPrimitive.Sub, { children: [
          /* @__PURE__ */ jsxs(DropdownPrimitive.SubTrigger, { className: itemCls, children: [
            it.icon,
            it.label
          ] }),
          /* @__PURE__ */ jsx(DropdownPrimitive.Portal, { children: /* @__PURE__ */ jsx(DropdownPrimitive.SubContent, { className: "dropdown-menu relative! top-auto! start-auto! z-40 min-w-40", children: /* @__PURE__ */ jsx(MenuSpecItems, { items: it.items }) }) })
        ] }, it.id);
      default:
        return /* @__PURE__ */ jsxs(
          DropdownPrimitive.Item,
          {
            disabled: !!it.disabled,
            title: typeof it.disabled === "string" ? it.disabled : void 0,
            onSelect: () => it.onSelect(),
            className: cn(itemCls, it.danger && "danger"),
            children: [
              it.icon && /* @__PURE__ */ jsx("span", { className: "flex size-4 items-center justify-center [&>svg]:size-4", children: it.icon }),
              /* @__PURE__ */ jsx("span", { className: "flex-1", children: it.label }),
              it.shortcut && /* @__PURE__ */ jsx("kbd", { className: "ms-4 text-xs text-muted", children: it.shortcut })
            ]
          },
          it.id
        );
    }
  }) });
}
function PointMenu({
  x,
  y,
  items,
  onClose,
  label
}) {
  return /* @__PURE__ */ jsxs(DropdownPrimitive.Root, { open: true, onOpenChange: (o) => !o && onClose(), modal: false, children: [
    /* @__PURE__ */ jsx(DropdownPrimitive.Trigger, { asChild: true, children: /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "pointer-events-none fixed size-0", style: { left: x, top: y } }) }),
    /* @__PURE__ */ jsx(DropdownPrimitive.Portal, { children: /* @__PURE__ */ jsx(
      DropdownPrimitive.Content,
      {
        "aria-label": label,
        align: "start",
        sideOffset: 0,
        onCloseAutoFocus: (e) => e.preventDefault(),
        className: "dropdown-menu relative! top-auto! start-auto! z-30 min-w-48",
        children: /* @__PURE__ */ jsx(MenuSpecItems, { items })
      }
    ) })
  ] });
}
export {
  MenuSpecItems,
  PointMenu
};
//# sourceMappingURL=menu-spec.js.map