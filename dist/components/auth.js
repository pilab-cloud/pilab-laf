"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { Check, Copy } from "lucide-react";
import * as React from "react";
import { useLaf } from "../i18n.js";
import { cn } from "../cn.js";
function BrandHeader({
  icon,
  logoSrc,
  name,
  title,
  subtitle,
  className
}) {
  return /* @__PURE__ */ jsxs("header", { className: cn("header", className), children: [
    logoSrc ? /* @__PURE__ */ jsx("img", { src: logoSrc, alt: name ?? "", className: "logo mx-auto" }) : icon && /* @__PURE__ */ jsx("div", { className: "brand-icon", "aria-hidden": true, children: icon }),
    name && /* @__PURE__ */ jsx("div", { className: "brand-name", children: name }),
    title && /* @__PURE__ */ jsx("h1", { className: "page-title", children: title }),
    subtitle && /* @__PURE__ */ jsx("p", { className: "page-subtitle", children: subtitle })
  ] });
}
function SocialDivider({ children }) {
  return /* @__PURE__ */ jsx("div", { className: "social-divider", role: "separator", children: /* @__PURE__ */ jsx("span", { children }) });
}
function SocialButtons({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("social-buttons", className), ...props });
}
function SocialButton({
  icon,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs("a", { className: cn("btn-social", className), ...props, children: [
    icon,
    children
  ] });
}
function AccountList({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("account-list", className), ...props });
}
function AccountItem({
  name,
  email,
  avatarSrc,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("button", { type: "submit", className: cn("account-item", className), ...props, children: [
    avatarSrc ? /* @__PURE__ */ jsx("img", { src: avatarSrc, alt: "", className: "account-avatar" }) : /* @__PURE__ */ jsx("span", { className: "account-avatar account-avatar-initial", "aria-hidden": true, children: name.charAt(0) }),
    /* @__PURE__ */ jsxs("span", { className: "account-details", children: [
      /* @__PURE__ */ jsx("span", { className: "account-name", children: name }),
      /* @__PURE__ */ jsx("span", { className: "account-email", children: email })
    ] })
  ] });
}
function ClientInfo({
  name,
  description,
  logoSrc,
  className
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("client-info", className), children: [
    logoSrc ? /* @__PURE__ */ jsx("img", { src: logoSrc, alt: "", className: "client-logo" }) : /* @__PURE__ */ jsx("span", { className: "client-logo-placeholder", "aria-hidden": true, children: name.charAt(0).toUpperCase() }),
    /* @__PURE__ */ jsxs("div", { className: "client-details", children: [
      /* @__PURE__ */ jsx("div", { className: "client-name", children: name }),
      description && /* @__PURE__ */ jsx("div", { className: "client-description", children: description })
    ] })
  ] });
}
function ScopeList({
  scopes,
  icon,
  className
}) {
  return /* @__PURE__ */ jsx("ul", { className: cn("scope-list", className), children: scopes.map((s) => /* @__PURE__ */ jsxs("li", { className: "scope-item", children: [
    icon ?? /* @__PURE__ */ jsx(Check, { className: "scope-icon", "aria-hidden": true }),
    /* @__PURE__ */ jsx("span", { children: s.description })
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
  const { t: laf } = useLaf();
  return /* @__PURE__ */ jsx(
    "input",
    {
      type: "text",
      inputMode: "numeric",
      autoComplete: "one-time-code",
      pattern: `[0-9]{${length}}`,
      maxLength: length,
      "aria-label": laf.oneTimeCode,
      className: cn("form-input otp-input", className),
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
  return /* @__PURE__ */ jsx(
    "input",
    {
      type: "text",
      autoComplete: "off",
      autoCapitalize: "characters",
      spellCheck: false,
      className: cn("code-input", className),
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
  const { t: laf } = useLaf();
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
  return /* @__PURE__ */ jsxs("div", { className: cn("flex items-stretch gap-2", className), children: [
    /* @__PURE__ */ jsx("output", { className: "code-display flex-1 select-all", children: code }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary auto",
        onClick: copy,
        "aria-label": copied ? copiedLabel : copyLabel,
        children: copied ? /* @__PURE__ */ jsx(Check, { "aria-hidden": true }) : /* @__PURE__ */ jsx(Copy, { "aria-hidden": true })
      }
    ),
    /* @__PURE__ */ jsx("span", { className: "sr-only", role: "status", children: copied ? copiedLabel : "" })
  ] });
}
function DeviceSteps({ steps, current, className }) {
  return /* @__PURE__ */ jsx("ol", { className: cn("device-steps", className), children: steps.map((step, i) => /* @__PURE__ */ jsx(
    "li",
    {
      className: cn(i < current && "done", i === current && "current"),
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
  return /* @__PURE__ */ jsxs("div", { className: cn("info-box", className), children: [
    /* @__PURE__ */ jsx("div", { className: "info-box-title", children: title }),
    /* @__PURE__ */ jsx("ul", { children: items.map((item, i) => /* @__PURE__ */ jsx("li", { children: item }, i)) })
  ] });
}
function LanguageSwitcher({
  languages,
  current,
  className,
  label
}) {
  const { t: laf } = useLaf();
  return /* @__PURE__ */ jsx("nav", { className: cn("lang-switch", className), "aria-label": label ?? laf.language, children: languages.map((l) => /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx("footer", { className: cn("footer", className), children: /* @__PURE__ */ jsxs("p", { className: "footer-text", children: [
    icon,
    children
  ] }) });
}
export {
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
};
//# sourceMappingURL=auth.js.map