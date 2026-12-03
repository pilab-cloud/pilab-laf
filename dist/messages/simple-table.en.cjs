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
var simple_table_en_exports = {};
__export(simple_table_en_exports, {
  simpleTableEn: () => simpleTableEn
});
module.exports = __toCommonJS(simple_table_en_exports);
const simpleTableEn = {
  table: {
    sortBy: (column) => `Sort by ${column}`,
    selectAll: "Select all rows",
    selectRow: (label) => label ? `Select ${label}` : "Select row",
    actions: "Actions",
    empty: "No rows to show",
    loading: "Loading rows"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  simpleTableEn
});
//# sourceMappingURL=simple-table.en.cjs.map