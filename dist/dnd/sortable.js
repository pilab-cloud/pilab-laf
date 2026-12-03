"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { cn } from "../cn.js";
import { useLaf } from "../i18n.js";
function Row({
  item,
  id,
  index,
  name,
  handle,
  renderItem
}) {
  const { t } = useLaf();
  const s = useSortable({ id });
  const drag = { ...s.attributes, ...s.listeners };
  const gripProps = { ...drag, ref: s.setActivatorNodeRef };
  return /* @__PURE__ */ jsxs(
    "li",
    {
      ref: s.setNodeRef,
      style: { transform: CSS.Transform.toString(s.transform), transition: s.transition },
      className: cn("flex items-center gap-2 rounded-sm border border-line bg-surface px-2 py-1.5", s.isDragging && "relative z-10 opacity-80 shadow-md"),
      ...handle ? {} : drag,
      children: [
        handle && /* @__PURE__ */ jsx("button", { type: "button", ...gripProps, "aria-label": t.dragHandle(name), className: "btn btn-ghost btn-sm w-auto shrink-0 cursor-grab touch-none px-1", children: /* @__PURE__ */ jsx(GripVertical, { className: "size-4", "aria-hidden": true }) }),
        /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1", children: renderItem(item, { index, dragging: s.isDragging, handleProps: gripProps }) })
      ]
    }
  );
}
function SortableList({ items, getId, getLabel, onReorder, renderItem, label, handle = true, className }) {
  const { t } = useLaf();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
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
    onReorder(arrayMove(items, from, to), { id: String(active.id), from, to });
  };
  return /* @__PURE__ */ jsx(
    DndContext,
    {
      sensors,
      collisionDetection: closestCenter,
      onDragEnd,
      accessibility: { announcements, screenReaderInstructions: { draggable: t.dndInstructions } },
      children: /* @__PURE__ */ jsx(SortableContext, { items: ids, strategy: verticalListSortingStrategy, children: /* @__PURE__ */ jsx("ul", { "aria-label": label, className: cn("m-0 flex list-none flex-col gap-1 p-0", className), children: items.map((item, i) => /* @__PURE__ */ jsx(Row, { item, id: ids[i], index: i, name: nameOf(ids[i]), handle, renderItem }, ids[i])) }) })
    }
  );
}
export {
  SortableList
};
//# sourceMappingURL=sortable.js.map