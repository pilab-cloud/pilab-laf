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
var menu_exports = {};
__export(menu_exports, {
  ContextMenuFor: () => ContextMenuFor,
  Menu: () => Menu,
  MenuShortcut: () => MenuShortcut
});
module.exports = __toCommonJS(menu_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DropdownPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var ContextPrimitive = __toESM(require("@radix-ui/react-context-menu"), 1);
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_more = require("./more.cjs");
const contentCls = "dropdown-menu relative! top-auto! start-auto! z-50 min-w-48";
const itemCls = "dropdown-item cursor-default outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg data-[disabled]:pointer-events-none data-[disabled]:opacity-50";
function MenuShortcut({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_more.Kbd, { className: (0, import_cn.cn)("ms-auto", className), ...props });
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
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.Separator, { className: "dropdown-sep" }, key);
      case "label":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.Label, { className: "dropdown-label", children: it.label }, key);
      case "checkbox":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(X.CheckboxItem, { className: (0, import_cn.cn)(itemCls, "relative ps-8"), checked: it.checked, onCheckedChange: it.onCheckedChange, ...disabledProps(it.disabled), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.ItemIndicator, { className: "absolute start-3 inline-flex", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "size-3.5", "aria-hidden": true }) }),
          it.label
        ] }, key);
      case "radio":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.RadioGroup, { value: it.value, onValueChange: it.onValueChange, children: it.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(X.RadioItem, { value: o.value, className: (0, import_cn.cn)(itemCls, "relative ps-8"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.ItemIndicator, { className: "absolute start-3.5 inline-flex", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Circle, { className: "size-2 fill-current", "aria-hidden": true }) }),
          o.label
        ] }, o.value)) }, key);
      case "submenu":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(X.Sub, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(X.SubTrigger, { className: itemCls, ...disabledProps(it.disabled), children: [
            it.icon,
            it.label,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "ms-auto size-3.5 rtl:rotate-180", "aria-hidden": true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X.SubContent, { sideOffset: 2, alignOffset: -4, className: contentCls, children: renderItems(P, it.items) }) })
        ] }, key);
      default:
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(X.Item, { className: (0, import_cn.cn)(itemCls, it.danger && "danger"), onSelect: () => it.onSelect(), ...disabledProps(it.disabled), children: [
          it.icon,
          it.label,
          it.shortcut && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuShortcut, { children: it.shortcut })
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.Root, { open, onOpenChange, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Trigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Content, { align, sideOffset: 4, collisionPadding: 8, className: contentCls, children: renderItems(DropdownPrimitive, items) }) })
  ] });
}
function ContextMenuFor({ items, children, disabled }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContextPrimitive.Root, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Trigger, { asChild: true, disabled, children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Content, { collisionPadding: 8, className: contentCls, children: renderItems(ContextPrimitive, items) }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ContextMenuFor,
  Menu,
  MenuShortcut
});
//# sourceMappingURL=menu.cjs.map