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
var realtime_hu_exports = {};
__export(realtime_hu_exports, {
  realtimeHu: () => realtimeHu
});
module.exports = __toCommonJS(realtime_hu_exports);
const realtimeHu = {
  state: {
    connecting: "Kapcsol\xF3d\xE1s",
    open: "\xC9l\u0151",
    reconnecting: "\xDAjrakapcsol\xF3d\xE1s",
    closed: "Sz\xE9tkapcsolva",
    error: "A kapcsolat sikertelen"
  },
  badge: {
    group: "Kapcsolat \xE1llapota",
    reconnect: "\xDAjrakapcsol\xF3d\xE1s",
    announce: (state) => `Kapcsolat \xE1llapota: ${state}`,
    offline: "Nincs h\xE1l\xF3zat"
  },
  stale: {
    paused: "Az \xE9l\u0151 friss\xEDt\xE9sek sz\xFCnetelnek",
    pausedSince: (ago) => `Az \xE9l\u0151 friss\xEDt\xE9sek sz\xFCnetelnek \u2014 utols\xF3 friss\xEDt\xE9s ${ago}`,
    reconnect: "\xDAjrakapcsol\xF3d\xE1s",
    justNow: "\xE9pp most",
    seconds: (n) => `${n} mp-e`,
    minutes: (n) => `${n} perce`,
    hours: (n) => `${n} \xF3r\xE1ja`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  realtimeHu
});
//# sourceMappingURL=realtime.hu.cjs.map