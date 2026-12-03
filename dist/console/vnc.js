"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
import { Button } from "../components/button.js";
import { ConsoleFrame } from "../components/vsphere-objects.js";
import { Dialog, DialogContent } from "../components/overlay.js";
import { Textarea } from "../components/form.js";
import { useConsoleMessages } from "./messages.js";
const defaultLoader = () => import("@novnc/novnc");
function VncConsole({ url, password, username, viewOnly: viewOnlyProp = false, scaleViewport = true, clipViewport = false, onStatusChange, loadRfb = defaultLoader, frameProps, className }) {
  const l = useConsoleMessages().vnc;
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
  return /* @__PURE__ */ jsxs("div", { className: cn("grid gap-2", className), children: [
    /* @__PURE__ */ jsx(
      ConsoleFrame,
      {
        status,
        errorMessage: error,
        scale,
        onScaleChange: setScale,
        onSendKeys: (id) => id === "ctrl-alt-del" && rfb.current?.sendCtrlAltDel(),
        onDisconnect: () => setWantConnected(false),
        onReconnect: () => (setWantConnected(true), setAttempt((n) => n + 1)),
        ...frameProps,
        children: /* @__PURE__ */ jsx("div", { ref: target, className: "size-full" })
      }
    ),
    /* @__PURE__ */ jsxs("div", { role: "toolbar", "aria-label": l.extraTools, className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", "aria-pressed": viewOnly, onClick: () => setViewOnly((v) => !v), children: viewOnly ? l.interactive : l.viewOnly }),
      /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", disabled: !live_ || viewOnly, onClick: () => setPasteOpen(true), children: l.paste })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: pasteOpen, onOpenChange: setPasteOpen, children: /* @__PURE__ */ jsx(
      DialogContent,
      {
        title: l.paste,
        size: "sm",
        footer: /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: () => setPasteOpen(false), children: l.cancel }),
          /* @__PURE__ */ jsx(Button, { onClick: send, disabled: !pasteText, children: l.send })
        ] }),
        children: /* @__PURE__ */ jsx(Textarea, { "aria-label": l.pasteDialog, placeholder: l.pastePlaceholder, value: pasteText, onChange: (e) => setPasteText(e.target.value) })
      }
    ) })
  ] });
}
export {
  VncConsole
};
//# sourceMappingURL=vnc.js.map