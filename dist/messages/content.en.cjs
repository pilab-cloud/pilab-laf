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
var content_en_exports = {};
__export(content_en_exports, {
  contentEn: () => contentEn
});
module.exports = __toCommonJS(content_en_exports);
const contentEn = {
  toolbar: {
    selected: (n) => `${n} selected`,
    clearSelection: "Clear selection",
    activeFilters: "Active filters",
    removeFilter: (label) => `Remove filter ${label}`,
    clearAll: "Clear all filters",
    actions: "Actions"
  },
  codeBlock: { label: "Code", copy: "Copy code", copied: "Copied", wrap: "Wrap lines" },
  clipboard: { copy: "Copy to clipboard", copied: "Copied", expand: "Show full value", collapse: "Hide full value" },
  form: { required: "required" }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  contentEn
});
//# sourceMappingURL=content.en.cjs.map