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
var server_grid_exports = {};
__export(server_grid_exports, {
  ServerDataGrid: () => ServerDataGrid,
  browserSearchParams: () => browserSearchParams,
  serverGridFromSearchParams: () => serverGridFromSearchParams,
  serverGridToSearchParams: () => serverGridToSearchParams,
  useServerGrid: () => useServerGrid
});
module.exports = __toCommonJS(server_grid_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_portal = require("../messages/portal.en.cjs");
var import_datagrid = require("./datagrid.cjs");
var import_filterbar = require("./filterbar.cjs");
var import_form = require("./form.cjs");
var import_primitives = require("./primitives.cjs");
var import_toolbar = require("./toolbar.cjs");
const portalDefaults = { portal: import_portal.portalEn };
const browserSearchParams = {
  read: () => typeof location === "undefined" ? "" : location.search,
  write: (search, mode) => {
    if (typeof history === "undefined") return;
    const url = `${location.pathname}${search ? `?${search}` : ""}${location.hash}`;
    if (mode === "push") history.pushState(history.state, "", url);
    else history.replaceState(history.state, "", url);
  },
  subscribe: (onChange) => {
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }
};
const own = (key, prefix) => key === `${prefix}q` || key === `${prefix}sort` || key === `${prefix}page` || key === `${prefix}size` || key.startsWith(`${prefix}f.`) || key.startsWith(`${prefix}fj.`);
const positive = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : void 0;
};
function serverGridFromSearchParams(search, defaults = {}, prefix = "") {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  const sort = [];
  for (const part of (params.get(`${prefix}sort`) ?? "").split(",").filter(Boolean)) {
    const i = part.lastIndexOf(":");
    const dir = part.slice(i + 1);
    if (i > 0 && (dir === "asc" || dir === "desc")) sort.push({ id: decodeURIComponent(part.slice(0, i)), dir });
  }
  const filters = [];
  params.forEach((value, key) => {
    if (key.startsWith(`${prefix}f.`)) filters.push({ id: key.slice(prefix.length + 2), value });
    else if (key.startsWith(`${prefix}fj.`)) {
      try {
        filters.push({ id: key.slice(prefix.length + 3), value: JSON.parse(value) });
      } catch {
      }
    }
  });
  return {
    sort: params.has(`${prefix}sort`) ? sort : defaults.sort ?? [],
    filters: filters.length ? filters : defaults.filters ?? [],
    search: params.get(`${prefix}q`) ?? defaults.search ?? "",
    page: positive(params.get(`${prefix}page`)) ?? defaults.page ?? 1,
    pageSize: positive(params.get(`${prefix}size`)) ?? defaults.pageSize ?? 25
  };
}
function serverGridToSearchParams(state, params = new URLSearchParams(), defaults = {}, prefix = "") {
  for (const key of [...params.keys()]) if (own(key, prefix)) params.delete(key);
  if (state.search) params.set(`${prefix}q`, state.search);
  const defaultSort = (defaults.sort ?? []).map((s) => `${s.id}:${s.dir}`).join(",");
  const sort = state.sort.map((s) => `${encodeURIComponent(s.id)}:${s.dir}`).join(",");
  if (sort !== defaultSort) params.set(`${prefix}sort`, sort);
  if (state.page > 1) params.set(`${prefix}page`, String(state.page));
  if (state.pageSize !== (defaults.pageSize ?? 25)) params.set(`${prefix}size`, String(state.pageSize));
  for (const f of state.filters) {
    if (typeof f.value === "string") params.append(`${prefix}f.${f.id}`, f.value);
    else params.append(`${prefix}fj.${f.id}`, JSON.stringify(f.value));
  }
  return params;
}
const isAbort = (e) => typeof e === "object" && e !== null && e.name === "AbortError";
const sameQuery = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function useServerGrid(options) {
  const { fetcher, initialSort, initialFilters, initialSearch, initialPage, pageSize: pageSizeOption = 25, debounceMs = 300, urlSync, enabled = true, keepPreviousData = true } = options;
  const { t } = (0, import_i18n.useLafDefaults)(portalDefaults);
  const SG = t.components.portal.serverGrid;
  const urlOpts = urlSync ? urlSync === true ? {} : urlSync : void 0;
  const adapter = urlOpts?.adapter ?? browserSearchParams;
  const prefix = urlOpts?.prefix ?? "";
  const urlMode = urlOpts?.history ?? "replace";
  const defaults = React.useRef({ sort: initialSort ?? [], filters: initialFilters ?? [], search: initialSearch ?? "", page: initialPage ?? 1, pageSize: pageSizeOption });
  const [core, setCore] = React.useState(() => urlOpts ? serverGridFromSearchParams(adapter.read(), defaults.current, prefix) : defaults.current);
  const [input, setInput] = React.useState(core.search);
  const [tick, setTick] = React.useState(0);
  const [data, setData] = React.useState(null);
  const [status, setStatus] = React.useState({ loading: enabled, error: null });
  const fetcherRef = React.useRef(fetcher);
  fetcherRef.current = fetcher;
  const onErrorRef = React.useRef(options.onError);
  onErrorRef.current = options.onError;
  const timer = React.useRef(void 0);
  const pending = React.useRef(input);
  const cursors = React.useRef({ key: "", byPage: {} });
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const commitSearch = React.useCallback((value) => {
    clearTimeout(timer.current);
    setCore((c) => c.search === value ? c : { ...c, search: value, page: 1 });
  }, []);
  const setSearch = React.useCallback(
    (value) => {
      setInput(value);
      pending.current = value;
      clearTimeout(timer.current);
      if (debounceMs <= 0) commitSearch(value);
      else timer.current = setTimeout(() => commitSearch(value), debounceMs);
    },
    [debounceMs, commitSearch]
  );
  const flushSearch = React.useCallback(() => commitSearch(pending.current), [commitSearch]);
  const setSort = React.useCallback((sort) => setCore((c) => ({ ...c, sort, page: 1 })), []);
  const setFilters = React.useCallback((filters) => setCore((c) => ({ ...c, filters, page: 1 })), []);
  const setPageSize = React.useCallback((pageSize) => setCore((c) => c.pageSize === pageSize ? c : { ...c, pageSize, page: 1 }), []);
  const setPage = React.useCallback((page) => setCore((c) => page < 1 || c.page === page ? c : { ...c, page }), []);
  const refresh = React.useCallback(() => setTick((n) => n + 1), []);
  const reset = React.useCallback(() => {
    clearTimeout(timer.current);
    const d = defaults.current;
    pending.current = d.search;
    setInput(d.search);
    setCore({ ...d });
  }, []);
  const queryKey = JSON.stringify([core.sort, core.pageSize, core.filters, core.search]);
  const requestKey = `${queryKey}|${core.page}`;
  React.useEffect(() => {
    if (!enabled) return;
    if (cursors.current.key !== queryKey) cursors.current = { key: queryKey, byPage: {} };
    const ac = new AbortController();
    setStatus((s) => s.loading && s.error === null ? s : { loading: true, error: null });
    let promise;
    try {
      promise = Promise.resolve(fetcherRef.current({ ...core, cursor: cursors.current.byPage[core.page], signal: ac.signal }));
    } catch (e) {
      promise = Promise.reject(e);
    }
    promise.then(
      (res) => {
        if (ac.signal.aborted) return;
        if (res.nextCursor) cursors.current.byPage[core.page + 1] = res.nextCursor;
        setData({ rows: res.rows, total: res.total, nextCursor: res.nextCursor, key: requestKey });
        setStatus({ loading: false, error: null });
      },
      (error) => {
        if (ac.signal.aborted || isAbort(error)) return;
        setStatus({ loading: false, error });
        onErrorRef.current?.(error);
      }
    );
    return () => ac.abort();
  }, [core, tick, enabled]);
  const total = data?.total;
  const pageCount = total === void 0 ? void 0 : Math.max(1, Math.ceil(total / core.pageSize));
  React.useEffect(() => {
    if (data?.key === requestKey && pageCount !== void 0 && core.page > pageCount) setCore((c) => ({ ...c, page: pageCount }));
  }, [data, requestKey, pageCount, core.page]);
  const urlRef = React.useRef({ adapter, prefix, urlMode });
  urlRef.current = { adapter, prefix, urlMode };
  React.useEffect(() => {
    if (!urlOpts) return;
    const params = serverGridToSearchParams(core, new URLSearchParams(adapter.read()), defaults.current, prefix);
    const next = params.toString();
    if (next !== new URLSearchParams(adapter.read()).toString()) adapter.write(next, urlMode);
  }, [core]);
  React.useEffect(() => {
    if (!urlOpts || !adapter.subscribe) return;
    return adapter.subscribe(() => {
      const { adapter: a, prefix: p } = urlRef.current;
      const parsed = serverGridFromSearchParams(a.read(), defaults.current, p);
      pending.current = parsed.search;
      setInput(parsed.search);
      setCore((c) => sameQuery(c, parsed) ? c : parsed);
    });
  }, [!!urlOpts, adapter]);
  const stale = data !== null && data.key !== requestKey;
  const rows = React.useMemo(() => data && (keepPreviousData || !stale) ? data.rows : [], [data, keepPreviousData, stale]);
  const hasNext = total !== void 0 ? core.page < (pageCount ?? 1) : data?.nextCursor !== void 0 ? !!data.nextCursor : rows.length >= core.pageSize;
  const errorText = status.error === null ? void 0 : `${SG.loadFailed} ${status.error instanceof Error ? status.error.message : ""}`.trim();
  const pagination = {
    page: core.page,
    pageSize: core.pageSize,
    total,
    hasNext,
    onPageChange: setPage,
    onPageSizeChange: setPageSize
  };
  return {
    rows,
    total,
    pageCount,
    hasNext,
    sort: core.sort,
    page: core.page,
    pageSize: core.pageSize,
    filters: core.filters,
    search: input,
    query: core,
    loading: status.loading,
    initialLoading: status.loading && data === null,
    stale,
    error: status.error,
    setSort,
    setFilters,
    setSearch,
    flushSearch,
    setPage,
    setPageSize,
    reset,
    refresh,
    gridProps: {
      rows,
      manual: true,
      sort: core.sort,
      onSortChange: setSort,
      filters: core.filters,
      onFiltersChange: setFilters,
      search: input,
      onSearchChange: setSearch,
      loading: status.loading,
      error: errorText,
      onRetry: refresh,
      rowCount: total,
      pagination
    }
  };
}
const TEXT_ID = "$text";
const isBarFilter = (f) => f.id === TEXT_ID || typeof f.value === "object" && f.value !== null && Array.isArray(f.value.values);
function barFilters(parsed) {
  const out = parsed.filters.map((f) => ({ id: f.key, value: { op: f.op, values: f.values, negated: f.negated } }));
  if (parsed.text.length) out.push({ id: TEXT_ID, value: parsed.text });
  return out;
}
function barQuery(filters) {
  const tokens = filters.filter(isBarFilter).flatMap(
    (f) => f.id === TEXT_ID ? f.value.map((t) => ({ type: "text", ...t })) : [{ type: "field", key: f.id, ...f.value }]
  );
  return (0, import_filterbar.serializeFilter)(tokens);
}
function ServerDataGrid({
  fetcher,
  initialSort,
  initialFilters,
  initialSearch,
  initialPage,
  pageSize,
  debounceMs,
  urlSync,
  enabled,
  keepPreviousData,
  onError,
  pageSizes,
  searchable = true,
  searchPlaceholder,
  filterFields,
  filterBar,
  toolbarStart,
  toolbarEnd,
  refreshable = true,
  controllerRef,
  ...grid
}) {
  const { t } = (0, import_i18n.useLafDefaults)(portalDefaults);
  const SG = { ...t.components.portal.serverGrid, ...grid.labels };
  const ctl = useServerGrid({ fetcher, initialSort, initialFilters, initialSearch, initialPage, pageSize, debounceMs, urlSync, enabled, keepPreviousData, onError });
  React.useImperativeHandle(controllerRef, () => ctl);
  const { gridProps } = ctl;
  const pagination = pageSizes ? { ...gridProps.pagination, pageSizes } : gridProps.pagination;
  const hasToolbar = searchable || !!filterFields || !!toolbarStart || !!toolbarEnd || refreshable;
  const toolbar = hasToolbar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_toolbar.Toolbar, { "aria-label": grid.label, className: "w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_toolbar.ToolbarContent, { children: [
    searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_toolbar.ToolbarItem, { grow: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_form.SearchInput,
      {
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { "aria-hidden": true }),
        "aria-label": SG.search,
        placeholder: searchPlaceholder ?? SG.search,
        value: ctl.search,
        onChange: (e) => ctl.setSearch(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && ctl.flushSearch(),
        className: "w-full"
      }
    ) }),
    filterFields && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_toolbar.ToolbarItem, { grow: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_filterbar.FilterBar,
      {
        savedViews: false,
        ...filterBar,
        fields: filterFields,
        value: barQuery(ctl.filters),
        onChange: (_q, parsed) => ctl.setFilters([...ctl.filters.filter((f) => !isBarFilter(f)), ...barFilters(parsed)])
      }
    ) }),
    toolbarStart,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_toolbar.ToolbarGroup, { align: "end", children: [
      toolbarEnd,
      refreshable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { label: SG.refresh, icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { className: "size-4" }), onClick: ctl.refresh })
    ] })
  ] }) });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_datagrid.DataGrid, { ...grid, ...gridProps, pagination, toolbar: toolbar || void 0 });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ServerDataGrid,
  browserSearchParams,
  serverGridFromSearchParams,
  serverGridToSearchParams,
  useServerGrid
});
//# sourceMappingURL=server-grid.cjs.map