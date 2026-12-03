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
var content_hu_exports = {};
__export(content_hu_exports, {
  contentHu: () => contentHu
});
module.exports = __toCommonJS(content_hu_exports);
const contentHu = {
  toolbar: {
    selected: (n) => `${n} kijel\xF6lve`,
    clearSelection: "Kijel\xF6l\xE9s t\xF6rl\xE9se",
    activeFilters: "Akt\xEDv sz\u0171r\u0151k",
    removeFilter: (label) => `${label} sz\u0171r\u0151 elt\xE1vol\xEDt\xE1sa`,
    clearAll: "\xD6sszes sz\u0171r\u0151 t\xF6rl\xE9se",
    actions: "M\u0171veletek"
  },
  codeBlock: { label: "K\xF3d", copy: "K\xF3d m\xE1sol\xE1sa", copied: "M\xE1solva", wrap: "Sort\xF6r\xE9s" },
  clipboard: { copy: "M\xE1sol\xE1s a v\xE1g\xF3lapra", copied: "M\xE1solva", expand: "Teljes \xE9rt\xE9k megjelen\xEDt\xE9se", collapse: "Teljes \xE9rt\xE9k elrejt\xE9se" },
  form: { required: "k\xF6telez\u0151" }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  contentHu
});
//# sourceMappingURL=content.hu.cjs.map