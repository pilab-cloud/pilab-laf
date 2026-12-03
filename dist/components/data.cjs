"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var data_exports = {};
__export(data_exports, {
  AdminShell: () => AdminShell,
  NavGroup: () => NavGroup,
  NavLink: () => NavLink,
  Pagination: () => Pagination,
  Table: () => Table,
  UserCell: () => UserCell
});
module.exports = __toCommonJS(data_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var import_cn = require("../cn.cjs");
var import_display = require("./display.cjs");
var import_i18n = require("../i18n.cjs");
function Table({ className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", { className: (0, import_cn.cn)("table", className), ...props, children }) });
}
function UserCell({ name, email }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "cell-user", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Avatar, { name }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: name }),
      email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "cell-sub", children: email })
    ] })
  ] });
}
function pageWindow(page, count) {
  const set = new Set([1, count, page - 1, page, page + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...set].sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("\u2026");
    out.push(p);
  });
  return out;
}
function Pagination({ page, pageCount, total, pageSize, onPageChange }) {
  const { t } = (0, import_i18n.useLaf)();
  const from = total && pageSize ? (page - 1) * pageSize + 1 : void 0;
  const to = total && pageSize ? Math.min(page * pageSize, total) : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "pagination", "aria-label": t.pagination, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: from !== void 0 ? t.showing(from, to, total) : t.pageOf(page, pageCount) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pages", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "page-btn", "aria-label": t.previousPage, disabled: page <= 1, onClick: () => onPageChange(page - 1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronLeft, { className: "size-4", "aria-hidden": true }) }),
      pageWindow(page, pageCount).map(
        (p, i) => p === "\u2026" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "page-btn border-transparent bg-transparent", children: "\u2026" }, `gap${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            className: "page-btn",
            "aria-current": p === page ? "page" : void 0,
            onClick: () => onPageChange(p),
            children: p
          },
          p
        )
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "page-btn", "aria-label": t.nextPage, disabled: page >= pageCount, onClick: () => onPageChange(page + 1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { className: "size-4", "aria-hidden": true }) })
    ] })
  ] });
}
function AdminShell({
  sidebar,
  topbar,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "admin", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", { className: "admin-side", children: sidebar }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "admin-main", children: [
      topbar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "admin-top", children: topbar }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "admin-content", children })
    ] })
  ] });
}
function NavGroup({ label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "nav-group", children: label });
}
function NavLink({
  icon,
  current,
  badge,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: (0, import_cn.cn)("nav-link", className), "aria-current": current ? "page" : void 0, ...props, children: [
    icon,
    children,
    badge
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AdminShell,
  NavGroup,
  NavLink,
  Pagination,
  Table,
  UserCell
});
//# sourceMappingURL=data.cjs.map