"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../cn.js";
function Field({ label, hint, error, htmlFor, className, actions, children }) {
  return /* @__PURE__ */ jsxs("div", { className: cn("form-group", className), children: [
    /* @__PURE__ */ jsx("label", { className: "form-label", htmlFor, children: label }),
    actions ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1", children }),
      actions
    ] }) : children,
    error ? /* @__PURE__ */ jsx("p", { className: "field-error", role: "alert", children: error }) : hint ? /* @__PURE__ */ jsx("p", { className: "field-hint", children: hint }) : null
  ] });
}
const Input = React.forwardRef(function Input2({ className, invalid, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    "input",
    {
      ref,
      className: cn("form-input", invalid && "error", className),
      "aria-invalid": invalid || void 0,
      ...props
    }
  );
});
const Textarea = React.forwardRef(function Textarea2({ className, invalid, ...props }, ref) {
  return /* @__PURE__ */ jsx(
    "textarea",
    {
      ref,
      className: cn("form-input", invalid && "error", className),
      "aria-invalid": invalid || void 0,
      ...props
    }
  );
});
function SearchInput({
  className,
  icon,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("search", className), children: [
    icon,
    /* @__PURE__ */ jsx("input", { type: "search", className: "form-input", ...props })
  ] });
}
const Select = React.forwardRef(
  function Select2({ className, ...props }, ref) {
    return /* @__PURE__ */ jsx("select", { ref, className: cn("form-select", className), ...props });
  }
);
const Checkbox = React.forwardRef(function Checkbox2({ children, className, ...props }, ref) {
  return /* @__PURE__ */ jsxs("label", { className: cn("check", className), children: [
    /* @__PURE__ */ jsx("input", { ref, type: "checkbox", ...props }),
    children
  ] });
});
const Switch = React.forwardRef(function Switch2({ children, className, ...props }, ref) {
  return /* @__PURE__ */ jsxs("label", { className: cn("check", className), children: [
    /* @__PURE__ */ jsxs("span", { className: "switch", children: [
      /* @__PURE__ */ jsx("input", { ref, type: "checkbox", role: "switch", ...props }),
      /* @__PURE__ */ jsx("span", {})
    ] }),
    children
  ] });
});
function Radio({ children, hint, className, ...props }) {
  return /* @__PURE__ */ jsxs("label", { className: cn("radio", className), children: [
    /* @__PURE__ */ jsx("input", { type: "radio", ...props }),
    /* @__PURE__ */ jsx("span", { className: "radio-mark" }),
    /* @__PURE__ */ jsxs("span", { className: "radio-text", children: [
      children,
      hint && /* @__PURE__ */ jsx("span", { className: "radio-hint", children: hint })
    ] })
  ] });
}
function RadioGroup({ name, value, onValueChange, options, className, ...rest }) {
  return /* @__PURE__ */ jsx("fieldset", { className: cn("radio-group", className), "aria-label": rest["aria-label"], children: options.map((o) => /* @__PURE__ */ jsx(
    Radio,
    {
      name,
      value: o.value,
      hint: o.hint,
      disabled: o.disabled,
      checked: value === o.value,
      onChange: () => onValueChange?.(o.value),
      children: o.label
    },
    o.value
  )) });
}
export {
  Checkbox,
  Field,
  Input,
  Radio,
  RadioGroup,
  SearchInput,
  Select,
  Switch,
  Textarea
};
//# sourceMappingURL=form.js.map