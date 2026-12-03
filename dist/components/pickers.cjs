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
var pickers_exports = {};
__export(pickers_exports, {
  DeviceSelector: () => DeviceSelector,
  UserSelector: () => UserSelector
});
module.exports = __toCommonJS(pickers_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_lucide_react = require("lucide-react");
var React = __toESM(require("react"), 1);
var import_display = require("./display.cjs");
var import_i18n = require("../i18n.cjs");
var import_combobox = require("./combobox.cjs");
function UserSelector({
  value,
  onChange,
  onSearch,
  multiple = true,
  max,
  placeholder: placeholderProp,
  disabled,
  label: labelProp
}) {
  const { t } = (0, import_i18n.useLaf)();
  const placeholder = placeholderProp ?? t.searchUsers;
  const label = labelProp ?? t.users;
  const limitReached = max !== void 0 && value.length >= max;
  const known = React.useRef(/* @__PURE__ */ new Map());
  const toOption = (u) => {
    known.current.set(u.id, u);
    return { value: u.id, label: u.name, description: u.email };
  };
  const search = React.useCallback(
    async (q) => (await onSearch(q)).map(toOption),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onSearch]
  );
  const opts = value.map(toOption);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_combobox.Combobox,
    {
      label,
      placeholder,
      disabled,
      multiple,
      options: search,
      value: opts,
      emptyText: limitReached ? `Limit of ${max} reached` : void 0,
      renderOption: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_display.Avatar, { name: o.label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: o.label }),
          o.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-subtle", children: o.description })
        ] })
      ] }),
      onChange: (next) => {
        if (multiple && max !== void 0 && next.length > max) return;
        onChange(next.map((o) => known.current.get(o.value)).filter(Boolean));
      }
    }
  );
}
const deviceIcon = { phone: import_lucide_react.Smartphone, laptop: import_lucide_react.Laptop, tablet: import_lucide_react.Tablet, key: import_lucide_react.KeyRound };
function DeviceSelector({
  devices,
  value,
  onValueChange,
  name,
  legend
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { className: "device-list border-0 p-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { className: "sr-only", children: legend }),
    devices.map((d) => {
      const Icon = deviceIcon[d.kind];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "device-option", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "radio", name, value: d.id, checked: value === d.id, onChange: () => onValueChange(d.id) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "device-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "device-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "device-name", children: d.name }),
          d.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "device-sub", children: d.detail })
        ] }),
        d.badge,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "device-radio", "aria-hidden": true })
      ] }, d.id);
    })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DeviceSelector,
  UserSelector
});
//# sourceMappingURL=pickers.cjs.map