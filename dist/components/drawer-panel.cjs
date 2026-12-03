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
var drawer_panel_exports = {};
__export(drawer_panel_exports, {
  DrawerPanel: () => DrawerPanel,
  InlineDrawer: () => InlineDrawer
});
module.exports = __toCommonJS(drawer_panel_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_frame_context = require("./frame-context.cjs");
const STEP = 16;
const STEP_LARGE = 64;
function DrawerPanel({
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  placement: placementProp = "end",
  mode = "push",
  title,
  icon,
  actions,
  footer,
  size: sizeProp,
  defaultSize = 360,
  onSizeChange,
  minSize = 240,
  maxSize = 640,
  resizable,
  collapsible,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  closable = true,
  manageFocus,
  labels,
  className,
  children
}) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const placement = placementProp === "left" ? "start" : placementProp === "right" ? "end" : placementProp;
  const bottom = placement === "bottom";
  const narrow = (0, import_frame_context.useMediaQuery)(import_frame_context.NARROW_QUERY);
  const overlay = mode === "overlay" || narrow;
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const [collapsed, setCollapsed] = (0, import_utils.useControllableState)({ value: collapsedProp, defaultValue: defaultCollapsed, onChange: onCollapsedChange });
  const [size, setSize] = (0, import_utils.useControllableState)({ value: sizeProp, defaultValue: defaultSize, onChange: onSizeChange });
  const clamp = (n) => Math.min(maxSize, Math.max(minSize, n));
  const titleId = React.useId();
  const ref = React.useRef(null);
  const wasOpen = React.useRef(open);
  const opener = React.useRef(null);
  React.useEffect(() => {
    if (!manageFocus) return;
    if (open && !wasOpen.current) {
      opener.current = document.activeElement;
      ref.current?.focus();
    } else if (!open && wasOpen.current) {
      opener.current?.focus?.();
    }
    wasOpen.current = open;
  }, [open, manageFocus]);
  const drag = React.useRef(null);
  const isRtl = () => !!ref.current && getComputedStyle(ref.current).direction === "rtl";
  const grow = (dx, dy) => {
    if (bottom) return -dy;
    const towardStart = isRtl() ? dx : -dx;
    return placement === "end" ? towardStart : -towardStart;
  };
  const onKeyDown = (e) => {
    const step = e.shiftKey ? STEP_LARGE : STEP;
    const outward = bottom ? "ArrowUp" : placement === "end" !== isRtl() ? "ArrowLeft" : "ArrowRight";
    const inward = bottom ? "ArrowDown" : outward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
    if (e.key === outward) setSize(clamp(size + step));
    else if (e.key === inward) setSize(clamp(size - step));
    else if (e.key === "Home") setSize(minSize);
    else if (e.key === "End") setSize(maxSize);
    else return;
    e.preventDefault();
  };
  if (!open) return null;
  const CollapseIcon = bottom ? collapsed ? import_lucide_react.ChevronsUp : import_lucide_react.ChevronsDown : placement === "end" !== !!collapsed ? import_lucide_react.ChevronsRight : import_lucide_react.ChevronsLeft;
  const toggle = collapsible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: () => setCollapsed(!collapsed), "aria-expanded": !collapsed, "aria-label": collapsed ? l.expandPanel : l.collapsePanel, className: "popup-close", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapseIcon, { "aria-hidden": true, className: (0, import_cn.cn)("size-4", !bottom && "rtl:rotate-180") }) });
  const edge = bottom ? "border-t" : placement === "end" ? "border-s" : "border-e";
  const where = bottom ? "inset-x-0 bottom-0" : placement === "end" ? "inset-y-0 end-0" : "inset-y-0 start-0";
  const surface = overlay ? "bg-menu shadow-[0_16px_32px_rgba(0,0,0,0.5)]" : "bg-[rgba(12,12,16,0.72)] backdrop-blur-md";
  const base = (0, import_cn.cn)("flex min-h-0 min-w-0 shrink-0 flex-col border-line-strong outline-none", edge, surface, overlay ? (0, import_cn.cn)("absolute z-20", where) : "relative", placement === "start" && "order-first");
  if (collapsed) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { ref, tabIndex: -1, "aria-label": title, className: (0, import_cn.cn)(base, bottom ? "h-10 flex-row items-center gap-2 px-3" : "w-10 items-center py-2", className), children: [
      toggle,
      bottom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate text-sm text-muted", children: title })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "aside",
    {
      ref,
      tabIndex: -1,
      "aria-labelledby": titleId,
      "data-placement": placement,
      style: { "--drawer-size": `${clamp(size)}px` },
      onKeyDown: (e) => {
        if (manageFocus && closable && e.key === "Escape" && !e.defaultPrevented) setOpen(false);
      },
      className: (0, import_cn.cn)(base, bottom ? "h-(--drawer-size) max-h-full w-full" : "w-(--drawer-size) max-w-full", className),
      children: [
        resizable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            role: "separator",
            tabIndex: 0,
            "aria-orientation": bottom ? "horizontal" : "vertical",
            "aria-label": l.resizePanel,
            "aria-valuemin": minSize,
            "aria-valuemax": maxSize,
            "aria-valuenow": clamp(size),
            onKeyDown,
            onPointerDown: (e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, size: clamp(size) };
            },
            onPointerMove: (e) => {
              const d = drag.current;
              if (d) setSize(clamp(d.size + grow(e.clientX - d.x, e.clientY - d.y)));
            },
            onPointerUp: () => drag.current = null,
            onPointerCancel: () => drag.current = null,
            className: (0, import_cn.cn)(
              "absolute z-10 touch-none outline-none hover:bg-primary-light focus-visible:bg-primary-light focus-visible:ring-2 focus-visible:ring-primary/50",
              bottom ? "inset-x-0 -top-1 h-2 cursor-row-resize" : (0, import_cn.cn)("inset-y-0 w-2 cursor-col-resize", placement === "end" ? "-start-1" : "-end-1")
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex shrink-0 items-center gap-2 border-b border-line px-4 py-3", children: [
          icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex shrink-0 text-muted", children: icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: titleId, className: "min-w-0 flex-1 truncate text-base font-semibold text-fg", children: title }),
          actions,
          toggle,
          closable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: () => setOpen(false), "aria-label": l.closePanel, className: "popup-close", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { "aria-hidden": true, className: "size-4" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-0 flex-1 overflow-auto px-4 py-3 text-sm text-muted", children }),
        footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex shrink-0 justify-end gap-2.5 border-t border-line px-4 py-3", children: footer })
      ]
    }
  );
}
const InlineDrawer = DrawerPanel;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DrawerPanel,
  InlineDrawer
});
//# sourceMappingURL=drawer-panel.cjs.map