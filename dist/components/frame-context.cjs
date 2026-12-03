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
var frame_context_exports = {};
__export(frame_context_exports, {
  AppFrameContext: () => AppFrameContext,
  NARROW_QUERY: () => NARROW_QUERY,
  readStored: () => readStored,
  useAppFrame: () => useAppFrame,
  useAppFrameLabels: () => useAppFrameLabels,
  useMediaQuery: () => useMediaQuery,
  writeStored: () => writeStored
});
module.exports = __toCommonJS(frame_context_exports);
var React = __toESM(require("react"), 1);
var import_i18n = require("../i18n.cjs");
var import_ui = require("../messages/ui.en.cjs");
const lafDefaults = { ui: import_ui.uiEn };
function useAppFrameLabels(labels) {
  const ui = (0, import_i18n.useLafDefaults)(lafDefaults).t.components.ui.appFrame;
  return React.useMemo(() => ({ ...ui, ...labels }), [ui, labels]);
}
const NARROW_QUERY = "(max-width: 859px)";
function useMediaQuery(query) {
  return React.useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {
      };
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => typeof window !== "undefined" && !!window.matchMedia ? window.matchMedia(query).matches : false,
    () => false
  );
}
function readStored(key) {
  if (!key || typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStored(key, value) {
  if (!key || typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}
const noop = () => {
};
const AppFrameContext = React.createContext({
  active: false,
  isMobile: false,
  sidebarOpen: true,
  setSidebarOpen: noop,
  toggleSidebar: noop,
  rail: false,
  sidebarId: "",
  mainId: "",
  navigated: noop
});
function useAppFrame() {
  return React.useContext(AppFrameContext);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AppFrameContext,
  NARROW_QUERY,
  readStored,
  useAppFrame,
  useAppFrameLabels,
  useMediaQuery,
  writeStored
});
//# sourceMappingURL=frame-context.cjs.map