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
var charts_interactive_en_exports = {};
__export(charts_interactive_en_exports, {
  chartsInteractiveEn: () => chartsInteractiveEn
});
module.exports = __toCommonJS(charts_interactive_en_exports);
const chartsInteractiveEn = {
  paused: "Paused",
  resume: "Resume",
  live: "Live",
  pause: "Pause",
  zoomHint: "Plus and minus zoom, Alt with arrows pans, Alt+Home resets the zoom. Double-click or double-tap also resets."
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  chartsInteractiveEn
});
//# sourceMappingURL=charts-interactive.en.cjs.map