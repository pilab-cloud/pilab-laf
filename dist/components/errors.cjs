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
var errors_exports = {};
__export(errors_exports, {
  ErrorPage: () => ErrorPage,
  LafErrorBoundary: () => LafErrorBoundary
});
module.exports = __toCommonJS(errors_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_ui = require("../messages/ui.en.cjs");
var import_button = require("./button.cjs");
var import_helpers = require("./helpers.cjs");
const lafDefaults = { ui: import_ui.uiEn };
const icons = {
  "403": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.LockKeyhole, {}),
  "404": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.FileQuestion, {}),
  "500": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ServerCrash, {}),
  offline: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.WifiOff, {}),
  "session-expired": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.TimerOff, {})
};
const textKey = { "403": "error403", "404": "error404", "500": "error500", offline: "errorOffline", "session-expired": "errorSessionExpired" };
function ErrorPage({
  variant,
  title,
  description,
  action,
  requestId,
  requestIdLabel: requestIdLabelProp,
  className
}) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  const ui = t.components.ui;
  const d = { icon: icons[variant], ...ui[textKey[variant]] };
  const requestIdLabel = requestIdLabelProp ?? ui.errors.requestId;
  const critical = variant === "500" || variant === "offline";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      role: critical ? "alert" : void 0,
      "data-variant": variant,
      className: (0, import_cn.cn)("mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center", className),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-subtle [&>svg]:size-10", "aria-hidden": true, children: d.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-xl font-semibold text-fg", children: title ?? d.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted", children: description ?? d.description }),
        action,
        requestId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 text-xs text-subtle", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            requestIdLabel,
            ":"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "font-mono", children: requestId }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.CopyButton, { value: requestId, label: ui.errors.copyRequestId(requestIdLabel) })
        ] })
      ]
    }
  );
}
class LafErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    this.props.onError?.(error, info);
  }
  componentDidUpdate(prev) {
    const a = prev.resetKeys ?? [];
    const b = this.props.resetKeys ?? [];
    if (this.state.error && (a.length !== b.length || a.some((v, i) => !Object.is(v, b[i])))) this.reset();
  }
  reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoundaryFallback, { requestId: this.props.requestId?.(error), retryLabel: this.props.retryLabel, reset: this.reset });
  }
}
function BoundaryFallback({ requestId, retryLabel, reset }) {
  const { t } = (0, import_i18n.useLafDefaults)(lafDefaults);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPage, { variant: "500", requestId, action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { onClick: reset, children: retryLabel ?? t.components.ui.errors.tryAgain }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ErrorPage,
  LafErrorBoundary
});
//# sourceMappingURL=errors.cjs.map