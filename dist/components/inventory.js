"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronRight, LogOut } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { Badge } from "./display.js";
import { Progress } from "./helpers.js";
import { Avatar } from "./display.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "./overlay.js";
import { useLaf } from "../i18n.js";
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
  const { t: laf, format } = useLaf();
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
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-2", docked && "h-full content-start"), children: [
    filterable && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 px-1 text-sm", children: [
      /* @__PURE__ */ jsx("div", { role: "group", "aria-label": `${labels.all} / ${labels.mine}`, className: "flex gap-1", children: ["all", "mine"].map((k) => /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          "aria-pressed": scope === k,
          className: cn("btn btn-ghost btn-sm", scope === k && "bg-primary-light"),
          onClick: () => setScope(k),
          children: labels[k]
        },
        k
      )) }),
      /* @__PURE__ */ jsxs(
        "select",
        {
          "aria-label": labels.status,
          value: status,
          onChange: (e) => setStatus(e.target.value),
          className: "rounded-sm border border-line bg-surface px-2 py-1 text-sm",
          children: [
            /* @__PURE__ */ jsx("option", { value: "all", children: labels.all }),
            taskStatuses.map((st) => /* @__PURE__ */ jsx("option", { value: st, children: st }, st))
          ]
        }
      )
    ] }),
    visible.length === 0 ? /* @__PURE__ */ jsx("p", { className: "px-4 py-6 text-center text-sm text-muted", children: labels.empty }) : /* @__PURE__ */ jsx("ul", { className: cn("divide-y divide-line bg-surface", !docked && "rounded-lg border border-line"), children: visible.map((t) => {
      const expandable = !!(t.detail || t.error);
      const expanded = open.has(t.id);
      return /* @__PURE__ */ jsxs("li", { className: "grid gap-1.5 px-4 py-3 text-sm", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          expandable && /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              "aria-expanded": expanded,
              "aria-label": labels.details,
              onClick: () => toggle(t.id),
              className: "border-0 bg-transparent p-0 text-muted",
              children: /* @__PURE__ */ jsx(ChevronRight, { className: cn("size-4 transition-transform", expanded && "rotate-90"), "aria-hidden": true })
            }
          ),
          /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1 truncate font-medium text-fg", children: [
            t.name,
            t.target && (onOpenTarget ? /* @__PURE__ */ jsx("button", { type: "button", className: cn(linkBtn, "ms-2 font-normal"), onClick: () => onOpenTarget(t), children: t.target }) : /* @__PURE__ */ jsx("span", { className: "ms-2 font-normal text-muted", children: t.target }))
          ] }),
          /* @__PURE__ */ jsx("span", { "aria-live": "polite", children: /* @__PURE__ */ jsx(Badge, { tone: taskTone[t.status], children: t.status }) }),
          t.status === "running" && onCancel && /* @__PURE__ */ jsx("button", { type: "button", className: linkBtn, onClick: () => onCancel(t.id), children: labels.cancel }),
          t.status === "failed" && onRetry && /* @__PURE__ */ jsx("button", { type: "button", className: linkBtn, onClick: () => onRetry(t.id), children: labels.retry })
        ] }),
        t.status === "running" && /* @__PURE__ */ jsx(Progress, { label: t.name, value: t.progress }),
        /* @__PURE__ */ jsx("div", { className: "font-mono text-xs text-subtle", children: [t.initiator, t.started, t.durationMs !== void 0 ? format.duration(t.durationMs) : void 0].filter(Boolean).join(" \xB7 ") }),
        t.error && /* @__PURE__ */ jsx("div", { className: "text-xs text-danger", children: t.error }),
        expanded && t.detail && /* @__PURE__ */ jsx("div", { className: "text-xs text-muted", children: t.detail })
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
  const { t: laf, format } = useLaf();
  const signOutLabel = signOutLabelProp ?? laf.signOut;
  const remainingMs = expiresAt === void 0 ? void 0 : new Date(expiresAt).getTime() - Date.now();
  const showExpiry = remainingMs !== void 0 && remainingMs <= expiryWarnMs;
  return /* @__PURE__ */ jsxs(DropdownMenu, { children: [
    /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx("button", { className: "border-0 bg-transparent p-0", children: /* @__PURE__ */ jsx(Avatar, { name, src: avatarSrc }) }) }),
    /* @__PURE__ */ jsxs(DropdownMenuContent, { children: [
      /* @__PURE__ */ jsxs(DropdownMenuLabel, { children: [
        /* @__PURE__ */ jsx("div", { className: "text-fg", children: name }),
        email && /* @__PURE__ */ jsx("div", { className: "text-xs font-normal text-muted", children: email }),
        tenant && /* @__PURE__ */ jsx("div", { className: "text-xs font-normal text-subtle", children: tenant })
      ] }),
      (impersonating || showExpiry) && /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      impersonating && /* @__PURE__ */ jsx(DropdownMenuItem, { onSelect: impersonating.onStop, children: `${impersonating.stopLabel ?? "Stop impersonating"}: ${impersonating.as}` }),
      showExpiry && /* @__PURE__ */ jsx("div", { role: "status", className: "px-2 py-1.5 text-xs text-warn", children: expiryLabel(format.duration(Math.max(0, remainingMs))) }),
      /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      items?.map((it) => /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: it.onSelect, children: [
        it.icon,
        it.label
      ] }, it.id)),
      items && items.length > 0 && /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      /* @__PURE__ */ jsxs(DropdownMenuItem, { danger: true, onSelect: onSignOut, children: [
        /* @__PURE__ */ jsx(LogOut, { "aria-hidden": true }),
        signOutLabel
      ] })
    ] })
  ] });
}
export {
  TaskPanel,
  UserMenu
};
//# sourceMappingURL=inventory.js.map