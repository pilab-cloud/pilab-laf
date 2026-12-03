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
var dashboard_hu_exports = {};
__export(dashboard_hu_exports, {
  dashboardHu: () => dashboardHu
});
module.exports = __toCommonJS(dashboard_hu_exports);
const dashboardHu = {
  card: { loading: "Bet\xF6lt\xE9s" },
  metric: {
    loading: "M\xE9r\u0151sz\xE1m bet\xF6lt\xE9se",
    error: "A m\xE9r\u0151sz\xE1m nem t\xF6lthet\u0151 be",
    retry: "\xDAjra",
    increase: (v) => `${v}-vel n\u0151tt`,
    decrease: (v) => `${v}-vel cs\xF6kkent`,
    unchanged: "Nincs v\xE1ltoz\xE1s",
    good: "kedvez\u0151",
    bad: "kedvez\u0151tlen",
    trend: (name) => `${name} trendje`
  },
  gauge: { valueText: (value, max) => `${value} / ${max}`, ok: "Norm\xE1l", warn: "Figyelmeztet\xE9s", danger: "Kritikus" },
  status: { total: "\xD6sszesen", showStatus: (name, n) => `${name}: ${n}` },
  alert: { showDetails: "R\xE9szletek megjelen\xEDt\xE9se", hideDetails: "R\xE9szletek elrejt\xE9se", more: (n) => `Tov\xE1bbi ${n} megjelen\xEDt\xE9se`, less: "Kevesebb megjelen\xEDt\xE9se" },
  toast: { region: "\xC9rtes\xEDt\xE9sek", dismiss: "\xC9rtes\xEDt\xE9s elvet\xE9se" },
  chart: {
    range: "Id\u0151tartom\xE1ny",
    showLegend: "Jelmagyar\xE1zat megjelen\xEDt\xE9se",
    hideLegend: "Jelmagyar\xE1zat elrejt\xE9se",
    export: "Export\xE1l\xE1s",
    refresh: "Friss\xEDt\xE9s",
    empty: "Nincs adat erre az id\u0151szakra",
    error: "A diagram nem t\xF6lthet\u0151 be",
    retry: "\xDAjra",
    loading: "Diagram bet\xF6lt\xE9se",
    showData: "Adatt\xE1bla megjelen\xEDt\xE9se",
    hideData: "Adatt\xE1bla elrejt\xE9se",
    category: "Kateg\xF3ria",
    value: "\xC9rt\xE9k",
    share: "Ar\xE1ny",
    total: "\xD6sszesen",
    legend: "Jelmagyar\xE1zat",
    toggleSeries: (name) => `${name} be- \xE9s kikapcsol\xE1sa`,
    keyboardHint: "A ny\xEDlbillenty\u0171kkel l\xE9pkedhet az adatpontok k\xF6z\xF6tt, a Home \xE9s End ugrik, az Escape elrejti a bubor\xE9kot.",
    point: (name, value) => `${name}: ${value}`
  },
  utilization: {
    seeDetails: "R\xE9szletek",
    filter: "Sz\u0171r\u0151",
    capacity: "Kapacit\xE1s",
    warning: "Figyelmeztet\xE9s",
    danger: "Kritikus",
    segments: "Szakaszok",
    percentLine: (name, pct) => `${name}: ${pct}`,
    barSummary: (label, total, parts) => `${label}: \xF6sszesen ${total}. ${parts}`,
    donutSummary: (label, value, of, warn, danger) => `${label}: ${value} ${of}. Figyelmeztet\xE9si k\xFCsz\xF6b: ${warn}, kritikus k\xFCsz\xF6b: ${danger}.`,
    status: { ok: "Norm\xE1l", warn: "A figyelmeztet\xE9si k\xFCsz\xF6b felett", danger: "A kritikus k\xFCsz\xF6b felett" }
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  dashboardHu
});
//# sourceMappingURL=dashboard.hu.cjs.map