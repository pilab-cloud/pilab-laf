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
var tree_exports = {};
__export(tree_exports, {
  treeDragAdapter: () => treeDragAdapter
});
module.exports = __toCommonJS(tree_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_core = require("@dnd-kit/core");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
const DropContext = React.createContext({ overId: null, position: "inside" });
function positionOf(e) {
  const { over, active } = e;
  if (!over) return { overId: null, position: "inside" };
  const rect = active.rect.current.translated;
  const mid = rect ? rect.top + rect.height / 2 : over.rect.top + over.rect.height / 2;
  const rel = (mid - over.rect.top) / Math.max(over.rect.height, 1);
  return { overId: String(over.id), position: rel < 0.25 ? "before" : rel > 0.75 ? "after" : "inside" };
}
function Root({ children, selectedIds, onMove }) {
  const sensors = (0, import_core.useSensors)((0, import_core.useSensor)(import_core.PointerSensor, { activationConstraint: { distance: 6 } }));
  const [drop, setDrop] = React.useState({ overId: null, position: "inside" });
  const last = React.useRef(drop);
  const update = (e) => {
    const next = positionOf(e);
    last.current = next;
    setDrop((d) => d.overId === next.overId && d.position === next.position ? d : next);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_core.DndContext,
    {
      sensors,
      onDragMove: update,
      onDragOver: update,
      onDragEnd: ({ active, over }) => {
        const { position } = last.current;
        setDrop({ overId: null, position: "inside" });
        if (!over || over.id === active.id) return;
        const id = String(active.id);
        const ids = selectedIds.includes(id) ? selectedIds : [id];
        if (ids.includes(String(over.id))) return;
        onMove(ids, String(over.id), position);
      },
      onDragCancel: () => setDrop({ overId: null, position: "inside" }),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropContext.Provider, { value: drop, children })
    }
  );
}
const Row = React.forwardRef(function DndTreeRow({ className, ...props }, ref) {
  const id = props["data-tree-id"];
  const drag = (0, import_core.useDraggable)({ id });
  const drop = (0, import_core.useDroppable)({ id });
  const state = React.useContext(DropContext);
  const over = state.overId === id && !drag.isDragging;
  const merged = (el) => {
    drag.setNodeRef(el);
    drop.setNodeRef(el);
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      ...props,
      ...drag.listeners,
      ref: merged,
      className: (0, import_cn.cn)(
        className,
        drag.isDragging && "opacity-50",
        over && state.position === "inside" && "bg-primary-light",
        over && state.position === "before" && "shadow-[inset_0_2px_0_0_var(--primary)]",
        over && state.position === "after" && "shadow-[inset_0_-2px_0_0_var(--primary)]"
      )
    }
  );
});
const treeDragAdapter = { Root, Row };
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  treeDragAdapter
});
//# sourceMappingURL=tree.cjs.map