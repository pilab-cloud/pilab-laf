"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { mailEn } from "../messages/mail.en.js";
import { Badge } from "./display.js";
import { CopyButton, Progress } from "./helpers.js";
import { StatusDot } from "./primitives.js";
const lafDefaults = { mail: mailEn };
const useLaf = () => useLafDefaults(lafDefaults);
const queueTone = { PENDING: "primary", DELIVERED: "ok", TRANSIENT_FAILURE: "warn", PERMANENT_FAILURE: "danger", UNKNOWN: "neutral" };
function QueueStatusBadge({ status, className }) {
  const { t } = useLaf();
  const key = status in queueTone ? status : "UNKNOWN";
  return /* @__PURE__ */ jsx(Badge, { tone: queueTone[key], className, children: t.components.mail.queueStatus[key] });
}
function QuotaBar({ usedBytes, quotaBytes = 0, label, warnAt = 80, dangerAt = 95, className }) {
  const { t, format } = useLaf();
  const m = t.components.mail.quota;
  const limited = quotaBytes > 0;
  const name = label ?? m.label;
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-1", className), children: [
    limited ? /* @__PURE__ */ jsx(Progress, { meter: true, label: name, value: usedBytes, max: quotaBytes, warnAt, dangerAt }) : /* @__PURE__ */ jsx(Progress, { meter: true, label: name, value: 0, max: 1 }),
    /* @__PURE__ */ jsx("p", { className: "m-0 text-xs text-muted tabular-nums", children: limited ? m.usage(format.bytes(usedBytes), format.bytes(quotaBytes), format.percent(Math.min(1, usedBytes / quotaBytes), { fractionDigits: 0 })) : m.unlimited(format.bytes(usedBytes)) })
  ] });
}
const healthTone = { up: "ok", degraded: "warn", down: "danger", unknown: "neutral" };
function ServiceTile({ name, status, detail, onSelect, className }) {
  const { t } = useLaf();
  const body = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate font-semibold text-fg", children: name }),
    /* @__PURE__ */ jsx(StatusDot, { tone: healthTone[status], label: t.components.mail.health.status[status], pulse: status === "down", className: "text-xs text-muted" }),
    detail !== void 0 && /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate text-xs text-subtle", children: detail })
  ] });
  const cls = cn("grid min-w-0 gap-0.5 rounded-md border border-line bg-card px-3 py-2 text-start", onSelect && "cursor-pointer hover:bg-card-hover", className);
  return onSelect ? /* @__PURE__ */ jsx("button", { type: "button", className: cls, onClick: onSelect, children: body }) : /* @__PURE__ */ jsx("div", { className: cls, children: body });
}
function HealthGrid({ services, label, className }) {
  const { t } = useLaf();
  return /* @__PURE__ */ jsx("ul", { "aria-label": label ?? t.components.mail.health.label, className: cn("m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-2 p-0", className), children: services.map(({ id, ...s }) => /* @__PURE__ */ jsx("li", { className: "min-w-0", children: /* @__PURE__ */ jsx(ServiceTile, { ...s }) }, id)) });
}
const dnsTone = { verified: "ok", missing: "danger", mismatch: "warn", optional: "neutral", unknown: "neutral" };
function DnsRecordTable({ records, label, className }) {
  const { t } = useLaf();
  const m = t.components.mail.dns;
  if (!records.length) return /* @__PURE__ */ jsx("p", { className: "m-0 text-sm text-muted", children: m.empty });
  return /* @__PURE__ */ jsx("div", { className: cn("table-wrap", className), children: /* @__PURE__ */ jsxs("table", { className: "table", "aria-label": label ?? m.label, children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
      /* @__PURE__ */ jsx("th", { scope: "col", children: m.purpose }),
      /* @__PURE__ */ jsx("th", { scope: "col", children: m.type }),
      /* @__PURE__ */ jsx("th", { scope: "col", children: m.host }),
      /* @__PURE__ */ jsx("th", { scope: "col", children: m.value }),
      /* @__PURE__ */ jsx("th", { scope: "col", children: m.status })
    ] }) }),
    /* @__PURE__ */ jsx("tbody", { children: records.map((r) => {
      const state = r.state ?? "unknown";
      return /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { scope: "row", className: "font-semibold", children: r.purpose }),
        /* @__PURE__ */ jsx("td", { className: "font-mono text-xs", children: r.type }),
        /* @__PURE__ */ jsx("td", { className: "font-mono text-xs break-all", children: r.host }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-start gap-1", children: [
          /* @__PURE__ */ jsx("code", { className: "min-w-0 max-w-xs break-all text-xs", children: r.value }),
          /* @__PURE__ */ jsx(CopyButton, { value: r.value, label: m.copy(r.host), copiedLabel: m.copied })
        ] }) }),
        /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Badge, { tone: dnsTone[state], children: m.state[state] }) })
      ] }, r.id);
    }) })
  ] }) });
}
function TraceTimeline({ hops, label, className }) {
  const { t, format } = useLaf();
  const m = t.components.mail.timeline;
  if (!hops.length) return /* @__PURE__ */ jsx("p", { className: "m-0 text-sm text-muted", children: m.empty });
  return /* @__PURE__ */ jsx("ol", { "aria-label": label ?? m.label, className: cn("m-0 grid list-none gap-0 p-0", className), children: hops.map((h, i) => /* @__PURE__ */ jsxs("li", { className: "relative grid grid-cols-[auto_1fr] gap-x-3 pb-3 last:pb-0", children: [
    /* @__PURE__ */ jsxs("span", { className: "flex flex-col items-center", "aria-hidden": true, children: [
      /* @__PURE__ */ jsx("span", { className: cn("mt-1.5 size-2.5 shrink-0 rounded-xs", { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger", neutral: "bg-muted", primary: "bg-primary" }[h.tone ?? "primary"]) }),
      i < hops.length - 1 && /* @__PURE__ */ jsx("span", { className: "mt-1 w-px flex-1 bg-line" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-baseline gap-x-2 text-sm", children: [
        /* @__PURE__ */ jsx("span", { className: "font-semibold text-fg", children: h.label }),
        /* @__PURE__ */ jsx("time", { className: "text-xs text-subtle tabular-nums", dateTime: new Date(h.time).toISOString(), children: format.dateTime(h.time, { timeStyle: "medium" }) }),
        h.elapsedMs !== void 0 && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted tabular-nums", children: m.elapsed(format.duration(h.elapsedMs)) })
      ] }),
      h.detail !== void 0 && /* @__PURE__ */ jsx("div", { className: "text-xs break-words text-muted", children: h.detail })
    ] })
  ] }, h.id)) });
}
export {
  DnsRecordTable,
  HealthGrid,
  QueueStatusBadge,
  QuotaBar,
  ServiceTile,
  TraceTimeline
};
//# sourceMappingURL=mail.js.map