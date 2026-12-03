"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AlertCircle } from "lucide-react";
import { Card, CardActions, CardBody, CardFooter, CardHeader, CardTitle } from "../components/card.js";
import { SegmentedBar } from "./segmented-bar.js";
import { ThresholdDonut } from "./threshold-donut.js";
import { useChartLaf } from "./chart-kit.js";
const linkClass = "text-sm text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-primary";
function DetailsLink({ href, onClick, children }) {
  if (!href && !onClick) return null;
  return href ? /* @__PURE__ */ jsx("a", { href, onClick, className: linkClass, children }) : /* @__PURE__ */ jsx("button", { type: "button", onClick, className: `${linkClass} cursor-pointer border-0 bg-transparent p-0`, children });
}
function UtilizationCard(props) {
  const { t } = useChartLaf();
  const u = t.components.dashboard.utilization;
  const { title, filter, detailsHref, onDetails, headingLevel = 3, animate, tooltip, className } = props;
  const label = props.chartLabel ?? (typeof title === "string" ? title : u.segments);
  return /* @__PURE__ */ jsxs(Card, { className, children: [
    /* @__PURE__ */ jsxs(CardHeader, { children: [
      /* @__PURE__ */ jsx(CardTitle, { as: `h${headingLevel}`, className: "flex-1", children: title }),
      filter && /* @__PURE__ */ jsx(CardActions, { children: filter })
    ] }),
    /* @__PURE__ */ jsx(CardBody, { className: "grid gap-2", children: props.variant === "donut" ? /* @__PURE__ */ jsx(ThresholdDonut, { value: props.value, max: props.max, warnAt: props.warnAt, dangerAt: props.dangerAt, subtext: props.subtext, label, animate, tooltip }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      props.subtitle && /* @__PURE__ */ jsx("div", { className: "text-fg", children: props.subtitle }),
      props.alertText && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsx(AlertCircle, { "aria-hidden": true, className: "size-4 shrink-0 text-danger" }),
        props.alertHref || props.onAlertClick ? /* @__PURE__ */ jsx(DetailsLink, { href: props.alertHref, onClick: props.onAlertClick, children: props.alertText }) : /* @__PURE__ */ jsx("span", { children: props.alertText })
      ] }),
      /* @__PURE__ */ jsx(SegmentedBar, { segments: props.segments, label, formatValue: props.formatValue, animate, tooltip })
    ] }) }),
    (detailsHref || onDetails) && /* @__PURE__ */ jsx(CardFooter, { children: /* @__PURE__ */ jsx(DetailsLink, { href: detailsHref, onClick: onDetails, children: u.seeDetails }) })
  ] });
}
export {
  UtilizationCard
};
//# sourceMappingURL=utilization-card.js.map