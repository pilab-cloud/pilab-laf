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
var admin_hu_exports = {};
__export(admin_hu_exports, {
  adminHu: () => adminHu
});
module.exports = __toCommonJS(admin_hu_exports);
const adminHu = {
  network: {
    invalidIp: "Adjon meg \xE9rv\xE9nyes IPv4- vagy IPv6-c\xEDmet",
    invalidCidr: "Adjon meg \xE9rv\xE9nyes CIDR-blokkot, pl. 10.0.0.0/8",
    invalidEntry: "Adjon meg \xE9rv\xE9nyes IP-c\xEDmet vagy CIDR-blokkot",
    duplicate: "M\xE1r szerepel a list\xE1ban",
    add: "Hozz\xE1ad\xE1s",
    remove: (e) => `${e} elt\xE1vol\xEDt\xE1sa`,
    empty: "Nincs bejegyz\xE9s"
  },
  allowList: "Enged\xE9lyezett c\xEDmek",
  transfer: {
    available: "El\xE9rhet\u0151",
    selected: "Kiv\xE1lasztott",
    search: (l) => `Keres\xE9s: ${l.toLowerCase()}`,
    count: (c, t) => c ? `${c} / ${t} kijel\xF6lve` : `${t} elem`,
    moveRight: "Kijel\xF6ltek hozz\xE1ad\xE1sa",
    moveLeft: "Kijel\xF6ltek elt\xE1vol\xEDt\xE1sa",
    moveAllRight: "\xD6sszes hozz\xE1ad\xE1sa",
    moveAllLeft: "\xD6sszes elt\xE1vol\xEDt\xE1sa",
    empty: "Nincs elem"
  },
  color: {
    label: "Arculati sz\xEDn",
    colorPicker: "Sz\xEDn kiv\xE1laszt\xE1sa",
    invalidHex: "Adjon meg hexadecim\xE1lis sz\xEDnt (3 vagy 6 sz\xE1mjegy)",
    onCard: "A k\xE1rtya h\xE1tter\xE9hez k\xE9pest",
    onPrimary: "Gombsz\xF6veg a sz\xEDnen",
    pass: "AA megfelel",
    fail: "AA nem felel meg",
    rejected: "A sz\xEDn nem felel meg a kontrasztk\xF6vetelm\xE9nyeknek",
    contrast: "Kontraszt",
    preview: "El\u0151n\xE9zet",
    sampleButton: "Gomb",
    sampleBadge: "C\xEDmke"
  },
  branding: {
    productName: "Term\xE9kn\xE9v",
    logo: "Log\xF3",
    dropLogo: "H\xFAzza ide a log\xF3t, vagy kattintson a tall\xF3z\xE1shoz",
    preview: "Bejelentkez\xE9si oldal el\u0151n\xE9zete",
    signIn: "Bejelentkez\xE9s",
    username: "Felhaszn\xE1l\xF3n\xE9v",
    password: "Jelsz\xF3",
    removeLogo: "Log\xF3 elt\xE1vol\xEDt\xE1sa"
  },
  notifications: {
    bell: "\xC9rtes\xEDt\xE9sek",
    title: "\xC9rtes\xEDt\xE9sek",
    unreadCount: (n) => n === 0 ? "Nincs olvasatlan \xE9rtes\xEDt\xE9s" : `${n} olvasatlan \xE9rtes\xEDt\xE9s`,
    markRead: (t) => `\u201E${t}\u201D megjel\xF6l\xE9se olvasottk\xE9nt`,
    markAllRead: "\xD6sszes megjel\xF6l\xE9se olvasottk\xE9nt",
    viewAll: "\xD6sszes megtekint\xE9se",
    empty: "Minden elint\xE9zve"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  adminHu
});
//# sourceMappingURL=admin.hu.cjs.map