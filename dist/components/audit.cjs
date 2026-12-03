"use strict";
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
var audit_exports = {};
__export(audit_exports, {
  AuditLog: () => AuditLog
});
module.exports = __toCommonJS(audit_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_display = require("./display.cjs");
const iconTone = { ok: "ok", warn: "warn", danger: "danger", neutral: "" };
const badgeTone = { ok: "ok", warn: "warn", danger: "danger", neutral: "neutral" };
function AuditLog({ events }) {
  const days = [...new Set(events.map((e) => e.day))];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "audit", children: days.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(React.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "audit-day", children: day }),
    events.filter((e) => e.day === day).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { className: "audit-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "audit-time", children: e.time }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: (0, import_cn.cn)("audit-icon", iconTone[e.severity]), children: e.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "audit-event", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: e.actor }),
          " ",
          e.action,
          e.target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: e.target })
        ] }),
        e.result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { tone: badgeTone[e.severity], children: e.result }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
      ] }),
      e.details && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { className: "audit-detail", children: Object.entries(e.details).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: k }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: v })
      ] }, k)) })
    ] }, e.id))
  ] }, day)) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AuditLog
});
//# sourceMappingURL=audit.cjs.map