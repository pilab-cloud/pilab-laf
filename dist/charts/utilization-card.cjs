"use strict";
"use client";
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
var utilization_card_exports = {};
__export(utilization_card_exports, {
  UtilizationCard: () => UtilizationCard
});
module.exports = __toCommonJS(utilization_card_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var import_card = require("../components/card.cjs");
var import_segmented_bar = require("./segmented-bar.cjs");
var import_threshold_donut = require("./threshold-donut.cjs");
var import_chart_kit = require("./chart-kit.cjs");
const linkClass = "text-sm text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-primary";
function DetailsLink({ href, onClick, children }) {
  if (!href && !onClick) return null;
  return href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, onClick, className: linkClass, children }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick, className: `${linkClass} cursor-pointer border-0 bg-transparent p-0`, children });
}
function UtilizationCard(props) {
  const { t } = (0, import_chart_kit.useChartLaf)();
  const u = t.components.dashboard.utilization;
  const { title, filter, detailsHref, onDetails, headingLevel = 3, animate, tooltip, className } = props;
  const label = props.chartLabel ?? (typeof title === "string" ? title : u.segments);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { as: `h${headingLevel}`, className: "flex-1", children: title }),
      filter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardActions, { children: filter })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardBody, { className: "grid gap-2", children: props.variant === "donut" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_threshold_donut.ThresholdDonut, { value: props.value, max: props.max, warnAt: props.warnAt, dangerAt: props.dangerAt, subtext: props.subtext, label, animate, tooltip }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      props.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-fg", children: props.subtitle }),
      props.alertText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.AlertCircle, { "aria-hidden": true, className: "size-4 shrink-0 text-danger" }),
        props.alertHref || props.onAlertClick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailsLink, { href: props.alertHref, onClick: props.onAlertClick, children: props.alertText }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: props.alertText })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_segmented_bar.SegmentedBar, { segments: props.segments, label, formatValue: props.formatValue, animate, tooltip })
    ] }) }),
    (detailsHref || onDetails) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailsLink, { href: detailsHref, onClick: onDetails, children: u.seeDetails }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  UtilizationCard
});
//# sourceMappingURL=utilization-card.cjs.map