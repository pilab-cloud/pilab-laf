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
var realtime_exports = {};
__export(realtime_exports, {
  ConnectionBadge: () => ConnectionBadge,
  RealtimeProvider: () => RealtimeProvider,
  StaleDataBanner: () => StaleDataBanner,
  backoffDelay: () => backoffDelay,
  useConnectionState: () => useConnectionState,
  useRealtime: () => useRealtime,
  useRealtimeContext: () => useRealtimeContext,
  useRealtimeMessage: () => useRealtimeMessage
});
module.exports = __toCommonJS(realtime_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_realtime = require("../messages/realtime.en.cjs");
var import_alerts = require("./alerts.cjs");
var import_button = require("./button.cjs");
var import_primitives = require("./primitives.cjs");
function useRealtimeText() {
  const { t } = (0, import_i18n.useLaf)();
  const over = t.components.realtime;
  return React.useMemo(
    () => Object.fromEntries(Object.entries(import_realtime.realtimeEn).map(([k, v]) => [k, { ...v, ...over?.[k] }])),
    [over]
  );
}
function backoffDelay(attempt, { initial = 1e3, max = 3e4, factor = 2, jitter = 0.5 } = {}, random = Math.random) {
  const base = Math.min(max, initial * factor ** Math.max(0, attempt - 1));
  return Math.round(base * (1 - jitter) + base * jitter * random());
}
const isOffline = () => typeof navigator !== "undefined" && navigator.onLine === false;
const isHidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";
function useConnectionState(options) {
  const { enabled = true, pauseWhenHidden = false } = options;
  const opts = React.useRef(options);
  opts.current = options;
  const [view, setView] = React.useState(() => ({
    state: enabled ? "connecting" : "closed",
    attempt: 0,
    offline: isOffline()
  }));
  const stateRef = React.useRef(view.state);
  const listeners = React.useRef(/* @__PURE__ */ new Set());
  const api = React.useRef({ start() {
  }, stop() {
  } });
  React.useEffect(() => {
    let gen = 0;
    let conn;
    let timer;
    let attempt = 0;
    let manualClosed = !enabled;
    let alive = true;
    const patch = (p) => {
      if (!alive) return;
      if (p.state && p.state !== stateRef.current) {
        const prev = stateRef.current;
        stateRef.current = p.state;
        opts.current.onStateChange?.(p.state, prev);
      }
      setView((v) => ({ ...v, ...p }));
    };
    const teardown = () => {
      gen++;
      if (timer !== void 0) clearTimeout(timer);
      timer = void 0;
      const c = conn;
      conn = void 0;
      try {
        c?.close();
      } catch {
      }
    };
    const paused = () => pauseWhenHidden && isHidden();
    const schedule = (error) => {
      attempt += 1;
      const max = opts.current.backoff?.maxAttempts;
      if (max !== void 0 && attempt > max) {
        patch({ state: "error", attempt, nextRetryAt: void 0, error });
        return;
      }
      if (isOffline() || paused()) {
        patch({ state: paused() && !isOffline() ? "closed" : "reconnecting", attempt, nextRetryAt: void 0, error });
        return;
      }
      const delay = backoffDelay(attempt, opts.current.backoff, opts.current.random);
      patch({ state: "reconnecting", attempt, nextRetryAt: Date.now() + delay, error });
      timer = setTimeout(() => {
        timer = void 0;
        start("reconnecting");
      }, delay);
    };
    function start(initial = "connecting") {
      teardown();
      const mine = gen;
      patch({ state: initial, nextRetryAt: void 0 });
      const handlers = {
        open() {
          if (mine !== gen) return;
          attempt = 0;
          patch({ state: "open", attempt: 0, nextRetryAt: void 0, error: void 0 });
          opts.current.onOpen?.();
        },
        message(data) {
          if (mine !== gen) return;
          patch({ lastMessageAt: Date.now() });
          for (const l of [...listeners.current]) l(data);
          opts.current.onMessage?.(data);
        },
        close(error) {
          if (mine !== gen) return;
          teardown();
          opts.current.onClose?.(error);
          schedule(error);
        },
        latency(ms) {
          if (mine === gen) patch({ latency: ms });
        }
      };
      try {
        const c = opts.current.connect(handlers);
        if (mine !== gen) c?.close();
        else conn = c || void 0;
      } catch (e) {
        handlers.close(e);
      }
    }
    const resume = () => {
      if (manualClosed || paused()) return;
      attempt = 0;
      start("connecting");
    };
    const onOffline = () => {
      patch({ offline: true });
      if (manualClosed) return;
      teardown();
      patch({ state: "reconnecting", nextRetryAt: void 0 });
    };
    const onOnline = () => {
      patch({ offline: false });
      resume();
    };
    const onVisibility = () => {
      if (!pauseWhenHidden || manualClosed) return;
      if (isHidden()) {
        teardown();
        patch({ state: "closed", nextRetryAt: void 0 });
      } else if (!isOffline()) resume();
    };
    api.current = {
      start: () => {
        manualClosed = false;
        attempt = 0;
        start("connecting");
      },
      stop: (state) => {
        manualClosed = true;
        teardown();
        patch({ state, nextRetryAt: void 0 });
      }
    };
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    if (!manualClosed) {
      if (isOffline()) patch({ state: "reconnecting" });
      else if (paused()) patch({ state: "closed" });
      else start("connecting");
    }
    return () => {
      alive = false;
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
      teardown();
    };
  }, [enabled, pauseWhenHidden]);
  const reconnect = React.useCallback(() => api.current.start(), []);
  const close = React.useCallback(() => api.current.stop("closed"), []);
  const subscribe = React.useCallback((l) => {
    listeners.current.add(l);
    return () => void listeners.current.delete(l);
  }, []);
  return { ...view, reconnect, close, subscribe };
}
const useRealtime = useConnectionState;
const RealtimeContext = React.createContext(null);
function RealtimeProvider({ children, ...options }) {
  const value = useConnectionState(options);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RealtimeContext.Provider, { value, children });
}
function useRealtimeContext() {
  const ctx = React.useContext(RealtimeContext);
  if (!ctx) throw new Error("useRealtimeContext must be used inside <RealtimeProvider>");
  return ctx;
}
function useRealtimeMessage(listener) {
  const { subscribe } = useRealtimeContext();
  const ref = React.useRef(listener);
  ref.current = listener;
  React.useEffect(() => subscribe((d) => ref.current(d)), [subscribe]);
}
const tones = { connecting: "primary", open: "ok", reconnecting: "warn", closed: "neutral", error: "danger" };
function ConnectionBadge({ connection, compact, className }) {
  const text = useRealtimeText();
  const ctx = React.useContext(RealtimeContext);
  const conn = connection ?? ctx;
  if (!conn) throw new Error("ConnectionBadge needs a `connection` prop or a <RealtimeProvider>");
  const { state, offline } = conn;
  const label = offline && state !== "open" ? text.badge.offline : text.state[state];
  const [announced, setAnnounced] = React.useState("");
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setAnnounced(text.badge.announce(text.state[state]));
  }, [state, text]);
  const canReconnect = state !== "open" && state !== "connecting";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": text.badge.group, className: (0, import_cn.cn)("relative inline-flex items-center gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.StatusDot, { tone: tones[state], pulse: state === "connecting" || state === "reconnecting", label, srOnly: compact }),
    canReconnect && (compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", size: "sm", "aria-label": text.badge.reconnect, onClick: conn.reconnect, leftIcon: offline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.WifiOff, { className: "size-4", "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { className: "size-4", "aria-hidden": true }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", onClick: conn.reconnect, leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { className: "size-4", "aria-hidden": true }), children: text.badge.reconnect })),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "status", "aria-live": "polite", className: "sr-only", children: announced })
  ] });
}
function useAgo(at, text) {
  const [, tick] = React.useReducer((n) => n + 1, 0);
  React.useEffect(() => {
    const id = setInterval(tick, 15e3);
    return () => clearInterval(id);
  }, []);
  if (at === void 0) return void 0;
  const s = Math.max(0, Math.round((Date.now() - at) / 1e3));
  if (s < 5) return text.justNow;
  if (s < 60) return text.seconds(s);
  if (s < 3600) return text.minutes(Math.floor(s / 60));
  return text.hours(Math.floor(s / 3600));
}
function StaleDataBanner({ connection, banner, className }) {
  const text = useRealtimeText();
  const ctx = React.useContext(RealtimeContext);
  const conn = connection ?? ctx;
  if (!conn) throw new Error("StaleDataBanner needs a `connection` prop or a <RealtimeProvider>");
  const ago = useAgo(conn.lastMessageAt, text.stale);
  if (conn.state === "open" || conn.state === "connecting" && conn.lastMessageAt === void 0) return null;
  const message = ago ? text.stale.pausedSince(ago) : text.stale.paused;
  const action = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", onClick: conn.reconnect, leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RefreshCw, { className: "size-4", "aria-hidden": true }), children: text.stale.reconnect });
  const tone = conn.state === "error" ? "danger" : "warning";
  return banner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_alerts.Banner, { tone, action, className, children: message }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_alerts.Alert, { tone, role: "status", actions: action, className, children: message });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ConnectionBadge,
  RealtimeProvider,
  StaleDataBanner,
  backoffDelay,
  useConnectionState,
  useRealtime,
  useRealtimeContext,
  useRealtimeMessage
});
//# sourceMappingURL=realtime.cjs.map