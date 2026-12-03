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
var charts_interactive_hu_exports = {};
__export(charts_interactive_hu_exports, {
  chartsInteractiveHu: () => chartsInteractiveHu
});
module.exports = __toCommonJS(charts_interactive_hu_exports);
const chartsInteractiveHu = {
  paused: "Sz\xFCneteltetve",
  resume: "Folytat\xE1s",
  live: "\xC9l\u0151",
  pause: "Sz\xFCnet",
  zoomHint: "A plusz \xE9s m\xEDnusz billenty\u0171 nagy\xEDt \xE9s kicsiny\xEDt, az Alt \xE9s a nyilak g\xF6rgetnek, az Alt+Home vissza\xE1ll\xEDtja a nagy\xEDt\xE1st. A dupla kattint\xE1s vagy dupla koppint\xE1s is vissza\xE1ll\xEDt."
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  chartsInteractiveHu
});
//# sourceMappingURL=charts-interactive.hu.cjs.map