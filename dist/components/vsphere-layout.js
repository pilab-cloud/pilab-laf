"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { PanelLeft } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useControllableState } from "../utils.js";
import { useLaf } from "../i18n.js";
import { Panel } from "./display.js";
import { Drawer, DrawerContent, DrawerTrigger, SplitPane } from "./extras.js";
import { DefinitionList } from "./helpers.js";
import { ActionBar } from "./action-bar.js";
import { ObjectIcon } from "./object-icon.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./overlay.js";
import { StatusDot } from "./primitives.js";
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
  const { t: laf, format } = useLaf();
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
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-1", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between gap-2 text-sm", children: [
      /* @__PURE__ */ jsx("span", { className: "font-medium text-fg", children: label }),
      /* @__PURE__ */ jsx("span", { className: "font-mono text-xs text-muted", children: format.percent(usedPct / 100) })
    ] }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        role: "img",
        "aria-label": `${label}: ${text}`,
        className: "flex h-2.5 overflow-hidden rounded-sm bg-muted-bg",
        children: [
          /* @__PURE__ */ jsx("span", { className: cn("h-full", tone), style: { width: `${usedPct}%` }, "data-segment": "used" }),
          resPct > 0 && /* @__PURE__ */ jsx(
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
    /* @__PURE__ */ jsx("div", { "aria-hidden": true, className: "text-xs text-muted", children: text })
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
  const { t: laf } = useLaf();
  const l = { summary: laf.vsSummary, monitor: laf.vsMonitor, configure: laf.vsConfigure, ...labelsProp };
  const [tab, setTab] = useControllableState({ value: tabProp, defaultValue: defaultTab, onChange: onTabChange });
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-4", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsx(ObjectIcon, { kind, state, size: 20 }),
      /* @__PURE__ */ jsx("h1", { className: "min-w-0 text-xl font-semibold text-fg", children: name }),
      statusLabel && /* @__PURE__ */ jsx(StatusDot, { tone: statusTone, label: statusLabel }),
      actions && actions.length > 0 && /* @__PURE__ */ jsx("div", { className: "ms-auto", children: /* @__PURE__ */ jsx(ActionBar, { items: actions, label: actionsLabel ?? name }) })
    ] }),
    /* @__PURE__ */ jsxs(Tabs, { value: tab, onValueChange: setTab, children: [
      /* @__PURE__ */ jsxs(TabsList, { children: [
        /* @__PURE__ */ jsx(TabsTrigger, { value: "summary", children: l.summary }),
        monitor !== void 0 && /* @__PURE__ */ jsx(TabsTrigger, { value: "monitor", children: l.monitor }),
        configure !== void 0 && /* @__PURE__ */ jsx(TabsTrigger, { value: "configure", children: l.configure })
      ] }),
      /* @__PURE__ */ jsxs(TabsContent, { value: "summary", className: "grid gap-4 pt-4", children: [
        facts && /* @__PURE__ */ jsx(DefinitionList, { items: facts }),
        cards && /* @__PURE__ */ jsx("div", { className: "grid gap-4 md:grid-cols-2", children: cards.map((c) => /* @__PURE__ */ jsx(Panel, { title: c.title, headingLevel: 2, children: c.content }, c.id)) })
      ] }),
      monitor !== void 0 && /* @__PURE__ */ jsx(TabsContent, { value: "monitor", className: "pt-4", children: monitor }),
      configure !== void 0 && /* @__PURE__ */ jsx(TabsContent, { value: "configure", className: "pt-4", children: configure })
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
  const { t: laf } = useLaf();
  const mqNarrow = useNarrow();
  const narrow = narrowProp ?? mqNarrow;
  const [drawer, setDrawer] = React.useState(false);
  const treeTitle = treeLabel ?? laf.vsInventoryTree;
  const main = bottom ? /* @__PURE__ */ jsx(
    SplitPane,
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
      start: /* @__PURE__ */ jsx("div", { className: "p-4", children }),
      end: /* @__PURE__ */ jsx("div", { role: "region", "aria-label": bottomLabel ?? laf.vsRecentTasks, className: "h-full", children: bottom })
    }
  ) : /* @__PURE__ */ jsx("div", { className: "h-full overflow-auto p-4", children });
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full min-h-0 flex-col", className), children: [
    top,
    /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: narrow ? /* @__PURE__ */ jsxs("div", { className: "flex h-full min-h-0 flex-col", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center border-b border-line px-2 py-1", children: /* @__PURE__ */ jsxs(Drawer, { open: drawer, onOpenChange: setDrawer, children: [
        /* @__PURE__ */ jsx(DrawerTrigger, { className: "btn btn-ghost btn-sm", "aria-label": treeTitle, children: /* @__PURE__ */ jsx(PanelLeft, { className: "size-4", "aria-hidden": true }) }),
        /* @__PURE__ */ jsx(DrawerContent, { title: treeTitle, width: "sm", children: /* @__PURE__ */ jsx("div", { onClickCapture: (e) => e.target.closest('[role="treeitem"]') && setDrawer(false), children: tree }) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: main })
    ] }) : /* @__PURE__ */ jsx(
      SplitPane,
      {
        collapsible: true,
        label: treeTitle,
        persistKey: persistKey && `${persistKey}:tree`,
        defaultSize: defaultTreeSize,
        min: 160,
        max: 600,
        className: "h-full rounded-none border-0",
        start: /* @__PURE__ */ jsx("nav", { "aria-label": treeTitle, className: "h-full p-1", children: tree }),
        end: main
      }
    ) })
  ] });
}
export {
  CapacityBar,
  InventoryLayout,
  ObjectPage
};
//# sourceMappingURL=vsphere-layout.js.map