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
var treetable_exports = {};
__export(treetable_exports, {
  TreeTable: () => TreeTable
});
module.exports = __toCommonJS(treetable_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_utils = require("../utils.cjs");
var import_datagrid = require("./datagrid.cjs");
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
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: expanded, defaultValue: defaultExpanded ?? [], onChange: onExpandedChange });
  const [sort, setSort] = (0, import_utils.useControllableState)({ value: sortProp, defaultValue: [], onChange: onSortChange });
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
        cell: (f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex min-w-0 items-center gap-1", style: { paddingInlineStart: (f.depth - 1) * indent }, children: [
          f.expandable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": f.open ? "Collapse" : "Expand",
              "aria-expanded": f.open,
              className: "inline-flex size-4 shrink-0 items-center justify-center text-muted hover:text-fg",
              onClick: () => toggle(f.node.id),
              children: f.open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "size-4", "aria-hidden": true })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block size-4 shrink-0", "aria-hidden": true }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: c.cell(f.node.data) })
        ] })
      };
    }),
    [columns, treeCol, indent, getters, toggle]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_datagrid.DataGrid,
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TreeTable
});
//# sourceMappingURL=treetable.cjs.map