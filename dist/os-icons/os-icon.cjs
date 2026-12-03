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
var os_icon_exports = {};
__export(os_icon_exports, {
  OsIcon: () => OsIcon,
  VmOsIcon: () => VmOsIcon,
  resolveOsId: () => resolveOsId
});
module.exports = __toCommonJS(os_icon_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_object_icon = require("../components/object-icon.cjs");
var import_guest = require("./guest.cjs");
var import_registry = require("./registry.cjs");
function resolveOsId(os) {
  return os && Object.prototype.hasOwnProperty.call(import_registry.osIcons, os) ? os : (0, import_guest.guestOsToId)(os);
}
function luminance(hex) {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function OsIcon({ os, size = 16, variant = "brand", label, className }) {
  const id = resolveOsId(os);
  const { art } = import_registry.osIcons[id];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  if ("glyph" in art) {
    const G = art.glyph;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(G, { "data-os": id, "data-variant": variant, width: size, height: size, className: (0, import_cn.cn)("shrink-0 text-muted", className), ...a11y });
  }
  const brand = variant === "brand";
  const themed = !brand || luminance(art.hex) < 0.06;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "data-os": id,
      "data-variant": variant,
      width: size,
      height: size,
      className: (0, import_cn.cn)("shrink-0", brand ? themed ? "text-fg" : void 0 : "text-muted", className),
      style: brand && !themed ? { color: `#${art.hex}` } : void 0,
      ...a11y,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: art.path })
    }
  );
}
function VmOsIcon({ os, size = 16, variant = "brand", state, overlay, label, className }) {
  const { t } = (0, import_i18n.useLaf)();
  const stateText = [state, overlay].filter((x) => !!x).map((x) => t[import_object_icon.objectStateMeta[x].text]).join(", ");
  const name = [label, stateText].filter(Boolean).join(", ");
  const meta = state ? import_object_icon.objectStateMeta[state] : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "span",
    {
      "data-state": state,
      "data-overlay": overlay,
      role: name ? "img" : void 0,
      "aria-label": name || void 0,
      "aria-hidden": name ? void 0 : true,
      className: (0, import_cn.cn)("relative inline-flex shrink-0 items-center justify-center", className),
      style: { width: size, height: size },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OsIcon, { os, size, variant, className: meta?.base === "dim" ? "opacity-70" : meta?.base === "faded" ? "opacity-50" : void 0 }),
        state && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_object_icon.StateBadge, { state, px: size, className: "-end-1 -bottom-1" }),
        overlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_object_icon.StateBadge, { state: overlay, px: size, className: "-end-1 -top-1" })
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  OsIcon,
  VmOsIcon,
  resolveOsId
});
//# sourceMappingURL=os-icon.cjs.map