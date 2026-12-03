"use strict";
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
var storage_glyphs_exports = {};
__export(storage_glyphs_exports, {
  DiskArrayGlyph: () => DiskArrayGlyph,
  FirewallGlyph: () => FirewallGlyph,
  HddGlyph: () => HddGlyph,
  IscsiGlyph: () => IscsiGlyph,
  LoadBalancerGlyph: () => LoadBalancerGlyph,
  LunGlyph: () => LunGlyph,
  NasGlyph: () => NasGlyph,
  NfsGlyph: () => NfsGlyph,
  NvmeGlyph: () => NvmeGlyph,
  RaidGlyph: () => RaidGlyph,
  RouterGlyph: () => RouterGlyph,
  SanGlyph: () => SanGlyph,
  SsdGlyph: () => SsdGlyph,
  UplinkGlyph: () => UplinkGlyph,
  VSwitchGlyph: () => VSwitchGlyph,
  VdiskGlyph: () => VdiskGlyph,
  VlanGlyph: () => VlanGlyph,
  VnicGlyph: () => VnicGlyph,
  VolumeGlyph: () => VolumeGlyph,
  VpnGlyph: () => VpnGlyph
});
module.exports = __toCommonJS(storage_glyphs_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_object_glyphs = require("./object-glyphs.cjs");
const DASH = "3 2.2";
const CYL = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "12", cy: "5.5", rx: "8", ry: "3" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" })
] });
const SsdGlyph = (0, import_object_glyphs.glyph)(
  "SsdGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "5", width: "19", height: "14", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "6.5", y: "9", width: "6", height: "6", rx: "1", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17 9.5h.01M17 14.5h.01" })
  ] })
);
const HddGlyph = (0, import_object_glyphs.glyph)(
  "HddGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "3.5", width: "18", height: "17", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11.5", r: "4.5", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 11.5h.01M17.5 17h.01M15 14.5l2.5 2.5" })
  ] })
);
const NvmeGlyph = (0, import_object_glyphs.glyph)(
  "NvmeGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "5", y: "6.5", width: "16.5", height: "11", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 9.5v5M13.5 9.5l-3 3h4l-3 3" })
  ] })
);
const IscsiGlyph = (0, import_object_glyphs.glyph)(
  "IscsiGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "12", cy: "5", rx: "6", ry: "2.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 5v6c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2V5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 13.2V17M4.5 17h15M4.5 17v3.5M12 17v3.5M19.5 17v3.5" })
  ] })
);
const SanGlyph = (0, import_object_glyphs.glyph)(
  "SanGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "2.5", width: "6", height: "5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "15.5", y: "2.5", width: "6", height: "5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "7", y: "10", width: "10", height: "4", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "17.5", width: "16", height: "4", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.5 7.5V12H7M18.5 7.5V12H17M12 14v3.5M7.5 19.5h.01" })
  ] })
);
const NasGlyph = (0, import_object_glyphs.glyph)(
  "NasGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3", width: "19", height: "18", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v18M7.25 7v5M16.75 7v5M7.25 17.5h.01M16.75 17.5h.01" })
  ] })
);
const NfsGlyph = (0, import_object_glyphs.glyph)(
  "NfsGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 10v3M8 17v-4h8v4", strokeWidth: "1.5" })
  ] })
);
const VdiskGlyph = (0, import_object_glyphs.glyph)(
  "VdiskGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { strokeDasharray: DASH, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "12", cy: "5.5", rx: "8", ry: "3" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 10.6 15 12.3v3.4L12 17.4 9 15.7v-3.4zM12 14l3-1.7M12 14l-3-1.7M12 14v3.4", strokeWidth: "1.5" })
  ] })
);
const DiskArrayGlyph = (0, import_object_glyphs.glyph)(
  "DiskArrayGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3", width: "19", height: "8", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "13", width: "19", height: "8", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 6v2M10 6v2M13.5 6v2M17 6v2M6.5 16v2M10 16v2M13.5 16v2M17 16v2", strokeWidth: "1.5" })
  ] })
);
const LunGlyph = (0, import_object_glyphs.glyph)(
  "LunGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "3.5", width: "18", height: "17", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 9.2h18M3 14.8h18" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 12h.01M11 12h6" })
  ] })
);
const VolumeGlyph = (0, import_object_glyphs.glyph)(
  "VolumeGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    CYL,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" })
  ] })
);
function drives(n, top, height) {
  const gap = n === 2 ? 3 : 2;
  const w = (19 - gap * (n - 1)) / n;
  return Array.from({ length: n }, (_, i) => ({ x: 2.5 + i * (w + gap), w })).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: d.x, y: top, width: d.w, height, rx: "1" }, d.x));
}
const RAID_DRAWINGS = {
  default: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(3, 4, 16),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.5 16.5h.01M12 16.5h.01M18.5 16.5h.01" })
  ] }),
  0: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(2, 4, 16),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 9h6M13 9h6M5 13h6M13 13h6", strokeWidth: "1.5" })
  ] }),
  1: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(2, 3, 12),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 15v5.5h11V15M12 20.5V23", strokeWidth: "1.5" })
  ] }),
  5: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(3, 4, 16),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.5 8h.01M12 12h.01M18.5 16h.01" })
  ] }),
  6: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(4, 4, 16),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 8h.01M9.5 11h.01M14.5 14h.01M19.5 17h.01M4.5 17h.01M19.5 8h.01", strokeWidth: "1.5" })
  ] }),
  10: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    drives(4, 7, 14),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 4.5h6v2.5M13.5 7V4.5h6", strokeWidth: "1.5" })
  ] })
};
const RaidGlyph = ({ level, strokeWidth = 2, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "data-raid-level": level, ...props, children: RAID_DRAWINGS[level ?? "default"] });
RaidGlyph.displayName = "RaidGlyph";
const VSwitchGlyph = (0, import_object_glyphs.glyph)(
  "VSwitchGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "8.5", width: "19", height: "7", rx: "1.5", strokeDasharray: DASH }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 12h.01M10 12h.01M14 12h.01M17.5 12h.01" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 8.5v-5M12 8.5v-5M17 8.5v-5M12 15.5v5" })
  ] })
);
const VnicGlyph = (0, import_object_glyphs.glyph)(
  "VnicGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3.5", y: "3.5", width: "17", height: "12", rx: "1.5", strokeDasharray: DASH }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8", y: "7", width: "8", height: "4.5", rx: ".75", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.5 15.5v5M12 15.5v5M16.5 15.5v5" })
  ] })
);
const VlanGlyph = (0, import_object_glyphs.glyph)(
  "VlanGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 12H7M7 12l4-6.5h8M7 12h12M7 12l4 6.5h8" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21.5 5.5h.01M21.5 12h.01M21.5 18.5h.01" })
  ] })
);
const FirewallGlyph = (0, import_object_glyphs.glyph)(
  "FirewallGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "3.5", width: "18", height: "17", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 9.2h18M3 14.8h18M12 3.5v5.7M7.5 9.2v5.6M16.5 9.2v5.6M12 14.8v5.7" })
  ] })
);
const LoadBalancerGlyph = (0, import_object_glyphs.glyph)(
  "LoadBalancerGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8.5", y: "2.5", width: "7", height: "4.5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7v3.5M5 14V10.5h14V14" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "14", width: "5", height: "5.5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9.5", y: "14", width: "5", height: "5.5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "16.5", y: "14", width: "5", height: "5.5", rx: "1" })
  ] })
);
const RouterGlyph = (0, import_object_glyphs.glyph)(
  "RouterGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "2.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 9.5V3M9.5 5.5 12 3l2.5 2.5M12 14.5V21M9.5 18.5 12 21l2.5-2.5M9.5 12H3M5.5 9.5 3 12l2.5 2.5M14.5 12H21M18.5 9.5 21 12l-2.5 2.5" })
  ] })
);
const UplinkGlyph = (0, import_object_glyphs.glyph)(
  "UplinkGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 13.5V3M7.5 7.5 12 3l4.5 4.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3.5", y: "14.5", width: "17", height: "6", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 17.5h.01M12 17.5h.01M16 17.5h.01" })
  ] })
);
const VpnGlyph = (0, import_object_glyphs.glyph)(
  "VpnGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "6", y: "11", width: "12", height: "9.5", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2M1.5 15.7H6M18 15.7h4.5" })
  ] })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DiskArrayGlyph,
  FirewallGlyph,
  HddGlyph,
  IscsiGlyph,
  LoadBalancerGlyph,
  LunGlyph,
  NasGlyph,
  NfsGlyph,
  NvmeGlyph,
  RaidGlyph,
  RouterGlyph,
  SanGlyph,
  SsdGlyph,
  UplinkGlyph,
  VSwitchGlyph,
  VdiskGlyph,
  VlanGlyph,
  VnicGlyph,
  VolumeGlyph,
  VpnGlyph
});
//# sourceMappingURL=storage-glyphs.cjs.map