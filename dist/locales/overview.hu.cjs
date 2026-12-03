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
var overview_hu_exports = {};
__export(overview_hu_exports, {
  overviewHu: () => overviewHu
});
module.exports = __toCommonJS(overview_hu_exports);
const overviewHu = {
  edit: (title) => `${title} szerkeszt\xE9se`,
  details: "R\xE9szletek",
  empty: "Nincs megjelen\xEDthet\u0151 elem",
  actions: "M\u0171veletek",
  actionOptions: (label) => `${label} \u2013 tov\xE1bbi lehet\u0151s\xE9gek`,
  switchObject: "Objektum v\xE1lt\xE1sa",
  utilization: {
    title: "Kihaszn\xE1lts\xE1g",
    available: "Szabad",
    ofTotal: (capacity) => `\xF6sszesen ${capacity}`,
    used: "Haszn\xE1lt",
    range: "Elm\xFAlt 7 nap",
    trend: (title) => `${title} alakul\xE1sa`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  overviewHu
});
//# sourceMappingURL=overview.hu.cjs.map