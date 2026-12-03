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
var sync_exports = {};
__export(sync_exports, {
  ChartSyncProvider: () => ChartSyncProvider,
  useChartSync: () => useChartSync
});
module.exports = __toCommonJS(sync_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var React = __toESM(require("react"), 1);
const Ctx = React.createContext(null);
const EMPTY = { cursor: null, range: null };
function ChartSyncProvider({ children }) {
  const [groups, setGroups] = React.useState({});
  const actions = React.useMemo(
    () => ({
      setCursor: (g, cursor) => setGroups((s) => {
        const cur = s[g] ?? EMPTY;
        if (cursor === null ? !cur.cursor : cur.cursor?.t === cursor.t && cur.cursor.source === cursor.source) return s;
        return { ...s, [g]: { ...cur, cursor } };
      }),
      setRange: (g, range) => setGroups((s) => {
        const cur = s[g] ?? EMPTY;
        if (cur.range?.from === range?.from && cur.range?.to === range?.to) return s;
        return { ...s, [g]: { ...cur, range } };
      })
    }),
    []
  );
  const value = React.useMemo(() => ({ groups, ...actions }), [groups, actions]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, { value, children });
}
function useChartSync(group = "default") {
  const ctx = React.useContext(Ctx);
  const id = React.useId();
  const g = group === false ? null : group;
  const state = (ctx && g !== null ? ctx.groups[g] : void 0) ?? EMPTY;
  const { setCursor, setRange } = ctx ?? { setCursor: void 0, setRange: void 0 };
  const publishCursor = React.useCallback((t) => g !== null && setCursor?.(g, t === null ? null : { t, source: id }), [g, id, setCursor]);
  const publishRange = React.useCallback((r) => g !== null && setRange?.(g, r), [g, setRange]);
  if (!ctx || g === null) return null;
  return {
    remoteCursor: state.cursor && state.cursor.source !== id ? state.cursor.t : null,
    range: state.range,
    publishCursor,
    publishRange
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ChartSyncProvider,
  useChartSync
});
//# sourceMappingURL=sync.cjs.map