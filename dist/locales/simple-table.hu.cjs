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
var simple_table_hu_exports = {};
__export(simple_table_hu_exports, {
  simpleTableHu: () => simpleTableHu
});
module.exports = __toCommonJS(simple_table_hu_exports);
const simpleTableHu = {
  table: {
    sortBy: (column) => `Rendez\xE9s: ${column}`,
    selectAll: "\xD6sszes sor kijel\xF6l\xE9se",
    selectRow: (label) => label ? `${label} kijel\xF6l\xE9se` : "Sor kijel\xF6l\xE9se",
    actions: "M\u0171veletek",
    empty: "Nincs megjelen\xEDthet\u0151 sor",
    loading: "Sorok bet\xF6lt\xE9se"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  simpleTableHu
});
//# sourceMappingURL=simple-table.hu.cjs.map