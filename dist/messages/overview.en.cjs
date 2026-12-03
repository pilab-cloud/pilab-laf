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
var overview_en_exports = {};
__export(overview_en_exports, {
  overviewEn: () => overviewEn
});
module.exports = __toCommonJS(overview_en_exports);
const overviewEn = {
  edit: (title) => `Edit ${title}`,
  details: "Details",
  empty: "Nothing to show",
  actions: "Actions",
  actionOptions: (label) => `${label} options`,
  switchObject: "Switch object",
  utilization: {
    title: "Utilization",
    available: "Available",
    ofTotal: (capacity) => `of ${capacity}`,
    used: "Used",
    range: "Last 7 days",
    trend: (title) => `${title} trend`
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  overviewEn
});
//# sourceMappingURL=overview.en.cjs.map