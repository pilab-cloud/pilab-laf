"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
import { useLafDefaults } from "../i18n.js";
import { uiEn } from "../messages/ui.en.js";
import { useControllableState } from "../utils.js";
import { Button } from "./button.js";
import { DefinitionList, Stepper } from "./helpers.js";
import { Dialog, DialogContent } from "./overlay.js";
import { UnsavedChangesDialog, useUnsavedChangesGuard } from "./layout.js";
const lafDefaults = { ui: uiEn };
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
  const { title: defaultTitle, ...defaultLabels } = useLafDefaults(lafDefaults).t.components.ui.wizard;
  const labels = { ...defaultLabels, ...labelsProp };
  const title = titleProp ?? defaultTitle;
  const [current, setCurrent] = useControllableState({
    value: currentProp,
    defaultValue: defaultCurrent,
    onChange: onCurrentChange
  });
  const [errors, setErrors] = React.useState([]);
  const [failed, setFailed] = React.useState({});
  const [busy, setBusy] = React.useState(false);
  const guard = useUnsavedChangesGuard(!!dirty);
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
  const body = /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("@container grid min-w-0 gap-4", className),
      onKeyDown: (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          void advance();
        }
      },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "grid min-w-0 gap-5 @2xl:grid-cols-[12rem_minmax(0,1fr)]", children: [
          /* @__PURE__ */ jsx("nav", { "aria-label": labels.steps, children: /* @__PURE__ */ jsx(
            Stepper,
            {
              className: "flex-row flex-wrap gap-x-4 gap-y-1.5 @2xl:flex-col @2xl:gap-2",
              current,
              onStepClick: goTo,
              steps: steps.map((s) => ({
                id: s.id,
                label: s.optional ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  s.label,
                  " ",
                  /* @__PURE__ */ jsxs("span", { className: "text-xs text-subtle", children: [
                    "(",
                    labels.optional,
                    ")"
                  ] })
                ] }) : s.label,
                error: failed[s.id]
              }))
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "grid min-w-0 content-start gap-4", children: [
            /* @__PURE__ */ jsx(
              "h2",
              {
                ref: headingRef,
                tabIndex: -1,
                className: "text-base font-semibold text-fg outline-none",
                children: step.label
              }
            ),
            /* @__PURE__ */ jsx("div", { role: "alert", id: errId, children: errors.length > 0 && /* @__PURE__ */ jsx("ul", { className: "list-disc ps-5 text-sm text-danger", children: errors.map((m) => /* @__PURE__ */ jsx("li", { children: m }, m)) }) }),
            /* @__PURE__ */ jsx("div", { children: step.render() })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 border-t border-line pt-4", children: [
          /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: cancel, children: labels.cancel }),
          /* @__PURE__ */ jsxs("div", { className: "ms-auto flex flex-wrap justify-end gap-2", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "secondary",
                disabled: current === 0 || busy,
                onClick: () => goTo(current - 1),
                children: labels.back
              }
            ),
            step.optional && !last && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "secondary",
                disabled: busy,
                onClick: () => void advance(true),
                children: labels.skip
              }
            ),
            /* @__PURE__ */ jsx(Button, { loading: busy, onClick: () => void advance(), children: last ? labels.finish : labels.next })
          ] })
        ] }),
        /* @__PURE__ */ jsx(UnsavedChangesDialog, { guard })
      ]
    }
  );
  if (mode === "dialog") {
    return /* @__PURE__ */ jsx(
      Dialog,
      {
        open,
        onOpenChange: (o) => o ? onOpenChange?.(true) : cancel(),
        children: /* @__PURE__ */ jsx(DialogContent, { title, size, children: body })
      }
    );
  }
  return /* @__PURE__ */ jsx("section", { "aria-label": title, children: body });
}
function WizardReview({
  items,
  className
}) {
  return /* @__PURE__ */ jsx(DefinitionList, { items, className });
}
export {
  Wizard,
  WizardReview
};
//# sourceMappingURL=wizard.js.map