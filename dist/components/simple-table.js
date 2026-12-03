"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLaf } from "../i18n.js";
import { simpleTableEn } from "../messages/simple-table.en.js";
import { Pagination } from "./data.js";
import { Skeleton } from "./feedback.js";
import { Checkbox } from "./form.js";
function useTableText() {
  const { t } = useLaf();
  const over = t.components.simpleTable;
  return React.useMemo(() => ({ ...simpleTableEn.table, ...over?.table }), [over]);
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
  return /* @__PURE__ */ jsxs("div", { className: cn("relative w-full min-w-0", className), children: [
    /* @__PURE__ */ jsx("div", { className: cn("table-wrap relative overflow-x-auto", maxHeight && "overflow-y-auto"), style: maxHeight ? { maxHeight } : void 0, children: /* @__PURE__ */ jsxs("table", { className: cn("table", pad, thSticky), "aria-busy": loading || void 0, "aria-label": rest["aria-label"], children: [
      caption && /* @__PURE__ */ jsx("caption", { className: cn("px-4 py-2 text-start text-sm text-muted", captionHidden && "sr-only"), children: caption }),
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        selectable && /* @__PURE__ */ jsx("th", { scope: "col", className: "w-10", children: /* @__PURE__ */ jsx(Checkbox, { ref: allRef, "aria-label": text.selectAll, checked: rowIds.length > 0 && chosen === rowIds.length, disabled: rowIds.length === 0, onChange: toggleAll }) }),
        columns.map((c) => {
          const active = sort?.id === c.id ? sort : null;
          const name = c.headerText ?? (typeof c.header === "string" ? c.header : c.id);
          return /* @__PURE__ */ jsx(
            "th",
            {
              scope: "col",
              "aria-sort": c.sortable ? active ? active.direction === "asc" ? "ascending" : "descending" : "none" : void 0,
              className: cn(alignClass[c.align ?? "start"], c.className),
              style: c.width !== void 0 ? { width: c.width } : void 0,
              children: c.sortable ? /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  "aria-label": text.sortBy(name),
                  onClick: () => onSortChange?.(nextSort(sort, c.id)),
                  className: cn("inline-flex items-center gap-1 border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] tracking-[inherit] text-inherit uppercase outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50", c.align === "end" && "flex-row-reverse"),
                  children: [
                    c.header,
                    active ? active.direction === "asc" ? /* @__PURE__ */ jsx(ArrowUp, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ jsx(ArrowDown, { className: "size-3.5", "aria-hidden": true }) : /* @__PURE__ */ jsx(ChevronsUpDown, { className: "size-3.5 opacity-50", "aria-hidden": true })
                  ]
                }
              ) : c.header
            },
            c.id
          );
        }),
        rowActions && /* @__PURE__ */ jsx("th", { scope: "col", className: "w-px", children: /* @__PURE__ */ jsx("span", { className: "sr-only", children: text.actions }) })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: loading ? Array.from({ length: loadingRows }, (_, i) => /* @__PURE__ */ jsx("tr", { children: Array.from({ length: span }, (_2, j) => /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Skeleton, { className: "w-full max-w-40" }) }, j)) }, i)) : rows.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: span, className: "py-8 text-center text-muted", children: empty ?? text.empty }) }) : rows.map((row, i) => {
        const id = rowIds[i];
        const isSel = ids.includes(id);
        return /* @__PURE__ */ jsxs("tr", { "aria-selected": selectable ? isSel : void 0, className: cn(isSel && "[&_td]:bg-primary-light"), children: [
          selectable && /* @__PURE__ */ jsx("td", { className: "w-10", children: /* @__PURE__ */ jsx(Checkbox, { "aria-label": text.selectRow(getRowLabel?.(row)), checked: isSel, onChange: () => toggleRow(id) }) }),
          columns.map((c) => {
            const content = c.cell ? c.cell(row, i) : row[c.id];
            const cls = cn(alignClass[c.align ?? "start"], c.className);
            return c.rowHeader ? /* @__PURE__ */ jsx("th", { scope: "row", className: cn("border-b border-line bg-transparent px-4 py-3 text-sm font-medium tracking-normal text-fg normal-case", cls), children: content }, c.id) : /* @__PURE__ */ jsx("td", { className: cls, children: content }, c.id);
          }),
          rowActions && /* @__PURE__ */ jsx("td", { className: "cell-actions text-end whitespace-nowrap", children: rowActions(row) })
        ] }, id);
      }) })
    ] }) }),
    loading && /* @__PURE__ */ jsx("span", { role: "status", className: "sr-only", children: text.loading }),
    pagination && /* @__PURE__ */ jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsx(Pagination, { ...pagination }) })
  ] });
}
export {
  SimpleTable
};
//# sourceMappingURL=simple-table.js.map