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
var action_bar_exports = {};
__export(action_bar_exports, {
  ActionBar: () => ActionBar
});
module.exports = __toCommonJS(action_bar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DropdownPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_menu_spec = require("./menu-spec.cjs");
const btn = "btn btn-ghost btn-sm shrink-0";
function Menu({ trigger, items, aria }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.Root, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Trigger, { className: btn, "aria-label": aria, children: trigger }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.Content, { align: "end", sideOffset: 4, className: "dropdown-menu relative! top-auto! start-auto! z-30 min-w-48", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_menu_spec.MenuSpecItems, { items }) }) })
  ] });
}
function BarItem({ it }) {
  switch (it.type) {
    case "separator":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "separator", "aria-orientation": "vertical", className: "mx-1 h-5 w-px shrink-0 bg-line" });
    case "label":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "shrink-0 px-1 text-xs text-muted", children: it.label });
    case "checkbox":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-pressed": it.checked, className: (0, import_cn.cn)(btn, it.checked && "bg-primary-light"), onClick: () => it.onCheckedChange(!it.checked), children: it.label });
    case "radio":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "group", className: "flex shrink-0 gap-0.5", children: it.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: btn, "aria-pressed": false, onClick: () => it.onValueChange(o.value), children: o.label }, o.value)) });
    case "submenu":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { items: it.items, trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        it.icon,
        it.label
      ] }) });
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: (0, import_cn.cn)(btn, it.danger && "text-danger"),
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref, role: "toolbar", "aria-label": label, className: (0, import_cn.cn)("flex min-w-0 items-center gap-1 overflow-hidden", className), children: [
    shown.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-ab": i, className: "flex shrink-0 items-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarItem, { it }) }, keyOf(it, i))),
    hidden.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-ab-more": true, className: "ms-auto flex shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { aria: actions, trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MoreHorizontal, { className: "size-4", "aria-hidden": true }),
      actions
    ] }), items: hidden }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionBar
});
//# sourceMappingURL=action-bar.cjs.map