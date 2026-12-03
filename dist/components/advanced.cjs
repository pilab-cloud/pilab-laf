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
var advanced_exports = {};
__export(advanced_exports, {
  CommandPalette: () => CommandPalette,
  ContextMenu: () => ContextMenu,
  ContextMenuContent: () => ContextMenuContent,
  ContextMenuItem: () => ContextMenuItem,
  ContextMenuSeparator: () => ContextMenuSeparator,
  ContextMenuTrigger: () => ContextMenuTrigger,
  DiffView: () => DiffView
});
module.exports = __toCommonJS(advanced_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var ContextPrimitive = __toESM(require("@radix-ui/react-context-menu"), 1);
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_more = require("./more.cjs");
var import_i18n = require("../i18n.cjs");
const ContextMenu = ContextPrimitive.Root;
const ContextMenuTrigger = ContextPrimitive.Trigger;
function ContextMenuContent({ className, ...props }) {
  const container = (0, import_i18n.usePortalContainer)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Portal, { container, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Content, { className: (0, import_cn.cn)("dropdown-menu relative! top-auto! start-auto! z-30 min-w-48", className), ...props }) });
}
function ContextMenuItem({ danger, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    ContextPrimitive.Item,
    {
      className: (0, import_cn.cn)("dropdown-item outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg", danger && "danger", className),
      ...props
    }
  );
}
function ContextMenuSeparator({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextPrimitive.Separator, { className: (0, import_cn.cn)("dropdown-sep", className), ...props });
}
function CommandPalette({
  commands,
  open,
  onOpenChange,
  placeholder: placeholderProp,
  emptyText: emptyTextProp,
  search,
  recent,
  onCommandRun
}) {
  const { t } = (0, import_i18n.useLaf)();
  const portalContainer = (0, import_i18n.usePortalContainer)();
  const placeholder = placeholderProp ?? t.commandPlaceholder;
  const emptyText = emptyTextProp ?? t.noResults;
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [remote, setRemote] = React.useState(null);
  const [pending, setPending] = React.useState(false);
  const listId = React.useId();
  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  React.useEffect(() => {
    if (!open) {
      setQuery("");
      setRemote(null);
    }
  }, [open]);
  React.useEffect(() => {
    if (!search || !open || !query) {
      setRemote(null);
      setPending(false);
      return;
    }
    let stale = false;
    setPending(true);
    search(query).then(
      (items) => {
        if (stale) return;
        setRemote({ query, items });
        setPending(false);
      },
      () => {
        if (stale) return;
        setRemote({ query, items: [] });
        setPending(false);
      }
    );
    return () => {
      stale = true;
    };
  }, [search, query, open]);
  const q = query.toLowerCase();
  const sections = React.useMemo(() => {
    const out = [];
    if (!q) {
      if (recent?.length) out.push({ heading: t.recent, items: recent });
    }
    const seen = /* @__PURE__ */ new Set();
    const all = [...commands.filter((c) => c.label.toLowerCase().includes(q)), ...remote?.query === query ? remote.items : []].filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
    const byGroup = /* @__PURE__ */ new Map();
    all.forEach((c) => byGroup.set(c.group, [...byGroup.get(c.group) ?? [], c]));
    const grouped = [...byGroup.keys()].some((g) => g !== void 0);
    byGroup.forEach((items, group) => out.push({ heading: grouped ? group : void 0, items }));
    return out;
  }, [commands, remote, q, query, recent, t.recent]);
  const results = sections.flatMap((s) => s.items.map((c) => ({ c, section: s })));
  React.useEffect(() => setActive(0), [query]);
  const run = (c) => {
    onOpenChange(false);
    c.onSelect();
    onCommandRun?.(c);
  };
  let flat = 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Root, { open, onOpenChange, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Portal, { container: portalContainer, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      DialogPrimitive.Content,
      {
        "aria-describedby": void 0,
        className: "popup fixed top-[20%] start-1/2 z-50 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 rtl:translate-x-1/2 overflow-hidden p-0",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Title, { className: "sr-only", children: t.commandPalette }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 border-b border-line px-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { className: "size-4 text-subtle", "aria-hidden": true }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                role: "combobox",
                "aria-expanded": true,
                "aria-controls": listId,
                "aria-activedescendant": results[active] ? `${listId}-${active}` : void 0,
                "aria-label": t.command,
                autoFocus: true,
                placeholder,
                className: "h-11 flex-1 border-0 bg-transparent text-fg outline-none",
                value: query,
                onChange: (e) => setQuery(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
                  else if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
                  else if (e.key === "Enter" && results[active]) run(results[active].c);
                  else return;
                  e.preventDefault();
                }
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: listId, role: "listbox", "aria-busy": pending, className: "m-0 max-h-72 overflow-auto p-1", children: [
            results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 py-2 text-sm text-muted", children: pending ? t.loading : emptyText }),
            sections.map((sec, si) => {
              const headId = `${listId}-h${si}`;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-labelledby": sec.heading ? headId : void 0, children: [
                sec.heading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: headId, role: "presentation", className: "px-3 pt-2 pb-1 text-xs font-medium text-subtle", children: sec.heading }),
                sec.items.map((c) => {
                  const i = flat++;
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "div",
                    {
                      id: `${listId}-${i}`,
                      role: "option",
                      "aria-selected": i === active,
                      onMouseEnter: () => setActive(i),
                      onClick: () => run(c),
                      className: (0, import_cn.cn)("flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm text-muted", i === active && "bg-surface-hover text-fg"),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1", children: c.label }),
                        c.group && !sec.heading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-subtle", children: c.group }),
                        c.shortcut && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_more.Kbd, { children: c.shortcut })
                      ]
                    },
                    `${si}-${c.id}`
                  );
                })
              ] }, si);
            })
          ] })
        ]
      }
    )
  ] }) });
}
function DiffView({ before, after, label, mode = "split" }) {
  const ops = React.useMemo(() => (0, import_utils.diffLines)(before, after), [before, after]);
  const wrap = "overflow-auto rounded-md border border-line bg-black/30 font-mono text-[0.8125rem]";
  if (mode === "unified")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": label, className: wrap, children: ops.map((op, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("px-3 whitespace-pre", op.type === "del" && "bg-danger-bg text-danger", op.type === "add" && "bg-ok-bg text-ok"), children: [
      op.type === "del" ? "- " : op.type === "add" ? "+ " : "  ",
      op.text
    ] }, i)) });
  const rows = [];
  for (let i = 0; i < ops.length; ) {
    const op = ops[i];
    if (op.type === "same") {
      rows.push({ l: op.text, r: op.text, kind: "same" });
      i++;
      continue;
    }
    const dels = [];
    const adds = [];
    while (i < ops.length && ops[i].type !== "same") (ops[i].type === "del" ? dels : adds).push(ops[i++].text);
    for (let k = 0; k < Math.max(dels.length, adds.length); k++) rows.push({ l: dels[k], r: adds[k], kind: "change" });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": label, className: wrap, children: rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 divide-x divide-line", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("px-3 whitespace-pre", row.kind === "change" && row.l !== void 0 && "bg-danger-bg text-danger"), children: row.l ?? "" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("px-3 whitespace-pre", row.kind === "change" && row.r !== void 0 && "bg-ok-bg text-ok"), children: row.r ?? "" })
  ] }, i)) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CommandPalette,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  DiffView
});
//# sourceMappingURL=advanced.cjs.map