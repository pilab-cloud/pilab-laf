"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var overview_exports = {};
__export(overview_exports, {
  ActionToolbar: () => ActionToolbar,
  CountCard: () => CountCard,
  DetailsCard: () => DetailsCard,
  IdentityCard: () => IdentityCard,
  ObjectHeader: () => ObjectHeader,
  PowerState: () => PowerState,
  ResourceOverviewLayout: () => ResourceOverviewLayout,
  SideCard: () => SideCard,
  UtilizationColumn: () => UtilizationColumn,
  UtilizationPanel: () => UtilizationPanel
});
module.exports = __toCommonJS(overview_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_threshold_donut = require("../charts/threshold-donut.cjs");
var import_i18n = require("../i18n.cjs");
var import_overview = require("../messages/overview.en.cjs");
var import_button = require("./button.cjs");
var import_card = require("./card.cjs");
var import_content = require("./content.cjs");
var import_display = require("./display.cjs");
var import_extras = require("./extras.cjs");
var import_metrics = require("./metrics.cjs");
var import_overlay = require("./overlay.cjs");
var import_object_icon = require("./object-icon.cjs");
var import_primitives = require("./primitives.cjs");
const lafDefaults = { overview: import_overview.overviewEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
function ResourceOverviewLayout({ identity, details, utilization, aside, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("@container min-w-0", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("grid grid-cols-1 gap-4", aside ? "@min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(15rem,0.8fr)]" : "@min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"), children: [
    identity && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 [&>*]:h-full", children: identity }),
    details && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("min-w-0 [&>*]:h-full", !identity && "@min-[860px]:col-span-2"), children: details }),
    aside && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex min-w-0 flex-col gap-4 @min-[860px]:col-start-3 @min-[860px]:row-span-2 @min-[860px]:row-start-1 @min-[860px]:[&>*]:flex-1", children: aside }),
    utilization && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 @min-[860px]:col-span-2", children: utilization })
  ] }) });
}
function PowerState({ state, label, className }) {
  const { t } = useLaf();
  const v = import_object_icon.objectStateMeta[state];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { "data-state": state, className: (0, import_cn.cn)("inline-flex items-center gap-1.5 text-sm text-fg", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.Icon, { "aria-hidden": true, className: (0, import_cn.cn)("size-4 shrink-0", v.tone) }),
    label ?? t[v.text]
  ] });
}
function EditButton({ title, label, onClick }) {
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { size: "sm", label: label ?? t.components.overview.edit(title), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Pencil, { className: "size-4" }), onClick });
}
function IdentityCard({ icon, name, status, description, ribbon, onEdit, editLabel, headingLevel = 2, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", className: (0, import_cn.cn)("relative gap-0 overflow-hidden p-0", className), children: [
    ribbon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute end-0 top-0 bg-muted-bg px-3 py-1 text-xs font-semibold tracking-wide text-muted uppercase", children: ribbon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex min-w-0 flex-wrap items-start gap-5 p-5 pt-9", children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-hidden": true, className: "grid size-24 shrink-0 place-items-center text-primary [&>svg]:size-full", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 flex-1 basis-48 gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { as: `h${headingLevel}`, className: "min-w-0 flex-1 text-2xl font-normal break-words", children: name }),
          onEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditButton, { title: name, label: editLabel, onClick: onEdit })
        ] }),
        status,
        description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: description }),
        children
      ] })
    ] })
  ] });
}
function CardFrame({ title, icon, count, onEdit, editLabel, headingLevel = 3, className, bodyClassName, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", className: (0, import_cn.cn)("gap-0 p-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex min-w-0 items-center gap-2 border-b border-line px-4 py-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.CardTitle, { as: `h${headingLevel}`, className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 text-base font-normal", children: [
        icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "inline-flex shrink-0 text-muted [&>svg]:size-5", children: icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
        count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Badge, { className: "shrink-0", children: count })
      ] }),
      onEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditButton, { title, label: editLabel, onClick: onEdit })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("min-w-0 flex-1 p-4", bodyClassName), children })
  ] });
}
function DetailsCard({ title, items, columns = 2, ...rest }) {
  const { t } = useLaf();
  const per = Math.ceil(items.length / columns) || 1;
  const cols = Array.from({ length: columns }, (_, i) => items.slice(i * per, (i + 1) * per)).filter((c) => c.length);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFrame, { title: title ?? t.components.overview.details, ...rest, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "@container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: (0, import_cn.cn)("grid grid-cols-1 gap-x-8 gap-y-3.5", columns === 2 && "@min-[34rem]:grid-cols-2", columns === 3 && "@min-[34rem]:grid-cols-2 @min-[52rem]:grid-cols-3"), children: cols.map((col, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_content.DescriptionList, { layout: "horizontal", compact: false, className: "content-start", children: col.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_content.DescriptionListGroup, { className: "items-baseline grid-cols-[minmax(5rem,8rem)_minmax(0,1fr)]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_content.DescriptionListTerm, { className: "text-sm font-semibold tracking-normal text-fg normal-case", children: it.label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_content.DescriptionListDescription, { children: [
      it.value,
      it.sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-muted italic", children: it.sub })
    ] })
  ] }, it.id ?? it.label)) }, i)) }) }) });
}
function SideCard({ empty, children, ...rest }) {
  const { t } = useLaf();
  const hasContent = React.Children.toArray(children).length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFrame, { ...rest, children: hasContent ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0 text-sm text-muted", children: empty ?? t.components.overview.empty }) });
}
function CountCard({ items, count, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideCard, { count: count ?? items.length, ...rest, children: items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "m-0 grid list-none gap-1.5 p-0 text-sm", children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "min-w-0 break-words", children: it.content }, it.id)) }) });
}
function UtilizationPanel({ title, headingLevel = 3, min = "8rem", className, children }) {
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_card.Card, { variant: "default", className: (0, import_cn.cn)("gap-0 p-0", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-b border-line px-5 py-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_card.CardTitle, { as: `h${headingLevel}`, className: "text-base font-normal", children: title ?? t.components.overview.utilization.title }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-x-6 gap-y-6 p-5", style: { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))` }, children })
  ] });
}
function UtilizationColumn({
  title,
  available,
  capacity,
  used,
  max = 100,
  warnAt = 60,
  dangerAt = 90,
  centerText,
  centerSubtext,
  gauge = "donut",
  okTone = "ok",
  history,
  rangeLabel,
  formatValue,
  xLabels,
  size = 128,
  animate,
  tooltip = true,
  headingLevel = 4,
  className
}) {
  const { t } = useLaf();
  const m = t.components.overview.utilization;
  const Heading = `h${headingLevel}`;
  const id = React.useId();
  const used$ = centerSubtext ?? m.used;
  const thresholds = [
    ...okTone === "ok" ? [{ value: 0, tone: "ok" }] : [],
    { value: warnAt / 100 * max, tone: "warn" },
    { value: dangerAt / 100 * max, tone: "danger" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-labelledby": id, className: (0, import_cn.cn)("grid min-w-0 content-start gap-3", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, { id, className: "m-0 text-base font-normal text-fg", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-2 border-b border-line pb-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-3xl leading-none font-light text-fg tabular-nums", children: available }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "pb-0.5 text-xs leading-tight text-muted", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block", children: m.available }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block", children: m.ofTotal(capacity) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid place-items-center py-1", children: gauge === "radial" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_metrics.RadialGauge, { label: title, value: used, max, size, thresholds, formatValue: (v) => String(Math.round(v)), unit: max === 100 ? "%" : void 0, animate }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_threshold_donut.ThresholdDonut,
      {
        label: title,
        value: used,
        max,
        warnAt,
        dangerAt,
        okTone,
        size,
        legend: false,
        centerText,
        subtext: used$,
        animate,
        tooltip
      }
    ) }),
    history && history.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_extras.Sparkline, { data: history, label: m.trend(title), area: true, animate, tooltip, formatValue, xLabels, className: "h-12 w-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted", children: rangeLabel ?? m.range })
    ] })
  ] });
}
function ObjectHeader({ breadcrumb = [], title, onSwitch, switchIcon, switchLabel, actions, breadcrumbLabel, headingLevel = 1, className }) {
  const { t } = useLaf();
  const H = `h${headingLevel}`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: (0, import_cn.cn)("border-b border-line bg-surface", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 px-5 py-3", children: [
      breadcrumb.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Breadcrumb, { items: breadcrumb.map((b) => ({ ...b, current: false })), label: breadcrumbLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, { "aria-hidden": true, className: "size-4 shrink-0 text-subtle rtl:rotate-180" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(H, { className: "m-0 min-w-0 text-2xl leading-tight font-normal break-words text-fg", children: title }),
      onSwitch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.IconButton, { variant: "secondary", size: "sm", label: switchLabel ?? t.components.overview.switchObject, icon: switchIcon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchGlyph, {}), onClick: onSwitch })
    ] }),
    actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex min-w-0 justify-end border-t border-line px-5 py-3", children: actions })
  ] });
}
function SwitchGlyph() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "square", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" }) });
}
function ActionToolbar({ actions, label, size, className }) {
  const { t } = useLaf();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": label ?? t.components.overview.actions, className: (0, import_cn.cn)("flex min-w-0 flex-wrap items-center justify-end gap-2", className), children: actions.map((a) => {
    const variant = a.variant ?? "secondary";
    const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      a.icon,
      a.label
    ] });
    return a.menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_primitives.SplitButton,
      {
        variant,
        size,
        disabled: a.disabled,
        onClick: () => a.onClick?.(),
        menuLabel: a.menuLabel ?? t.components.overview.actionOptions(a.label),
        menu: a.menu.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_overlay.DropdownMenuItem, { danger: m.danger, disabled: m.disabled, onSelect: () => m.onSelect?.(), children: [
          m.icon,
          m.label
        ] }, m.id)),
        children: content
      },
      a.id
    ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant, size, disabled: a.disabled, onClick: () => a.onClick?.(), children: content }, a.id);
  }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionToolbar,
  CountCard,
  DetailsCard,
  IdentityCard,
  ObjectHeader,
  PowerState,
  ResourceOverviewLayout,
  SideCard,
  UtilizationColumn,
  UtilizationPanel
});
//# sourceMappingURL=overview.cjs.map