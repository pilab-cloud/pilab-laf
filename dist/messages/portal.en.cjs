"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var portal_en_exports = {};
__export(portal_en_exports, {
  portalEn: () => portalEn
});
module.exports = __toCommonJS(portal_en_exports);
const portalEn = {
  layout: {
    home: "Home",
    search: "Search",
    searchPlaceholder: "Search apps, pages and people\u2026",
    appSwitcher: "Apps",
    appSwitcherTitle: "Switch app",
    currentApp: "Current app",
    allApps: "All apps",
    noApps: "No apps available",
    navigation: "Portal navigation",
    pageSections: "Page sections",
    external: "opens in a new tab",
    pages: "Pages",
    apps: "Apps",
    goTo: (title) => `Go to ${title}`,
    openApp: (name) => `Open ${name}`
  },
  home: {
    welcome: (name) => `Welcome back, ${name}`,
    welcomeAnonymous: "Welcome back",
    subtitle: "Pick up where you left off or jump to any app.",
    favourites: "Favourite apps",
    recent: "Recent apps",
    allApps: "All apps",
    announcements: "Announcements",
    quickActions: "Quick actions",
    noFavourites: "Star an app to pin it here.",
    noRecent: "Apps you open show up here.",
    noAnnouncements: "No announcements right now.",
    addFavourite: (name) => `Add ${name} to favourites`,
    removeFavourite: (name) => `Remove ${name} from favourites`,
    lastOpened: (when) => `Opened ${when}`,
    dismiss: (title) => `Dismiss announcement: ${title}`
  },
  serverGrid: {
    retry: "Retry",
    loadFailed: "The data could not be loaded.",
    rowsPerPage: "Rows per page",
    loadingData: "Loading data",
    refreshing: "Refreshing\u2026",
    results: (from, to, total) => `Showing ${from}\u2013${to} of ${total}`,
    resultsUnknown: (from, to) => `Showing ${from}\u2013${to}`,
    noResults: "No results",
    search: "Search",
    page: (page) => `Page ${page}`,
    clearFilters: "Clear filters",
    refresh: "Refresh"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  portalEn
});
//# sourceMappingURL=portal.en.cjs.map