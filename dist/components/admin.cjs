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
var admin_exports = {};
__export(admin_exports, {
  AllowListEditor: () => AllowListEditor,
  BrandingEditor: () => BrandingEditor,
  CidrInput: () => CidrInput,
  ColorField: () => ColorField,
  IpInput: () => IpInput,
  NotificationCenter: () => NotificationCenter,
  TransferList: () => TransferList,
  contrastRatio: () => contrastRatio,
  isCidr: () => isCidr,
  isIPv4: () => isIPv4,
  isIPv6: () => isIPv6,
  isIp: () => isIp,
  normalizeHex: () => normalizeHex,
  parseCidr: () => parseCidr
});
module.exports = __toCommonJS(admin_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_admin = require("../messages/admin.en.cjs");
var import_utils = require("../utils.cjs");
var import_button = require("./button.cjs");
var import_display = require("./display.cjs");
var import_form = require("./form.cjs");
var import_more = require("./more.cjs");
var import_overlay = require("./overlay.cjs");
var import_primitives = require("./primitives.cjs");
var import_virtual = require("./virtual.cjs");
const lafDefaults = { admin: import_admin.adminEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
function isIPv4(s) {
  const parts = s.split(".");
  return parts.length === 4 && parts.every((p) => /^\d{1,3}$/.test(p) && (p === "0" || !p.startsWith("0")) && Number(p) <= 255);
}
function isIPv6(s) {
  if (!s || /[^0-9a-fA-F:.]/.test(s) || s.includes(":::")) return false;
  const halves = s.split("::");
  if (halves.length > 2) return false;
  const groups = (h) => h === "" ? [] : h.split(":");
  const all = halves.flatMap(groups);
  let count = all.length;
  const last = all[all.length - 1];
  if (last?.includes(".")) {
    if (!isIPv4(last)) return false;
    all.pop();
    count += 1;
  }
  if (!all.every((g) => /^[0-9a-fA-F]{1,4}$/.test(g))) return false;
  return halves.length === 2 ? count <= 7 : count === 8;
}
function isIp(s) {
  return isIPv4(s) || isIPv6(s);
}
function parseCidr(s) {
  const m = /^([^/]+)\/(\d{1,3})$/.exec(s.trim());
  if (!m) return null;
  const address = m[1];
  const prefix = Number(m[2]);
  if (isIPv4(address) && prefix <= 32) return { address, prefix, version: 4 };
  if (isIPv6(address) && prefix <= 128) return { address, prefix, version: 6 };
  return null;
}
function isCidr(s) {
  return parseCidr(s) !== null;
}
function NetInput({ validate, message, label, hint, errorMessage, value, defaultValue = "", onChange, className, id, ...rest }) {
  const auto = React.useId();
  const inputId = id ?? auto;
  const [val, setVal] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const [touched, setTouched] = React.useState(false);
  const invalid = touched && val !== "" && !validate(val);
  const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_form.Input,
    {
      ...rest,
      id: inputId,
      value: val,
      invalid,
      spellCheck: false,
      autoComplete: "off",
      className: (0, import_cn.cn)("font-mono", className),
      onChange: (e) => setVal(e.target.value),
      onBlur: (e) => {
        setTouched(true);
        const t = e.target.value.trim();
        if (t !== e.target.value) setVal(t);
        rest.onBlur?.(e);
      },
      onPaste: (e) => {
        const text = e.clipboardData.getData("text");
        if (text.trim() !== text) {
          e.preventDefault();
          setVal(text.trim());
        }
        rest.onPaste?.(e);
      }
    }
  );
  if (!label) return input;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Field, { label, hint, htmlFor: inputId, error: invalid ? errorMessage ?? message : void 0, children: input });
}
function IpInput(props) {
  const L = useLaf().t.components.admin.network;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetInput, { placeholder: "192.0.2.1", validate: isIp, message: L.invalidIp, ...props });
}
function CidrInput(props) {
  const L = useLaf().t.components.admin.network;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetInput, { placeholder: "10.0.0.0/8", validate: isCidr, message: L.invalidCidr, ...props });
}
function AllowListEditor({ value, defaultValue = [], onChange, label: labelProp, labels: l, disabled }) {
  const { t: laf } = useLaf();
  const label = labelProp ?? laf.components.admin.allowList;
  const L = { ...laf.components.admin.network, ...l };
  const id = React.useId();
  const [list, setList] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState();
  const add = () => {
    const entry = draft.trim();
    if (!entry) return;
    if (!isIp(entry) && !isCidr(entry)) return setError(L.invalidEntry);
    if (list.includes(entry)) return setError(L.duplicate);
    setList([...list, entry]);
    setDraft("");
    setError(void 0);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Field, { label, htmlFor: id, error, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_form.Input,
        {
          id,
          value: draft,
          invalid: !!error,
          disabled,
          spellCheck: false,
          autoComplete: "off",
          placeholder: "203.0.113.0/24",
          className: "font-mono",
          onChange: (e) => {
            setDraft(e.target.value);
            setError(void 0);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", disabled, leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Plus, {}), onClick: add, children: L.add })
    ] }) }),
    list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted", children: L.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-label": label, className: "divide-y divide-line rounded-md border border-line text-sm", children: list.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-3 px-3 py-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1 font-mono", children: entry }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: "neutral", children: isCidr(entry) ? "CIDR" : isIPv6(entry) ? "IPv6" : "IPv4" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", disabled, "aria-label": L.remove(entry), className: "text-muted hover:text-fg", onClick: () => setList(list.filter((x) => x !== entry)), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "size-4", "aria-hidden": true }) })
    ] }, entry)) })
  ] });
}
const ROW = 32;
function TransferColumn({ title, items, checked, setChecked, L, height }) {
  const [q, setQ] = React.useState("");
  const needle = q.trim().toLowerCase();
  const shown = needle ? items.filter((i) => i.label.toLowerCase().includes(needle)) : items;
  const n = items.filter((i) => checked.has(i.id)).length;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 flex-1 gap-2 rounded-md border border-line p-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-baseline justify-between text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-fg", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", "aria-live": "polite", children: L.count(n, items.length) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { type: "search", "aria-label": L.search(title), placeholder: L.search(title), value: q, onChange: (e) => setQ(e.target.value) }),
    shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "px-1 py-2 text-sm text-muted", children: L.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_virtual.VirtualList,
      {
        items: shown,
        rowHeight: ROW,
        height,
        label: title,
        renderRow: (item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: (0, import_cn.cn)("flex h-full items-center gap-2 px-2 text-sm hover:bg-card-hover", item.disabled && "opacity-50"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "checkbox",
              disabled: item.disabled,
              checked: checked.has(item.id),
              onChange: (e) => {
                const next = new Set(checked);
                if (e.target.checked) next.add(item.id);
                else next.delete(item.id);
                setChecked(next);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate", children: item.label })
        ] })
      }
    )
  ] });
}
function TransferList({ items, value, defaultValue = [], onChange, labels, height = 224 }) {
  const L = { ...useLaf().t.components.admin.transfer, ...labels };
  const [sel, setSel] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const [leftChecked, setLeftChecked] = React.useState(/* @__PURE__ */ new Set());
  const [rightChecked, setRightChecked] = React.useState(/* @__PURE__ */ new Set());
  const chosen = new Set(sel);
  const left = items.filter((i) => !chosen.has(i.id));
  const right = sel.map((id) => items.find((i) => i.id === id)).filter((i) => !!i);
  const move = (ids, toRight) => {
    const set = new Set(ids);
    setSel(toRight ? [...sel, ...ids.filter((id) => !chosen.has(id))] : sel.filter((id) => !set.has(id)));
    setLeftChecked(/* @__PURE__ */ new Set());
    setRightChecked(/* @__PURE__ */ new Set());
  };
  const movable = (list) => list.filter((i) => !i.disabled).map((i) => i.id);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": `${L.available} / ${L.selected}`, className: "flex items-stretch gap-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransferColumn, { title: L.available, items: left, checked: leftChecked, setChecked: setLeftChecked, L, height }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col justify-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", "aria-label": L.moveAllRight, disabled: movable(left).length === 0, onClick: () => move(movable(left), true), children: "\xBB" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", "aria-label": L.moveRight, disabled: leftChecked.size === 0, onClick: () => move([...leftChecked], true), children: "\u203A" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", "aria-label": L.moveLeft, disabled: rightChecked.size === 0, onClick: () => move([...rightChecked], false), children: "\u2039" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", "aria-label": L.moveAllLeft, disabled: movable(right).length === 0, onClick: () => move(movable(right), false), children: "\xAB" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransferColumn, { title: L.selected, items: right, checked: rightChecked, setChecked: setRightChecked, L, height })
  ] });
}
const fromRgb = (n) => `#${n.toString(16).padStart(6, "0")}`;
const DEFAULT_PRIMARY = fromRgb(5546751);
const DEFAULT_CARD = fromRgb(1579035);
const DEFAULT_ON_PRIMARY = fromRgb(723725);
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
function normalizeHex(input) {
  const m = HEX.exec(input.trim());
  if (!m) return null;
  let h = m[1].toLowerCase();
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  return `#${h}`;
}
function luminance(hex) {
  const h = normalizeHex(hex);
  if (!h) throw new Error(`Invalid hex colour: ${hex}`);
  const ch = [1, 3, 5].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function contrastRatio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function ColorField({ value, defaultValue = DEFAULT_PRIMARY, onChange, cardColor = DEFAULT_CARD, onPrimaryColor = DEFAULT_ON_PRIMARY, minCardRatio = 3, minTextRatio = 4.5, labels }) {
  const L = { ...useLaf().t.components.admin.color, ...labels };
  const id = React.useId();
  const [accepted, setAccepted] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const [draft, setDraft] = React.useState(accepted);
  React.useEffect(() => setDraft(accepted), [accepted]);
  const hex = normalizeHex(draft);
  const onCard = hex ? contrastRatio(hex, cardColor) : 0;
  const onText = hex ? contrastRatio(hex, onPrimaryColor) : 0;
  const passes = !!hex && onCard >= minCardRatio && onText >= minTextRatio;
  const error = !hex ? L.invalidHex : !passes ? L.rejected : void 0;
  const update = (next, final = true) => {
    setDraft(next);
    const h = final || next.replace("#", "").length === 6 ? normalizeHex(next) : null;
    if (h && contrastRatio(h, cardColor) >= minCardRatio && contrastRatio(h, onPrimaryColor) >= minTextRatio) setAccepted(h);
  };
  const row = (name, ratio, min) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs", children: hex ? `${ratio.toFixed(2)}:1` : "\u2013" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: hex && ratio >= min ? "ok" : "danger", children: hex && ratio >= min ? L.pass : L.fail })
    ] })
  ] });
  const shown = passes ? hex : accepted;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Field, { label: L.label, htmlFor: id, error, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "color", "aria-label": L.colorPicker, value: normalizeHex(accepted) ?? fromRgb(0), onChange: (e) => update(e.target.value), className: "h-8 w-10 rounded-sm border border-line bg-transparent p-0.5" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { id, value: draft, invalid: !!error, spellCheck: false, maxLength: 7, className: "max-w-32 font-mono", onChange: (e) => update(e.target.value, false), onBlur: (e) => update(e.target.value) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { "aria-label": L.contrast, className: "grid gap-1 text-sm", children: [
      row(L.onCard, onCard, minCardRatio),
      row(L.onPrimary, onText, minTextRatio)
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "aria-label": L.preview, role: "group", className: "flex items-center gap-3 rounded-md border border-line p-3", style: { "--primary": shown, "--primary-hover": shown }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "btn btn-primary pointer-events-none", "aria-hidden": true, children: L.sampleButton }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: "primary", children: L.sampleBadge }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "inline-block size-6 rounded-sm bg-card outline-2 outline-offset-2 outline-primary" })
    ] })
  ] });
}
function BrandingEditor({ value, defaultValue = { productName: "", primary: DEFAULT_PRIMARY }, onChange, maxLogoSize = 512 * 1024, cardColor, onPrimaryColor, labels }) {
  const L = { ...useLaf().t.components.admin.branding, ...labels };
  const [b, setB] = (0, import_utils.useControllableState)({ value, defaultValue, onChange });
  const nameId = React.useId();
  const [files, setFiles] = React.useState([]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-6 md:grid-cols-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid content-start gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Field, { label: L.productName, htmlFor: nameId, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Input, { id: nameId, value: b.productName, onChange: (e) => setB({ ...b, productName: e.target.value }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, { value: b.primary, onChange: (primary) => setB({ ...b, primary }), cardColor, onPrimaryColor, labels: labels?.color }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "form-label", children: L.logo }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          import_more.FileDropzone,
          {
            multiple: false,
            accept: "image/png,image/svg+xml,image/jpeg",
            maxSize: maxLogoSize,
            label: L.dropLogo,
            files,
            onRemove: () => {
              setFiles([]);
              setB({ ...b, logoUrl: void 0 });
            },
            onFiles: (list) => {
              const f = list[0];
              if (!f) return;
              setFiles([{ id: f.name, name: f.name, size: f.size }]);
              setB({ ...b, logoUrl: URL.createObjectURL(f) });
            }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { className: "m-0 grid gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "form-label", children: L.preview }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          ...{ inert: true },
          className: "overflow-hidden rounded-md border border-line bg-bg p-6",
          style: { "--primary": b.primary, "--primary-hover": b.primary },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto grid w-64 origin-top gap-3 rounded-md border border-line bg-card p-5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
              b.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: b.logoUrl, alt: "", className: "size-8 object-contain" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-base font-semibold text-fg", children: b.productName })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8 rounded-sm border border-line bg-input" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8 rounded-sm border border-line bg-input" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "btn btn-primary justify-center", children: L.signIn })
          ] })
        }
      )
    ] })
  ] });
}
function NotificationCenter({ items, onMarkRead, onMarkAllRead, onViewAll, onOpen, labels }) {
  const L = { ...useLaf().t.components.admin.notifications, ...labels };
  const unread = items.filter((i) => i.unread).length;
  const groups = /* @__PURE__ */ new Map();
  for (const i of items) groups.set(i.group, [...groups.get(i.group) ?? [], i]);
  const bellLabel = unread ? `${L.bell} (${unread})` : L.bell;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.Popover, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline-flex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { label: bellLabel, icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Bell, { className: "size-4" }) }) }),
      unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "pointer-events-none absolute -end-0.5 -top-0.5 flex min-w-4 items-center justify-center rounded-sm bg-danger px-1 text-[0.625rem] leading-4 font-bold text-on-primary", children: unread > 99 ? "99+" : unread }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", "aria-live": "polite", children: L.unreadCount(unread) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.PopoverContent, { title: L.title, align: "end", className: "w-80 max-w-[calc(100vw-2rem)] p-0", footer: onViewAll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", onClick: onViewAll, children: L.viewAll }), children: [
      unread > 0 && onMarkAllRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end px-3 pb-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", onClick: onMarkAllRead, children: L.markAllRead }) }),
      items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "px-3 py-6 text-center text-sm text-muted", children: L.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-h-80 overflow-auto", children: [...groups].map(([group, list]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { "aria-label": group, children: [
        group && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "bg-muted-bg px-3 py-1 text-xs font-semibold text-muted uppercase", children: group }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "divide-y divide-line", children: list.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 px-3 py-2 text-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: (0, import_cn.cn)("mt-1.5 size-2 shrink-0 rounded-full", n.unread ? "bg-primary" : "bg-transparent") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1", children: [
            n.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: n.href, className: (0, import_cn.cn)("block truncate hover:underline", n.unread ? "font-semibold text-fg" : "text-muted"), onClick: () => onOpen?.(n), children: n.title }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("block truncate", n.unread ? "font-semibold text-fg" : "text-muted"), children: n.title }),
            n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-xs text-muted", children: n.body }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.RelativeTime, { value: n.time, className: "text-xs text-subtle" })
          ] }),
          n.unread && onMarkRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": L.markRead(n.title), className: "text-xs text-primary hover:underline", onClick: () => onMarkRead(n.id), children: "\u2713" })
        ] }, n.id)) })
      ] }, group ?? "_")) })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AllowListEditor,
  BrandingEditor,
  CidrInput,
  ColorField,
  IpInput,
  NotificationCenter,
  TransferList,
  contrastRatio,
  isCidr,
  isIPv4,
  isIPv6,
  isIp,
  normalizeHex,
  parseCidr
});
//# sourceMappingURL=admin.cjs.map