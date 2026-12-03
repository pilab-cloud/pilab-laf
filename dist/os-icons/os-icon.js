"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { cn } from "../cn.js";
import { useLaf } from "../i18n.js";
import { objectStateMeta, StateBadge } from "../components/object-icon.js";
import { guestOsToId } from "./guest.js";
import { osIcons } from "./registry.js";
function resolveOsId(os) {
  return os && Object.prototype.hasOwnProperty.call(osIcons, os) ? os : guestOsToId(os);
}
function luminance(hex) {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function OsIcon({ os, size = 16, variant = "brand", label, className }) {
  const id = resolveOsId(os);
  const { art } = osIcons[id];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  if ("glyph" in art) {
    const G = art.glyph;
    return /* @__PURE__ */ jsx(G, { "data-os": id, "data-variant": variant, width: size, height: size, className: cn("shrink-0 text-muted", className), ...a11y });
  }
  const brand = variant === "brand";
  const themed = !brand || luminance(art.hex) < 0.06;
  return /* @__PURE__ */ jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "data-os": id,
      "data-variant": variant,
      width: size,
      height: size,
      className: cn("shrink-0", brand ? themed ? "text-fg" : void 0 : "text-muted", className),
      style: brand && !themed ? { color: `#${art.hex}` } : void 0,
      ...a11y,
      children: /* @__PURE__ */ jsx("path", { d: art.path })
    }
  );
}
function VmOsIcon({ os, size = 16, variant = "brand", state, overlay, label, className }) {
  const { t } = useLaf();
  const stateText = [state, overlay].filter((x) => !!x).map((x) => t[objectStateMeta[x].text]).join(", ");
  const name = [label, stateText].filter(Boolean).join(", ");
  const meta = state ? objectStateMeta[state] : void 0;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      "data-state": state,
      "data-overlay": overlay,
      role: name ? "img" : void 0,
      "aria-label": name || void 0,
      "aria-hidden": name ? void 0 : true,
      className: cn("relative inline-flex shrink-0 items-center justify-center", className),
      style: { width: size, height: size },
      children: [
        /* @__PURE__ */ jsx(OsIcon, { os, size, variant, className: meta?.base === "dim" ? "opacity-70" : meta?.base === "faded" ? "opacity-50" : void 0 }),
        state && /* @__PURE__ */ jsx(StateBadge, { state, px: size, className: "-end-1 -bottom-1" }),
        overlay && /* @__PURE__ */ jsx(StateBadge, { state: overlay, px: size, className: "-end-1 -top-1" })
      ]
    }
  );
}
export {
  OsIcon,
  VmOsIcon,
  resolveOsId
};
//# sourceMappingURL=os-icon.js.map