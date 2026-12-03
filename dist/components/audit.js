import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
import { Badge } from "./display.js";
const iconTone = { ok: "ok", warn: "warn", danger: "danger", neutral: "" };
const badgeTone = { ok: "ok", warn: "warn", danger: "danger", neutral: "neutral" };
function AuditLog({ events }) {
  const days = [...new Set(events.map((e) => e.day))];
  return /* @__PURE__ */ jsx("div", { className: "audit", children: days.map((day) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "audit-day", children: day }),
    events.filter((e) => e.day === day).map((e) => /* @__PURE__ */ jsxs("details", { className: "audit-row", children: [
      /* @__PURE__ */ jsxs("summary", { children: [
        /* @__PURE__ */ jsx("span", { className: "audit-time", children: e.time }),
        /* @__PURE__ */ jsx("span", { className: cn("audit-icon", iconTone[e.severity]), children: e.icon }),
        /* @__PURE__ */ jsxs("span", { className: "audit-event", children: [
          /* @__PURE__ */ jsx("b", { children: e.actor }),
          " ",
          e.action,
          e.target && /* @__PURE__ */ jsx("small", { children: e.target })
        ] }),
        e.result ? /* @__PURE__ */ jsx(Badge, { tone: badgeTone[e.severity], children: e.result }) : /* @__PURE__ */ jsx("span", {})
      ] }),
      e.details && /* @__PURE__ */ jsx("dl", { className: "audit-detail", children: Object.entries(e.details).map(([k, v]) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("dt", { children: k }),
        /* @__PURE__ */ jsx("dd", { children: v })
      ] }, k)) })
    ] }, e.id))
  ] }, day)) });
}
export {
  AuditLog
};
//# sourceMappingURL=audit.js.map