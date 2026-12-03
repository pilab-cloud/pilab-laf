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
var filterbar_exports = {};
__export(filterbar_exports, {
  FilterBar: () => FilterBar,
  SavedViews: () => SavedViews,
  parseFilter: () => parseFilter,
  serializeFilter: () => serializeFilter,
  serializeToken: () => serializeToken,
  useSavedViews: () => useSavedViews
});
module.exports = __toCommonJS(filterbar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_button = require("./button.cjs");
const KEY_RE = /^[A-Za-z_][\w.-]*:/;
const OP_RE = /^(>=|<=|>|<)/;
const isWs = (c) => c !== void 0 && /\s/.test(c);
function readQuoted(s, start) {
  let out = "";
  let i = start + 1;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\" && (s[i + 1] === '"' || s[i + 1] === "\\")) {
      out += s[i + 1];
      i += 2;
    } else if (c === '"') return [out, i + 1];
    else {
      out += c;
      i++;
    }
  }
  return [out, i];
}
function parseFilter(input) {
  const tokens = [];
  const n = input.length;
  let i = 0;
  while (i < n) {
    while (i < n && isWs(input[i])) i++;
    if (i >= n) break;
    const begin = i;
    let negated = false;
    if (input[i] === "-" && i + 1 < n && !isWs(input[i + 1])) {
      negated = true;
      i++;
    }
    const km = KEY_RE.exec(input.slice(i));
    if (km) {
      const key = km[0].slice(0, -1);
      let j = i + km[0].length;
      const om = OP_RE.exec(input.slice(j));
      const op = om ? om[0] : ":";
      if (om) j += om[0].length;
      const values = [];
      for (; ; ) {
        if (input[j] === '"') {
          const [v, next] = readQuoted(input, j);
          values.push(v);
          j = next;
        } else {
          const s = j;
          while (j < n && !isWs(input[j]) && input[j] !== ",") j++;
          if (j > s) values.push(input.slice(s, j));
        }
        if (input[j] === ",") j++;
        else break;
      }
      if (values.length > 0) {
        tokens.push({ type: "field", key, op, values, negated });
        i = j;
        continue;
      }
    }
    i = begin;
    if (input[i] === "-" && negated) i++;
    if (input[i] === '"') {
      const [v, next] = readQuoted(input, i);
      i = next;
      tokens.push({ type: "text", value: v, negated });
    } else {
      while (i < n && !isWs(input[i])) i++;
      const raw = input.slice(begin, i);
      tokens.push({ type: "text", value: negated ? raw.slice(1) : raw, negated });
    }
  }
  return {
    tokens,
    filters: tokens.filter((t) => t.type === "field").map(({ type: _t, ...f }) => f),
    text: tokens.filter((t) => t.type === "text").map(({ type: _t, ...x }) => x)
  };
}
const quote = (v) => `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
function serializeValue(v) {
  return v === "" || /[\s,"\\]/.test(v) || /^[<>]/.test(v) ? quote(v) : v;
}
function serializeText(t) {
  const v = t.value;
  const needs = v === "" || /[\s"\\]/.test(v) || KEY_RE.test(v) || !t.negated && v.startsWith("-");
  return (t.negated ? "-" : "") + (needs ? quote(v) : v);
}
function serializeToken(t) {
  if ("key" in t) {
    return `${t.negated ? "-" : ""}${t.key}:${t.op === ":" ? "" : t.op}${t.values.map(serializeValue).join(",")}`;
  }
  return serializeText(t);
}
function serializeFilter(input, text) {
  const list = Array.isArray(input) ? [...input, ...text ?? []] : input.tokens;
  return list.map(serializeToken).join(" ");
}
const findField = (fields, key) => fields.find((f) => f.key.toLowerCase() === key.toLowerCase());
function fieldOptions(f) {
  if (f.type === "boolean") return [{ value: "true" }, { value: "false" }];
  return Array.isArray(f.options) ? f.options : void 0;
}
function tokenInvalid(t, fields) {
  if (t.type !== "field") return false;
  const f = findField(fields, t.key);
  if (!f) return true;
  if (t.op !== ":" && !(f.comparable ?? (f.type === "number" || f.type === "date"))) return true;
  if (f.type === "number" && t.values.some((v) => Number.isNaN(Number(v)))) return true;
  if ((f.type === "enum" || f.type === "boolean") && fieldOptions(f)) {
    const allowed = fieldOptions(f).map((o) => o.value.toLowerCase());
    return t.values.some((v) => !allowed.includes(v.toLowerCase()));
  }
  return false;
}
const defaultViewLabels = {
  views: "Views",
  saveCurrent: "Save current filter as view",
  name: "View name",
  save: "Save",
  rename: "Rename",
  remove: (n) => `Delete view ${n}`,
  renameView: (n) => `Rename view ${n}`,
  setDefault: (n) => `Make ${n} the default view`,
  unsetDefault: (n) => `Remove ${n} as default view`,
  empty: "No saved views",
  confirm: "Confirm"
};
function localStorageAdapter() {
  try {
    return typeof window !== "undefined" ? window.localStorage : void 0;
  } catch {
    return void 0;
  }
}
function readStored(storage, key) {
  try {
    const raw = storage?.getItem(key);
    if (!raw) return { views: [] };
    const p = JSON.parse(raw);
    return {
      views: Array.isArray(p.views) ? p.views.filter((v) => v && typeof v.id === "string" && typeof v.name === "string" && typeof v.query === "string") : [],
      defaultId: typeof p.defaultId === "string" ? p.defaultId : null
    };
  } catch {
    return { views: [] };
  }
}
const newId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
function useSavedViews(opts = {}) {
  const { storageKey = "pilab.savedViews", storage: storageProp } = opts;
  const storage = storageProp === null ? void 0 : storageProp ?? localStorageAdapter();
  const [initial] = React.useState(() => opts.views === void 0 ? readStored(storage, storageKey) : { views: [] });
  const [views, setViews] = (0, import_utils.useControllableState)({
    value: opts.views,
    defaultValue: opts.defaultViews && initial.views.length === 0 ? opts.defaultViews : initial.views,
    onChange: opts.onViewsChange
  });
  const [defaultId, setDefaultId] = (0, import_utils.useControllableState)({
    value: opts.defaultViewId,
    defaultValue: initial.defaultId ?? null,
    onChange: opts.onDefaultViewChange
  });
  const persist = opts.views === void 0 && !!storage;
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!persist) return;
    try {
      storage.setItem(storageKey, JSON.stringify({ views, defaultId }));
    } catch {
    }
  }, [views, defaultId, persist, storage, storageKey]);
  return {
    views,
    defaultId,
    defaultView: views.find((v) => v.id === defaultId),
    save: (name, query) => {
      const view = { id: newId(), name: name.trim(), query };
      setViews((vs) => [...vs, view]);
      return view;
    },
    rename: (id, name) => setViews((vs) => vs.map((v) => v.id === id ? { ...v, name: name.trim() } : v)),
    update: (id, query) => setViews((vs) => vs.map((v) => v.id === id ? { ...v, query } : v)),
    remove: (id) => {
      setViews((vs) => vs.filter((v) => v.id !== id));
      if (defaultId === id) setDefaultId(null);
    },
    setDefault: (id) => setDefaultId(id)
  };
}
function SavedViews({ query, onApply, labels: labelsProp, className, ...opts }) {
  const l = { ...defaultViewLabels, ...labelsProp };
  const sv = useSavedViews(opts);
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [renaming, setRenaming] = React.useState(null);
  const [renameValue, setRenameValue] = React.useState("");
  const commitRename = () => {
    if (renaming && renameValue.trim()) sv.rename(renaming, renameValue);
    setRenaming(null);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Root, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { type: "button", variant: "secondary", size: "sm", leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Bookmark, { className: "size-4", "aria-hidden": true }), className, children: l.views }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Content, { align: "end", sideOffset: 4, collisionPadding: 8, className: "dropdown-menu z-50 w-72 p-2", children: [
      sv.views.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "px-2 py-1.5 text-sm text-muted", children: l.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "max-h-64 overflow-auto", children: sv.views.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "flex items-center gap-1", children: renaming === v.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "form",
        {
          className: "flex flex-1 items-center gap-1",
          onSubmit: (e) => {
            e.preventDefault();
            commitRename();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                autoFocus: true,
                "aria-label": l.renameView(v.name),
                className: "form-input h-8 flex-1",
                value: renameValue,
                onChange: (e) => setRenameValue(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Escape") {
                    e.stopPropagation();
                    setRenaming(null);
                  }
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "submit", "aria-label": l.confirm, className: "p-1 text-muted hover:text-fg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "size-4", "aria-hidden": true }) })
          ]
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: (0, import_cn.cn)("dropdown-item flex-1 truncate text-start", v.query === query && "font-semibold"),
            "aria-current": v.query === query || void 0,
            title: v.query,
            onClick: () => {
              onApply(v.query, v);
              setOpen(false);
            },
            children: v.name
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            "aria-label": sv.defaultId === v.id ? l.unsetDefault(v.name) : l.setDefault(v.name),
            "aria-pressed": sv.defaultId === v.id,
            className: (0, import_cn.cn)("p-1 hover:text-fg", sv.defaultId === v.id ? "text-primary" : "text-muted"),
            onClick: () => sv.setDefault(sv.defaultId === v.id ? null : v.id),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, { className: (0, import_cn.cn)("size-4", sv.defaultId === v.id && "fill-current"), "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            "aria-label": l.renameView(v.name),
            className: "p-1 text-muted hover:text-fg",
            onClick: () => {
              setRenaming(v.id);
              setRenameValue(v.name);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Pencil, { className: "size-4", "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": l.remove(v.name), className: "p-1 text-muted hover:text-danger", onClick: () => sv.remove(v.id), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Trash2, { className: "size-4", "aria-hidden": true }) })
      ] }) }, v.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "form",
        {
          className: "mt-2 flex items-center gap-1 border-t border-line pt-2",
          onSubmit: (e) => {
            e.preventDefault();
            if (!name.trim()) return;
            sv.save(name, query);
            setName("");
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                "aria-label": l.name,
                placeholder: l.saveCurrent,
                className: "form-input h-8 flex-1",
                value: name,
                onChange: (e) => setName(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { type: "submit", size: "sm", disabled: !name.trim(), children: l.save })
          ]
        }
      )
    ] }) })
  ] });
}
const defaultLabels = {
  label: "Filter",
  placeholder: "Filter\u2026 (e.g. status:open -label:wontfix)",
  clear: "Clear filter",
  removeFilter: (t) => `Remove filter ${t}`,
  editFilter: (t) => `Edit filter ${t}`,
  invalid: "Unknown or invalid filter",
  noSuggestions: "No suggestions",
  negate: "exclude"
};
function chipText(t) {
  return serializeToken(t);
}
function FilterBar({
  fields,
  value,
  defaultValue = "",
  onChange,
  savedViews,
  applyDefaultView = true,
  labels: labelsProp,
  disabled,
  className
}) {
  const { views: viewLabels, ...barLabels } = labelsProp ?? {};
  const l = { ...defaultLabels, ...barLabels };
  const id = React.useId();
  const [query, setQuery] = (0, import_utils.useControllableState)({
    value,
    defaultValue,
    onChange: (q) => onChange?.(q, parseFilter(q))
  });
  const [draft, setDraft] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const [asyncOpts, setAsyncOpts] = React.useState([]);
  const inputRef = React.useRef(null);
  const userNavigated = React.useRef(false);
  const root = React.useRef(null);
  const parsed = React.useMemo(() => parseFilter(query), [query]);
  const tokens = parsed.tokens;
  const svOpts = savedViews === false ? void 0 : savedViews ?? {};
  const defaultViewRef = React.useRef(void 0);
  const applyDefault = applyDefaultView && !!svOpts && !query && value === void 0;
  const defaultInit = React.useRef(false);
  React.useEffect(() => {
    if (defaultInit.current || !applyDefault) return;
    defaultInit.current = true;
    const st = svOpts?.storage === null ? void 0 : svOpts?.storage ?? localStorageAdapter();
    const stored = readStored(st, svOpts?.storageKey ?? "pilab.savedViews");
    const views = svOpts?.views ?? stored.views;
    const did = svOpts?.defaultViewId !== void 0 ? svOpts.defaultViewId : stored.defaultId;
    defaultViewRef.current = views.find((v) => v.id === did);
    if (defaultViewRef.current) setQuery(defaultViewRef.current.query);
  }, []);
  const emit = (list) => setQuery(serializeFilter(list));
  const neg = draft.startsWith("-") && draft.length > 0;
  const body = neg ? draft.slice(1) : draft;
  const colon = body.indexOf(":");
  const field = colon > 0 ? findField(fields, body.slice(0, colon)) : void 0;
  const valuePart = colon > 0 ? body.slice(colon + 1) : "";
  const lastSegment = field && (field.multiple ?? true) ? valuePart.slice(valuePart.lastIndexOf(",") + 1) : valuePart;
  const lastQuery = lastSegment.replace(/^(>=|<=|>|<)/, "").replace(/^"/, "");
  React.useEffect(() => {
    if (!field || typeof field.options !== "function") {
      setAsyncOpts([]);
      return;
    }
    let cancelled = false;
    const h = window.setTimeout(async () => {
      const r = await field.options(lastQuery);
      if (!cancelled) setAsyncOpts(r);
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(h);
    };
  }, [field, lastQuery]);
  const suggestions = React.useMemo(() => {
    if (!open) return [];
    const prefix = neg ? "-" : "";
    if (colon < 0) {
      const q2 = body.toLowerCase();
      return fields.filter((f) => !q2 || f.key.toLowerCase().includes(q2) || (f.label ?? "").toLowerCase().includes(q2)).map((f) => ({ text: `${prefix}${f.key}:`, label: `${f.key}:`, description: f.description ?? f.label, commit: false }));
    }
    if (!field) return [];
    const opts = fieldOptions(field) ?? asyncOpts;
    const q = lastQuery.toLowerCase();
    const head = draft.slice(0, draft.length - lastSegment.length);
    return opts.filter((o) => !q || o.value.toLowerCase().includes(q) || (o.label ?? "").toLowerCase().includes(q)).map((o) => ({
      text: `${head}${serializeValue(o.value)}`,
      label: o.label ?? o.value,
      description: o.description,
      commit: true
    }));
  }, [open, fields, body, colon, field, asyncOpts, lastQuery, lastSegment, draft, neg]);
  React.useEffect(() => setActive(0), [draft]);
  const commitDraft = (text) => {
    const add = parseFilter(text).tokens;
    if (add.length) emit([...tokens, ...add]);
    setDraft("");
    setOpen(false);
  };
  const pick = (s) => {
    if (s.commit) commitDraft(s.text);
    else {
      setDraft(s.text);
      setOpen(true);
      inputRef.current?.focus();
    }
  };
  const onKeyDown = (e) => {
    const sug = suggestions[active];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, Math.max(suggestions.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Tab" && open && sug && draft && !e.shiftKey) {
      e.preventDefault();
      pick(sug);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && sug && userNavigated.current) {
        userNavigated.current = false;
        pick(sug);
        return;
      }
      if (draft.trim()) commitDraft(draft);
    } else if (e.key === " " && colon > 0 && field && !/"[^"]*$/.test(draft) && lastSegment) {
      e.preventDefault();
      commitDraft(draft);
    } else if (e.key === "Escape") {
      if (open) {
        e.stopPropagation();
        setOpen(false);
      } else if (draft) setDraft("");
    } else if (e.key === "Backspace" && !draft && tokens.length) {
      e.preventDefault();
      const last = tokens[tokens.length - 1];
      emit(tokens.slice(0, -1));
      setDraft(chipText(last));
    }
  };
  const editToken = (i) => {
    const t = tokens[i];
    emit(tokens.filter((_, j) => j !== i));
    setDraft(chipText(t));
    setOpen(true);
    inputRef.current?.focus();
  };
  const removeToken = (i) => {
    emit(tokens.filter((_, j) => j !== i));
    inputRef.current?.focus();
  };
  const listId = `${id}-list`;
  const showClear = (tokens.length > 0 || draft) && !disabled;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex items-start gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverPrimitive.Root, { open: open && suggestions.length > 0, onOpenChange: setOpen, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Anchor, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ref: root,
          role: "group",
          "aria-label": l.label,
          className: "form-input flex min-h-9 flex-1 flex-wrap items-center gap-1.5 focus-within:border-primary",
          onClick: (e) => {
            if (e.target === e.currentTarget) inputRef.current?.focus();
          },
          children: [
            tokens.map((t, i) => {
              const text = chipText(t);
              const bad = tokenInvalid(t, fields);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "span",
                {
                  "data-testid": "filter-chip",
                  "data-invalid": bad || void 0,
                  className: (0, import_cn.cn)(
                    "inline-flex h-6 items-center rounded-sm border text-xs",
                    bad ? "border-danger text-danger" : "border-line bg-muted-bg",
                    t.type === "field" && t.negated && "line-through decoration-1"
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        disabled,
                        "aria-label": l.editFilter(text),
                        title: bad ? l.invalid : void 0,
                        className: "px-2 outline-none focus-visible:underline",
                        onClick: () => editToken(i),
                        children: text
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        disabled,
                        "aria-label": l.removeFilter(text),
                        className: "pe-1.5 text-muted hover:text-fg",
                        onClick: () => removeToken(i),
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-3", "aria-hidden": true })
                      }
                    )
                  ]
                },
                `${i}-${text}`
              );
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                ref: inputRef,
                role: "combobox",
                "aria-label": l.label,
                "aria-expanded": open && suggestions.length > 0,
                "aria-controls": listId,
                "aria-autocomplete": "list",
                "aria-activedescendant": open && suggestions[active] ? `${id}-${active}` : void 0,
                autoComplete: "off",
                spellCheck: false,
                disabled,
                className: "min-w-32 flex-1 border-0 bg-transparent p-0 text-fg outline-none",
                placeholder: tokens.length ? void 0 : l.placeholder,
                value: draft,
                onChange: (e) => {
                  userNavigated.current = false;
                  setDraft(e.target.value);
                  setOpen(true);
                },
                onFocus: () => setOpen(true),
                onBlur: () => {
                  if (draft.trim()) commitDraft(draft);
                  setOpen(false);
                },
                onKeyDownCapture: (e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") userNavigated.current = true;
                },
                onKeyDown
              }
            ),
            showClear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                "aria-label": l.clear,
                className: "text-muted hover:text-fg",
                onClick: () => {
                  setQuery("");
                  setDraft("");
                  inputRef.current?.focus();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true })
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        PopoverPrimitive.Content,
        {
          sideOffset: 4,
          align: "start",
          collisionPadding: 8,
          onOpenAutoFocus: (e) => e.preventDefault(),
          onCloseAutoFocus: (e) => e.preventDefault(),
          onInteractOutside: (e) => {
            if (root.current?.contains(e.target)) e.preventDefault();
          },
          className: "z-50 w-(--radix-popover-trigger-width)",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { id: listId, role: "listbox", "aria-label": l.label, className: "dropdown-menu max-h-64 w-full overflow-auto", children: suggestions.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "li",
            {
              id: `${id}-${i}`,
              role: "option",
              "aria-selected": i === active,
              className: (0, import_cn.cn)("dropdown-item cursor-pointer", i === active && "bg-surface-hover text-fg"),
              onMouseEnter: () => setActive(i),
              onMouseDown: (e) => e.preventDefault(),
              onClick: () => pick(s),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }),
                s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-2 text-xs text-subtle", children: s.description })
              ]
            },
            s.text
          )) })
        }
      ) })
    ] }),
    svOpts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      SavedViews,
      {
        ...svOpts,
        labels: viewLabels,
        query,
        onApply: (q) => {
          setQuery(q);
          setDraft("");
        }
      }
    )
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FilterBar,
  SavedViews,
  parseFilter,
  serializeFilter,
  serializeToken,
  useSavedViews
});
//# sourceMappingURL=filterbar.cjs.map