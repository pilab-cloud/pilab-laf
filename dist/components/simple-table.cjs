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
var simple_table_exports = {};
__export(simple_table_exports, {
  SimpleTable: () => SimpleTable
});
module.exports = __toCommonJS(simple_table_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_simple_table = require("../messages/simple-table.en.cjs");
var import_data = require("./data.cjs");
var import_feedback = require("./feedback.cjs");
var import_form = require("./form.cjs");
function useTableText() {
  const { t } = (0, import_i18n.useLaf)();
  const over = t.components.simpleTable;
  return React.useMemo(() => ({ ...import_simple_table.simpleTableEn.table, ...over?.table }), [over]);
}
const alignClass = { start: "text-start", center: "text-center", end: "text-end" };
function nextSort(current, id) {
  if (current?.id !== id) return { id, direction: "asc" };
  return current.direction === "asc" ? { id, direction: "desc" } : null;
}
function SimpleTable({
  columns,
  rows,
  getRowId,
  sort,
  onSortChange,
  selectable,
  selected,
  onSelectedChange,
  getRowLabel,
  rowActions,
  density = "comfortable",
  stickyHeader,
  maxHeight,
  loading,
  loadingRows = 5,
  empty,
  caption,
  captionHidden,
  pagination,
  className,
  ...rest
}) {
  const text = useTableText();
  const [inner, setInner] = React.useState([]);
  const ids = selected ?? inner;
  const setIds = (next) => {
    if (selected === void 0) setInner(next);
    onSelectedChange?.(next);
  };
  const rowIds = rows.map(getRowId);
  const chosen = rowIds.filter((id) => ids.includes(id)).length;
  const allRef = React.useRef(null);
  React.useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = chosen > 0 && chosen < rowIds.length;
  });
  const toggleAll = () => setIds(chosen === rowIds.length ? ids.filter((id) => !rowIds.includes(id)) : [.../* @__PURE__ */ new Set([...ids, ...rowIds])]);
  const toggleRow = (id) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  const span = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0);
  const pad = density === "dense" ? "[&_td]:px-3 [&_td]:py-1 [&_th]:px-3 [&_th]:py-1.5" : "";
  const thSticky = stickyHeader && "[&_th]:sticky [&_th]:top-0 [&_th]:z-10";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("relative w-full min-w-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("table-wrap relative overflow-x-auto", maxHeight && "overflow-y-auto"), style: maxHeight ? { maxHeight } : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: (0, import_cn.cn)("table", pad, thSticky), "aria-busy": loading || void 0, "aria-label": rest["aria-label"], children: [
      caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { className: (0, import_cn.cn)("px-4 py-2 text-start text-sm text-muted", captionHidden && "sr-only"), children: caption }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
        selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", className: "w-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Checkbox, { ref: allRef, "aria-label": text.selectAll, checked: rowIds.length > 0 && chosen === rowIds.length, disabled: rowIds.length === 0, onChange: toggleAll }) }),
        columns.map((c) => {
          const active = sort?.id === c.id ? sort : null;
          const name = c.headerText ?? (typeof c.header === "string" ? c.header : c.id);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "th",
            {
              scope: "col",
              "aria-sort": c.sortable ? active ? active.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
              className: (0, import_cn.cn)(alignClass[c.align ?? "start"], c.className),
              style: c.width !== void 0 ? { width: c.width } : void 0,
              children: c.sortable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  type: "button",
                  "aria-label": text.sortBy(name),
                  onClick: () => onSortChange?.(nextSort(sort, c.id)),
                  className: (0, import_cn.cn)("inline-flex items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] tracking-[inherit] text-inherit uppercase outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50", c.align === "end" && "flex-row-reverse"),
                  children: [
                    c.header,
                    active ? active.direction === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUp, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowDown, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronsUpDown, { className: "size-3.5 opacity-50", "aria-hidden": true })
                  ]
                }
              ) : c.header
            },
            c.id
          );
        }),
        rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", className: "w-px", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: text.actions }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: loading ? Array.from({ length: loadingRows }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: Array.from({ length: span }, (_2, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "w-full max-w-40" }) }, j)) }, i)) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { colSpan: span, className: "py-8 text-center text-muted", children: empty ?? text.empty }) }) : rows.map((row, i) => {
        const id = rowIds[i];
        const isSel = ids.includes(id);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { "aria-selected": selectable ? isSel : void 0, className: (0, import_cn.cn)(isSel && "[&_td]:bg-primary-light"), children: [
          selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "w-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Checkbox, { "aria-label": text.selectRow(getRowLabel?.(row)), checked: isSel, onChange: () => toggleRow(id) }) }),
          columns.map((c) => {
            const content = c.cell ? c.cell(row, i) : row[c.id];
            const cls = (0, import_cn.cn)(alignClass[c.align ?? "start"], c.className);
            return c.rowHeader ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "row", className: (0, import_cn.cn)("border-b border-line bg-transparent px-4 py-3 text-sm font-medium tracking-normal text-fg normal-case", cls), children: content }, c.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: cls, children: content }, c.id);
          }),
          rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "cell-actions text-end whitespace-nowrap", children: rowActions(row) })
        ] }, id);
      }) })
    ] }) }),
    loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "status", className: "sr-only", children: text.loading }),
    pagination && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_data.Pagination, { ...pagination }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SimpleTable
});
//# sourceMappingURL=simple-table.cjs.map