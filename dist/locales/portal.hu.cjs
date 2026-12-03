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
var portal_hu_exports = {};
__export(portal_hu_exports, {
  portalHu: () => portalHu
});
module.exports = __toCommonJS(portal_hu_exports);
const portalHu = {
  layout: {
    home: "F\u0151oldal",
    search: "Keres\xE9s",
    searchPlaceholder: "Alkalmaz\xE1sok, oldalak \xE9s szem\xE9lyek keres\xE9se\u2026",
    appSwitcher: "Alkalmaz\xE1sok",
    appSwitcherTitle: "Alkalmaz\xE1s v\xE1lt\xE1sa",
    currentApp: "Aktu\xE1lis alkalmaz\xE1s",
    allApps: "\xD6sszes alkalmaz\xE1s",
    noApps: "Nincs el\xE9rhet\u0151 alkalmaz\xE1s",
    navigation: "Port\xE1l navig\xE1ci\xF3",
    pageSections: "Oldalszakaszok",
    external: "\xFAj lapon ny\xEDlik meg",
    pages: "Oldalak",
    apps: "Alkalmaz\xE1sok",
    goTo: (title) => `Ugr\xE1s: ${title}`,
    openApp: (name) => `${name} megnyit\xE1sa`
  },
  home: {
    welcome: (name) => `\xDCdv \xFAjra, ${name}`,
    welcomeAnonymous: "\xDCdv \xFAjra",
    subtitle: "Folytassa ott, ahol abbahagyta, vagy ugorjon b\xE1rmelyik alkalmaz\xE1sra.",
    favourites: "Kedvenc alkalmaz\xE1sok",
    recent: "Legut\xF3bbi alkalmaz\xE1sok",
    allApps: "\xD6sszes alkalmaz\xE1s",
    announcements: "K\xF6zlem\xE9nyek",
    quickActions: "Gyorsm\u0171veletek",
    noFavourites: "Csillagozzon meg egy alkalmaz\xE1st, hogy ide ker\xFClj\xF6n.",
    noRecent: "A megnyitott alkalmaz\xE1sok itt jelennek meg.",
    noAnnouncements: "Jelenleg nincs k\xF6zlem\xE9ny.",
    addFavourite: (name) => `${name} hozz\xE1ad\xE1sa a kedvencekhez`,
    removeFavourite: (name) => `${name} elt\xE1vol\xEDt\xE1sa a kedvencek k\xF6z\xFCl`,
    lastOpened: (when) => `Megnyitva: ${when}`,
    dismiss: (title) => `K\xF6zlem\xE9ny elrejt\xE9se: ${title}`
  },
  serverGrid: {
    retry: "\xDAjra",
    loadFailed: "Az adatok bet\xF6lt\xE9se nem siker\xFClt.",
    rowsPerPage: "Sorok oldalank\xE9nt",
    loadingData: "Adatok bet\xF6lt\xE9se",
    refreshing: "Friss\xEDt\xE9s\u2026",
    results: (from, to, total) => `${from}\u2013${to} / ${total}`,
    resultsUnknown: (from, to) => `${from}\u2013${to}`,
    noResults: "Nincs tal\xE1lat",
    search: "Keres\xE9s",
    page: (page) => `${page}. oldal`,
    clearFilters: "Sz\u0171r\u0151k t\xF6rl\xE9se",
    refresh: "Friss\xEDt\xE9s"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  portalHu
});
//# sourceMappingURL=portal.hu.cjs.map