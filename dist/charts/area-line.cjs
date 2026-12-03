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
var area_line_exports = {};
__export(area_line_exports, {
  AreaChart: () => AreaChart,
  LineChart: () => LineChart
});
module.exports = __toCommonJS(area_line_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_time_series = require("./time-series.cjs");
function AreaChart({ stacked, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_time_series.TimeSeriesChart, { ...props, type: stacked ? "stacked-area" : "area" });
}
function LineChart(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_time_series.TimeSeriesChart, { ...props, type: "line" });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AreaChart,
  LineChart
});
//# sourceMappingURL=area-line.cjs.map