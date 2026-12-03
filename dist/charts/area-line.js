import { jsx } from "react/jsx-runtime";
import { TimeSeriesChart } from "./time-series.js";
function AreaChart({ stacked, ...props }) {
  return /* @__PURE__ */ jsx(TimeSeriesChart, { ...props, type: stacked ? "stacked-area" : "area" });
}
function LineChart(props) {
  return /* @__PURE__ */ jsx(TimeSeriesChart, { ...props, type: "line" });
}
export {
  AreaChart,
  LineChart
};
//# sourceMappingURL=area-line.js.map