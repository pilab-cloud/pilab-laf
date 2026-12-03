"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Laptop, Smartphone, Tablet, KeyRound } from "lucide-react";
import * as React from "react";
import { Avatar } from "./display.js";
import { useLaf } from "../i18n.js";
import { Combobox } from "./combobox.js";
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
  const { t } = useLaf();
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
  return /* @__PURE__ */ jsx(
    Combobox,
    {
      label,
      placeholder,
      disabled,
      multiple,
      options: search,
      value: opts,
      emptyText: limitReached ? `Limit of ${max} reached` : void 0,
      renderOption: (o) => /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Avatar, { name: o.label }),
        /* @__PURE__ */ jsxs("span", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsx("span", { children: o.label }),
          o.description && /* @__PURE__ */ jsx("span", { className: "text-xs text-subtle", children: o.description })
        ] })
      ] }),
      onChange: (next) => {
        if (multiple && max !== void 0 && next.length > max) return;
        onChange(next.map((o) => known.current.get(o.value)).filter(Boolean));
      }
    }
  );
}
const deviceIcon = { phone: Smartphone, laptop: Laptop, tablet: Tablet, key: KeyRound };
function DeviceSelector({
  devices,
  value,
  onValueChange,
  name,
  legend
}) {
  return /* @__PURE__ */ jsxs("fieldset", { className: "device-list border-0 p-0", children: [
    /* @__PURE__ */ jsx("legend", { className: "sr-only", children: legend }),
    devices.map((d) => {
      const Icon = deviceIcon[d.kind];
      return /* @__PURE__ */ jsxs("label", { className: "device-option", children: [
        /* @__PURE__ */ jsx("input", { type: "radio", name, value: d.id, checked: value === d.id, onChange: () => onValueChange(d.id) }),
        /* @__PURE__ */ jsx("span", { className: "device-icon", children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": true }) }),
        /* @__PURE__ */ jsxs("span", { className: "device-meta", children: [
          /* @__PURE__ */ jsx("span", { className: "device-name", children: d.name }),
          d.detail && /* @__PURE__ */ jsx("span", { className: "device-sub", children: d.detail })
        ] }),
        d.badge,
        /* @__PURE__ */ jsx("span", { className: "device-radio", "aria-hidden": true })
      ] }, d.id);
    })
  ] });
}
export {
  DeviceSelector,
  UserSelector
};
//# sourceMappingURL=pickers.js.map