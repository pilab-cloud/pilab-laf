"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { FileQuestion, LockKeyhole, ServerCrash, TimerOff, WifiOff } from "lucide-react";
import * as React from "react";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { uiEn } from "../messages/ui.en.js";
import { Button } from "./button.js";
import { CopyButton } from "./helpers.js";
const lafDefaults = { ui: uiEn };
const icons = {
  "403": /* @__PURE__ */ jsx(LockKeyhole, {}),
  "404": /* @__PURE__ */ jsx(FileQuestion, {}),
  "500": /* @__PURE__ */ jsx(ServerCrash, {}),
  offline: /* @__PURE__ */ jsx(WifiOff, {}),
  "session-expired": /* @__PURE__ */ jsx(TimerOff, {})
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
  const { t } = useLafDefaults(lafDefaults);
  const ui = t.components.ui;
  const d = { icon: icons[variant], ...ui[textKey[variant]] };
  const requestIdLabel = requestIdLabelProp ?? ui.errors.requestId;
  const critical = variant === "500" || variant === "offline";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: critical ? "alert" : void 0,
      "data-variant": variant,
      className: cn("mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center", className),
      children: [
        /* @__PURE__ */ jsx("span", { className: "text-subtle [&>svg]:size-10", "aria-hidden": true, children: d.icon }),
        /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold text-fg", children: title ?? d.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: description ?? d.description }),
        action,
        requestId && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 text-xs text-subtle", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            requestIdLabel,
            ":"
          ] }),
          /* @__PURE__ */ jsx("code", { className: "font-mono", children: requestId }),
          /* @__PURE__ */ jsx(CopyButton, { value: requestId, label: ui.errors.copyRequestId(requestIdLabel) })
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
    return /* @__PURE__ */ jsx(BoundaryFallback, { requestId: this.props.requestId?.(error), retryLabel: this.props.retryLabel, reset: this.reset });
  }
}
function BoundaryFallback({ requestId, retryLabel, reset }) {
  const { t } = useLafDefaults(lafDefaults);
  return /* @__PURE__ */ jsx(ErrorPage, { variant: "500", requestId, action: /* @__PURE__ */ jsx(Button, { onClick: reset, children: retryLabel ?? t.components.ui.errors.tryAgain }) });
}
export {
  ErrorPage,
  LafErrorBoundary
};
//# sourceMappingURL=errors.js.map