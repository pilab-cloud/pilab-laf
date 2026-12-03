"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useControllableState } from "../utils.js";
import { TruncatedText } from "./display.js";
import { useAppFrame, useAppFrameLabels } from "./frame-context.js";
import { Tooltip, TooltipProvider } from "./overlay.js";
import { TreeView } from "./tree.js";
const isItem = (e) => !e.type || e.type === "item";
const textOf = (it) => it.textValue ?? (typeof it.label === "string" ? it.label : it.id);
const isGroup = (it) => !!it.children?.some(isItem);
const safeId = (s) => s.replace(/\s+/g, "_");
function visibleRows(entries, expanded, rail, parent, out = []) {
  for (const e of entries) {
    if (!isItem(e)) continue;
    if (!e.disabled) out.push({ item: e, parent });
    if (!rail && isGroup(e) && expanded.has(e.id)) visibleRows(e.children, expanded, rail, e, out);
  }
  return out;
}
function ancestorsOf(entries, id, path = []) {
  for (const e of entries) {
    if (!isItem(e)) continue;
    if (e.id === id) return path;
    const found = e.children && ancestorsOf(e.children, id, [...path, e.id]);
    if (found) return found;
  }
  return null;
}
function currentOf(entries, current) {
  for (const e of entries) {
    if (!isItem(e)) continue;
    if (e.current) return e.id;
    const c = e.children && currentOf(e.children);
    if (c) return c;
  }
  return current;
}
const rowCls = "flex w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-sm font-medium text-muted no-underline outline-none transition hover:bg-surface-hover hover:text-fg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 aria-[current=page]:bg-primary-light aria-[current=page]:text-primary aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[within=true]:text-fg";
function NavTree({ items, label, current, onSelect, expanded: expandedProp, defaultExpanded, onExpandedChange, collapsed, labels, className }) {
  const l = useAppFrameLabels(labels);
  const frame = useAppFrame();
  const rail = collapsed ?? frame.rail;
  const uid = React.useId();
  const currentId = currentOf(items, current);
  const [expandedIds, setExpanded] = useControllableState({
    value: expandedProp,
    defaultValue: defaultExpanded ?? (currentId ? ancestorsOf(items, currentId) ?? [] : []),
    onChange: onExpandedChange
  });
  const expanded = React.useMemo(() => new Set(expandedIds), [expandedIds]);
  const [activeId, setActiveId] = React.useState();
  const rows = visibleRows(items, expanded, rail);
  const active = rows.find((r) => r.item.id === activeId)?.item.id ?? rows.find((r) => r.item.id === currentId)?.item.id ?? rows[0]?.item.id;
  const rootRef = React.useRef(null);
  const typed = React.useRef({ text: "", timer: 0 });
  React.useEffect(() => () => clearTimeout(typed.current.timer), []);
  const focusRow = (id) => {
    setActiveId(id);
    [...rootRef.current?.querySelectorAll("[data-nav-id]") ?? []].find((el) => el.dataset.navId === id)?.focus();
  };
  const setOpen = (id, open) => setExpanded((prev) => open ? prev.includes(id) ? prev : [...prev, id] : prev.filter((x) => x !== id));
  const onKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const id = e.target.closest("[data-nav-id]")?.dataset.navId;
    const i = rows.findIndex((r) => r.item.id === id);
    if (i < 0) return;
    const row = rows[i];
    const go = (n) => {
      const r = rows[n];
      if (r) focusRow(r.item.id);
    };
    switch (e.key) {
      case "ArrowDown":
        go(i + 1);
        break;
      case "ArrowUp":
        go(i - 1);
        break;
      case "Home":
        go(0);
        break;
      case "End":
        go(rows.length - 1);
        break;
      case "ArrowRight":
      case "ArrowLeft": {
        const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
        const forward = e.key === "ArrowRight" !== rtl;
        if (forward) {
          if (!isGroup(row.item) || rail) return;
          if (!expanded.has(row.item.id)) setOpen(row.item.id, true);
          else go(i + 1);
        } else if (isGroup(row.item) && expanded.has(row.item.id) && !rail) setOpen(row.item.id, false);
        else if (row.parent) focusRow(row.parent.id);
        else return;
        break;
      }
      default: {
        if (e.key.length !== 1 || e.key === " " && !typed.current.text) return;
        clearTimeout(typed.current.timer);
        typed.current.text += e.key.toLowerCase();
        typed.current.timer = setTimeout(() => typed.current.text = "", 500);
        const q = typed.current.text;
        const from = q.length === 1 ? i + 1 : i;
        const hit = [...rows.slice(from), ...rows.slice(0, from)].find((r) => textOf(r.item).toLowerCase().startsWith(q));
        if (!hit) return;
        focusRow(hit.item.id);
      }
    }
    e.preventDefault();
  };
  const activate = (it, e) => {
    if (it.disabled) {
      e.preventDefault();
      return;
    }
    if (isGroup(it)) {
      if (rail) {
        frame.setSidebarOpen(true);
        setOpen(it.id, true);
      } else setOpen(it.id, !expanded.has(it.id));
      return;
    }
    it.onSelect?.(it.id);
    onSelect?.(it.id, it);
    if (it.href && !it.render && (it.onSelect || onSelect) && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) e.preventDefault();
    frame.navigated();
  };
  const renderItem = (it) => {
    const group = isGroup(it);
    const open = group && expanded.has(it.id);
    const isCurrent = !group && (it.current ?? it.id === current);
    const within = group && currentId !== void 0 && !open && !!ancestorsOf(items, currentId)?.includes(it.id);
    const text = textOf(it);
    const childId = `${uid}-c-${safeId(it.id)}`;
    const content = /* @__PURE__ */ jsxs(Fragment, { children: [
      it.icon ? /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "flex shrink-0 [&>svg]:size-4", children: it.icon }) : rail && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "flex size-4 shrink-0 items-center justify-center text-xs font-semibold uppercase", children: text.charAt(0) }),
      !rail && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(TruncatedText, { className: "flex-1", children: it.label }),
        it.badge && /* @__PURE__ */ jsx("span", { className: "ms-auto shrink-0", children: it.badge }),
        group && /* @__PURE__ */ jsx(ChevronDown, { "aria-hidden": true, className: cn("size-4 shrink-0 transition-transform motion-reduce:transition-none", open && "rotate-180") })
      ] })
    ] });
    const props = {
      "data-nav-id": it.id,
      "data-nav-text": text.toLowerCase(),
      tabIndex: it.id === active ? 0 : -1,
      className: cn(rowCls, rail && "justify-center px-0"),
      onClick: (e) => activate(it, e),
      children: content,
      ...it.disabled ? { "aria-disabled": true } : {},
      ...isCurrent ? { "aria-current": "page" } : {},
      ...rail ? { "aria-label": text } : {}
    };
    let el;
    if (group) {
      el = /* @__PURE__ */ jsx("button", { type: "button", "aria-expanded": open, "aria-controls": childId, "data-within": within, ...props });
    } else if (it.render) el = it.render({ ...props, href: it.disabled ? void 0 : it.href });
    else if (it.href && !it.disabled) el = /* @__PURE__ */ jsx("a", { href: it.href, ...props });
    else el = /* @__PURE__ */ jsx("button", { type: "button", ...props });
    if (rail) {
      el = /* @__PURE__ */ jsx(
        Tooltip,
        {
          side: "right",
          content: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2", children: [
            it.label,
            it.badge
          ] }),
          children: el
        }
      );
    }
    return /* @__PURE__ */ jsxs("li", { children: [
      el,
      group && !rail && /* @__PURE__ */ jsx("div", { id: childId, hidden: !open, className: "ms-4 border-s border-line ps-1", children: renderEntries(it.children, safeId(it.id)) })
    ] }, it.id);
  };
  const renderEntries = (entries, scope) => {
    const sections = [{ key: "first", items: [] }];
    entries.forEach((e, n) => {
      if (isItem(e)) sections[sections.length - 1].items.push(e);
      else if (e.type === "heading") sections.push({ key: `h-${e.id}`, heading: e, items: [] });
      else sections.push({ key: `d-${e.id ?? n}`, divider: true, items: [] });
    });
    return sections.filter((s) => s.items.length > 0 || s.heading && !rail).map((s) => {
      const hid = s.heading ? `${uid}-${scope}-${safeId(s.heading.id)}` : void 0;
      return /* @__PURE__ */ jsxs("div", { className: cn(s.divider && "mt-2 border-t border-line pt-2"), children: [
        s.heading && !rail && /* @__PURE__ */ jsx("div", { id: hid, className: "nav-group", children: s.heading.label }),
        s.items.length > 0 && /* @__PURE__ */ jsx("ul", { "aria-labelledby": s.heading && !rail ? hid : void 0, className: "m-0 grid list-none gap-0.5 p-0", children: s.items.map(renderItem) })
      ] }, s.key);
    });
  };
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsx(
    "nav",
    {
      ref: rootRef,
      "aria-label": label ?? l.mainNavigation,
      onKeyDown,
      onFocus: (e) => {
        const id = e.target.closest("[data-nav-id]")?.dataset.navId;
        if (id) setActiveId(id);
      },
      className: cn("min-w-0", className),
      children: renderEntries(items, "root")
    }
  ) });
}
function hasChildren(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return !!n.children?.length || !!n.hasChildren;
    if (n.children && hasChildren(n.children, id)) return true;
  }
  return false;
}
function Sidebar({ items, tree, mode: modeProp, defaultMode, onModeChange, header, footer, railFooter, collapsed, labels, className, ...nav }) {
  const l = useAppFrameLabels(labels);
  const frame = useAppFrame();
  const rail = collapsed ?? frame.rail;
  const [mode, setMode] = useControllableState({ value: modeProp, defaultValue: defaultMode ?? (items ? "nav" : "tree"), onChange: onModeChange });
  const both = !!items && !!tree;
  const shown = items && (mode === "nav" || !tree || rail) ? "nav" : tree && !rail ? "tree" : void 0;
  const switchBtn = (m, text) => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      "aria-pressed": mode === m,
      onClick: () => setMode(m),
      className: "flex-1 rounded-sm px-2 py-1 text-[0.8125rem] font-semibold text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50 aria-pressed:bg-primary-light aria-pressed:text-primary",
      children: text
    }
  );
  const foot = rail ? railFooter : footer;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex min-h-0 flex-1 flex-col", className), children: [
    header && /* @__PURE__ */ jsx("div", { className: "shrink-0 border-b border-line p-3", children: header }),
    /* @__PURE__ */ jsxs("div", { className: cn("min-h-0 flex-1 overflow-y-auto", rail ? "p-2" : "p-3"), children: [
      both && !rail && /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": l.sidebarView, className: "mb-3 flex gap-1 rounded-md border border-line p-0.5", children: [
        switchBtn("nav", l.navigationView),
        switchBtn("tree", l.treeView)
      ] }),
      shown === "nav" && items && /* @__PURE__ */ jsx(NavTree, { items, collapsed: rail, labels, ...nav }),
      shown === "tree" && tree && /* @__PURE__ */ jsx("nav", { "aria-label": tree.label, children: /* @__PURE__ */ jsx(
        TreeView,
        {
          ...tree,
          onSelect: (id) => {
            tree.onSelect?.(id);
            if (!hasChildren(tree.nodes, id)) frame.navigated();
          }
        }
      ) })
    ] }),
    foot && /* @__PURE__ */ jsx("div", { className: cn("shrink-0 border-t border-line text-sm text-muted", rail ? "flex justify-center p-2" : "p-4"), children: foot })
  ] });
}
export {
  NavTree,
  Sidebar
};
//# sourceMappingURL=nav-tree.js.map