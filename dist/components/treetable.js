"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronDown, ChevronRight } from "lucide-react";
import * as React from "react";
import { useControllableState } from "../utils.js";
import { DataGrid } from "./datagrid.js";
function compare(a, b) {
  if (a == null) return b == null ? 0 : 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), void 0, { numeric: true });
}
function TreeTable({
  nodes,
  columns,
  expanded,
  defaultExpanded,
  onExpandedChange,
  treeColumn,
  indent = 16,
  sort: sortProp,
  onSortChange,
  onRowActivate,
  rowActions,
  bulkActions,
  ...rest
}) {
  const [open, setOpen] = useControllableState({ value: expanded, defaultValue: defaultExpanded ?? [], onChange: onExpandedChange });
  const [sort, setSort] = useControllableState({ value: sortProp, defaultValue: [], onChange: onSortChange });
  const openSet = React.useMemo(() => new Set(open), [open]);
  const treeCol = treeColumn ?? columns[0]?.id;
  const getters = React.useMemo(() => new Map(columns.map((c) => [c.id, c.accessor ?? ((r) => r[c.id])])), [columns]);
  const flat = React.useMemo(() => {
    const out = [];
    const cmp = (x, y) => {
      for (const s of sort) {
        const g = getters.get(s.id);
        if (!g) continue;
        const r = compare(g(x.data), g(y.data));
        if (r) return s.dir === "asc" ? r : -r;
      }
      return 0;
    };
    const walk = (list, depth) => {
      const sorted = sort.length ? [...list].sort(cmp) : list;
      sorted.forEach((node, i) => {
        const expandable = !!node.children?.length;
        const isOpen = expandable && openSet.has(node.id);
        out.push({ node, depth, setSize: sorted.length, posInSet: i + 1, expandable, open: isOpen });
        if (isOpen) walk(node.children, depth + 1);
      });
    };
    walk(nodes, 1);
    return out;
  }, [nodes, openSet, sort, getters]);
  const toggle = React.useCallback((id) => setOpen((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]), [setOpen]);
  const cols = React.useMemo(
    () => columns.map((c) => {
      const base = { ...c, cell: (f) => c.cell(f.node.data), accessor: (f) => getters.get(c.id)(f.node.data), filter: void 0 };
      if (c.id !== treeCol) return base;
      return {
        ...base,
        cell: (f) => /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-1", style: { paddingInlineStart: (f.depth - 1) * indent }, children: [
          f.expandable ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": f.open ? "Collapse" : "Expand",
              "aria-expanded": f.open,
              className: "inline-flex size-4 shrink-0 items-center justify-center text-muted hover:text-fg",
              onClick: () => toggle(f.node.id),
              children: f.open ? /* @__PURE__ */ jsx(ChevronDown, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ jsx(ChevronRight, { className: "size-4", "aria-hidden": true })
            }
          ) : /* @__PURE__ */ jsx("span", { className: "inline-block size-4 shrink-0", "aria-hidden": true }),
          /* @__PURE__ */ jsx("span", { className: "truncate", children: c.cell(f.node.data) })
        ] })
      };
    }),
    [columns, treeCol, indent, getters, toggle]
  );
  return /* @__PURE__ */ jsx(
    DataGrid,
    {
      ...rest,
      gridRole: "treegrid",
      manual: true,
      columns: cols,
      rows: flat,
      rowId: (f) => f.node.id,
      sort,
      onSortChange: setSort,
      onRowActivate: onRowActivate && ((f) => onRowActivate(f.node.data)),
      rowActions: rowActions && ((f) => rowActions(f.node.data)),
      bulkActions,
      getRowProps: (f) => ({
        "aria-level": f.depth,
        "aria-setsize": f.setSize,
        "aria-posinset": f.posInSet,
        "aria-expanded": f.expandable ? f.open : void 0
      }),
      onRowKeyDown: (e, f) => {
        if (e.key === "ArrowRight" && f.expandable && !f.open) {
          e.preventDefault();
          toggle(f.node.id);
        } else if (e.key === "ArrowLeft" && f.open) {
          e.preventDefault();
          toggle(f.node.id);
        }
      }
    }
  );
}
export {
  TreeTable
};
//# sourceMappingURL=treetable.js.map