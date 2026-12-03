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
var realtime_en_exports = {};
__export(realtime_en_exports, {
  realtimeEn: () => realtimeEn
});
module.exports = __toCommonJS(realtime_en_exports);
const realtimeEn = {
  state: {
    connecting: "Connecting",
    open: "Live",
    reconnecting: "Reconnecting",
    closed: "Disconnected",
    error: "Connection failed"
  },
  badge: {
    group: "Connection status",
    reconnect: "Reconnect",
    announce: (state) => `Connection status: ${state}`,
    offline: "Offline"
  },
  stale: {
    paused: "Live updates paused",
    pausedSince: (ago) => `Live updates paused \u2014 last update ${ago}`,
    reconnect: "Reconnect",
    justNow: "just now",
    seconds: (n) => `${n} s ago`,
    minutes: (n) => `${n} min ago`,
    hours: (n) => `${n} h ago`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  realtimeEn
});
//# sourceMappingURL=realtime.en.cjs.map