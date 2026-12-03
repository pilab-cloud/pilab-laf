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
var menu_spec_exports = {};
__export(menu_spec_exports, {
  MenuSpecItems: () => MenuSpecItems,
  PointMenu: () => PointMenu
});
module.exports = __toCommonJS(menu_spec_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DropdownPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
const itemCls = "dropdown-item flex items-center gap-2 outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg data-[disabled]:opacity-50";
function MenuSpecItems({ items }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: items.map((it, i) => {
    switch (it.type) {
      case "separator":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Separator, { className: "dropdown-sep" }, `sep-${i}`);
      case "label":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Label, { className: "dropdown-label", children: it.label }, `lbl-${i}`);
      case "checkbox":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.CheckboxItem, { checked: it.checked, onCheckedChange: it.onCheckedChange, className: itemCls, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-4 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "size-4", "aria-hidden": true }) }) }),
          it.label
        ] }, it.id);
      case "radio":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.RadioGroup, { onValueChange: it.onValueChange, children: it.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.RadioItem, { value: o.value, className: itemCls, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-4 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "size-4", "aria-hidden": true }) }) }),
          o.label
        ] }, o.value)) }, it.id);
      case "submenu":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.Sub, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.SubTrigger, { className: itemCls, children: [
            it.icon,
            it.label
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.SubContent, { className: "dropdown-menu relative! top-auto! start-auto! z-40 min-w-40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSpecItems, { items: it.items }) }) })
        ] }, it.id);
      default:
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          DropdownPrimitive.Item,
          {
            disabled: !!it.disabled,
            title: typeof it.disabled === "string" ? it.disabled : void 0,
            onSelect: () => it.onSelect(),
            className: (0, import_cn.cn)(itemCls, it.danger && "danger"),
            children: [
              it.icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-4 items-center justify-center [&>svg]:size-4", children: it.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1", children: it.label }),
              it.shortcut && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { className: "ms-4 text-xs text-muted", children: it.shortcut })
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.Root, { open: true, onOpenChange: (o) => !o && onClose(), modal: false, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "pointer-events-none fixed size-0", style: { left: x, top: y } }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      DropdownPrimitive.Content,
      {
        "aria-label": label,
        align: "start",
        sideOffset: 0,
        onCloseAutoFocus: (e) => e.preventDefault(),
        className: "dropdown-menu relative! top-auto! start-auto! z-30 min-w-48",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSpecItems, { items })
      }
    ) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MenuSpecItems,
  PointMenu
});
//# sourceMappingURL=menu-spec.cjs.map