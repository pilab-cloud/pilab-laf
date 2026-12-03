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
var portal_exports = {};
__export(portal_exports, {
  AppSwitcher: () => AppSwitcher,
  PortalHome: () => PortalHome,
  PortalLayout: () => PortalLayout,
  portalBreadcrumbs: () => portalBreadcrumbs,
  portalNavEntries: () => portalNavEntries,
  resolvePortalRoute: () => resolvePortalRoute
});
module.exports = __toCommonJS(portal_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_portal = require("../messages/portal.en.cjs");
var import_utils = require("../utils.cjs");
var import_admin = require("./admin.cjs");
var import_advanced = require("./advanced.cjs");
var import_display = require("./display.cjs");
var import_app_frame = require("./app-frame.cjs");
var import_hotkeys = require("./hotkeys.cjs");
var import_inventory = require("./inventory.cjs");
var import_more = require("./more.cjs");
var import_nav_tree = require("./nav-tree.cjs");
var import_overlay = require("./overlay.cjs");
var import_primitives = require("./primitives.cjs");
var import_i18n2 = require("../i18n.cjs");
const portalDefaults = { portal: import_portal.portalEn };
const segmentsOf = (p) => p.split(/[?#]/)[0].split("/").filter(Boolean);
function matchPattern(pattern, path, end) {
  const pat = segmentsOf(pattern);
  const seg = segmentsOf(path);
  const params = {};
  for (let i = 0; i < pat.length; i++) {
    const p = pat[i];
    if (p === "*") return params;
    const s = seg[i];
    if (s === void 0) return null;
    if (p.startsWith(":")) {
      try {
        params[p.slice(1)] = decodeURIComponent(s);
      } catch {
        params[p.slice(1)] = s;
      }
    } else if (p !== s) return null;
  }
  return end && seg.length !== pat.length ? null : params;
}
function resolvePortalRoute(routes, path) {
  const all = [];
  const walk = (list, parents) => {
    for (const r of list) {
      const chain = [...parents, r];
      all.push({ chain, pattern: r.path });
      r.tabs?.forEach((tab) => all.push({ chain, tab, pattern: tab.path }));
      if (r.children) walk(r.children, chain);
    }
  };
  walk(routes, []);
  const depth = (c) => segmentsOf(c.pattern).length;
  let best;
  for (const c of all) {
    const exactParams = matchPattern(c.pattern, path, true);
    const params = exactParams ?? (depth(c) > 0 ? matchPattern(c.pattern, path, false) : null);
    if (!params) continue;
    const exact = exactParams !== null;
    if (!best || exact && !best.exact || exact === best.exact && depth(c) > depth(best.c)) best = { c, params, exact };
  }
  if (!best) return { chain: [], route: void 0, tab: void 0, params: {} };
  return { chain: best.c.chain, route: best.c.chain[best.c.chain.length - 1], tab: best.c.tab, params: best.params };
}
const resolve = (v, params) => typeof v === "function" ? v(params) : v;
const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
function portalBreadcrumbs(routes, path, opts) {
  const m = resolvePortalRoute(routes, path);
  const homePath = opts.homePath ?? "/";
  const link = (to, label) => ({ label, ...opts.link?.(to) });
  const crumbs = [];
  const rootIsHome = m.chain[0]?.path === homePath;
  if (!rootIsHome) crumbs.push(link(homePath, opts.homeLabel));
  m.chain.forEach((r, i) => {
    const last = i === m.chain.length - 1 && !(m.tab && m.tab.path !== r.path);
    const label = resolve(r.title, m.params);
    crumbs.push(last ? { label } : link(concretePath(r.path, m.params), label));
  });
  if (m.tab && m.route && m.tab.path !== m.route.path) crumbs.push({ label: m.tab.title });
  return crumbs.length > 1 ? crumbs : [];
}
const concretePath = (pattern, params) => "/" + segmentsOf(pattern).filter((s) => s !== "*").map((s) => s.startsWith(":") ? encodeURIComponent(params[s.slice(1)] ?? s) : s).join("/");
function portalNavEntries(routes, path, opts = {}) {
  const m = resolvePortalRoute(routes, path);
  const currentRoute = [...m.chain].reverse().find((r) => !r.hidden);
  const build = (r) => {
    const kids = r.children?.filter((c) => !c.hidden).map(build);
    const title = resolve(r.title, {});
    return {
      id: r.path,
      label: title,
      textValue: title,
      icon: r.icon,
      badge: r.badge,
      disabled: r.disabled,
      current: r === currentRoute,
      ...kids?.length ? { children: kids } : opts.link?.(r)
    };
  };
  const out = [];
  let section;
  routes.filter((r) => !r.hidden).forEach((r, i) => {
    if (r.section !== section) {
      if (r.section) out.push({ type: "heading", id: `section-${r.section}`, label: r.section });
      else if (i > 0) out.push({ type: "divider" });
      section = r.section;
    }
    out.push(build(r));
  });
  return out;
}
function appLink(app, onOpen) {
  const handler = (e) => {
    app.onSelect?.(app);
    onOpen?.(app);
    if ((app.onSelect || onOpen) && !app.href && !e.defaultPrevented) e.preventDefault();
  };
  return {
    href: app.href,
    onClick: handler,
    ...app.external ? { target: "_blank", rel: "noopener noreferrer" } : {}
  };
}
function AppSwitcher({ apps, current, onSelect, allApps, labels }) {
  const L = { ...(0, import_i18n.useLafDefaults)(portalDefaults).t.components.portal.layout, ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.Popover, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { label: L.appSwitcher, icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.LayoutGrid, { className: "size-4" }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.PopoverContent, { align: "end", title: L.appSwitcherTitle, className: "w-[min(26rem,calc(100vw-2rem))] p-3", children: [
      apps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: L.noApps }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none grid-cols-2 gap-1 p-0 min-[480px]:grid-cols-3", children: apps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.PopoverClose, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "a",
        {
          ...appLink(app, onSelect),
          "aria-current": app.id === current ? "true" : void 0,
          className: "flex h-full flex-col items-start gap-1.5 rounded-md border border-transparent p-2.5 text-start text-fg no-underline outline-none hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50 aria-[current=true]:border-line-strong aria-[current=true]:bg-primary-light",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex text-primary [&>svg]:size-6", children: app.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold", children: app.name }),
            app.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: app.description }),
            app.id === current && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
              "(",
              L.currentApp,
              ")"
            ] }),
            app.external && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
              "(",
              L.external,
              ")"
            ] })
          ]
        }
      ) }) }, app.id)) }),
      allApps && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 border-t border-line pt-2 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: allApps.href, onClick: allApps.onClick, className: "rounded-sm text-primary no-underline hover:underline focus-visible:ring-2 focus-visible:ring-primary/50", children: L.allApps }) })
    ] })
  ] });
}
function PortalLayout({
  brand,
  routes,
  path,
  onNavigate,
  render,
  hrefFor = (p) => p,
  homePath = "/",
  apps,
  currentApp,
  onAppSelect,
  allAppsPath,
  search,
  notifications,
  user,
  theme,
  mastheadActions,
  sidebarHeader,
  sidebarFooter,
  footer,
  pageHeader,
  pageActions,
  labels,
  frameLabels,
  persistKey,
  sidebarCollapse,
  drawer,
  drawerPlacement,
  className,
  children
}) {
  const { t } = (0, import_i18n.useLafDefaults)(portalDefaults);
  const L = { ...t.components.portal.layout, ...labels };
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const go = React.useCallback(
    (to, e) => {
      if (!onNavigate) return;
      if (e) {
        if (!plainClick(e)) return;
        e.preventDefault();
      }
      onNavigate(to);
    },
    [onNavigate]
  );
  const linkProps = (to) => ({ href: hrefFor(to), onClick: (e) => go(to, e) });
  const link = (to) => ({
    ...linkProps(to),
    ...render ? { render: (p) => render({ ...p, to, href: hrefFor(to) }) } : {}
  });
  const match = React.useMemo(() => resolvePortalRoute(routes, path), [routes, path]);
  const breadcrumbs = React.useMemo(() => portalBreadcrumbs(routes, path, { homeLabel: L.home, homePath, link }), [routes, path, L.home, homePath, hrefFor, render, onNavigate]);
  const navItems = React.useMemo(
    () => portalNavEntries(routes, path, {
      link: (r) => ({
        href: hrefFor(r.path),
        onSelect: () => go(r.path),
        ...render ? { render: (p) => render({ ...p, to: r.path, href: p.href ?? hrefFor(r.path) }) } : {}
      })
    }),
    [routes, path, hrefFor, go, render]
  );
  const title = match.route ? resolve(match.route.title, match.params) : "";
  const ctx = { route: match.route, tab: match.tab, params: match.params, breadcrumbs, title };
  const commands = React.useMemo(() => {
    const flat = [];
    const walk = (list) => list.forEach((r) => r.disabled || (!r.path.includes(":") && !r.path.includes("*") && flat.push(r), r.children && walk(r.children)));
    walk(routes);
    return [
      ...flat.map((r) => ({ id: `page:${r.path}`, label: resolve(r.title, {}), group: L.pages, onSelect: () => onNavigate ? onNavigate(r.path) : window.location.assign(hrefFor(r.path)) })),
      ...(apps ?? []).map((a) => ({
        id: `app:${a.id}`,
        label: a.name,
        group: L.apps,
        onSelect: () => {
          a.onSelect?.(a);
          onAppSelect?.(a);
          if (!a.onSelect && !onAppSelect && a.href) window.location.assign(a.href);
        }
      })),
      ...search ? search.commands ?? [] : []
    ];
  }, [routes, apps, search, L.pages, L.apps, onNavigate, onAppSelect, hrefFor]);
  const mastheadBrand = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_app_frame.MastheadBrand,
    {
      logo: brand.logo,
      title: brand.title,
      subtitle: brand.subtitle,
      href: hrefFor(homePath),
      onClick: onNavigate ? (e) => go(homePath, e) : void 0,
      render: render ? (p) => render({ ...p, to: homePath, href: p.href ?? hrefFor(homePath) }) : void 0
    }
  );
  const shortcut = (0, import_hotkeys.formatHotkey)("mod+k");
  const placeholder = search && search.placeholder || L.searchPlaceholder;
  const masthead = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.Masthead, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_app_frame.MastheadToggle, { labels: frameLabels }),
    mastheadBrand,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_app_frame.MastheadContent, { children: search !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          "aria-keyshortcuts": "Control+K Meta+K",
          onClick: () => setPaletteOpen(true),
          className: "mx-auto hidden w-full max-w-md items-center gap-2 rounded-md border border-line bg-input px-3 py-1.5 text-start text-sm text-muted outline-none hover:border-line-strong focus-visible:ring-2 focus-visible:ring-primary/50 min-[720px]:flex",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { "aria-hidden": true, className: "size-4 shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate", children: placeholder }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_more.Kbd, { "aria-hidden": true, children: shortcut })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto min-[720px]:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { label: L.search, icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Search, { className: "size-4" }), onClick: () => setPaletteOpen(true) }) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.MastheadActions, { className: search === false ? void 0 : "ms-0", children: [
      mastheadActions,
      apps && apps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        AppSwitcher,
        {
          apps,
          current: currentApp,
          onSelect: onAppSelect,
          labels,
          allApps: allAppsPath ? { href: hrefFor(allAppsPath), onClick: (e) => go(allAppsPath, e) } : void 0
        }
      ),
      theme !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_app_frame.ThemeToggle, { persistKey: persistKey ? `${persistKey}:theme` : void 0, labels: frameLabels, ...theme }),
      notifications && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_admin.NotificationCenter, { ...notifications }),
      user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_inventory.UserMenu, { name: user.name, email: user.email, tenant: user.tenant, avatarSrc: user.avatarSrc, items: user.items, onSignOut: user.onSignOut ?? (() => {
      }) })
    ] })
  ] });
  const route = match.route;
  const tabs = route?.tabs;
  const header = (() => {
    if (pageHeader === false || route?.header === false) return null;
    if (pageHeader !== void 0) return typeof pageHeader === "function" ? pageHeader(ctx) : pageHeader;
    if (!route) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_app_frame.PageHeader,
        {
          breadcrumb: breadcrumbs.length ? breadcrumbs : void 0,
          icon: route.icon,
          title,
          subtitle: resolve(route.description, match.params),
          badges: resolve(route.badges, match.params),
          actions: resolve(route.actions, match.params) ?? pageActions,
          className: tabs?.length ? "pb-2" : void 0
        }
      ),
      tabs && tabs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalTabs, { tabs, current: match.tab?.path ?? route.path, linkProps, render, label: L.pageSections })
    ] });
  })();
  const footerNode = footer && (React.isValidElement(footer) ? footer : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_app_frame.AppFooter, { ...footer }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_app_frame.AppFrame,
      {
        className,
        persistKey,
        sidebarCollapse,
        drawer,
        drawerPlacement,
        labels: frameLabels,
        masthead,
        sidebar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_nav_tree.Sidebar, { items: navItems, label: L.navigation, header: sidebarHeader, footer: sidebarFooter, labels: frameLabels }),
        pageHeader: header,
        footer: footerNode || void 0,
        children
      }
    ),
    search !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_advanced.CommandPalette, { commands, open: paletteOpen, onOpenChange: setPaletteOpen, placeholder, search: search?.onSearch, recent: search?.recent })
  ] });
}
function PortalTabs({ tabs, current, linkProps, render, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": label, className: "px-6 max-[859px]:px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 flex list-none gap-1 overflow-x-auto border-b border-line p-0", children: tabs.map((tab) => {
    const p = linkProps(tab.path);
    const props = {
      ...p,
      className: "-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted no-underline outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 aria-[current=page]:border-primary aria-[current=page]:text-fg aria-disabled:pointer-events-none aria-disabled:opacity-50",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        tab.title,
        tab.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { children: tab.badge })
      ] }),
      ...tab.path === current ? { "aria-current": "page" } : {},
      ...tab.disabled ? { "aria-disabled": true } : {}
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: render ? render({ ...props, to: tab.path }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { ...props }) }, tab.path);
  }) }) });
}
const toneBorder = { info: "border-s-primary", ok: "border-s-ok", warn: "border-s-warn", danger: "border-s-danger" };
function AppCard({ app, favourite, onToggle, onOpen, L, opened }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "relative flex min-w-0 items-start gap-3 rounded-md border border-line bg-surface p-4 hover:bg-surface-hover", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex shrink-0 text-primary [&>svg]:size-8", children: app.icon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1 pe-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "a",
        {
          ...appLink(app, onOpen),
          className: "text-base font-semibold text-fg no-underline outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary/50 hover:underline",
          children: [
            app.name,
            app.external && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
              " (",
              L.openApp(app.name),
              ")"
            ] })
          ]
        }
      ),
      app.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 mt-1 text-sm text-muted", children: app.description }),
      opened && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 mt-1 text-xs text-subtle", children: opened })
    ] }),
    app.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "shrink-0", children: app.badge }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        "aria-pressed": favourite,
        "aria-label": favourite ? L.removeFavourite(app.name) : L.addFavourite(app.name),
        onClick: onToggle,
        className: "absolute end-2 top-2 z-10 inline-flex size-7 items-center justify-center rounded-sm border-0 bg-transparent text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50 aria-pressed:text-warn",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Star, { "aria-hidden": true, className: (0, import_cn.cn)("size-4", favourite && "fill-current") })
      }
    )
  ] });
}
function PortalHome({ user, title, subtitle, apps, favourites, onFavouritesChange, onAppOpen, recent, announcements, onDismissAnnouncement, quickActions, labels, className }) {
  const { format } = (0, import_i18n2.useLaf)();
  const defaults = (0, import_i18n.useLafDefaults)(portalDefaults).t.components.portal;
  const L = { ...defaults.home, openApp: defaults.layout.openApp, ...labels };
  const [favIds, setFavIds] = (0, import_utils.useControllableState)({ value: favourites, defaultValue: apps.filter((a) => a.favourite).map((a) => a.id), onChange: onFavouritesChange });
  const favSet = new Set(favIds);
  const toggle = (id) => setFavIds(favSet.has(id) ? favIds.filter((x) => x !== id) : [...favIds, id]);
  const time = (a) => a.lastOpened !== void 0 ? L.lastOpened(format.relative(a.lastOpened)) : void 0;
  const recentApps = recent ?? apps.filter((a) => a.lastOpened !== void 0).sort((a, b) => new Date(b.lastOpened).getTime() - new Date(a.lastOpened).getTime()).slice(0, 4);
  const favApps = favIds.map((id) => apps.find((a) => a.id === id)).filter((a) => !!a);
  const grid = "m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3 p-0";
  const heading = "m-0 mb-3 text-base font-semibold text-fg";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_app_frame.PageHeader, { title: title ?? (user ? L.welcome(user.name) : L.welcomeAnonymous), subtitle: subtitle ?? L.subtitle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-x-8 gap-y-6 px-6 pb-8 max-[859px]:px-4 min-[1100px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 content-start gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.PageSection, { padding: "none", "aria-labelledby": "portal-fav", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portal-fav", className: heading, children: L.favourites }),
          favApps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: grid, children: favApps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppCard, { app: a, favourite: true, onToggle: () => toggle(a.id), onOpen: onAppOpen, L }, a.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: L.noFavourites })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.PageSection, { padding: "none", "aria-labelledby": "portal-recent", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portal-recent", className: heading, children: L.recent }),
          recentApps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: grid, children: recentApps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppCard, { app: a, favourite: favSet.has(a.id), onToggle: () => toggle(a.id), onOpen: onAppOpen, L, opened: time(a) }, a.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: L.noRecent })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.PageSection, { padding: "none", "aria-labelledby": "portal-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portal-all", className: heading, children: L.allApps }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: grid, children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppCard, { app: a, favourite: favSet.has(a.id), onToggle: () => toggle(a.id), onOpen: onAppOpen, L }, a.id)) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 content-start gap-6", children: [
        quickActions && quickActions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.PageSection, { padding: "none", "aria-labelledby": "portal-quick", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portal-quick", className: heading, children: L.quickActions }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none gap-2 p-0", children: quickActions.map((q) => {
            const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              q.icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex shrink-0 text-primary [&>svg]:size-5", children: q.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-sm font-medium text-fg", children: q.label }),
                q.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-muted", children: q.description })
              ] })
            ] });
            const cls = "flex w-full items-center gap-3 rounded-md border border-line bg-surface p-3 text-start no-underline outline-none hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary/50";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: q.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: q.href, onClick: q.onSelect, className: cls, children: body }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: q.onSelect, className: cls, children: body }) }, q.id);
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_app_frame.PageSection, { padding: "none", "aria-labelledby": "portal-news", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portal-news", className: heading, children: L.announcements }),
          announcements && announcements.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none gap-2 p-0", children: announcements.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: (0, import_cn.cn)("relative rounded-md border border-s-4 border-line bg-surface p-3", toneBorder[n.tone ?? "info"]), children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("flex items-start gap-2", onDismissAnnouncement && "pe-8"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-semibold text-fg", children: n.href || n.onClick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: n.href, onClick: n.onClick, className: "text-fg", children: n.title }) : n.title }),
              n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 text-sm text-muted", children: n.body }),
              n.date !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { dateTime: new Date(n.date).toISOString(), className: "mt-1 block text-xs text-subtle", children: format.relative(n.date) })
            ] }) }),
            onDismissAnnouncement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                "aria-label": L.dismiss(n.title),
                onClick: () => onDismissAnnouncement(n.id),
                className: "absolute end-2 top-2 inline-flex size-6 items-center justify-center rounded-sm border-0 bg-transparent text-muted outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-primary/50",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, children: "\xD7" })
              }
            )
          ] }, n.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: L.noAnnouncements })
        ] })
      ] })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AppSwitcher,
  PortalHome,
  PortalLayout,
  portalBreadcrumbs,
  portalNavEntries,
  resolvePortalRoute
});
//# sourceMappingURL=portal.cjs.map