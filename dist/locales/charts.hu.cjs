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
var charts_hu_exports = {};
__export(charts_hu_exports, {
  chartsHu: () => chartsHu
});
module.exports = __toCommonJS(charts_hu_exports);
var import_charts_interactive = require("./charts-interactive.hu.cjs");
const chartsHu = {
  perfPanel: {
    metrics: "Metrik\xE1k",
    pickMetrics: "Metrik\xE1k kiv\xE1laszt\xE1sa\u2026",
    exportCsv: "CSV export\xE1l\xE1sa",
    metric: "Metrika",
    latest: "Legut\xF3bbi",
    min: "Min.",
    avg: "\xC1tl.",
    max: "Max.",
    summary: "\xD6sszes\xEDt\u0151 statisztika",
    noMetrics: "V\xE1lasszon ki legal\xE1bb egy metrik\xE1t"
  },
  interactive: import_charts_interactive.chartsInteractiveHu,
  timeSeries: {
    showData: "Adatok megjelen\xEDt\xE9se",
    hideData: "Adatok elrejt\xE9se",
    resetZoom: "Nagy\xEDt\xE1s vissza\xE1ll\xEDt\xE1sa",
    noData: "Nincs adat",
    time: "Id\u0151",
    loading: "Bet\xF6lt\xE9s",
    keyboardHint: "A ny\xEDlbillenty\u0171kkel mozgathat\xF3 a c\xE9lkereszt, a Shift \xE9s a nyilak tartom\xE1nyt jel\xF6lnek ki, az Enter a kijel\xF6l\xE9sre nagy\xEDt, az Escape t\xF6rli azt.",
    legend: "Adatsorok"
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  chartsHu
});
//# sourceMappingURL=charts.hu.cjs.map