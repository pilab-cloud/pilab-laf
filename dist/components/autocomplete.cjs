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
var autocomplete_exports = {};
__export(autocomplete_exports, {
  Autocomplete: () => Autocomplete,
  ChipsInput: () => ChipsInput,
  QuickSearch: () => QuickSearch
});
module.exports = __toCommonJS(autocomplete_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_autocomplete = require("../messages/autocomplete.en.cjs");
var import_utils = require("../utils.cjs");
var import_extras = require("./extras.cjs");
var import_more = require("./more.cjs");
var import_object_icon = require("./object-icon.cjs");
function useMessages() {
  const { t } = (0, import_i18n.useLaf)();
  const over = t.components.autocomplete;
  return React.useMemo(() => Object.fromEntries(Object.entries(import_autocomplete.autocompleteEn).map(([k, v]) => [k, { ...v, ...over?.[k] }])), [over]);
}
function useAsyncSource(load, query, enabled, debounceMs) {
  const [state, setState] = React.useState({ items: [], loading: false, error: null });
  const [attempt, setAttempt] = React.useState(0);
  const loadRef = React.useRef(load);
  loadRef.current = load;
  const active = !!load && enabled;
  React.useEffect(() => {
    if (!active) {
      setState((s) => s.loading || s.error ? { ...s, loading: false, error: null } : s);
      return;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    const timer = window.setTimeout(async () => {
      try {
        const items = await loadRef.current(query, controller.signal);
        if (!controller.signal.aborted) setState({ items, loading: false, error: null });
      } catch (error) {
        if (!controller.signal.aborted) setState((s) => ({ ...s, loading: false, error }));
      }
    }, debounceMs);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [active, query, debounceMs, attempt]);
  const retry = React.useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
const optionId = (listId, i) => `${listId}-opt-${i}`;
function Popup({ open, onOpenChange, anchor, anchorRef, children, className }) {
  const container = (0, import_i18n.usePortalContainer)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Root, { open, onOpenChange, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Anchor, { asChild: true, children: anchor }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { container, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      PopoverPrimitive.Content,
      {
        sideOffset: 4,
        align: "start",
        collisionPadding: 8,
        onOpenAutoFocus: (e) => e.preventDefault(),
        onCloseAutoFocus: (e) => e.preventDefault(),
        onInteractOutside: (e) => {
          if (anchorRef.current?.contains(e.target)) e.preventDefault();
        },
        className: (0, import_cn.cn)("z-50 min-w-(--radix-popover-trigger-width) max-w-[min(32rem,calc(100vw-1rem))]", className),
        children
      }
    ) })
  ] });
}
function ListboxBody({
  listId,
  label,
  sections,
  active,
  onActive,
  multiselectable,
  busy,
  status,
  footer
}) {
  let index = 0;
  const hasEntries = sections.some((s) => s.entries.length);
  const renderEntry = (e) => {
    const i = index++;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        id: optionId(listId, i),
        role: "option",
        "aria-selected": e.selected ?? false,
        "aria-disabled": e.disabled || void 0,
        "data-active": i === active || void 0,
        onMouseDown: (ev) => ev.preventDefault(),
        onMouseMove: () => i !== active && !e.disabled && onActive(i),
        onClick: () => !e.disabled && e.onPick(),
        className: "dropdown-item cursor-pointer py-1.5 data-[active]:bg-surface-hover data-[active]:text-fg aria-disabled:cursor-default aria-disabled:opacity-50",
        children: e.node
      },
      e.key
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dropdown-menu max-h-72 w-full overflow-auto", children: [
    hasEntries && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: listId, role: "listbox", "aria-label": label, "aria-multiselectable": multiselectable || void 0, "aria-busy": busy || void 0, children: sections.map(
      (s) => s.heading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-labelledby": `${listId}-h-${s.key}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `${listId}-h-${s.key}`, role: "presentation", className: "dropdown-label", children: s.heading }),
        s.entries.map(renderEntry)
      ] }, s.key) : s.entries.map(renderEntry)
    ) }),
    status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: status.kind === "error" ? "alert" : "status", className: (0, import_cn.cn)("flex items-center gap-2 px-3 py-2 text-sm", status.kind === "error" ? "text-danger" : "text-muted"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status.text }),
      status.retry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ms-auto text-primary hover:underline", onMouseDown: (e) => e.preventDefault(), onClick: status.retry.onClick, children: status.retry.label })
    ] }),
    footer
  ] });
}
const flatten = (sections) => sections.flatMap((s) => s.entries);
function scrollActiveIntoView(listId, active) {
  if (active >= 0) document.getElementById(optionId(listId, active))?.scrollIntoView?.({ block: "nearest" });
}
const defaultFilter = (o, q) => !q || `${o.label} ${o.description ?? ""}`.toLowerCase().includes(q.toLowerCase());
function Autocomplete(props) {
  const { label, options = [], loadOptions, debounceMs = 250, minChars = 0, filter = defaultFilter, freeSolo, onCreate, clearable, placeholder, disabled, invalid, renderOption, open: openProp, onOpenChange, id, className, multiple } = props;
  const m = useMessages().autocomplete;
  const listId = React.useId();
  const anchorRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const [raw, setRaw] = (0, import_utils.useControllableState)({
    value: props.value,
    defaultValue: props.defaultValue ?? (multiple ? [] : null),
    onChange: props.onChange
  });
  const selected = React.useMemo(() => multiple ? raw ?? [] : raw ? [raw] : [], [raw, multiple]);
  const commit = (list2) => setRaw(multiple ? list2 : list2[0] ?? null);
  const [open, setOpen] = (0, import_utils.useControllableState)({ value: openProp, defaultValue: false, onChange: onOpenChange });
  const [text, setText] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const query = typing ? text.trim() : "";
  const inputValue = typing ? text : multiple ? "" : selected[0]?.label ?? "";
  const canCreate = !!freeSolo || !!onCreate;
  const remote = useAsyncSource(loadOptions, query, open && query.length >= minChars, debounceMs);
  const list = React.useMemo(() => loadOptions ? remote.items : options.filter((o) => filter(o, query)), [loadOptions, remote.items, options, filter, query]);
  const isSelected = (o) => selected.some((s) => s.value === o.value);
  const closeAndReset = () => {
    setOpen(false);
    setTyping(false);
    setText("");
  };
  const pick = (o) => {
    if (o.disabled) return;
    if (multiple) {
      commit(isSelected(o) ? selected.filter((s) => s.value !== o.value) : [...selected, o]);
      setText("");
      setTyping(false);
    } else {
      commit([o]);
      closeAndReset();
    }
  };
  const create = (q) => {
    const existing = list.find((o) => o.label.toLowerCase() === q.toLowerCase());
    if (existing) return pick(existing);
    const made = onCreate?.(q) ?? { value: q, label: q };
    if (multiple && isSelected(made)) return setText("");
    pick(made);
  };
  const showCreate = canCreate && !!query && !list.some((o) => o.label.toLowerCase() === query.toLowerCase());
  const sections = React.useMemo(() => {
    const groups = /* @__PURE__ */ new Map();
    for (const o of list) {
      const g = o.group ?? "";
      const sel = isSelected(o);
      const entry = {
        key: o.value,
        disabled: o.disabled,
        selected: sel,
        onPick: () => pick(o),
        node: renderOption ? renderOption(o, { selected: sel }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: o.label }),
          o.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-2 text-xs text-subtle", children: o.description })
        ] })
      };
      groups.set(g, [...groups.get(g) ?? [], entry]);
    }
    const out = [...groups.entries()].map(([g, entries2]) => ({ key: g || "_", heading: g || void 0, entries: entries2 }));
    if (showCreate) out.push({ key: "__create", entries: [{ key: "__create", onPick: () => create(query), node: m.create(query) }] });
    return out;
  }, [list, showCreate, query, selected, renderOption, m]);
  const entries = flatten(sections);
  React.useEffect(() => {
    setActive(freeSolo && query ? -1 : 0);
  }, [query, freeSolo, open]);
  React.useEffect(() => {
    if (active >= entries.length) setActive(entries.length - 1);
  }, [active, entries.length]);
  React.useEffect(() => scrollActiveIntoView(listId, active), [listId, active]);
  const loading = !!loadOptions && remote.loading;
  const status = remote.error ? { kind: "error", text: m.error, retry: { label: m.retry, onClick: remote.retry } } : loading && !entries.length ? { kind: "loading", text: m.loading } : !entries.length ? { kind: "empty", text: m.empty } : null;
  const move = (delta) => {
    if (!open) return setOpen(true);
    if (!entries.length) return;
    const len = entries.length;
    let i = active === -1 && delta < 0 ? len : active;
    for (let n = 0; n < len; n++) {
      i = (i + delta + len) % len;
      if (!entries[i].disabled) break;
    }
    setActive(i);
  };
  const onKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        return move(1);
      case "ArrowUp":
        e.preventDefault();
        return move(-1);
      case "Home":
      case "End":
        if (!open || !entries.length) return;
        e.preventDefault();
        return setActive(e.key === "Home" ? 0 : entries.length - 1);
      case "Enter":
        if (open && active >= 0 && entries[active]) {
          e.preventDefault();
          entries[active].onPick();
        } else if (freeSolo && query) {
          e.preventDefault();
          create(query);
        }
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          closeAndReset();
        }
        return;
      case "Backspace":
        if (multiple && !text && selected.length) commit(selected.slice(0, -1));
        return;
    }
  };
  const hasValue = selected.length > 0 || !!text;
  const expanded = open && (entries.length > 0 || !!status);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    Popup,
    {
      open: expanded,
      onOpenChange: (o) => !o && closeAndReset(),
      anchorRef,
      anchor: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: anchorRef, className: (0, import_cn.cn)("form-input flex flex-wrap items-center gap-1.5 focus-within:border-primary", invalid && "error", disabled && "opacity-60", className), children: [
        multiple && selected.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Chip, { removeLabel: m.remove(s.label), onRemove: disabled ? void 0 : () => commit(selected.filter((x) => x.value !== s.value)), children: s.label }, s.value)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            ref: inputRef,
            id,
            role: "combobox",
            "aria-label": label,
            "aria-autocomplete": "list",
            "aria-haspopup": "listbox",
            "aria-expanded": expanded,
            "aria-controls": expanded && entries.length ? listId : void 0,
            "aria-activedescendant": expanded && active >= 0 && entries[active] ? optionId(listId, active) : void 0,
            "aria-invalid": invalid || void 0,
            autoComplete: "off",
            className: "min-w-24 flex-1 border-0 bg-transparent p-0 text-fg outline-none",
            placeholder: multiple && selected.length ? void 0 : placeholder,
            disabled,
            value: inputValue,
            onChange: (e) => {
              setText(e.target.value);
              setTyping(true);
              setOpen(true);
            },
            onFocus: () => setOpen(true),
            onBlur: closeAndReset,
            onKeyDown
          }
        ),
        clearable && hasValue && !disabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            "aria-label": m.clear,
            className: "text-muted hover:text-fg",
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => {
              commit([]);
              setText("");
              setTyping(false);
              inputRef.current?.focus();
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-3.5", "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            tabIndex: -1,
            "aria-label": m.toggle,
            disabled,
            className: "text-muted",
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => {
              inputRef.current?.focus();
              setOpen(!open);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronDown, { className: "size-4", "aria-hidden": true })
          }
        )
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListboxBody, { listId, label, sections, active, onActive: setActive, multiselectable: multiple, busy: loading, status })
    }
  );
}
function ChipsInput({
  value: valueProp,
  defaultValue,
  onChange,
  label,
  placeholder,
  max,
  validate,
  keepInvalid,
  duplicates = "reject",
  delimiters = ["Enter", ","],
  splitPattern = /[,\s]+/,
  addOnBlur = true,
  icon,
  normalize,
  disabled,
  className
}) {
  const m = useMessages().chips;
  const [value, setValue] = (0, import_utils.useControllableState)({ value: valueProp, defaultValue: defaultValue ?? [], onChange });
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState();
  const errorId = React.useId();
  const invalidMsg = (chip) => validate?.(chip);
  const add = (raw) => {
    const chips = raw.split(splitPattern).map((c) => normalize ? normalize(c.trim()) : c.trim()).filter(Boolean);
    if (!chips.length) return setText("");
    const next = [...value];
    for (const c of chips) {
      if (next.includes(c) && duplicates !== "allow") {
        if (duplicates === "ignore") continue;
        return setError(m.duplicate(c));
      }
      const err = invalidMsg(c);
      if (err && !keepInvalid) return setError(err);
      if (max !== void 0 && next.length >= max) return setError(m.max(max));
      next.push(c);
    }
    setError(void 0);
    setValue(next);
    setText("");
  };
  const remove = (i) => {
    setError(void 0);
    setValue(value.filter((_, j) => j !== i));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-1", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("form-input flex flex-wrap items-center gap-1.5 focus-within:border-primary", error && "error", disabled && "opacity-60"), children: [
      value.map((c, i) => {
        const err = invalidMsg(c);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { title: err, "data-invalid": err ? "" : void 0, className: "inline-flex", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Chip, { tone: err ? "danger" : "neutral", icon: icon?.(c), removeLabel: m.remove(c), onRemove: disabled ? void 0 : () => remove(i), children: c }) }, `${c}-${i}`);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          "aria-label": label,
          "aria-invalid": !!error || void 0,
          "aria-describedby": error ? errorId : void 0,
          placeholder,
          disabled,
          className: "min-w-24 flex-1 border-0 bg-transparent p-0 text-fg outline-none",
          value: text,
          onChange: (e) => {
            setText(e.target.value);
            if (error) setError(void 0);
          },
          onBlur: () => addOnBlur && text.trim() && add(text),
          onKeyDown: (e) => {
            if (delimiters.includes(e.key) && text.trim()) {
              e.preventDefault();
              add(text);
            } else if (e.key === "Backspace" && !text && value.length) remove(value.length - 1);
          },
          onPaste: (e) => {
            const pasted = e.clipboardData.getData("text");
            if (!pasted) return;
            e.preventDefault();
            add(text + pasted);
          }
        }
      )
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: errorId, className: "field-error", role: "alert", children: error })
  ] });
}
function QuickSearch({ search, onSelect, recent: recentProp, onRecentChange, maxRecent = 5, debounceMs = 200, hotkey = true, label: labelProp, placeholder, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const m = useMessages().quickSearch;
  const label = labelProp ?? m.label;
  const listId = React.useId();
  const anchorRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const [recent, setRecent] = (0, import_utils.useControllableState)({ value: recentProp, defaultValue: [], onChange: onRecentChange });
  const [shortcut, setShortcut] = React.useState("Ctrl K");
  React.useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("\u2318K");
  }, []);
  React.useEffect(() => {
    if (!hotkey) return;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);
  const q = query.trim();
  const remote = useAsyncSource(search, q, open && !!q, debounceMs);
  const results = q ? remote.items : [];
  const choose = (r) => {
    setRecent([r, ...recent.filter((x) => x.id !== r.id)].slice(0, maxRecent));
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
    onSelect(r);
  };
  const sections = React.useMemo(() => {
    const toEntry = (r) => ({
      key: r.id,
      onPick: () => choose(r),
      node: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_object_icon.ObjectIcon, { kind: r.kind, state: r.state }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 truncate font-medium", children: r.name }),
        r.path && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 truncate text-xs text-subtle", children: r.path }),
        r.state && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto shrink-0 text-xs text-muted", children: t[import_object_icon.objectStateMeta[r.state].text] })
      ] })
    });
    if (!q) return recent.length ? [{ key: "recent", heading: m.recent, entries: recent.map(toEntry) }] : [];
    const groups = /* @__PURE__ */ new Map();
    for (const r of results) groups.set(r.group ?? r.kind, [...groups.get(r.group ?? r.kind) ?? [], r]);
    return [...groups.entries()].map(([g, items]) => ({ key: g, heading: g, entries: items.map(toEntry) }));
  }, [q, recent, results, m, t]);
  const entries = flatten(sections);
  React.useEffect(() => setActive(0), [q, open]);
  React.useEffect(() => {
    if (active >= entries.length) setActive(Math.max(0, entries.length - 1));
  }, [active, entries.length]);
  React.useEffect(() => scrollActiveIntoView(listId, active), [listId, active]);
  const loading = !!q && remote.loading;
  const status = q ? remote.error ? { kind: "error", text: m.error, retry: { label: m.retry, onClick: remote.retry } } : loading && !entries.length ? { kind: "loading", text: m.loading } : !entries.length ? { kind: "empty", text: m.empty(q) } : null : entries.length ? null : { kind: "empty", text: m.hint };
  const expanded = open;
  const onKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp": {
        e.preventDefault();
        if (!open) return setOpen(true);
        if (entries.length) setActive((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + entries.length) % entries.length);
        return;
      }
      case "Enter":
        if (open && entries[active]) {
          e.preventDefault();
          entries[active].onPick();
        }
        return;
      case "Escape":
        if (open) setOpen(false);
        else if (query) setQuery("");
        else inputRef.current?.blur();
        e.preventDefault();
        return;
    }
  };
  const footer = !q && recent.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-line px-3 py-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "text-xs text-primary hover:underline", onMouseDown: (e) => e.preventDefault(), onClick: () => setRecent([]), children: m.clearRecent }) }) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    Popup,
    {
      open: expanded,
      onOpenChange: setOpen,
      anchorRef,
      anchor: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: anchorRef, role: "search", className: (0, import_cn.cn)("form-input flex w-full max-w-full items-center gap-2 transition-[width] focus-within:border-primary sm:w-48 sm:focus-within:w-72", className), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { className: "size-4 shrink-0 text-muted", "aria-hidden": true }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            ref: inputRef,
            role: "combobox",
            "aria-label": label,
            "aria-autocomplete": "list",
            "aria-haspopup": "listbox",
            "aria-expanded": expanded,
            "aria-controls": expanded && entries.length ? listId : void 0,
            "aria-activedescendant": expanded && entries[active] ? optionId(listId, active) : void 0,
            autoComplete: "off",
            className: "min-w-0 flex-1 border-0 bg-transparent p-0 text-fg outline-none",
            placeholder: placeholder ?? m.placeholder,
            value: query,
            onChange: (e) => {
              setQuery(e.target.value);
              setOpen(true);
            },
            onFocus: () => setOpen(true),
            onBlur: () => setOpen(false),
            onKeyDown
          }
        ),
        hotkey && !open && !query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_more.Kbd, { "aria-hidden": true, children: shortcut })
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListboxBody, { listId, label, sections, active, onActive: setActive, busy: loading, status, footer }),
        q && !loading && !remote.error && entries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", role: "status", children: m.results(entries.length) })
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Autocomplete,
  ChipsInput,
  QuickSearch
});
//# sourceMappingURL=autocomplete.cjs.map