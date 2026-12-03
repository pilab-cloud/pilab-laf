"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var sortable_exports = {};
__export(sortable_exports, {
  SortableList: () => SortableList
});
module.exports = __toCommonJS(sortable_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_core = require("@dnd-kit/core");
var import_sortable = require("@dnd-kit/sortable");
var import_utilities = require("@dnd-kit/utilities");
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
function Row({
  item,
  id,
  index,
  name,
  handle,
  renderItem
}) {
  const { t } = (0, import_i18n.useLaf)();
  const s = (0, import_sortable.useSortable)({ id });
  const drag = { ...s.attributes, ...s.listeners };
  const gripProps = { ...drag, ref: s.setActivatorNodeRef };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "li",
    {
      ref: s.setNodeRef,
      style: { transform: import_utilities.CSS.Transform.toString(s.transform), transition: s.transition },
      className: (0, import_cn.cn)("flex items-center gap-2 rounded-sm border border-line bg-surface px-2 py-1.5", s.isDragging && "relative z-10 opacity-80 shadow-md"),
      ...handle ? {} : drag,
      children: [
        handle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", ...gripProps, "aria-label": t.dragHandle(name), className: "btn btn-ghost btn-sm w-auto shrink-0 cursor-grab touch-none px-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.GripVertical, { className: "size-4", "aria-hidden": true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 flex-1", children: renderItem(item, { index, dragging: s.isDragging, handleProps: gripProps }) })
      ]
    }
  );
}
function SortableList({ items, getId, getLabel, onReorder, renderItem, label, handle = true, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const sensors = (0, import_core.useSensors)(
    (0, import_core.useSensor)(import_core.PointerSensor, { activationConstraint: { distance: 4 } }),
    (0, import_core.useSensor)(import_core.KeyboardSensor, { coordinateGetter: import_sortable.sortableKeyboardCoordinates })
  );
  const ids = items.map(getId);
  const nameOf = (id) => {
    const it = items.find((x) => getId(x) === id);
    return it ? getLabel ? getLabel(it) : String(id) : String(id);
  };
  const posOf = (id) => ids.indexOf(String(id)) + 1;
  const announcements = {
    onDragStart: ({ active }) => t.dndLifted(nameOf(active.id), posOf(active.id), ids.length),
    onDragOver: ({ active, over }) => over ? t.dndMoved(nameOf(active.id), posOf(over.id), ids.length) : void 0,
    onDragEnd: ({ active, over }) => t.dndDropped(nameOf(active.id), posOf(over?.id ?? active.id), ids.length),
    onDragCancel: ({ active }) => t.dndCancelled(nameOf(active.id))
  };
  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const from = ids.indexOf(String(active.id));
    const to = ids.indexOf(String(over.id));
    if (from < 0 || to < 0) return;
    onReorder((0, import_sortable.arrayMove)(items, from, to), { id: String(active.id), from, to });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_core.DndContext,
    {
      sensors,
      collisionDetection: import_core.closestCenter,
      onDragEnd,
      accessibility: { announcements, screenReaderInstructions: { draggable: t.dndInstructions } },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sortable.SortableContext, { items: ids, strategy: import_sortable.verticalListSortingStrategy, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-label": label, className: (0, import_cn.cn)("m-0 flex list-none flex-col gap-1 p-0", className), children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { item, id: ids[i], index: i, name: nameOf(ids[i]), handle, renderItem }, ids[i])) }) })
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SortableList
});
//# sourceMappingURL=sortable.cjs.map