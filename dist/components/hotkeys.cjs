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
var hotkeys_exports = {};
__export(hotkeys_exports, {
  HotkeysProvider: () => HotkeysProvider,
  ShortcutHelp: () => ShortcutHelp,
  formatHotkey: () => formatHotkey,
  isMacPlatform: () => isMacPlatform,
  parseHotkey: () => parseHotkey,
  useHotkeys: () => useHotkeys,
  useRegisteredHotkeys: () => useRegisteredHotkeys
});
module.exports = __toCommonJS(hotkeys_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_more = require("./more.cjs");
const HotkeysContext = React.createContext(null);
function HotkeysProvider({ scopes = ["global"], children }) {
  const store = React.useRef({ items: /* @__PURE__ */ new Set(), subs: /* @__PURE__ */ new Set() });
  const value = React.useMemo(
    () => ({
      scopes,
      register(entry) {
        store.current.items.add(entry);
        store.current.subs.forEach((f) => f());
        return () => {
          store.current.items.delete(entry);
          store.current.subs.forEach((f) => f());
        };
      },
      list: () => [...store.current.items],
      subscribe(cb) {
        store.current.subs.add(cb);
        return () => void store.current.subs.delete(cb);
      }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scopes.join("\0")]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HotkeysContext.Provider, { value, children });
}
function useRegisteredHotkeys() {
  const ctx = React.useContext(HotkeysContext);
  const [, bump] = React.useReducer((n) => n + 1, 0);
  React.useEffect(() => {
    bump();
    return ctx?.subscribe(bump);
  }, [ctx]);
  return ctx?.list() ?? [];
}
const isMacPlatform = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
const aliases = { esc: "escape", space: " ", spacebar: " ", up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright", return: "enter", plus: "+" };
function parseStroke(src, mac) {
  const parts = src.split("+").filter(Boolean);
  if (src.endsWith("++")) parts.push("+");
  const s = { ctrl: false, meta: false, alt: false, shift: false, key: "" };
  for (const raw of parts) {
    const p = raw.toLowerCase();
    if (p === "mod") mac ? s.meta = true : s.ctrl = true;
    else if (p === "ctrl" || p === "control") s.ctrl = true;
    else if (p === "meta" || p === "cmd" || p === "command") s.meta = true;
    else if (p === "alt" || p === "option") s.alt = true;
    else if (p === "shift") s.shift = true;
    else s.key = aliases[p] ?? p;
  }
  return s;
}
const parseHotkey = (combo, mac = isMacPlatform()) => combo.trim().split(/\s+/).map((s) => parseStroke(s, mac));
function strokeMatches(e, s) {
  if (e.ctrlKey !== s.ctrl || e.metaKey !== s.meta || e.altKey !== s.alt) return false;
  const key = e.key.toLowerCase();
  const shiftOk = s.shift ? e.shiftKey : !e.shiftKey || !/^[a-z0-9]$/.test(key) ? true : false;
  return shiftOk && key === s.key;
}
const isTypingTarget = (t) => {
  const el = t;
  if (!el || !el.tagName) return false;
  return el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
};
const SEQUENCE_TIMEOUT = 1e3;
function useHotkeys(map, opts = {}) {
  const { scope = "global", enabled = true, allowInInputs = false, descriptions } = opts;
  const ctx = React.useContext(HotkeysContext);
  const mapRef = React.useRef(map);
  mapRef.current = map;
  const descRef = React.useRef(descriptions);
  descRef.current = descriptions;
  const active = scope === "global" || (ctx?.scopes ?? ["global"]).includes(scope);
  const keys = Object.keys(map).join("\0");
  React.useEffect(() => {
    if (!enabled || !active) return;
    const offs = keys.split("\0").filter(Boolean).map((combo) => ctx?.register({ combo, description: descRef.current?.[combo], scope }));
    const mac = isMacPlatform();
    const parsed = keys.split("\0").filter(Boolean).map((combo) => ({ combo, steps: parseHotkey(combo, mac) }));
    let buffer = [];
    let timer;
    const reset = () => {
      buffer = [];
      clearTimeout(timer);
    };
    const onKey = (e) => {
      if (e.defaultPrevented || e.repeat || ["shift", "control", "alt", "meta"].includes(e.key.toLowerCase())) return;
      if (!allowInInputs && isTypingTarget(e.target)) return reset();
      buffer = [...buffer, e].slice(-4);
      clearTimeout(timer);
      timer = setTimeout(reset, SEQUENCE_TIMEOUT);
      for (const { combo, steps } of parsed) {
        const tail = buffer.slice(-steps.length);
        if (tail.length === steps.length && tail.every((ev, i) => strokeMatches(ev, steps[i]))) {
          e.preventDefault();
          reset();
          mapRef.current[combo]?.(e);
          return;
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(timer);
      offs.forEach((off) => off?.());
    };
  }, [keys, enabled, active, allowInInputs, scope, ctx]);
}
const symbols = { mod: "mod", ctrl: "Ctrl", meta: "\u2318", alt: "Alt", shift: "Shift", escape: "Esc", arrowup: "\u2191", arrowdown: "\u2193", arrowleft: "\u2190", arrowright: "\u2192", " ": "Space" };
function formatHotkey(combo, mac = isMacPlatform()) {
  return combo.trim().split(/\s+/).map(
    (step) => step.split("+").filter(Boolean).map((p) => {
      const k = aliases[p.toLowerCase()] ?? p.toLowerCase();
      if (k === "mod") return mac ? "\u2318" : "Ctrl";
      const sym = symbols[k];
      return sym ?? (k.length === 1 ? k.toUpperCase() : p);
    }).join(mac ? "" : "+")
  ).join(" ");
}
function ShortcutHelp({ open, onOpenChange }) {
  const { t } = (0, import_i18n.useLaf)();
  const container = (0, import_i18n.usePortalContainer)();
  const items = useRegisteredHotkeys().filter((h) => h.combo !== "?");
  useHotkeys({ "?": () => onOpenChange(true) });
  const groups = /* @__PURE__ */ new Map();
  items.forEach((h) => groups.set(h.scope, [...groups.get(h.scope) ?? [], h]));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Root, { open, onOpenChange, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Portal, { container, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-[rgba(5,5,10,0.7)] backdrop-blur-xs" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      DialogPrimitive.Content,
      {
        "aria-describedby": void 0,
        className: "popup fixed top-[15%] start-1/2 z-50 max-h-[70vh] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 rtl:translate-x-1/2 overflow-auto p-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-3 flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Title, { className: "m-0 text-base font-semibold text-fg", children: t.shortcuts }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPrimitive.Close, { className: "btn btn-ghost btn-sm", "aria-label": t.close, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
          ] }),
          items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted", children: t.noShortcuts }),
          [...groups].map(([scope, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-3", children: [
            groups.size > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "mb-1 text-xs font-medium uppercase text-subtle", children: scope }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 list-none p-0", children: list.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center justify-between gap-3 py-1 text-sm text-muted", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: h.description ?? h.combo }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_more.Kbd, { children: formatHotkey(h.combo) })
            ] }, `${h.scope}:${h.combo}`)) })
          ] }, scope))
        ]
      }
    )
  ] }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  HotkeysProvider,
  ShortcutHelp,
  formatHotkey,
  isMacPlatform,
  parseHotkey,
  useHotkeys,
  useRegisteredHotkeys
});
//# sourceMappingURL=hotkeys.cjs.map