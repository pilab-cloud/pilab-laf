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
  TreeView: () => TreeView
});
module.exports = __toCommonJS(tree_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react_virtual = require("@tanstack/react-virtual");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_feedback = require("./feedback.cjs");
var import_virtual = require("./virtual.cjs");
var import_menu_spec = require("./menu-spec.cjs");
const toArr = (v) => v === void 0 ? void 0 : Array.isArray(v) ? v : [v];
const dot = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-primary",
  neutral: "bg-muted"
};
const textOf = (n) => (n.textValue ?? (typeof n.label === "string" ? n.label : n.id)).toLowerCase();
const isLazy = (n) => !!n.hasChildren && !n.children?.length;
const expandable = (n) => !!n.children?.length || !!n.hasChildren;
function TreeView({
  nodes,
  label,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  selected: selectedProp,
  defaultSelected,
  onSelect: onSelectProp,
  selection = "single",
  onSelectedChange,
  onActivate,
  loadChildren,
  contextMenu,
  onMove,
  dragAdapter,
  virtual,
  height = 400,
  rowHeight = 28,
  labels,
  className
}) {
  const l = { loading: "Loading\u2026", error: "Failed to load", retry: "Retry", contextMenu: "Actions", ...labels };
  const multi = selection === "multiple";
  const [expanded, setExpanded] = (0, import_utils.useControllableState)({
    value: expandedProp,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange
  });
  const [selectedIds, setSelectedIds] = (0, import_utils.useControllableState)({
    value: toArr(selectedProp),
    defaultValue: toArr(defaultSelected) ?? [],
    onChange: onSelectedChange
  });
  const open = React.useMemo(() => new Set(expanded), [expanded]);
  const chosen = React.useMemo(() => new Set(selectedIds), [selectedIds]);
  const [loadState, setLoadState] = React.useState({});
  const rows = React.useMemo(() => {
    const out = [];
    const walk = (list, level, parent) => {
      list.forEach((node, i) => {
        const idx = out.length;
        out.push({ kind: "node", node, level, set: list.length, pos: i + 1, parent });
        if (!open.has(node.id)) return;
        if (node.children?.length) walk(node.children, level + 1, idx);
        else if (loadState[node.id]) out.push({ kind: loadState[node.id], id: node.id, level: level + 1, parent: idx });
      });
    };
    walk(nodes, 1, -1);
    return out;
  }, [nodes, open, loadState]);
  const indexOf = React.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    rows.forEach((r, i) => r.kind === "node" && m.set(r.node.id, i));
    return m;
  }, [rows]);
  const [focusId, setFocusId] = React.useState(selectedIds[0] ?? rows[0]?.node?.id);
  const focusIdx = focusId !== void 0 ? indexOf.get(focusId) ?? 0 : 0;
  const anchor = React.useRef(void 0);
  const pendingFocus = React.useRef(void 0);
  const refs = React.useRef(/* @__PURE__ */ new Map());
  const scrollRef = React.useRef(null);
  const [menu, setMenu] = React.useState(null);
  const useVirt = virtual ?? rows.length > 500;
  const focusIdxRef = React.useRef(focusIdx);
  focusIdxRef.current = focusIdx;
  const virt = (0, import_react_virtual.useVirtualizer)({
    count: useVirt ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    overscan: 8,
    initialRect: { width: 0, height },
    observeElementRect: import_virtual.observeRectWithFallback,
    // keep the roving-tabindex row mounted so the tree stays reachable by Tab
    rangeExtractor: (range) => {
      const base = (0, import_react_virtual.defaultRangeExtractor)(range);
      const f = focusIdxRef.current;
      return f < range.count && !base.includes(f) ? [...base, f].sort((a, b) => a - b) : base;
    }
  });
  const load = React.useCallback(
    (id) => {
      if (!loadChildren) return;
      setLoadState((s) => ({ ...s, [id]: "loading" }));
      loadChildren(id).then(
        () => setLoadState((s) => {
          const { [id]: _drop, ...rest } = s;
          return rest;
        }),
        () => setLoadState((s) => ({ ...s, [id]: "error" }))
      );
    },
    [loadChildren]
  );
  const setOpen = (node, to) => {
    if (to === open.has(node.id)) return;
    if (to) {
      setExpanded([...expanded, node.id]);
      if (isLazy(node) && loadState[node.id] !== "loading") load(node.id);
    } else setExpanded(expanded.filter((e) => e !== node.id));
  };
  const move = (idx) => {
    const r = rows[idx];
    if (!r || r.kind !== "node") return;
    setFocusId(r.node.id);
    pendingFocus.current = r.node.id;
    if (useVirt) virt.scrollToIndex(idx);
  };
  React.useEffect(() => {
    const id = pendingFocus.current;
    if (id === void 0) return;
    const el = refs.current.get(id);
    if (el) {
      pendingFocus.current = void 0;
      el.focus();
    }
  });
  const commit = (ids, id) => {
    setSelectedIds(ids);
    onSelectProp?.(id);
  };
  const select = (idx, mode) => {
    const r = rows[idx];
    if (!r || r.kind !== "node" || r.node.disabled) return;
    const id = r.node.id;
    if (!multi || mode === "replace") {
      anchor.current = id;
      commit([id], id);
    } else if (mode === "toggle") {
      anchor.current = id;
      commit(chosen.has(id) ? selectedIds.filter((s) => s !== id) : [...selectedIds, id], id);
    } else {
      const a = indexOf.get(anchor.current ?? id) ?? idx;
      const [from, to] = a < idx ? [a, idx] : [idx, a];
      const ids = rows.slice(from, to + 1).flatMap((x) => x.kind === "node" && !x.node.disabled ? [x.node.id] : []);
      commit(ids, id);
    }
  };
  const typed = React.useRef({ buf: "", t: 0 });
  const typeAhead = (ch, from) => {
    const ta = typed.current;
    if (ta.t) clearTimeout(ta.t);
    ta.buf += ch.toLowerCase();
    ta.t = setTimeout(() => {
      ta.buf = "";
      ta.t = 0;
    }, 700);
    const single = ta.buf.split("").every((c) => c === ta.buf[0]);
    const q = single ? ta.buf[0] : ta.buf;
    const start = single ? from + 1 : from;
    for (let k = 0; k < rows.length; k++) {
      const i = (start + k) % rows.length;
      const r = rows[i];
      if (r.kind === "node" && textOf(r.node).startsWith(q)) return move(i);
    }
  };
  const openMenuAt = (id, x, y) => {
    if (contextMenu && contextMenu(id).length) setMenu({ id, x, y });
  };
  const onKeyDown = (e, idx) => {
    const r = rows[idx];
    if (r.kind !== "node") {
      if (e.key === "ArrowLeft") move(r.parent);
      else if (e.key === "ArrowDown") move(idx + 1);
      else if (e.key === "ArrowUp") move(idx - 1);
      else if ((e.key === "Enter" || e.key === " ") && r.kind === "error") load(r.id);
      else return;
      e.preventDefault();
      return;
    }
    const { node } = r;
    const can = expandable(node);
    const key = e.key;
    if (key === "ArrowDown" || key === "ArrowUp") {
      const to = Math.min(Math.max(idx + (key === "ArrowDown" ? 1 : -1), 0), rows.length - 1);
      const t = rows[to];
      if (e.shiftKey && multi && t?.kind === "node") {
        anchor.current ??= node.id;
        select(to, "range");
        move(to);
      } else if (t?.kind === "node") move(to);
      else if (t) move(to + (key === "ArrowDown" ? 1 : -1));
    } else if (key === "Home") move(0);
    else if (key === "End") move(rows.length - 1);
    else if (key === "ArrowRight") {
      if (can && !open.has(node.id)) setOpen(node, true);
      else if (can && rows[idx + 1]?.kind === "node" && rows[idx + 1].level > r.level) move(idx + 1);
    } else if (key === "ArrowLeft") {
      if (can && open.has(node.id)) setOpen(node, false);
      else if (r.parent >= 0) move(r.parent);
    } else if (key === "*") {
      const sibs = r.parent < 0 ? nodes : rows[r.parent].node.children ?? [];
      const add = sibs.filter((s) => expandable(s) && !open.has(s.id));
      if (add.length) {
        setExpanded([...expanded, ...add.map((s) => s.id)]);
        add.filter(isLazy).forEach((s) => load(s.id));
      }
    } else if (key === "Enter") {
      if (node.disabled) return e.preventDefault();
      select(idx, "replace");
      onActivate?.(node.id);
    } else if (key === " ") {
      if (!node.disabled) select(idx, multi ? "toggle" : "replace");
    } else if (key === "a" && multi && (e.ctrlKey || e.metaKey)) {
      const ids = rows.flatMap((x) => x.kind === "node" && !x.node.disabled ? [x.node.id] : []);
      setSelectedIds(ids);
    } else if (key === "F10" && e.shiftKey || key === "ContextMenu") {
      const b = e.currentTarget.getBoundingClientRect();
      openMenuAt(node.id, b.left + 16, b.bottom);
    } else if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      typeAhead(key, idx);
    } else return;
    e.preventDefault();
  };
  const renderRow = (idx, style) => {
    const r = rows[idx];
    const indent = (r.level - 1) * 16 + 4;
    if (r.kind !== "node") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          role: "treeitem",
          "aria-level": r.level,
          "aria-selected": false,
          "aria-disabled": true,
          "aria-busy": r.kind === "loading",
          tabIndex: -1,
          ref: (el) => {
            const k = `${r.kind}-${r.id}`;
            if (el) refs.current.set(k, el);
            else refs.current.delete(k);
          },
          onKeyDown: (e) => onKeyDown(e, idx),
          className: "flex h-7 items-center gap-2 pe-2 text-sm text-muted outline-none",
          style: { ...style, paddingInlineStart: `${indent + 20}px` },
          children: r.kind === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-3 w-24" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: l.loading })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-danger", children: l.error }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => load(r.id), children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCw, { className: "size-3", "aria-hidden": true }),
              l.retry
            ] })
          ] })
        },
        `${r.kind}-${r.id}`
      );
    }
    const { node } = r;
    const can = expandable(node);
    const isOpen = open.has(node.id);
    const isSel = chosen.has(node.id);
    const RowEl = dragAdapter && onMove && !node.disabled ? dragAdapter.Row : "div";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      RowEl,
      {
        "data-tree-id": node.id,
        ref: (el) => {
          if (el) refs.current.set(node.id, el);
          else refs.current.delete(node.id);
        },
        role: "treeitem",
        "aria-level": r.level,
        "aria-setsize": r.set,
        "aria-posinset": r.pos,
        "aria-expanded": can ? isOpen : void 0,
        "aria-selected": isSel,
        "aria-disabled": node.disabled || void 0,
        tabIndex: focusId === node.id ? 0 : -1,
        onFocus: () => setFocusId(node.id),
        onKeyDown: (e) => onKeyDown(e, idx),
        onClick: (e) => {
          if (node.disabled) return;
          select(idx, e.shiftKey ? "range" : e.metaKey || e.ctrlKey ? "toggle" : "replace");
        },
        onDoubleClick: () => !node.disabled && onActivate?.(node.id),
        onContextMenu: (e) => {
          if (!contextMenu) return;
          e.preventDefault();
          openMenuAt(node.id, e.clientX, e.clientY);
        },
        className: (0, import_cn.cn)(
          "flex h-7 cursor-pointer items-center gap-1.5 rounded-sm border-s-2 border-transparent pe-2 text-sm text-muted outline-none hover:bg-surface-hover hover:text-fg focus-visible:ring-2 focus-visible:ring-primary",
          isSel && "border-primary bg-primary-light text-fg",
          node.disabled && "cursor-not-allowed opacity-50 hover:bg-transparent hover:text-muted"
        ),
        style: { ...style, paddingInlineStart: `${indent}px` },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: "flex size-4 shrink-0 items-center justify-center",
              onClick: (e) => {
                if (!can) return;
                e.stopPropagation();
                if (!node.disabled) setOpen(node, !isOpen);
              },
              children: can && (isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "size-4 rtl:rotate-180", "aria-hidden": true }))
            }
          ),
          node.icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-4 shrink-0 items-center justify-center [&>svg]:size-4", children: node.icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate", children: node.label }),
          node.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: (0, import_cn.cn)("size-2 shrink-0 rounded-full", dot[node.status]) }),
          node.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: node.status }),
          node.badge
        ]
      },
      node.id
    );
  };
  const menuItems = menu && contextMenu ? contextMenu(menu.id) : [];
  const menuEl = menu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_menu_spec.PointMenu,
    {
      x: menu.x,
      y: menu.y,
      items: menuItems,
      label: l.contextMenu,
      onClose: () => {
        const el = refs.current.get(menu.id);
        setMenu(null);
        el?.focus();
      }
    }
  );
  const Root = dragAdapter && onMove ? dragAdapter.Root : null;
  const wrap = (el) => Root ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, { selectedIds, onMove, children: el }) : el;
  if (!useVirt) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      wrap(
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "tree", "aria-label": label, "aria-multiselectable": multi || void 0, className, children: rows.map((_, i) => renderRow(i)) })
      ),
      menuEl
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    wrap(
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          ref: scrollRef,
          role: "tree",
          "aria-label": label,
          "aria-multiselectable": multi || void 0,
          className: (0, import_cn.cn)("relative overflow-auto", className),
          style: { height },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative w-full", style: { height: virt.getTotalSize() }, children: virt.getVirtualItems().map(
            (v) => renderRow(v.index, { position: "absolute", insetInline: 0, top: v.start, height: v.size })
          ) })
        }
      )
    ),
    menuEl
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TreeView
});
//# sourceMappingURL=tree.cjs.map