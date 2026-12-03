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
var vnc_exports = {};
__export(vnc_exports, {
  VncConsole: () => VncConsole
});
module.exports = __toCommonJS(vnc_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_button = require("../components/button.cjs");
var import_vsphere_objects = require("../components/vsphere-objects.cjs");
var import_overlay = require("../components/overlay.cjs");
var import_form = require("../components/form.cjs");
var import_messages = require("./messages.cjs");
const defaultLoader = () => import("@novnc/novnc");
function VncConsole({ url, password, username, viewOnly: viewOnlyProp = false, scaleViewport = true, clipViewport = false, onStatusChange, loadRfb = defaultLoader, frameProps, className }) {
  const l = (0, import_messages.useConsoleMessages)().vnc;
  const target = React.useRef(null);
  const rfb = React.useRef(null);
  const [status, setStatusRaw] = React.useState("disconnected");
  const [error, setError] = React.useState();
  const [attempt, setAttempt] = React.useState(0);
  const [wantConnected, setWantConnected] = React.useState(true);
  const [scale, setScale] = React.useState(scaleViewport ? "fit" : "actual");
  const [viewOnly, setViewOnly] = React.useState(viewOnlyProp);
  const [pasteOpen, setPasteOpen] = React.useState(false);
  const [pasteText, setPasteText] = React.useState("");
  const cb = React.useRef(onStatusChange);
  cb.current = onStatusChange;
  const live = React.useRef({ viewOnly, scale, clipViewport });
  live.current = { viewOnly, scale, clipViewport };
  const creds = React.useRef({ password, username });
  creds.current = { password, username };
  const setStatus = React.useCallback((s) => {
    setStatusRaw(s);
    cb.current?.(s);
  }, []);
  React.useEffect(() => {
    const el = target.current;
    if (!url || !wantConnected || !el) {
      setStatus("disconnected");
      return;
    }
    let disposed = false;
    let inst = null;
    setStatus("connecting");
    setError(void 0);
    loadRfb().then(
      ({ default: RFB }) => {
        if (disposed) return;
        const { password: pw, username: un } = creds.current;
        inst = new RFB(el, url, { credentials: { password: pw, username: un } });
        inst.viewOnly = live.current.viewOnly;
        inst.scaleViewport = live.current.scale === "fit";
        inst.clipViewport = live.current.clipViewport;
        inst.addEventListener("connect", () => setStatus("connected"));
        inst.addEventListener("disconnect", (e) => setStatus(e.detail?.clean === false ? "error" : "disconnected"));
        inst.addEventListener("securityfailure", (e) => {
          setError(String(e.detail?.reason ?? ""));
          setStatus("error");
        });
        inst.addEventListener("credentialsrequired", () => {
          const { password: p, username: u } = creds.current;
          if (p !== void 0) inst?.sendCredentials?.({ password: p, username: u });
          else {
            setError(l.credentialsRequired);
            setStatus("error");
          }
        });
        rfb.current = inst;
      },
      () => {
        if (disposed) return;
        setError(l.loadError);
        setStatus("error");
      }
    );
    return () => {
      disposed = true;
      rfb.current = null;
      try {
        inst?.disconnect();
      } catch {
      }
    };
  }, [url, attempt, wantConnected, loadRfb, setStatus, l.loadError, l.credentialsRequired]);
  React.useEffect(() => {
    if (rfb.current) rfb.current.scaleViewport = scale === "fit";
  }, [scale]);
  React.useEffect(() => {
    if (rfb.current) rfb.current.viewOnly = viewOnly;
  }, [viewOnly]);
  React.useEffect(() => {
    if (rfb.current) rfb.current.clipViewport = clipViewport;
  }, [clipViewport]);
  const live_ = status === "connected";
  const send = () => {
    rfb.current?.clipboardPasteFrom?.(pasteText);
    setPasteOpen(false);
    setPasteText("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_vsphere_objects.ConsoleFrame,
      {
        status,
        errorMessage: error,
        scale,
        onScaleChange: setScale,
        onSendKeys: (id) => id === "ctrl-alt-del" && rfb.current?.sendCtrlAltDel(),
        onDisconnect: () => setWantConnected(false),
        onReconnect: () => (setWantConnected(true), setAttempt((n) => n + 1)),
        ...frameProps,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: target, className: "size-full" })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "toolbar", "aria-label": l.extraTools, className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", "aria-pressed": viewOnly, onClick: () => setViewOnly((v) => !v), children: viewOnly ? l.interactive : l.viewOnly }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", variant: "ghost", disabled: !live_ || viewOnly, onClick: () => setPasteOpen(true), children: l.paste })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.Dialog, { open: pasteOpen, onOpenChange: setPasteOpen, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_overlay.DialogContent,
      {
        title: l.paste,
        size: "sm",
        footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", onClick: () => setPasteOpen(false), children: l.cancel }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { onClick: send, disabled: !pasteText, children: l.send })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_form.Textarea, { "aria-label": l.pasteDialog, placeholder: l.pastePlaceholder, value: pasteText, onChange: (e) => setPasteText(e.target.value) })
      }
    ) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  VncConsole
});
//# sourceMappingURL=vnc.cjs.map