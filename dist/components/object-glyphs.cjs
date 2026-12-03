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
var object_glyphs_exports = {};
__export(object_glyphs_exports, {
  ClusterGlyph: () => ClusterGlyph,
  DatacenterGlyph: () => DatacenterGlyph,
  ServerGlyph: () => ServerGlyph,
  TemplateGlyph: () => TemplateGlyph,
  VmGlyph: () => VmGlyph,
  glyph: () => glyph
});
module.exports = __toCommonJS(object_glyphs_exports);
var import_jsx_runtime = require("react/jsx-runtime");
function glyph(name, children) {
  const G = ({ strokeWidth = 2, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", ...props, children });
  G.displayName = name;
  return G;
}
const VM_CUBE = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 6.6 15 8.3v3.4L12 13.4 9 11.7V8.3zM12 10 15 8.3M12 10 9 8.3M12 10v3.4", strokeWidth: "1.5" });
const VmGlyph = glyph(
  "VmGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3.5", width: "19", height: "13", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 20.5h7M12 16.5v4" }),
    VM_CUBE
  ] })
);
const TemplateGlyph = glyph(
  "TemplateGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3.5", width: "19", height: "13", rx: "1.5", strokeDasharray: "3 2.2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 20.5h7M12 16.5v4" }),
    VM_CUBE
  ] })
);
const ServerGlyph = glyph(
  "ServerGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "5", y: "2.5", width: "14", height: "19", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 7h7M8.5 11h7", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 17h.01M12 17h3.5" })
  ] })
);
const ClusterGlyph = glyph(
  "ClusterGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "2", y: "6", width: "6", height: "15.5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "9", y: "2.5", width: "6", height: "19", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "16", y: "6", width: "6", height: "15.5", rx: "1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 9.5h.01M12 6h.01M19 9.5h.01M5 17.5h.01M12 17.5h.01M19 17.5h.01" })
  ] })
);
const DatacenterGlyph = glyph(
  "DatacenterGlyph",
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 21.5v-15L12 2.5l8.5 4v15M2 21.5h20" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "7.5", y: "9", width: "9", height: "4", rx: ".75", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "7.5", y: "15", width: "9", height: "4", rx: ".75", strokeWidth: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 11h.01M10 17h.01" })
  ] })
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ClusterGlyph,
  DatacenterGlyph,
  ServerGlyph,
  TemplateGlyph,
  VmGlyph,
  glyph
});
//# sourceMappingURL=object-glyphs.cjs.map