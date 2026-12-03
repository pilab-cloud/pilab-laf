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
var screens_exports = {};
__export(screens_exports, {
  MfaEnrolment: () => MfaEnrolment
});
module.exports = __toCommonJS(screens_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_button = require("./button.cjs");
var import_auth = require("./auth.cjs");
var import_form = require("./form.cjs");
var import_helpers = require("./helpers.cjs");
function MfaEnrolment({ qr, secret, recoveryCodes, onVerify, onRegisterPasskey, onComplete, labels }) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const l = {
    method: laf.mfaMethod,
    scan: laf.mfaScan,
    verify: laf.mfaVerify,
    recovery: laf.mfaRecovery,
    totp: laf.mfaTotp,
    passkey: laf.mfaPasskey,
    next: laf.next,
    back: laf.back,
    finish: laf.finish,
    invalid: laf.mfaInvalid,
    passkeyWaiting: laf.mfaPasskeyWaiting,
    passkeyFailed: laf.mfaPasskeyFailed,
    stored: laf.mfaStored,
    manualSecret: laf.manualSecret,
    addedToApp: laf.addedToApp,
    download: "Download .txt",
    print: "Print",
    switchMethod: "Use a different method",
    genericError: "Something went wrong. Try again.",
    ...labels
  };
  const [step, setStep] = React.useState(0);
  const [method, setMethod] = React.useState("totp");
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState();
  const [busy, setBusy] = React.useState(false);
  const [stored, setStored] = React.useState(false);
  const steps = [
    { id: "m", label: l.method },
    ...method === "totp" ? [
      { id: "s", label: l.scan },
      { id: "v", label: l.verify }
    ] : [{ id: "p", label: l.passkey }],
    { id: "r", label: l.recovery }
  ];
  const id = steps[step].id;
  const verify = async () => {
    setBusy(true);
    setError(void 0);
    try {
      if (await onVerify(code)) setStep(step + 1);
      else setError(l.invalid);
    } catch {
      setError(l.genericError);
    } finally {
      setBusy(false);
    }
  };
  const register = async () => {
    setBusy(true);
    setError(void 0);
    try {
      await onRegisterPasskey?.();
      setStep(step + 1);
    } catch {
      setError(l.passkeyFailed);
    } finally {
      setBusy(false);
    }
  };
  const downloadCodes = () => {
    const url = URL.createObjectURL(new Blob([recoveryCodes.join("\n") + "\n"], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "recovery-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
  };
  const switchMethod = () => {
    setError(void 0);
    setCode("");
    setMethod(method === "totp" ? "passkey" : "totp");
    setStep(0);
  };
  const canSwitch = !!onRegisterPasskey && (id === "s" || id === "v" || id === "p");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-6 md:grid-cols-[13rem_1fr]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.Stepper, { steps, current: step, onStepClick: (i) => setStep(i) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "card", children: [
      id === "m" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_form.RadioGroup,
        {
          name: "mfa-method",
          value: method,
          onValueChange: (v) => setMethod(v),
          "aria-label": l.method,
          options: [
            { value: "totp", label: l.totp },
            ...onRegisterPasskey ? [{ value: "passkey", label: l.passkey }] : []
          ]
        }
      ),
      id === "s" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto rounded-md bg-white p-3 text-black", children: qr }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.SecretDisplay, { label: l.manualSecret, value: secret, acknowledgeLabel: l.addedToApp })
      ] }),
      id === "v" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_auth.OtpInput, { value: code, onChange: setCode, onComplete: () => void 0 }),
        error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error", role: "alert", children: error })
      ] }),
      id === "p" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3 text-sm text-muted", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Fingerprint, { className: "mx-auto size-8 text-primary", "aria-hidden": true }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", className: "text-center", children: busy ? l.passkeyWaiting : "" }),
        error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error text-center", role: "alert", children: error })
      ] }),
      id === "r" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none grid-cols-2 gap-2 p-0 font-mono text-sm text-fg", children: recoveryCodes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "rounded-sm border border-line bg-muted-bg px-2 py-1", children: c }, c)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", onClick: downloadCodes, children: l.download }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", onClick: () => window.print(), children: l.print })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "check text-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: stored, onChange: (e) => setStored(e.target.checked) }),
          l.stored
        ] })
      ] }),
      canSwitch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "mt-3 border-0 bg-transparent p-0 text-sm text-primary hover:underline", disabled: busy, onClick: switchMethod, children: l.switchMethod }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "secondary", size: "sm", disabled: step === 0 || busy, onClick: () => setStep(step - 1), children: l.back }),
        id === "v" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", loading: busy, disabled: code.length < 6, onClick: verify, children: l.verify }) : id === "p" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", loading: busy, leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.KeyRound, {}), onClick: register, children: l.passkey }) : id === "r" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", disabled: !stored, onClick: onComplete, children: l.finish }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { size: "sm", onClick: () => setStep(step + 1), children: l.next })
      ] })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MfaEnrolment
});
//# sourceMappingURL=screens.cjs.map