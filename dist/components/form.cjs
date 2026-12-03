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
var form_exports = {};
__export(form_exports, {
  Checkbox: () => Checkbox,
  Field: () => Field,
  Input: () => Input,
  Radio: () => Radio,
  RadioGroup: () => RadioGroup,
  SearchInput: () => SearchInput,
  Select: () => Select,
  Switch: () => Switch,
  Textarea: () => Textarea
});
module.exports = __toCommonJS(form_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
function Field({ label, hint, error, htmlFor, className, actions, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("form-group", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "form-label", htmlFor, children: label }),
    actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 flex-1", children }),
      actions
    ] }) : children,
    error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-error", role: "alert", children: error }) : hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "field-hint", children: hint }) : null
  ] });
}
const Input = React.forwardRef(function Input2({ className, invalid, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "input",
    {
      ref,
      className: (0, import_cn.cn)("form-input", invalid && "error", className),
      "aria-invalid": invalid || void 0,
      ...props
    }
  );
});
const Textarea = React.forwardRef(function Textarea2({ className, invalid, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "textarea",
    {
      ref,
      className: (0, import_cn.cn)("form-input", invalid && "error", className),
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: (0, import_cn.cn)("search", className), children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "search", className: "form-input", ...props })
  ] });
}
const Select = React.forwardRef(
  function Select2({ className, ...props }, ref) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { ref, className: (0, import_cn.cn)("form-select", className), ...props });
  }
);
const Checkbox = React.forwardRef(function Checkbox2({ children, className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: (0, import_cn.cn)("check", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, type: "checkbox", ...props }),
    children
  ] });
});
const Switch = React.forwardRef(function Switch2({ children, className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: (0, import_cn.cn)("check", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "switch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, type: "checkbox", role: "switch", ...props }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
    ] }),
    children
  ] });
});
function Radio({ children, hint, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: (0, import_cn.cn)("radio", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "radio", ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "radio-mark" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "radio-text", children: [
      children,
      hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "radio-hint", children: hint })
    ] })
  ] });
}
function RadioGroup({ name, value, onValueChange, options, className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", { className: (0, import_cn.cn)("radio-group", className), "aria-label": rest["aria-label"], children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Checkbox,
  Field,
  Input,
  Radio,
  RadioGroup,
  SearchInput,
  Select,
  Switch,
  Textarea
});
//# sourceMappingURL=form.cjs.map