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
var zoom_exports = {};
__export(zoom_exports, {
  MIN_SPAN: () => MIN_SPAN,
  clampRange: () => clampRange,
  panBy: () => panBy,
  sameRange: () => sameRange,
  zoomAt: () => zoomAt
});
module.exports = __toCommonJS(zoom_exports);
const MIN_SPAN = 1;
function clampRange(r, full) {
  const span = Math.min(Math.max(r.to - r.from, MIN_SPAN), full.to - full.from);
  const from = Math.min(Math.max(r.from, full.from), full.to - span);
  return { from, to: from + span };
}
function zoomAt(r, full, factor, at = (r.from + r.to) / 2) {
  const span = Math.max((r.to - r.from) * factor, MIN_SPAN);
  const k = r.to === r.from ? 0.5 : (at - r.from) / (r.to - r.from);
  const from = at - span * k;
  return clampRange({ from, to: from + span }, full);
}
function panBy(r, full, dt) {
  return clampRange({ from: r.from + dt, to: r.to + dt }, full);
}
const sameRange = (a, b) => a && b ? a.from === b.from && a.to === b.to : a === b;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MIN_SPAN,
  clampRange,
  panBy,
  sameRange,
  zoomAt
});
//# sourceMappingURL=zoom.cjs.map