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
var inventory_exports = {};
__export(inventory_exports, {
  TaskPanel: () => TaskPanel,
  UserMenu: () => UserMenu
});
module.exports = __toCommonJS(inventory_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_display = require("./display.cjs");
var import_helpers = require("./helpers.cjs");
var import_display2 = require("./display.cjs");
var import_overlay = require("./overlay.cjs");
var import_i18n = require("../i18n.cjs");
const taskTone = { queued: "neutral", running: "primary", ok: "ok", failed: "danger", cancelled: "warn" };
const taskStatuses = ["queued", "running", "ok", "failed", "cancelled"];
function TaskPanel({
  tasks,
  onCancel,
  onRetry,
  onOpenTarget,
  filterable,
  currentUser,
  docked,
  labels: labelsProp
}) {
  const { t: laf, format } = (0, import_i18n.useLaf)();
  const labels = {
    cancel: laf.cancel,
    retry: laf.retry,
    empty: laf.noRecentTasks,
    all: laf.vsFilterAll,
    mine: laf.vsFilterMine,
    status: laf.vsStatusFilter,
    details: laf.vsDetails,
    openTarget: laf.vsOpenTarget,
    ...labelsProp
  };
  const [scope, setScope] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const [open, setOpen] = React.useState(() => /* @__PURE__ */ new Set());
  const visible = tasks.filter(
    (t) => (scope === "all" || t.initiator === currentUser) && (status === "all" || t.status === status)
  );
  const toggle = (id) => setOpen((o) => {
    const n = new Set(o);
    if (!n.delete(id)) n.add(id);
    return n;
  });
  const linkBtn = "border-0 bg-transparent p-0 text-primary hover:underline";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-2", docked && "h-full content-start"), children: [
    filterable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 px-1 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": `${labels.all} / ${labels.mine}`, className: "flex gap-1", children: ["all", "mine"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          "aria-pressed": scope === k,
          className: (0, import_cn.cn)("btn btn-ghost btn-sm", scope === k && "bg-primary-light"),
          onClick: () => setScope(k),
          children: labels[k]
        },
        k
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "select",
        {
          "aria-label": labels.status,
          value: status,
          onChange: (e) => setStatus(e.target.value),
          className: "rounded-sm border border-line bg-surface px-2 py-1 text-sm",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "all", children: labels.all }),
            taskStatuses.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: st, children: st }, st))
          ]
        }
      )
    ] }),
    visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "px-4 py-6 text-center text-sm text-muted", children: labels.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: (0, import_cn.cn)("divide-y divide-line bg-surface", !docked && "rounded-lg border border-line"), children: visible.map((t) => {
      const expandable = !!(t.detail || t.error);
      const expanded = open.has(t.id);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "grid gap-1.5 px-4 py-3 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          expandable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              "aria-expanded": expanded,
              "aria-label": labels.details,
              onClick: () => toggle(t.id),
              className: "border-0 bg-transparent p-0 text-muted",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: (0, import_cn.cn)("size-4 transition-transform", expanded && "rotate-90"), "aria-hidden": true })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0 flex-1 truncate font-medium text-fg", children: [
            t.name,
            t.target && (onOpenTarget ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: (0, import_cn.cn)(linkBtn, "ms-2 font-normal"), onClick: () => onOpenTarget(t), children: t.target }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-2 font-normal text-muted", children: t.target }))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-live": "polite", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: taskTone[t.status], children: t.status }) }),
          t.status === "running" && onCancel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: linkBtn, onClick: () => onCancel(t.id), children: labels.cancel }),
          t.status === "failed" && onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: linkBtn, onClick: () => onRetry(t.id), children: labels.retry })
        ] }),
        t.status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.Progress, { label: t.name, value: t.progress }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-mono text-xs text-subtle", children: [t.initiator, t.started, t.durationMs !== void 0 ? format.duration(t.durationMs) : void 0].filter(Boolean).join(" \xB7 ") }),
        t.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-danger", children: t.error }),
        expanded && t.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted", children: t.detail })
      ] }, t.id);
    }) })
  ] });
}
function UserMenu({
  name,
  email,
  tenant,
  avatarSrc,
  items,
  signOutLabel: signOutLabelProp,
  onSignOut,
  impersonating,
  expiresAt,
  expiryWarnMs = 3e5,
  expiryLabel = (r) => `Session expires in ${r}`
}) {
  const { t: laf, format } = (0, import_i18n.useLaf)();
  const signOutLabel = signOutLabelProp ?? laf.signOut;
  const remainingMs = expiresAt === void 0 ? void 0 : new Date(expiresAt).getTime() - Date.now();
  const showExpiry = remainingMs !== void 0 && remainingMs <= expiryWarnMs;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenu, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "border-0 bg-transparent p-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display2.Avatar, { name, src: avatarSrc }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuContent, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuLabel, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-fg", children: name }),
        email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-normal text-muted", children: email }),
        tenant && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-normal text-subtle", children: tenant })
      ] }),
      (impersonating || showExpiry) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuSeparator, {}),
      impersonating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuItem, { onSelect: impersonating.onStop, children: `${impersonating.stopLabel ?? "Stop impersonating"}: ${impersonating.as}` }),
      showExpiry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", className: "px-2 py-1.5 text-xs text-warn", children: expiryLabel(format.duration(Math.max(0, remainingMs))) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuSeparator, {}),
      items?.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuItem, { onSelect: it.onSelect, children: [
        it.icon,
        it.label
      ] }, it.id)),
      items && items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuSeparator, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuItem, { danger: true, onSelect: onSignOut, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.LogOut, { "aria-hidden": true }),
        signOutLabel
      ] })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TaskPanel,
  UserMenu
});
//# sourceMappingURL=inventory.cjs.map