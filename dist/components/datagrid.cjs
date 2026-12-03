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
var datagrid_exports = {};
__export(datagrid_exports, {
  DataGrid: () => DataGrid,
  GridColumnsMenu: () => GridColumnsMenu,
  GridDensityToggle: () => GridDensityToggle,
  GridSearch: () => GridSearch
});
module.exports = __toCommonJS(datagrid_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_legacy = require("@tanstack/react-table/legacy");
var import_react_virtual = require("@tanstack/react-virtual");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_portal = require("../messages/portal.en.cjs");
var import_utils = require("../utils.cjs");
var import_button = require("./button.cjs");
var import_data = require("./data.cjs");
var import_display = require("./display.cjs");
var import_feedback = require("./feedback.cjs");
var import_form = require("./form.cjs");
var import_overlay = require("./overlay.cjs");
const defaultLabels = {
  actions: "Row actions",
  expand: "Expand row",
  collapse: "Collapse row",
  resize: "Resize column",
  columns: "Columns",
  density: "Density",
  compact: "Compact",
  comfortable: "Default",
  search: "Search",
  clearSelection: "Clear selection",
  selectedCount: (n) => `${n} selected`,
  empty: "Nothing here",
  filter: "Filter"
};
const storageKey = (k) => `laf:datagrid:${k}`;
function readView(viewKey) {
  if (!viewKey || typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(storageKey(viewKey)) ?? "{}");
  } catch {
    return {};
  }
}
const portalDefaults = { portal: import_portal.portalEn };
const SELECT_W = 40;
const ACTION_W = 40;
const EXPAND_W = 32;
const interactive = "button,a,input,select,textarea,[role=button],[role=menuitem]";
const textOf = (n, fallback) => typeof n === "string" || typeof n === "number" ? String(n) : fallback;
const GridContext = React.createContext(null);
function useGrid() {
  const c = React.useContext(GridContext);
  if (!c) throw new Error("Grid toolbar components must be rendered inside <DataGrid toolbar={\u2026}>");
  return c;
}
function GridSearch({ className, placeholder }) {
  const g = useGrid();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: (0, import_cn.cn)("relative inline-flex items-center", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { className: "pointer-events-none absolute start-2 size-3.5 text-subtle", "aria-hidden": true }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "input",
      {
        type: "search",
        "aria-label": g.labels.search,
        placeholder: placeholder ?? g.labels.search,
        value: g.search,
        onChange: (e) => g.setSearch(e.target.value),
        className: "h-8 w-56 border border-line bg-input ps-7 pe-2 text-sm text-fg"
      }
    )
  ] });
}
function GridDensityToggle() {
  const g = useGrid();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": g.labels.density, className: "inline-flex border border-line", children: ["compact", "default"].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      type: "button",
      "aria-pressed": g.density === d,
      onClick: () => g.setDensity(d),
      className: (0, import_cn.cn)("inline-flex h-8 items-center gap-1 px-2 text-xs", g.density === d ? "bg-primary/15 text-fg" : "text-muted hover:bg-surface-hover"),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Rows3, { className: "size-3.5", "aria-hidden": true }),
        d === "compact" ? g.labels.compact : g.labels.comfortable
      ]
    },
    d
  )) });
}
function GridColumnsMenu() {
  const g = useGrid();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.Popover, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "inline-flex h-8 items-center gap-1 border border-line px-2 text-xs text-muted hover:bg-surface-hover", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Columns3, { className: "size-3.5", "aria-hidden": true }),
      g.labels.columns
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverContent, { align: "end", className: "w-60 p-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-col gap-0.5", children: g.columns.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 px-1 py-0.5 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "flex flex-1 items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: c.visible, disabled: !c.hideable, onChange: (e) => g.setVisible(c.id, e.target.checked) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: c.label })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": `Move ${c.label} up`, disabled: i === 0, onClick: () => g.moveColumn(c.id, -1), className: "text-muted disabled:opacity-30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUp, { className: "size-3", "aria-hidden": true }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": `Move ${c.label} down`, disabled: i === g.columns.length - 1, onClick: () => g.moveColumn(c.id, 1), className: "text-muted disabled:opacity-30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowDown, { className: "size-3", "aria-hidden": true }) })
    ] }, c.id)) }) })
  ] });
}
function FilterCell({ column, value, onChange, rows, label }) {
  const f = column.filter;
  const name = `${label}: ${textOf(column.header, column.id)}`;
  const base = "h-6 w-full min-w-0 border border-line bg-input px-1 text-xs font-normal normal-case text-fg";
  if (typeof f === "function") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: f({ value, onChange, label: name }) });
  if (f === "select") {
    const get = column.accessor ?? ((r) => r[column.id]);
    const opts = column.filterOptions ?? Array.from(new Set(rows.slice(0, 5e3).map((r) => String(get(r) ?? "")))).slice(0, 100).sort();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { "aria-label": name, className: base, value: value ?? "", onChange: (e) => onChange(e.target.value || void 0), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "" }),
      opts.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))
    ] });
  }
  if (f === "range") {
    const [min, max] = value ?? [void 0, void 0];
    const set = (a, b) => onChange(a === void 0 && b === void 0 ? void 0 : [a, b]);
    const num = (s) => s === "" ? void 0 : Number(s);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "number", "aria-label": `${name} min`, className: base, value: min ?? "", onChange: (e) => set(num(e.target.value), max) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "number", "aria-label": `${name} max`, className: base, value: max ?? "", onChange: (e) => set(min, num(e.target.value)) })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "search", "aria-label": name, className: base, value: value ?? "", onChange: (e) => onChange(e.target.value || void 0) });
}
const rangeFilter = (row, id, value) => {
  const v = Number(row.getValue(id));
  const [min, max] = value ?? [];
  return (min === void 0 || v >= min) && (max === void 0 || v <= max);
};
rangeFilter.autoRemove = (v) => !v;
function DataGrid(props) {
  const {
    columns,
    rows,
    rowId,
    label,
    manual,
    rowCount,
    virtual,
    stickyHeader = true,
    stickyFirstColumn,
    height,
    onRowActivate,
    rowActions,
    renderExpanded,
    bulkActions,
    toolbar,
    loading,
    error,
    empty,
    pagination: pg,
    onRetry,
    viewKey,
    className,
    gridRole = "grid",
    getRowProps,
    onRowKeyDown
  } = props;
  const { t: laf } = (0, import_i18n.useLafDefaults)(portalDefaults);
  const L = { ...defaultLabels, ...props.labels };
  const SG = { ...laf.components.portal.serverGrid, ...props.labels };
  const selectAllLabel = props.labels?.selectAll ?? laf.selectAllRows;
  const selectRowLabel = props.labels?.selectRow ?? laf.selectRow;
  const uid = React.useId();
  const persisted = React.useMemo(() => readView(viewKey), [viewKey]);
  const [sort, setSort] = (0, import_utils.useControllableState)({ value: props.sort, defaultValue: [], onChange: props.onSortChange });
  const [selected, setSelected] = (0, import_utils.useControllableState)({ value: props.selected, defaultValue: [], onChange: props.onSelectedChange });
  const [visibility, setVisibility] = (0, import_utils.useControllableState)({
    value: props.columnVisibility,
    defaultValue: persisted.columnVisibility ?? {},
    onChange: props.onColumnVisibilityChange
  });
  const [order, setOrder] = (0, import_utils.useControllableState)({ value: props.columnOrder, defaultValue: persisted.columnOrder ?? [], onChange: props.onColumnOrderChange });
  const [sizing, setSizing] = (0, import_utils.useControllableState)({ value: props.columnSizing, defaultValue: persisted.columnSizing ?? {}, onChange: props.onColumnSizingChange });
  const [filters, setFilters] = (0, import_utils.useControllableState)({ value: props.filters, defaultValue: [], onChange: props.onFiltersChange });
  const [search, setSearch] = (0, import_utils.useControllableState)({ value: props.search, defaultValue: "", onChange: props.onSearchChange });
  const [density, setDensity] = (0, import_utils.useControllableState)({ value: props.density, defaultValue: persisted.density ?? "default", onChange: props.onDensityChange });
  const [expandedIds, setExpandedIds] = React.useState(() => /* @__PURE__ */ new Set());
  React.useEffect(() => {
    if (!viewKey || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(storageKey(viewKey), JSON.stringify({ columnVisibility: visibility, columnOrder: order, columnSizing: sizing, density }));
    } catch {
    }
  }, [viewKey, visibility, order, sizing, density]);
  const selectable = props.selectable ?? (props.selected !== void 0 || !!props.onSelectedChange || !!bulkActions);
  const selectedSet = React.useMemo(() => new Set(selected), [selected]);
  const colById = React.useMemo(() => new Map(columns.map((c) => [c.id, c])), [columns]);
  const defs = React.useMemo(
    () => columns.map((c) => ({
      id: c.id,
      accessorFn: c.accessor ?? ((r) => r[c.id]),
      header: () => c.header,
      enableSorting: !!c.sortable,
      enableHiding: c.hideable !== false,
      size: c.width ?? 160,
      minSize: c.minWidth ?? 60,
      filterFn: c.filter === "range" ? rangeFilter : c.filter === "select" ? "equalsString" : "includesString"
    })),
    [columns]
  );
  const wrap = (get, set) => (u) => set(typeof u === "function" ? u(get()) : u);
  const sorting = React.useMemo(() => sort.map((s) => ({ id: s.id, desc: s.dir === "desc" })), [sort]);
  const columnFilters = filters;
  const table = (0, import_legacy.useLegacyTable)({
    data: rows,
    columns: defs,
    getRowId: rowId,
    state: { sorting, columnVisibility: visibility, columnOrder: order, columnSizing: sizing, columnFilters, globalFilter: search },
    onColumnVisibilityChange: wrap(() => visibility, setVisibility),
    onColumnOrderChange: wrap(() => order, setOrder),
    onColumnSizingChange: wrap(() => sizing, setSizing),
    columnResizeMode: "onChange",
    manualSorting: manual,
    manualFiltering: manual,
    getCoreRowModel: (0, import_legacy.getCoreRowModel)(),
    getSortedRowModel: manual ? void 0 : (0, import_legacy.getSortedRowModel)(),
    getFilteredRowModel: manual ? void 0 : (0, import_legacy.getFilteredRowModel)(),
    globalFilterFn: "includesString"
  });
  const modelRows = table.getRowModel().rows;
  const n = modelRows.length;
  const totalRows = rowCount ?? pg?.total;
  const rowOffset = pg ? (pg.page - 1) * pg.pageSize : 0;
  const skeleton = !!loading && (!manual || n === 0);
  const refreshing = !!loading && !!manual && n > 0;
  const showRows = manual ? !skeleton : !loading && !error;
  const leaf = table.getVisibleLeafColumns();
  const allLeafIds = table.getAllLeafColumns().map((c) => c.id);
  const leading = (selectable ? SELECT_W : 0) + (renderExpanded ? EXPAND_W : 0);
  const pinnedLeft = /* @__PURE__ */ new Map();
  {
    let off = leading;
    leaf.forEach((c, i) => {
      const spec = colById.get(c.id);
      if (spec?.pin === "start" || stickyFirstColumn && i === 0) {
        pinnedLeft.set(c.id, off);
        off += c.getSize();
      } else off = Number.POSITIVE_INFINITY;
    });
  }
  const template = [selectable && `${SELECT_W}px`, renderExpanded && `${EXPAND_W}px`, ...leaf.map((c) => `${c.getSize()}px`), rowActions && `minmax(${ACTION_W}px, 1fr)`].filter(Boolean).join(" ");
  const totalWidth = leading + leaf.reduce((a, c) => a + c.getSize(), 0) + (rowActions ? ACTION_W : 0);
  const colCount = leaf.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0) + (rowActions ? 1 : 0);
  const rowH = typeof virtual === "object" ? virtual.rowHeight : density === "compact" ? 28 : 36;
  const overscan = typeof virtual === "object" ? virtual.overscan ?? 8 : 8;
  const virtualOn = virtual === void 0 ? n > 200 : virtual !== false;
  const viewportH = height ?? 480;
  const scrollRef = React.useRef(null);
  const fallbackH = typeof viewportH === "number" ? viewportH : 480;
  const estimate = React.useCallback((i) => rowH + (modelRows[i] && expandedIds.has(modelRows[i].id) ? 120 : 0), [rowH, modelRows, expandedIds]);
  const virtualizer = (0, import_react_virtual.useVirtualizer)({
    count: virtualOn ? n : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: estimate,
    overscan,
    scrollMargin: rowH,
    scrollPaddingStart: rowH,
    getItemKey: (i) => modelRows[i]?.id ?? i,
    observeElementRect: (inst, cb) => {
      const el = inst.scrollElement;
      if (!el) return;
      const emit = () => cb({ width: el.clientWidth || 800, height: el.clientHeight || fallbackH });
      emit();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(emit);
      ro.observe(el);
      return () => ro.disconnect();
    },
    measureElement: (el) => {
      const h = el.getBoundingClientRect().height;
      return h > 0 ? h : estimate(Number(el.dataset.index ?? 0));
    }
  });
  const [active, setActive] = React.useState(-1);
  const anchor = React.useRef(0);
  const [menu, setMenu] = React.useState(null);
  const activeIdx = Math.min(active, n - 1);
  const reveal = (i) => {
    if (virtualOn) virtualizer.scrollToIndex(i, { align: "auto" });
    else scrollRef.current?.querySelector(`[data-row-index="${i}"]`)?.scrollIntoView?.({ block: "nearest" });
  };
  const ids = React.useMemo(() => modelRows.map((r) => r.id), [modelRows]);
  const select = (i, mods, checkbox = false) => {
    const id = ids[i];
    if (id === void 0) return;
    if (mods.shift) {
      const [a, b] = [Math.min(anchor.current, i), Math.max(anchor.current, i)];
      const range = ids.slice(a, b + 1);
      setSelected(mods.ctrl || checkbox ? Array.from(/* @__PURE__ */ new Set([...selected, ...range])) : range);
      return;
    }
    anchor.current = i;
    if (mods.ctrl || checkbox) setSelected(selectedSet.has(id) ? selected.filter((s) => s !== id) : [...selected, id]);
    else setSelected([id]);
  };
  const toggleExpanded = (id) => setExpandedIds((prev) => {
    const next = new Set(prev);
    if (!next.delete(id)) next.add(id);
    return next;
  });
  const openMenuFor = (i, el) => {
    const r = (el ?? scrollRef.current?.querySelector(`[data-row-index="${i}"]`))?.getBoundingClientRect();
    setMenu({ id: ids[i], x: r?.left ?? 0, y: r?.bottom ?? 0 });
  };
  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget || n === 0) return;
    const cur = activeIdx < 0 ? 0 : activeIdx;
    const original = modelRows[cur]?.original;
    if (original !== void 0) {
      onRowKeyDown?.(e, original);
      if (e.defaultPrevented) return;
    }
    const page = Math.max(1, Math.floor((scrollRef.current?.clientHeight || fallbackH) / rowH) - 1);
    let next = cur;
    switch (e.key) {
      case "ArrowDown":
        next = Math.min(n - 1, activeIdx < 0 ? 0 : cur + 1);
        break;
      case "ArrowUp":
        next = Math.max(0, cur - 1);
        break;
      case "PageDown":
        next = Math.min(n - 1, cur + page);
        break;
      case "PageUp":
        next = Math.max(0, cur - page);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = n - 1;
        break;
      case " ":
        if (selectable) {
          e.preventDefault();
          select(cur, { ctrl: true });
        }
        return;
      case "Enter":
        if (original !== void 0 && onRowActivate) {
          e.preventDefault();
          onRowActivate(original);
        }
        return;
      case "ArrowRight":
      case "ArrowLeft": {
        const id = ids[cur];
        if (renderExpanded && id !== void 0 && expandedIds.has(id) === (e.key === "ArrowLeft")) {
          e.preventDefault();
          toggleExpanded(id);
        }
        return;
      }
      case "a":
      case "A":
        if ((e.ctrlKey || e.metaKey) && selectable) {
          e.preventDefault();
          setSelected(manual ? Array.from(/* @__PURE__ */ new Set([...selected, ...ids])) : ids);
        }
        return;
      case "Escape":
        if (selected.length) setSelected([]);
        return;
      case "F10":
      case "ContextMenu":
        if (rowActions && (e.key === "ContextMenu" || e.shiftKey)) {
          e.preventDefault();
          openMenuFor(cur);
        }
        return;
      default:
        return;
    }
    e.preventDefault();
    setActive(next);
    if (e.shiftKey && selectable) select(next, { shift: true });
    else if (!e.ctrlKey) anchor.current = next;
    reveal(next);
  };
  const cycleSort = (id, multi) => {
    const cur = sort.find((s) => s.id === id);
    if (!multi) setSort(!cur ? [{ id, dir: "asc" }] : cur.dir === "asc" ? [{ id, dir: "desc" }] : []);
    else if (!cur) setSort([...sort, { id, dir: "asc" }]);
    else if (cur.dir === "asc") setSort(sort.map((s) => s.id === id ? { id, dir: "desc" } : s));
    else setSort(sort.filter((s) => s.id !== id));
  };
  const moveColumn = (id, delta) => {
    const base = order.length ? [...order, ...allLeafIds.filter((x) => !order.includes(x))] : [...allLeafIds];
    const from = base.indexOf(id);
    const to = Math.max(0, Math.min(base.length - 1, from + delta));
    if (from < 0 || from === to) return;
    base.splice(to, 0, base.splice(from, 1)[0]);
    setOrder(base);
  };
  const dropColumn = (id, target) => {
    const base = order.length ? [...order, ...allLeafIds.filter((x) => !order.includes(x))] : [...allLeafIds];
    const from = base.indexOf(id);
    const to = base.indexOf(target);
    if (from < 0 || to < 0 || from === to) return;
    base.splice(to, 0, base.splice(from, 1)[0]);
    setOrder(base);
  };
  const dragId = React.useRef(null);
  const setFilter = (id, value) => setFilters([...filters.filter((f) => f.id !== id), ...value === void 0 || value === "" ? [] : [{ id, value }]]);
  const hasFilters = columns.some((c) => c.filter);
  const ctx = {
    columns: (order.length ? [...order, ...allLeafIds.filter((x) => !order.includes(x))] : allLeafIds).filter((id) => colById.has(id)).map((id) => ({ id, label: textOf(colById.get(id).header, id), visible: visibility[id] !== false, hideable: colById.get(id).hideable !== false })),
    setVisible: (id, v) => setVisibility({ ...visibility, [id]: v }),
    moveColumn,
    density,
    setDensity,
    search,
    setSearch,
    labels: L
  };
  const anyWrap = leaf.some((c) => colById.get(c.id)?.wrap);
  const autoFit = (id) => {
    const root = scrollRef.current;
    const spec = colById.get(id);
    if (!root || !spec) return;
    let w = 0;
    root.querySelectorAll(`[data-col="${CSS.escape(id)}"]`).forEach((cell) => {
      const inner = cell.querySelector("[data-cell]") ?? cell.firstElementChild;
      if (!inner) return;
      const prev = inner.style.cssText;
      inner.style.flexWrap = "nowrap";
      inner.style.whiteSpace = "nowrap";
      inner.style.textOverflow = "clip";
      inner.style.width = "max-content";
      inner.style.maxWidth = "none";
      inner.style.flexShrink = "0";
      w = Math.max(w, inner.getBoundingClientRect().width, inner.scrollWidth);
      inner.style.cssText = prev;
    });
    if (!w) return;
    const next = Math.min(spec.maxWidth ?? 640, Math.max(spec.minWidth ?? 60, Math.ceil(w) + 28));
    setSizing({ ...sizing, [id]: next });
  };
  const cellBase = "flex min-w-0 items-center overflow-hidden px-3 text-sm";
  const stickyCell = "sticky z-[1] bg-surface";
  const renderRow = (index, style, measure) => {
    const r = modelRows[index];
    if (!r) return null;
    const row = r.original;
    const isSel = selectedSet.has(r.id);
    const isExp = expandedIds.has(r.id);
    const extra = getRowProps?.(row);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "none", "data-index": index, ref: measure, style, className: (0, import_cn.cn)(virtualOn && "absolute inset-x-0 top-0"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ...extra,
          id: `${uid}-r${index}`,
          role: "row",
          "data-row-index": index,
          "aria-rowindex": rowOffset + index + 2,
          "aria-selected": selectable ? isSel : void 0,
          style: { display: "grid", gridTemplateColumns: template, ...anyWrap ? { minHeight: rowH } : { height: rowH }, minWidth: totalWidth },
          className: (0, import_cn.cn)(
            "border-b border-line",
            isSel ? "bg-primary/15" : "hover:bg-surface-hover",
            index === activeIdx && "outline outline-2 -outline-offset-2 outline-primary",
            extra?.className
          ),
          onClick: (e) => {
            setActive(index);
            if (e.target.closest(interactive)) return;
            if (selectable) select(index, { shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey });
          },
          onDoubleClick: (e) => {
            if (onRowActivate && !e.target.closest(interactive)) onRowActivate(row);
          },
          onContextMenu: rowActions ? (e) => {
            e.preventDefault();
            setActive(index);
            setMenu({ id: r.id, x: e.clientX, y: e.clientY });
          } : void 0,
          children: [
            selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: (0, import_cn.cn)(cellBase, "justify-center px-0", stickyCell), style: { insetInlineStart: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "checkbox",
                "aria-label": selectRowLabel,
                checked: isSel,
                onChange: () => void 0,
                onClick: (e) => select(index, { shift: e.shiftKey }, true)
              }
            ) }),
            renderExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: (0, import_cn.cn)(cellBase, "justify-center px-0", stickyCell), style: { insetInlineStart: selectable ? SELECT_W : 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": isExp ? L.collapse : L.expand, "aria-expanded": isExp, onClick: () => toggleExpanded(r.id), className: "text-muted hover:text-fg", children: isExp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "size-4", "aria-hidden": true }) }) }),
            leaf.map((c) => {
              const spec = colById.get(c.id);
              const left = pinnedLeft.get(c.id);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "div",
                {
                  role: "gridcell",
                  "data-col": c.id,
                  className: (0, import_cn.cn)(cellBase, spec.numeric && "justify-end font-mono", left !== void 0 && stickyCell),
                  style: left !== void 0 && Number.isFinite(left) ? { insetInlineStart: left } : void 0,
                  children: spec.wrap ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "data-cell": true, className: "flex min-w-0 flex-wrap items-center gap-1 py-1", children: spec.cell(row) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-cell": true, className: "truncate", children: spec.cell(row) })
                },
                c.id
              );
            }),
            rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: (0, import_cn.cn)(cellBase, "justify-end px-1"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                "aria-label": L.actions,
                "aria-haspopup": "menu",
                className: "inline-flex size-7 items-center justify-center text-muted hover:text-fg",
                onClick: (e) => {
                  const b = e.currentTarget.getBoundingClientRect();
                  setMenu({ id: r.id, x: b.left, y: b.bottom });
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.MoreHorizontal, { className: "size-4", "aria-hidden": true })
              }
            ) })
          ]
        }
      ),
      renderExpanded && isExp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "row", style: { minWidth: totalWidth }, className: "border-b border-line bg-muted-bg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", "aria-colspan": colCount, className: "p-3 text-sm", children: renderExpanded(row) }) })
    ] }, r.id);
  };
  const menuRow = menu ? modelRows.find((r) => r.id === menu.id)?.original : void 0;
  const menuItems = menuRow !== void 0 && rowActions ? rowActions(menuRow) : [];
  const showEmpty = !loading && !error && n === 0;
  const skeletonRows = pg ? Math.min(pg.pageSize, 10) : 4;
  const summary = loading ? SG.loadingData : error ? SG.loadFailed : totalRows !== void 0 ? SG.results(n === 0 ? 0 : rowOffset + 1, rowOffset + n, totalRows) : SG.resultsUnknown(n === 0 ? 0 : rowOffset + 1, rowOffset + n);
  const scrollStyle = { height: virtualOn || stickyHeader ? viewportH : void 0, maxHeight: virtualOn || stickyHeader ? void 0 : viewportH };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridContext.Provider, { value: ctx, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex flex-col", className), children: [
    toolbar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 flex flex-wrap items-center gap-2", children: toolbar }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ref: scrollRef,
          role: gridRole,
          "aria-label": label,
          "aria-rowcount": manual && pg && totalRows === void 0 ? -1 : (manual && totalRows !== void 0 ? totalRows : n) + 1,
          "aria-colcount": colCount,
          "aria-multiselectable": selectable || void 0,
          "aria-busy": loading || void 0,
          "aria-activedescendant": activeIdx >= 0 && showRows && n > 0 ? `${uid}-r${activeIdx}` : void 0,
          tabIndex: 0,
          style: scrollStyle,
          className: (0, import_cn.cn)("relative overflow-auto border border-line bg-surface text-fg outline-none focus-visible:ring-2 focus-visible:ring-primary", refreshing && "opacity-60"),
          onKeyDown,
          onFocus: (e) => {
            if (e.target === e.currentTarget && activeIdx < 0 && n > 0) setActive(0);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "rowgroup", className: (0, import_cn.cn)(stickyHeader && "sticky top-0 z-10", "bg-surface"), style: { minWidth: totalWidth }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "row", "aria-rowindex": 1, style: { display: "grid", gridTemplateColumns: template, height: rowH, minWidth: totalWidth }, className: "border-b border-line-strong text-xs uppercase text-muted", children: [
                selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "columnheader", className: (0, import_cn.cn)(cellBase, "justify-center px-0", stickyCell), style: { insetInlineStart: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    "aria-label": selectAllLabel,
                    checked: n > 0 && ids.every((i) => selectedSet.has(i)),
                    ref: (el) => {
                      if (el) el.indeterminate = selected.length > 0 && !ids.every((i) => selectedSet.has(i));
                    },
                    onChange: () => {
                      const all = ids.every((i) => selectedSet.has(i));
                      if (manual) setSelected(all ? selected.filter((x) => !ids.includes(x)) : Array.from(/* @__PURE__ */ new Set([...selected, ...ids])));
                      else setSelected(all ? [] : ids);
                    }
                  }
                ) }),
                renderExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "columnheader", className: (0, import_cn.cn)(stickyCell), style: { insetInlineStart: selectable ? SELECT_W : 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: L.expand }) }),
                leaf.map((c) => {
                  const spec = colById.get(c.id);
                  const sIdx = sort.findIndex((s2) => s2.id === c.id);
                  const s = sort[sIdx];
                  const left = pinnedLeft.get(c.id);
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "div",
                    {
                      role: "columnheader",
                      "data-col": c.id,
                      "aria-sort": s ? s.dir === "asc" ? "ascending" : "descending" : spec.sortable ? "none" : void 0,
                      draggable: true,
                      onDragStart: (e) => {
                        dragId.current = c.id;
                        e.dataTransfer.effectAllowed = "move";
                      },
                      onDragOver: (e) => dragId.current && e.preventDefault(),
                      onDrop: (e) => {
                        e.preventDefault();
                        if (dragId.current) dropColumn(dragId.current, c.id);
                        dragId.current = null;
                      },
                      onKeyDown: (e) => {
                        if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
                          e.preventDefault();
                          const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
                          moveColumn(c.id, e.key === "ArrowRight" !== rtl ? 1 : -1);
                        }
                      },
                      className: (0, import_cn.cn)("relative", cellBase, spec.numeric && "justify-end", left !== void 0 && stickyCell),
                      style: left !== void 0 && Number.isFinite(left) ? { insetInlineStart: left } : void 0,
                      children: [
                        spec.sortable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "inline-flex min-w-0 items-center gap-1 font-[inherit] uppercase hover:text-fg",
                            onClick: (e) => cycleSort(c.id, e.shiftKey),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: spec.header }),
                              s && (s.dir === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUp, { className: "size-3 shrink-0", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowDown, { className: "size-3 shrink-0", "aria-hidden": true })),
                              s && sort.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px]", children: sIdx + 1 })
                            ]
                          }
                        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: spec.header }),
                        c.getCanResize() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "div",
                          {
                            role: "separator",
                            "aria-orientation": "vertical",
                            "aria-label": `${L.resize}: ${textOf(spec.header, c.id)}`,
                            "aria-valuenow": c.getSize(),
                            "aria-valuemin": spec.minWidth ?? 60,
                            tabIndex: 0,
                            draggable: false,
                            onMouseDown: (e) => {
                              e.stopPropagation();
                              const head = e.currentTarget.parentElement;
                              if (head) {
                                head.draggable = false;
                                window.addEventListener("mouseup", () => head.draggable = true, { once: true });
                              }
                              table.getHeaderGroups()[0]?.headers.find((h) => h.id === c.id)?.getResizeHandler()(e);
                            },
                            onDragStart: (e) => e.preventDefault(),
                            onDoubleClick: () => autoFit(c.id),
                            onKeyDown: (e) => {
                              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                              e.preventDefault();
                              e.stopPropagation();
                              const step = (e.shiftKey ? 50 : 10) * (e.key === "ArrowRight" ? 1 : -1);
                              setSizing({ ...sizing, [c.id]: Math.max(spec.minWidth ?? 60, c.getSize() + step) });
                            },
                            className: "absolute inset-y-0 end-0 w-1.5 cursor-col-resize touch-none bg-transparent hover:bg-primary focus-visible:bg-primary"
                          }
                        )
                      ]
                    },
                    c.id
                  );
                }),
                rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "columnheader", className: "relative", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: L.actions }) })
              ] }),
              hasFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "row", style: { display: "grid", gridTemplateColumns: template, minWidth: totalWidth }, className: "border-b border-line", children: [
                selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: stickyCell, style: { insetInlineStart: 0 } }),
                renderExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: stickyCell, style: { insetInlineStart: selectable ? SELECT_W : 0 } }),
                leaf.map((c) => {
                  const spec = colById.get(c.id);
                  const left = pinnedLeft.get(c.id);
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: (0, import_cn.cn)("min-w-0 px-2 py-1", left !== void 0 && stickyCell), style: left !== void 0 && Number.isFinite(left) ? { insetInlineStart: left } : void 0, children: spec.filter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterCell, { column: spec, value: filters.find((f) => f.id === c.id)?.value, onChange: (v) => setFilter(c.id, v), rows, label: L.filter }) }, c.id);
                }),
                rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell" })
              ] }),
              error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "row", style: { minWidth: totalWidth }, className: "border-b border-danger-line bg-danger-bg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "gridcell", "aria-colspan": colCount, className: "sticky z-[1] flex w-[min(100%,40rem)] items-center gap-3 p-3 text-sm text-danger", style: { insetInlineStart: 0 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "alert", className: "min-w-0 flex-1", children: error }),
                onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { "aria-hidden": true }), onClick: onRetry, children: SG.retry })
              ] }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "rowgroup", style: virtualOn ? { height: virtualizer.getTotalSize() - rowH, position: "relative", minWidth: totalWidth } : { minWidth: totalWidth }, children: [
              skeleton && Array.from({ length: skeletonRows }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "row", style: { display: "grid", gridTemplateColumns: template, height: rowH }, className: "border-b border-line", children: Array.from({ length: colCount }, (_2, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "gridcell", className: "flex items-center px-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, {}) }, j)) }, i)),
              showRows && (virtualOn ? virtualizer.getVirtualItems().map((v) => renderRow(v.index, { transform: `translateY(${v.start - rowH}px)` }, virtualizer.measureElement)) : modelRows.map((_, i) => renderRow(i)))
            ] })
          ]
        }
      ),
      refreshing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 z-20 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2 rounded-md border border-line bg-menu px-3 py-1.5 text-sm text-muted", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Loader2, { className: "size-4 animate-spin motion-reduce:animate-none" }),
        SG.refreshing
      ] }) })
    ] }),
    pg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-2 border border-t-0 border-line bg-surface px-3 py-2 text-sm text-muted", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-live": "polite", className: "sr-only", children: summary }),
      pg.onPageSizeChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SG.rowsPerPage }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Select, { className: "h-8 w-20", value: pg.pageSize, onChange: (e) => pg.onPageSizeChange?.(Number(e.target.value)), children: Array.from(/* @__PURE__ */ new Set([...pg.pageSizes ?? [10, 25, 50, 100], pg.pageSize])).sort((x, y) => x - y).map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: size, children: size }, size)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ms-auto [&_.pagination]:p-0", children: totalRows !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_data.Pagination, { page: pg.page, pageCount: Math.max(1, Math.ceil(totalRows / pg.pageSize)), total: totalRows, pageSize: pg.pageSize, onPageChange: pg.onPageChange }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "pagination p-0", "aria-label": laf.pagination, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SG.page(pg.page) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pages", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "page-btn", "aria-label": laf.previousPage, disabled: pg.page <= 1, onClick: () => pg.onPageChange(pg.page - 1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronLeft, { className: "size-4", "aria-hidden": true }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "page-btn", "aria-label": laf.nextPage, disabled: !pg.hasNext, onClick: () => pg.onPageChange(pg.page + 1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "size-4", "aria-hidden": true }) })
        ] })
      ] }) })
    ] }),
    showEmpty && (empty ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.EmptyState, { title: L.empty })),
    bulkActions && selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "toolbar", "aria-label": L.selectedCount(selected.length), className: "sticky bottom-0 z-10 flex items-center gap-3 border border-line bg-surface px-3 py-2 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: L.selectedCount(selected.length) }),
      bulkActions(selected),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": L.clearSelection, className: "ms-auto text-muted hover:text-fg", onClick: () => setSelected([]), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
    ] }),
    rowActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenu, { open: !!menu && menuItems.length > 0, onOpenChange: (o) => !o && setMenu(null), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "pointer-events-none fixed size-0", style: menu ? { left: menu.x, top: menu.y } : void 0 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_overlay.DropdownMenuContent,
        {
          align: "start",
          onCloseAutoFocus: (e) => {
            e.preventDefault();
            scrollRef.current?.focus();
          },
          children: menuItems.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(React.Fragment, { children: [
            m.separatorBefore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuSeparator, {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuItem, { danger: m.danger, disabled: m.disabled, onSelect: () => m.onSelect(), children: [
              m.icon,
              m.label
            ] })
          ] }, m.id))
        }
      )
    ] })
  ] }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DataGrid,
  GridColumnsMenu,
  GridDensityToggle,
  GridSearch
});
//# sourceMappingURL=datagrid.cjs.map