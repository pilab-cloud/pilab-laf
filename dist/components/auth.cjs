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
var auth_exports = {};
__export(auth_exports, {
  AccountItem: () => AccountItem,
  AccountList: () => AccountList,
  AuthFooter: () => AuthFooter,
  BrandHeader: () => BrandHeader,
  ClientInfo: () => ClientInfo,
  CodeDisplay: () => CodeDisplay,
  CodeInput: () => CodeInput,
  DeviceSteps: () => DeviceSteps,
  InfoBox: () => InfoBox,
  LanguageSwitcher: () => LanguageSwitcher,
  OtpInput: () => OtpInput,
  ScopeList: () => ScopeList,
  SocialButton: () => SocialButton,
  SocialButtons: () => SocialButtons,
  SocialDivider: () => SocialDivider
});
module.exports = __toCommonJS(auth_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_cn = require("../cn.cjs");
function BrandHeader({
  icon,
  logoSrc,
  name,
  title,
  subtitle,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: (0, import_cn.cn)("header", className), children: [
    logoSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: logoSrc, alt: name ?? "", className: "logo mx-auto" }) : icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "brand-icon", "aria-hidden": true, children: icon }),
    name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "brand-name", children: name }),
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "page-title", children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "page-subtitle", children: subtitle })
  ] });
}
function SocialDivider({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "social-divider", role: "separator", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children }) });
}
function SocialButtons({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("social-buttons", className), ...props });
}
function SocialButton({
  icon,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: (0, import_cn.cn)("btn-social", className), ...props, children: [
    icon,
    children
  ] });
}
function AccountList({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("account-list", className), ...props });
}
function AccountItem({
  name,
  email,
  avatarSrc,
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "submit", className: (0, import_cn.cn)("account-item", className), ...props, children: [
    avatarSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: avatarSrc, alt: "", className: "account-avatar" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "account-avatar account-avatar-initial", "aria-hidden": true, children: name.charAt(0) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "account-details", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "account-name", children: name }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "account-email", children: email })
    ] })
  ] });
}
function ClientInfo({
  name,
  description,
  logoSrc,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("client-info", className), children: [
    logoSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: logoSrc, alt: "", className: "client-logo" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "client-logo-placeholder", "aria-hidden": true, children: name.charAt(0).toUpperCase() }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "client-details", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "client-name", children: name }),
      description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "client-description", children: description })
    ] })
  ] });
}
function ScopeList({
  scopes,
  icon,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: (0, import_cn.cn)("scope-list", className), children: scopes.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "scope-item", children: [
    icon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { className: "scope-icon", "aria-hidden": true }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.description })
  ] }, s.id)) });
}
function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  className,
  ...props
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const { t: laf } = (0, import_i18n.useLaf)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "input",
    {
      type: "text",
      inputMode: "numeric",
      autoComplete: "one-time-code",
      pattern: `[0-9]{${length}}`,
      maxLength: length,
      "aria-label": laf.oneTimeCode,
      className: (0, import_cn.cn)("form-input otp-input", className),
      value: current,
      onChange: (e) => {
        const next = e.target.value.replace(/\D/g, "").slice(0, length);
        setInner(next);
        onChange?.(next);
        if (next.length === length) onComplete?.(next);
      },
      ...props
    }
  );
}
function CodeInput({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "input",
    {
      type: "text",
      autoComplete: "off",
      autoCapitalize: "characters",
      spellCheck: false,
      className: (0, import_cn.cn)("code-input", className),
      ...props
    }
  );
}
function CodeDisplay({
  code,
  copyLabel: copyLabelProp,
  copiedLabel: copiedLabelProp,
  className
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  const copyLabel = copyLabelProp ?? laf.copyCode;
  const copiedLabel = copiedLabelProp ?? laf.copied;
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2e3);
    return () => window.clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex items-stretch gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("output", { className: "code-display flex-1 select-all", children: code }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        className: "btn btn-secondary auto",
        onClick: copy,
        "aria-label": copied ? copiedLabel : copyLabel,
        children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { "aria-hidden": true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Copy, { "aria-hidden": true })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", role: "status", children: copied ? copiedLabel : "" })
  ] });
}
function DeviceSteps({ steps, current, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: (0, import_cn.cn)("device-steps", className), children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "li",
    {
      className: (0, import_cn.cn)(i < current && "done", i === current && "current"),
      "aria-current": i === current ? "step" : void 0,
      children: step
    },
    i
  )) });
}
function InfoBox({
  title,
  items,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("info-box", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "info-box-title", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, i)) })
  ] });
}
function LanguageSwitcher({
  languages,
  current,
  className,
  label
}) {
  const { t: laf } = (0, import_i18n.useLaf)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: (0, import_cn.cn)("lang-switch", className), "aria-label": label ?? laf.language, children: languages.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "a",
    {
      href: l.href,
      lang: l.code,
      hrefLang: l.code,
      "aria-current": l.code === current ? "true" : void 0,
      children: l.label
    },
    l.code
  )) });
}
function AuthFooter({
  icon,
  className,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: (0, import_cn.cn)("footer", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "footer-text", children: [
    icon,
    children
  ] }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AccountItem,
  AccountList,
  AuthFooter,
  BrandHeader,
  ClientInfo,
  CodeDisplay,
  CodeInput,
  DeviceSteps,
  InfoBox,
  LanguageSwitcher,
  OtpInput,
  ScopeList,
  SocialButton,
  SocialButtons,
  SocialDivider
});
//# sourceMappingURL=auth.cjs.map