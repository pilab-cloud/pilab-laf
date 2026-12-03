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
var vsphere_layout_exports = {};
__export(vsphere_layout_exports, {
  CapacityBar: () => CapacityBar,
  InventoryLayout: () => InventoryLayout,
  ObjectPage: () => ObjectPage
});
module.exports = __toCommonJS(vsphere_layout_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_i18n = require("../i18n.cjs");
var import_display = require("./display.cjs");
var import_extras = require("./extras.cjs");
var import_helpers = require("./helpers.cjs");
var import_action_bar = require("./action-bar.cjs");
var import_object_icon = require("./object-icon.cjs");
var import_overlay = require("./overlay.cjs");
var import_primitives = require("./primitives.cjs");
function CapacityBar({
  label,
  used,
  reserved = 0,
  total,
  unit = "count",
  warnAt = 70,
  dangerAt = 90,
  labels: labelsProp,
  className
}) {
  const { t: laf, format } = (0, import_i18n.useLaf)();
  const l = { used: laf.vsUsed, reserved: laf.vsReserved, free: laf.vsFree, capacity: laf.vsCapacity, ...labelsProp };
  const fmt = (n) => unit === "bytes" ? format.bytes(n, { base: 1024 }) : unit === "frequency" ? format.frequency(n) : String(n);
  const safeTotal = total > 0 ? total : 1;
  const usedPct = Math.min(100, Math.max(0, used / safeTotal * 100));
  const resPct = Math.min(100 - usedPct, Math.max(0, reserved / safeTotal * 100));
  const free = Math.max(0, total - used - reserved);
  const tone = usedPct >= dangerAt ? "bg-danger" : usedPct >= warnAt ? "bg-warn" : "bg-ok";
  const text = [
    `${fmt(used)} ${l.used}`,
    reserved > 0 ? `${fmt(reserved)} ${l.reserved}` : void 0,
    `${fmt(free)} ${l.free}`,
    `${fmt(total)} ${l.capacity}`
  ].filter(Boolean).join(" \xB7 ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-1", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-baseline justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-fg", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs text-muted", children: format.percent(usedPct / 100) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        role: "img",
        "aria-label": `${label}: ${text}`,
        className: "flex h-2.5 overflow-hidden rounded-sm bg-muted-bg",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("h-full", tone), style: { width: `${usedPct}%` }, "data-segment": "used" }),
          resPct > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: "h-full bg-primary/40",
              style: { width: `${resPct}%` },
              "data-segment": "reserved"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: "text-xs text-muted", children: text })
  ] });
}
function ObjectPage({
  kind,
  state,
  name,
  statusLabel,
  statusTone,
  actions,
  actionsLabel,
  facts,
  cards,
  monitor,
  configure,
  tab: tabProp,
  defaultTab = "summary",
  onTabChange,
  labels: labelsProp,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const l = { summary: laf.vsSummary, monitor: laf.vsMonitor, configure: laf.vsConfigure, ...labelsProp };
  const [tab, setTab] = (0, import_utils.useControllableState)({ value: tabProp, defaultValue: defaultTab, onChange: onTabChange });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-4", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_object_icon.ObjectIcon, { kind, state, size: 20 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "min-w-0 text-xl font-semibold text-fg", children: name }),
      statusLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.StatusDot, { tone: statusTone, label: statusLabel }),
      actions && actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ms-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_action_bar.ActionBar, { items: actions, label: actionsLabel ?? name }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.Tabs, { value: tab, onValueChange: setTab, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.TabsList, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TabsTrigger, { value: "summary", children: l.summary }),
        monitor !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TabsTrigger, { value: "monitor", children: l.monitor }),
        configure !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TabsTrigger, { value: "configure", children: l.configure })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.TabsContent, { value: "summary", className: "grid gap-4 pt-4", children: [
        facts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.DefinitionList, { items: facts }),
        cards && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4 md:grid-cols-2", children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Panel, { title: c.title, headingLevel: 2, children: c.content }, c.id)) })
      ] }),
      monitor !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TabsContent, { value: "monitor", className: "pt-4", children: monitor }),
      configure !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.TabsContent, { value: "configure", className: "pt-4", children: configure })
    ] })
  ] });
}
const NARROW = "(max-width: 859px)";
function useNarrow() {
  return React.useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {
      };
      const mq = window.matchMedia(NARROW);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => typeof window !== "undefined" && !!window.matchMedia ? window.matchMedia(NARROW).matches : false,
    () => false
  );
}
function InventoryLayout({
  top,
  tree,
  treeLabel,
  children,
  bottom,
  bottomLabel,
  persistKey,
  narrow: narrowProp,
  defaultTreeSize = 280,
  defaultBottomSize = 220,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const mqNarrow = useNarrow();
  const narrow = narrowProp ?? mqNarrow;
  const [drawer, setDrawer] = React.useState(false);
  const treeTitle = treeLabel ?? laf.vsInventoryTree;
  const main = bottom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_extras.SplitPane,
    {
      orientation: "vertical",
      primary: "end",
      collapsible: true,
      label: bottomLabel ?? laf.vsRecentTasks,
      persistKey: persistKey && `${persistKey}:bottom`,
      defaultSize: defaultBottomSize,
      min: 80,
      max: 600,
      className: "h-full rounded-none border-0",
      start: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4", children }),
      end: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "region", "aria-label": bottomLabel ?? laf.vsRecentTasks, className: "h-full", children: bottom })
    }
  ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full overflow-auto p-4", children });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex h-full min-h-0 flex-col", className), children: [
    top,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-0 flex-1", children: narrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex h-full min-h-0 flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center border-b border-line px-2 py-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_extras.Drawer, { open: drawer, onOpenChange: setDrawer, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.DrawerTrigger, { className: "btn btn-ghost btn-sm", "aria-label": treeTitle, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.PanelLeft, { className: "size-4", "aria-hidden": true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.DrawerContent, { title: treeTitle, width: "sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClickCapture: (e) => e.target.closest('[role="treeitem"]') && setDrawer(false), children: tree }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-0 flex-1", children: main })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_extras.SplitPane,
      {
        collapsible: true,
        label: treeTitle,
        persistKey: persistKey && `${persistKey}:tree`,
        defaultSize: defaultTreeSize,
        min: 160,
        max: 600,
        className: "h-full rounded-none border-0",
        start: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": treeTitle, className: "h-full p-1", children: tree }),
        end: main
      }
    ) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CapacityBar,
  InventoryLayout,
  ObjectPage
});
//# sourceMappingURL=vsphere-layout.cjs.map