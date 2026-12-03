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
var mail_hu_exports = {};
__export(mail_hu_exports, {
  mailHu: () => mailHu
});
module.exports = __toCommonJS(mail_hu_exports);
const mailHu = {
  queueStatus: { PENDING: "F\xFCgg\u0151ben", DELIVERED: "K\xE9zbes\xEDtve", TRANSIENT_FAILURE: "\xDAjrapr\xF3b\xE1l\xE1s", PERMANENT_FAILURE: "Sikertelen", UNKNOWN: "Ismeretlen" },
  quota: {
    label: "T\xE1rhelykv\xF3ta",
    usage: (used, total, pct) => `${used} / ${total} (${pct})`,
    unlimited: (used) => `${used} felhaszn\xE1lva, nincs kv\xF3ta`
  },
  health: {
    label: "Szolg\xE1ltat\xE1sok \xE1llapota",
    status: { up: "M\u0171k\xF6dik", degraded: "Cs\xF6kkent teljes\xEDtm\xE9ny", down: "Le\xE1llt", unknown: "Ismeretlen" }
  },
  dns: {
    label: "DNS-rekordok",
    type: "T\xEDpus",
    host: "Hoszt",
    value: "\xC9rt\xE9k",
    purpose: "C\xE9l",
    status: "\xC1llapot",
    copy: (host) => `${host} \xE9rt\xE9k\xE9nek m\xE1sol\xE1sa`,
    copied: "M\xE1solva",
    empty: "Nincs DNS-rekord",
    state: { verified: "Ellen\u0151rizve", missing: "Hi\xE1nyzik", mismatch: "Elt\xE9r\xE9s", optional: "Opcion\xE1lis", unknown: "Nincs ellen\u0151rizve" }
  },
  timeline: { label: "K\xE9zbes\xEDt\xE9si id\u0151vonal", elapsed: (ms) => `+${ms}`, empty: "Nincs r\xF6gz\xEDtett l\xE9p\xE9s" }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  mailHu
});
//# sourceMappingURL=mail.hu.cjs.map