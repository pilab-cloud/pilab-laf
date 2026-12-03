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
var wizard_exports = {};
__export(wizard_exports, {
  Wizard: () => Wizard,
  WizardReview: () => WizardReview
});
module.exports = __toCommonJS(wizard_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_ui = require("../messages/ui.en.cjs");
var import_utils = require("../utils.cjs");
var import_button = require("./button.cjs");
var import_helpers = require("./helpers.cjs");
var import_overlay = require("./overlay.cjs");
var import_layout = require("./layout.cjs");
const lafDefaults = { ui: import_ui.uiEn };
function Wizard({
  steps,
  onFinish,
  onCancel,
  dirty,
  title: titleProp,
  mode = "page",
  size = "xl",
  open,
  onOpenChange,
  current: currentProp,
  defaultCurrent = 0,
  onCurrentChange,
  labels: labelsProp,
  className
}) {
  const { title: defaultTitle, ...defaultLabels } = (0, import_i18n.useLafDefaults)(lafDefaults).t.components.ui.wizard;
  const labels = { ...defaultLabels, ...labelsProp };
  const title = titleProp ?? defaultTitle;
  const [current, setCurrent] = (0, import_utils.useControllableState)({
    value: currentProp,
    defaultValue: defaultCurrent,
    onChange: onCurrentChange
  });
  const [errors, setErrors] = React.useState([]);
  const [failed, setFailed] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const guard = (0, import_layout.useUnsavedChangesGuard)(!!dirty);
  const headingRef = React.useRef(null);
  const mounted = React.useRef(false);
  const errId = React.useId();
  const step = steps[current];
  const last = current === steps.length - 1;
  React.useEffect(() => {
    if (mounted.current) headingRef.current?.focus();
    mounted.current = true;
  }, [current]);
  const goTo = (i) => {
    setErrors([]);
    setCurrent(i);
  };
  const validate = async () => {
    const result = await step.validate?.() ?? [];
    setFailed((f) => ({ ...f, [step.id]: result.length > 0 }));
    setErrors(result);
    return result.length === 0;
  };
  const advance = async (skip = false) => {
    if (busy) return;
    if (!skip) {
      setBusy(true);
      try {
        if (!await validate()) return;
      } finally {
        setBusy(false);
      }
    } else {
      setErrors([]);
    }
    if (last) {
      setBusy(true);
      try {
        await onFinish();
      } finally {
        setBusy(false);
      }
    } else goTo(current + 1);
  };
  const cancel = () => guard.guard(() => {
    onCancel?.();
    onOpenChange?.(false);
  });
  const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: (0, import_cn.cn)("@container grid min-w-0 gap-4", className),
      onKeyDown: (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          void advance();
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 gap-5 @2xl:grid-cols-[12rem_minmax(0,1fr)]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": labels.steps, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            import_helpers.Stepper,
            {
              className: "flex-row flex-wrap gap-x-4 gap-y-1.5 @2xl:flex-col @2xl:gap-2",
              current,
              onStepClick: goTo,
              steps: steps.map((s) => ({
                id: s.id,
                label: s.optional ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  s.label,
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-subtle", children: [
                    "(",
                    labels.optional,
                    ")"
                  ] })
                ] }) : s.label,
                error: failed[s.id]
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 content-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "h2",
              {
                ref: headingRef,
                tabIndex: -1,
                className: "text-base font-semibold text-fg outline-none",
                children: step.label
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "alert", id: errId, children: errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "list-disc ps-5 text-sm text-danger", children: errors.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: m }, m)) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: step.render() })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-t border-line pt-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { variant: "ghost", onClick: cancel, children: labels.cancel }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ms-auto flex flex-wrap justify-end gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_button.Button,
              {
                variant: "secondary",
                disabled: current === 0 || busy,
                onClick: () => goTo(current - 1),
                children: labels.back
              }
            ),
            step.optional && !last && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_button.Button,
              {
                variant: "secondary",
                disabled: busy,
                onClick: () => void advance(true),
                children: labels.skip
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_button.Button, { loading: busy, onClick: () => void advance(), children: last ? labels.finish : labels.next })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_layout.UnsavedChangesDialog, { guard })
      ]
    }
  );
  if (mode === "dialog") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_overlay.Dialog,
      {
        open,
        onOpenChange: (o) => o ? onOpenChange?.(true) : cancel(),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_overlay.DialogContent, { title, size, children: body })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-label": title, children: body });
}
function WizardReview({
  items,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_helpers.DefinitionList, { items, className });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Wizard,
  WizardReview
});
//# sourceMappingURL=wizard.cjs.map