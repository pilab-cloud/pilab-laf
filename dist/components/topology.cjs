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
var topology_exports = {};
__export(topology_exports, {
  TopologyGraphFlow: () => TopologyGraphFlow,
  layoutLayers: () => layoutLayers
});
module.exports = __toCommonJS(topology_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("@xyflow/react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_button = require("./button.cjs");
const defaults = {
  graph: "Topology graph",
  list: "Topology list",
  showList: "List view",
  showGraph: "Graph view",
  connections: "Connections"
};
const toneCls = { ok: "border-ok", warn: "border-warn", danger: "border-danger" };
function layoutLayers(nodes, edges, gap = { x: 200, y: 90 }) {
  const depth = new Map(nodes.map((n) => [n.id, 0]));
  for (let pass = 0; pass < nodes.length; pass++) {
    let changed = false;
    for (const e of edges) {
      const d = (depth.get(e.from) ?? 0) + 1;
      if (depth.has(e.to) && d > depth.get(e.to) && d < nodes.length) {
        depth.set(e.to, d);
        changed = true;
      }
    }
    if (!changed) break;
  }
  const rows = /* @__PURE__ */ new Map();
  return new Map(
    nodes.map((n) => {
      const d = depth.get(n.id) ?? 0;
      const r = rows.get(d) ?? 0;
      rows.set(d, r + 1);
      return [n.id, { x: n.x ?? d * gap.x, y: n.y ?? r * gap.y }];
    })
  );
}
function Inner({ nodes, edges, label, height = 320, selectedId, onSelect, minimap = true, labels, className }) {
  const l = { ...defaults, ...labels };
  const [asList, setAsList] = React.useState(false);
  const [hover, setHover] = React.useState(null);
  const focus = hover ?? selectedId ?? null;
  const neighbours = React.useMemo(() => {
    const s = /* @__PURE__ */ new Set();
    if (focus) {
      s.add(focus);
      for (const e of edges) {
        if (e.from === focus) s.add(e.to);
        if (e.to === focus) s.add(e.from);
      }
    }
    return s;
  }, [focus, edges]);
  const pos = React.useMemo(() => layoutLayers(nodes, edges), [nodes, edges]);
  const rfNodes = nodes.map((n) => ({
    id: n.id,
    position: pos.get(n.id),
    data: { label: n.label },
    selected: n.id === selectedId,
    className: (0, import_cn.cn)("rounded-md border bg-surface px-2 py-1 text-xs text-fg", n.tone ? toneCls[n.tone] : "border-line", focus && !neighbours.has(n.id) && "opacity-40")
  }));
  const rfEdges = edges.map((e) => ({
    id: `${e.from}->${e.to}`,
    source: e.from,
    target: e.to,
    style: { opacity: focus && !(e.from === focus || e.to === focus) ? 0.2 : 1 }
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("overflow-hidden rounded-lg border border-line bg-surface", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end border-b border-line px-2 py-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-pressed": asList, onClick: () => setAsList((v) => !v), children: asList ? l.showGraph : l.showList }) }),
    asList ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-label": l.list, className: "grid gap-1 p-3 text-sm", children: nodes.map((n) => {
      const out = edges.filter((e) => e.from === n.id).map((e) => nodes.find((x) => x.id === e.to)?.label ?? e.to);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-current": n.id === selectedId || void 0, className: "text-primary hover:underline", onClick: () => onSelect?.(n.id), children: n.label }),
        out.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-muted", children: [
          " ",
          "\u2192 ",
          out.join(", ")
        ] })
      ] }, n.id);
    }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": label ?? l.graph, style: { height }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      import_react.ReactFlow,
      {
        nodes: rfNodes,
        edges: rfEdges,
        fitView: true,
        nodesConnectable: false,
        nodesDraggable: false,
        onNodeClick: (_, n) => onSelect?.(n.id),
        onNodeMouseEnter: (_, n) => setHover(n.id),
        onNodeMouseLeave: () => setHover(null),
        proOptions: { hideAttribution: true },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Background, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Controls, { showInteractive: false }),
          minimap && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.MiniMap, { pannable: true, zoomable: true })
        ]
      }
    ) })
  ] });
}
function TopologyGraphFlow(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.ReactFlowProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inner, { ...props }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TopologyGraphFlow,
  layoutLayers
});
//# sourceMappingURL=topology.cjs.map