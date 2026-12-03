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
var app_frame_exports = {};
__export(app_frame_exports, {
  AppFooter: () => AppFooter,
  AppFrame: () => AppFrame,
  Masthead: () => Masthead,
  MastheadActions: () => MastheadActions,
  MastheadBrand: () => MastheadBrand,
  MastheadContent: () => MastheadContent,
  MastheadToggle: () => MastheadToggle,
  PageHeader: () => PageHeader,
  PageSection: () => PageSection,
  ThemeToggle: () => ThemeToggle,
  useAppFrame: () => import_frame_context.useAppFrame
});
module.exports = __toCommonJS(app_frame_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var DropdownPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_utils = require("../utils.cjs");
var import_display = require("./display.cjs");
var import_frame_context = require("./frame-context.cjs");
var import_overlay = require("./overlay.cjs");
var import_primitives = require("./primitives.cjs");
const placementOf = (p) => p === "left" || p === "start" ? "start" : p === "bottom" ? "bottom" : "end";
function AppFrame({
  masthead,
  sidebar,
  breadcrumb,
  pageHeader,
  footer,
  drawer,
  drawerPlacement,
  sidebarOpen,
  defaultSidebarOpen = true,
  onSidebarOpenChange,
  sidebarCollapse = "hide",
  persistKey,
  mainId: mainIdProp,
  labels,
  className,
  children
}) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const uid = React.useId();
  const mainId = mainIdProp ?? `${uid}-main`;
  const sidebarId = `${uid}-sidebar`;
  const isMobile = (0, import_frame_context.useMediaQuery)(import_frame_context.NARROW_QUERY);
  const storageKey = persistKey ? `${persistKey}:sidebar` : void 0;
  const [initialOpen] = React.useState(() => {
    const stored = (0, import_frame_context.readStored)(storageKey);
    return stored === null ? defaultSidebarOpen : stored === "1";
  });
  const [desktopOpen, setDesktopOpenRaw] = (0, import_utils.useControllableState)({ value: sidebarOpen, defaultValue: initialOpen, onChange: onSidebarOpenChange });
  const setDesktopOpen = React.useCallback(
    (open2) => {
      setDesktopOpenRaw(open2);
      (0, import_frame_context.writeStored)(storageKey, open2 ? "1" : "0");
    },
    [setDesktopOpenRaw, storageKey]
  );
  const [mobileOpen, setMobileOpen] = React.useState(false);
  React.useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);
  const sidebarRef = React.useRef(null);
  React.useEffect(() => {
    if (!isMobile || !mobileOpen) return;
    const opener = document.activeElement;
    sidebarRef.current?.querySelector('[tabindex="0"], a[href], button:not([disabled])')?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [isMobile, mobileOpen]);
  const open = isMobile ? mobileOpen : desktopOpen;
  const rail = !isMobile && sidebarCollapse === "rail" && !desktopOpen;
  const setOpen = React.useCallback((o) => isMobile ? setMobileOpen(o) : setDesktopOpen(o), [isMobile, setDesktopOpen]);
  const ctx = React.useMemo(
    () => ({
      active: true,
      isMobile,
      sidebarOpen: open,
      setSidebarOpen: setOpen,
      toggleSidebar: () => setOpen(!open),
      rail,
      sidebarId,
      mainId,
      navigated: () => setMobileOpen(false)
    }),
    [isMobile, open, setOpen, rail, sidebarId, mainId]
  );
  const placement = placementOf(drawerPlacement ?? (React.isValidElement(drawer) ? drawer.props.placement : void 0));
  const sidebarVisible = isMobile ? mobileOpen : desktopOpen || sidebarCollapse === "rail";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_frame_context.AppFrameContext.Provider, { value: ctx, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("relative flex h-dvh min-h-0 flex-col overflow-hidden", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "a",
      {
        href: `#${mainId}`,
        onClick: (e) => {
          e.preventDefault();
          document.getElementById(mainId)?.focus();
        },
        className: "sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded-md focus:border focus:border-line-strong focus:bg-menu focus:px-3 focus:py-2 focus:text-fg focus:ring-2 focus:ring-primary",
        children: l.skipToContent
      }
    ),
    masthead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-30 shrink-0", children: masthead }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex min-h-0 flex-1", children: [
      sidebar && isMobile && mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: "absolute inset-0 z-30 bg-[rgba(5,5,10,0.7)]", onClick: () => setMobileOpen(false) }),
      sidebar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          ref: sidebarRef,
          id: sidebarId,
          "data-sidebar": isMobile ? "overlay" : rail ? "rail" : desktopOpen ? "open" : "closed",
          className: (0, import_cn.cn)(
            "z-40 flex min-h-0 shrink-0 flex-col border-e border-line bg-[rgba(12,12,16,0.72)] backdrop-blur-md transition-[width] motion-reduce:transition-none",
            isMobile ? "absolute inset-y-0 start-0 w-72 max-w-[85%]" : rail ? "w-14" : "w-64",
            !sidebarVisible && "hidden"
          ),
          children: sidebar
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("relative flex min-h-0 min-w-0 flex-1", placement === "bottom" && "flex-col"), children: [
        placement === "start" && drawer,
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto", children: [
          breadcrumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "shrink-0 px-6 pt-4 max-[859px]:px-4", children: breadcrumb }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { id: mainId, tabIndex: -1, className: "min-w-0 flex-1 outline-none", children: [
            pageHeader,
            children
          ] }),
          footer
        ] }),
        placement !== "start" && drawer
      ] }) })
    ] })
  ] }) });
}
function Masthead({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: (0, import_cn.cn)("flex h-14 w-full items-center gap-3 border-b border-line bg-[rgba(12,12,16,0.72)] px-3 backdrop-blur-md", className), ...props });
}
function MastheadToggle({ className, onClick, labels, ...props }) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const f = (0, import_frame_context.useAppFrame)();
  const name = f.isMobile ? f.sidebarOpen ? l.closeNavigation : l.openNavigation : f.sidebarOpen ? l.collapseSidebar : l.expandSidebar;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      "aria-label": name,
      "aria-expanded": f.active ? f.sidebarOpen : void 0,
      "aria-controls": f.active && f.sidebarId ? f.sidebarId : void 0,
      onClick: (e) => {
        onClick?.(e);
        if (!e.defaultPrevented) f.toggleSidebar();
      },
      className: (0, import_cn.cn)("btn btn-ghost btn-sm auto shrink-0", className),
      ...props,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Menu, { "aria-hidden": true })
    }
  );
}
function MastheadBrand({ logo, title, subtitle, href, onClick, render, className }) {
  const cls = (0, import_cn.cn)("flex min-w-0 items-center gap-3 text-fg no-underline", (href || onClick || render) && "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary/50", className);
  const children = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    logo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex shrink-0 items-center [&>svg]:size-8", children: logo }),
    (title || subtitle) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex min-w-0 flex-col leading-tight", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate text-lg font-bold tracking-tight", children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "truncate text-xs text-muted max-[480px]:hidden", children: subtitle })
    ] })
  ] });
  if (render) return render({ className: cls, children, href, onClick });
  if (href) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, onClick, className: cls, children });
  }
  if (onClick) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick, className: (0, import_cn.cn)(cls, "border-0 bg-transparent p-0 text-start"), children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cls, children });
}
function MastheadContent({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex min-w-0 flex-1 items-center gap-3", className), ...props });
}
function MastheadActions({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("ms-auto flex shrink-0 items-center gap-1", className), ...props });
}
const DARK_QUERY = "(prefers-color-scheme: dark)";
const modeIcon = { light: import_lucide_react.Sun, dark: import_lucide_react.Moon, system: import_lucide_react.Monitor };
const modes = ["light", "dark", "system"];
function ThemeToggle({ value, defaultValue = "system", onChange, onResolvedChange, persistKey, apply = true, variant = "menu", labels, className }) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const [initial] = React.useState(() => {
    const s = (0, import_frame_context.readStored)(persistKey);
    return s === "light" || s === "dark" || s === "system" ? s : defaultValue;
  });
  const [mode, setMode] = (0, import_utils.useControllableState)({ value, defaultValue: initial, onChange });
  const systemDark = (0, import_frame_context.useMediaQuery)(DARK_QUERY);
  const resolved = mode === "system" ? systemDark ? "dark" : "light" : mode;
  const onResolved = React.useRef(onResolvedChange);
  onResolved.current = onResolvedChange;
  React.useEffect(() => {
    if (typeof apply === "function") apply(resolved);
    else if (apply) document.documentElement.dataset.theme = resolved;
    onResolved.current?.(resolved);
  }, [resolved, apply]);
  const choose = (m) => {
    setMode(m);
    (0, import_frame_context.writeStored)(persistKey, m);
  };
  const names = { light: l.themeLight, dark: l.themeDark, system: l.themeSystem };
  const Icon = modeIcon[mode];
  if (variant === "segmented") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": l.theme, className: (0, import_cn.cn)("inline-flex rounded-md border border-line", className), children: modes.map((m) => {
      const I = modeIcon[m];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          "aria-pressed": mode === m,
          "aria-label": names[m],
          onClick: () => choose(m),
          className: "inline-flex items-center px-2.5 py-1.5 text-muted outline-none first:rounded-s-md last:rounded-e-md hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50 aria-pressed:bg-primary-light aria-pressed:text-primary",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { "aria-hidden": true, className: "size-4" })
        },
        m
      );
    }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenu, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": l.themeCurrent(names[mode]), className: (0, import_cn.cn)("btn btn-ghost btn-sm auto", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": true }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DropdownMenuContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.RadioGroup, { value: mode, onValueChange: (v) => choose(v), children: modes.map((m) => {
      const I = modeIcon[m];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownPrimitive.RadioItem, { value: m, className: "dropdown-item outline-none data-[highlighted]:bg-surface-hover data-[highlighted]:text-fg data-[state=checked]:text-fg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { "aria-hidden": true, className: "size-4" }),
        names[m],
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownPrimitive.ItemIndicator, { className: "ms-auto text-primary", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { "aria-hidden": true, className: "size-4" }) })
      ] }, m);
    }) }) })
  ] });
}
function FooterAnchor({ link, hint }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "a",
    {
      href: link.href,
      onClick: link.onClick,
      ...link.external ? { target: "_blank", rel: "noopener noreferrer" } : {},
      className: "inline-flex items-center gap-1 rounded-sm text-muted no-underline outline-none hover:text-fg hover:underline focus-visible:ring-2 focus-visible:ring-primary/50",
      children: [
        link.label,
        link.external && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ExternalLink, { "aria-hidden": true, className: "size-3" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
            "(",
            hint,
            ")"
          ] })
        ] })
      ]
    }
  );
}
function AppFooter({ start, center, end, copyright, version, build, links, linkGroups, status, variant = "default", labels, className }) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const uid = React.useId();
  const b = typeof build === "string" ? { commit: build } : build;
  const buildText = b && [b.env, b.commit, b.date].filter(Boolean).join(" \xB7 ");
  const compact = variant === "compact";
  const startItems = (copyright || version || buildText || start) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1", children: [
    copyright && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copyright }),
    version && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
      l.version,
      " ",
      version
    ] }),
    buildText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
      l.build,
      " ",
      buildText
    ] }),
    start
  ] });
  const centerItems = (variant !== "columns" && links?.length || center) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1", children: [
    variant !== "columns" && links && links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 flex list-none flex-wrap items-center gap-x-4 gap-y-1 p-0", children: links.map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterAnchor, { link: k, hint: l.opensInNewTab }) }, `${i}-${k.label}`)) }),
    center
  ] });
  const endItems = (status || end) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-x-4 gap-y-1", children: [
    status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.StatusDot, { tone: status.tone, pulse: status.pulse, label: status.label, className: "text-[inherit]" }),
    end
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: (0, import_cn.cn)("shrink-0 border-t border-line bg-[rgba(12,12,16,0.72)] text-muted backdrop-blur-md", compact ? "text-[0.8125rem]" : "text-sm", className), children: [
    variant === "columns" && linkGroups && linkGroups.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-6 border-b border-line px-6 py-6 max-[859px]:px-4", children: linkGroups.map((g, gi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `${uid}-${gi}`, className: "mb-2 text-[0.6875rem] font-semibold tracking-wider text-subtle uppercase", children: g.title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { "aria-labelledby": `${uid}-${gi}`, className: "m-0 grid list-none gap-1.5 p-0", children: g.links.map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterAnchor, { link: k, hint: l.opensInNewTab }) }, `${i}-${k.label}`)) })
    ] }, `${gi}-${g.title}`)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 max-[859px]:px-4", compact ? "py-2" : "py-3"), children: [
      startItems,
      centerItems,
      endItems
    ] })
  ] });
}
function PageHeader({ breadcrumb, icon, title, subtitle, badges, actions, help, headingLevel = 1, labels, className }) {
  const l = (0, import_frame_context.useAppFrameLabels)(labels);
  const Heading = `h${headingLevel}`;
  const crumbs = Array.isArray(breadcrumb) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Breadcrumb, { items: breadcrumb }) : breadcrumb;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("flex flex-col gap-3 px-6 pt-6 pb-4 max-[859px]:px-4", className), children: [
    crumbs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: crumbs }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-start gap-x-4 gap-y-3", children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex shrink-0 text-primary [&>svg]:size-8", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1 basis-64", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, { className: "min-w-0 text-2xl font-semibold tracking-tight text-fg", children: title }),
          badges
        ] }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 max-w-3xl text-sm text-muted", children: subtitle })
      ] }),
      (actions || help) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex shrink-0 flex-wrap items-center gap-2.5", children: [
        help && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: help.href, onClick: help.onClick, className: "text-sm text-muted hover:text-fg", children: help.label ?? l.help }),
        actions
      ] })
    ] })
  ] });
}
const sectionPad = { none: "", sm: "px-4 py-2", md: "px-6 py-4 max-[859px]:px-4", lg: "px-8 py-8 max-[859px]:px-4 max-[859px]:py-6" };
function PageSection({ padding = "md", filled, sticky, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "section",
    {
      className: (0, import_cn.cn)(
        sectionPad[padding],
        filled && "border-y border-line bg-surface",
        sticky && "z-10 backdrop-blur-md",
        sticky === "top" && "sticky top-0",
        sticky === "bottom" && "sticky bottom-0",
        sticky && !filled && "bg-[rgba(12,12,16,0.72)]",
        className
      ),
      ...props
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AppFooter,
  AppFrame,
  Masthead,
  MastheadActions,
  MastheadBrand,
  MastheadContent,
  MastheadToggle,
  PageHeader,
  PageSection,
  ThemeToggle,
  useAppFrame
});
//# sourceMappingURL=app-frame.cjs.map