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
var kanban_exports = {};
__export(kanban_exports, {
  KanbanBoard: () => KanbanBoard
});
module.exports = __toCommonJS(kanban_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_core = require("@dnd-kit/core");
var import_sortable = require("@dnd-kit/sortable");
var import_utilities = require("@dnd-kit/utilities");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
const layoutOf = (columns, cards) => {
  const out = {};
  columns.forEach((c) => out[c.id] = []);
  cards.forEach((c) => (out[c.columnId] ??= []).push(c.id));
  return out;
};
const locate = (layout, id) => {
  for (const col of Object.keys(layout)) {
    const index = layout[col].indexOf(id);
    if (index >= 0) return { col, index };
  }
  return null;
};
function relocate(layout, id, toCol, index) {
  const from = locate(layout, id);
  if (!from) return layout;
  const next = { ...layout, [from.col]: layout[from.col].filter((c) => c !== id) };
  const target = [...next[toCol] ?? []];
  target.splice(Math.max(0, Math.min(index, target.length)), 0, id);
  next[toCol] = target;
  return next;
}
const cssEscape = (s) => s.replace(/["\\]/g, "\\$&");
function CardView({
  card,
  lifted,
  children,
  onKeyDown
}) {
  const s = (0, import_sortable.useSortable)({ id: card.id });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "li",
    {
      ref: s.setNodeRef,
      "data-card-id": card.id,
      tabIndex: 0,
      "aria-roledescription": "card",
      "aria-grabbed": lifted || void 0,
      onKeyDown,
      ...s.listeners,
      style: { transform: import_utilities.CSS.Transform.toString(s.transform), transition: s.transition },
      className: (0, import_cn.cn)(
        "cursor-grab touch-none rounded-sm border border-line bg-surface p-2 text-sm text-fg outline-none focus-visible:ring-2 focus-visible:ring-primary",
        (s.isDragging || lifted) && "border-primary shadow-md",
        s.isDragging && "opacity-60"
      ),
      children
    }
  );
}
function ColumnView({ column, ids, children }) {
  const { t } = (0, import_i18n.useLaf)();
  const { setNodeRef, isOver } = (0, import_core.useDroppable)({ id: column.id });
  const over = column.wipLimit !== void 0 && ids.length > column.wipLimit;
  const headId = React.useId();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "section",
    {
      role: "group",
      "aria-labelledby": headId,
      className: (0, import_cn.cn)("flex w-72 shrink-0 flex-col gap-2 rounded-sm border border-line bg-muted-bg p-2", isOver && "border-primary"),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "flex items-center justify-between gap-2 px-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { id: headId, className: "m-0 text-sm font-semibold text-fg", children: column.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: (0, import_cn.cn)("inline-flex items-center gap-1 text-xs", over ? "text-warning" : "text-muted"), children: [
            over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.AlertTriangle, { className: "size-3", "aria-hidden": true }),
            column.wipLimit !== void 0 ? t.wipLimit(ids.length, column.wipLimit) : ids.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sortable.SortableContext, { items: ids, strategy: import_sortable.verticalListSortingStrategy, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { ref: setNodeRef, className: "m-0 flex min-h-12 list-none flex-col gap-2 p-0", children: [
          children,
          ids.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "px-1 py-2 text-xs text-subtle", children: t.emptyColumn })
        ] }) })
      ]
    }
  );
}
function KanbanBoard({ columns, cards, onMove, renderCard, label, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const sensors = (0, import_core.useSensors)((0, import_core.useSensor)(import_core.PointerSensor, { activationConstraint: { distance: 5 } }));
  const source = React.useMemo(() => layoutOf(columns, cards), [columns, cards]);
  const [layout, setLayout] = React.useState(source);
  React.useEffect(() => setLayout(source), [source]);
  const byId = React.useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const colTitle = (id) => columns.find((c) => c.id === id)?.title ?? id;
  const nameOf = (id) => byId.get(id)?.title ?? id;
  const [message, setMessage] = React.useState("");
  const [lifted, setLifted] = React.useState(null);
  const dragOrigin = React.useRef(null);
  const refocus = React.useRef(null);
  const root = React.useRef(null);
  const latest = React.useRef(layout);
  latest.current = layout;
  React.useEffect(() => {
    const id = refocus.current;
    if (!id) return;
    refocus.current = null;
    root.current?.querySelector(`[data-card-id="${cssEscape(id)}"]`)?.focus();
  });
  const commit = (id, to, from, next) => {
    if (to.col === from.col && to.index === from.index) return;
    const total = next[to.col].length;
    setMessage(to.col === from.col ? t.dndDropped(nameOf(id), to.index + 1, total) : t.dndDroppedTo(nameOf(id), colTitle(to.col), to.index + 1, total));
    const res = onMove?.(id, to.col, to.index);
    if (res && typeof res.then === "function") res.then(void 0, () => setLayout(source));
  };
  const onCardKey = (e, id) => {
    if (e.target !== e.currentTarget) return;
    const pos = locate(latest.current, id);
    if (!pos) return;
    if (lifted?.id !== id) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setLifted({ id, origin: pos });
        setMessage(t.dndLifted(nameOf(id), pos.index + 1, latest.current[pos.col].length));
      }
      return;
    }
    let to = pos;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      const index = Math.max(0, Math.min(pos.index + (e.key === "ArrowDown" ? 1 : -1), latest.current[pos.col].length - 1));
      to = { col: pos.col, index };
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
      const step = (e.key === "ArrowRight" ? 1 : -1) * (rtl ? -1 : 1);
      const target = columns[columns.findIndex((c) => c.id === pos.col) + step];
      if (target) to = { col: target.id, index: Math.min(pos.index, latest.current[target.id]?.length ?? 0) };
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      const origin = lifted.origin;
      setLifted(null);
      if (pos.col === origin.col && pos.index === origin.index) setMessage(t.dndCancelled(nameOf(id)));
      else commit(id, pos, origin, latest.current);
      return;
    } else if (e.key === "Escape") {
      e.preventDefault();
      refocus.current = id;
      setLayout(source);
      setLifted(null);
      setMessage(t.dndCancelled(nameOf(id)));
      return;
    } else return;
    e.preventDefault();
    if (to.col === pos.col && to.index === pos.index) return;
    const next = relocate(latest.current, id, to.col, to.index);
    const total = next[to.col].length;
    refocus.current = id;
    setLayout(next);
    setMessage(to.col === pos.col ? t.dndMoved(nameOf(id), to.index + 1, total) : t.dndMovedTo(nameOf(id), colTitle(to.col), to.index + 1, total));
  };
  const colOf = (id) => columns.some((c) => c.id === id) ? String(id) : locate(latest.current, String(id))?.col;
  const onDragStart = ({ active }) => {
    dragOrigin.current = locate(latest.current, String(active.id));
  };
  const onDragOver = ({ active, over }) => {
    if (!over) return;
    const from = locate(latest.current, String(active.id));
    const toCol = colOf(over.id);
    if (!from || !toCol || from.col === toCol) return;
    const overIdx = latest.current[toCol].indexOf(String(over.id));
    setLayout((l) => relocate(l, String(active.id), toCol, overIdx >= 0 ? overIdx : l[toCol].length));
  };
  const onDragEnd = ({ active, over }) => {
    const id = String(active.id);
    const origin = dragOrigin.current;
    dragOrigin.current = null;
    if (!origin) return;
    let next = latest.current;
    const cur = locate(next, id);
    if (over && cur) {
      const overIdx = next[cur.col].indexOf(String(over.id));
      if (overIdx >= 0 && overIdx !== cur.index) next = relocate(next, id, cur.col, overIdx);
    }
    const to = locate(next, id);
    setLayout(next);
    if (to) commit(id, to, origin, next);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: root, role: "region", "aria-label": label, className: (0, import_cn.cn)("flex items-start gap-3 overflow-x-auto", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "sr-only", children: t.dndInstructions }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_core.DndContext,
      {
        sensors,
        collisionDetection: import_core.closestCorners,
        onDragStart,
        onDragOver,
        onDragEnd,
        onDragCancel: () => setLayout(source),
        children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColumnView, { column: col, ids: layout[col.id] ?? [], children: (layout[col.id] ?? []).map((id) => {
          const card = byId.get(id);
          if (!card) return null;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardView, { card, lifted: lifted?.id === id, onKeyDown: (e) => onCardKey(e, id), children: renderCard ? renderCard(card) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium", children: card.title }),
            card.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 text-xs text-muted", children: card.description })
          ] }) }, id);
        }) }, col.id))
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-live": "polite", "aria-atomic": true, className: "sr-only", children: message })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  KanbanBoard
});
//# sourceMappingURL=kanban.cjs.map