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
var terminal_exports = {};
__export(terminal_exports, {
  Terminal: () => Terminal
});
module.exports = __toCommonJS(terminal_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_button = require("../components/button.cjs");
var import_feedback = require("../components/feedback.cjs");
var import_primitives = require("../components/primitives.cjs");
var import_messages = require("./messages.cjs");
const token = (cs, name) => cs.getPropertyValue(name).trim() || void 0;
function themeFrom(el) {
  const cs = getComputedStyle(el);
  return {
    background: token(cs, "--bg-menu"),
    foreground: token(cs, "--text"),
    cursor: token(cs, "--primary"),
    selectionBackground: token(cs, "--primary-glow"),
    red: token(cs, "--error"),
    green: token(cs, "--success"),
    yellow: token(cs, "--warning"),
    blue: token(cs, "--primary")
  };
}
const tone = { connecting: "warn", open: "ok", closed: "neutral", error: "danger" };
function Terminal({ url, transport, onClose, onStateChange, fontSize = 13, className, height = "20rem" }) {
  const l = (0, import_messages.useConsoleMessages)().terminal;
  const root = React.useRef(null);
  const host = React.useRef(null);
  const [term, setTerm] = React.useState(null);
  const [state, setStateRaw] = React.useState("connecting");
  const [attempt, setAttempt] = React.useState(0);
  const [full, setFull] = React.useState(false);
  const cbs = React.useRef({ onClose, onStateChange });
  cbs.current = { onClose, onStateChange };
  const setState = React.useCallback((s) => {
    setStateRaw(s);
    cbs.current.onStateChange?.(s);
  }, []);
  React.useEffect(() => {
    let disposed = false;
    let cleanup = () => {
    };
    void Promise.all([import("@xterm/xterm"), import("@xterm/addon-fit")]).then(([x, f]) => {
      const el = host.current;
      if (disposed || !el) return;
      const t = new x.Terminal({ fontSize, cursorBlink: true, convertEol: true, theme: themeFrom(el), fontFamily: "ui-monospace, monospace" });
      const fit = new f.FitAddon();
      t.loadAddon(fit);
      try {
        t.open(el);
      } catch {
        t.dispose();
        setState("error");
        return;
      }
      const doFit = () => {
        try {
          fit.fit();
        } catch {
        }
      };
      doFit();
      const ro = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(doFit);
      ro?.observe(el);
      cleanup = () => {
        ro?.disconnect();
        t.dispose();
      };
      setTerm(t);
    }).catch(() => {
      if (!disposed) setState("error");
    });
    return () => {
      disposed = true;
      cleanup();
      setTerm(null);
    };
  }, [fontSize]);
  React.useEffect(() => {
    if (!term || !host.current || typeof MutationObserver === "undefined") return;
    const mo = new MutationObserver(() => {
      if (host.current) term.options.theme = themeFrom(host.current);
    });
    mo.observe(document.documentElement, { attributes: true });
    return () => mo.disconnect();
  }, [term]);
  React.useEffect(() => {
    if (!term) return;
    setState("connecting");
    let ws;
    let write = () => {
    };
    const subs = [];
    const input = term.onData((d) => write(d));
    if (transport) {
      subs.push(transport.onData((d) => term.write(d)));
      if (transport.onState) subs.push(transport.onState((s) => (setState(s), s === "closed" && cbs.current.onClose?.())));
      write = (d) => transport.write(d);
      setState("open");
    } else if (url) {
      ws = new WebSocket(url);
      ws.binaryType = "arraybuffer";
      ws.onopen = () => setState("open");
      ws.onmessage = (e) => term.write(typeof e.data === "string" ? e.data : new Uint8Array(e.data));
      ws.onerror = () => setState("error");
      ws.onclose = (e) => {
        setStateRaw((s) => s === "error" ? s : "closed");
        cbs.current.onStateChange?.("closed");
        cbs.current.onClose?.({ code: e.code, reason: e.reason });
      };
      const sock = ws;
      write = (d) => sock.readyState === 1 && sock.send(d);
    } else {
      setState("closed");
    }
    return () => {
      input.dispose();
      for (const u of subs) u();
      if (ws) {
        ws.onclose = ws.onerror = ws.onmessage = ws.onopen = null;
        ws.close();
      }
    };
  }, [term, url, transport, attempt, setState]);
  React.useEffect(() => {
    const on = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  };
  const copy = () => {
    const s = term?.getSelection();
    if (s) void navigator.clipboard?.writeText(s);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: root, className: (0, import_cn.cn)("flex flex-col overflow-hidden rounded-md border border-line bg-menu", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "toolbar", "aria-label": l.toolbar, className: "flex flex-wrap items-center gap-2 border-b border-line px-3 py-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.StatusDot, { tone: tone[state], pulse: state === "connecting", label: l[state] }) }),
      (state === "closed" || state === "error") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "secondary", leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.RotateCw, { "aria-hidden": true }), onClick: () => setAttempt((n) => n + 1), children: l.reconnect }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ms-auto flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Copy, { "aria-hidden": true }), disabled: !term, onClick: copy, children: l.copy }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Eraser, { "aria-hidden": true }), disabled: !term, onClick: () => term?.clear(), children: l.clear }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-pressed": full, leftIcon: full ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Minimize2, { "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Maximize2, { "aria-hidden": true }), onClick: toggleFull, children: full ? l.exitFullscreen : l.fullscreen })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative min-h-0 flex-1 p-2", style: { height: full ? void 0 : height }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: host, role: "group", "aria-label": l.terminal, className: "size-full" }),
      !term && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "status", "aria-label": l.loading, className: "absolute inset-2 grid content-start gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-4 w-1/2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_feedback.Skeleton, { className: "h-4 w-1/3" })
      ] })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Terminal
});
//# sourceMappingURL=terminal.cjs.map