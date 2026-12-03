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
var live_exports = {};
__export(live_exports, {
  trimWindow: () => trimWindow,
  useFrozen: () => useFrozen,
  useLiveSeries: () => useLiveSeries
});
module.exports = __toCommonJS(live_exports);
var React = __toESM(require("react"), 1);
var import_chart_motion = require("./chart-motion.cjs");
function trimWindow(points, { windowMs = 6e4, maxPoints = 600 } = {}) {
  if (!points.length) return points;
  const min = points[points.length - 1][0] - windowMs;
  let i = 0;
  while (i < points.length - 1 && points[i][0] < min) i++;
  const out = i ? points.slice(i) : points;
  return out.length > maxPoints ? out.slice(out.length - maxPoints) : out;
}
function useLiveSeries(meta, options = {}) {
  const { windowMs = 6e4, maxPoints = 600 } = options;
  const reduced = (0, import_chart_motion.usePrefersReducedMotion)();
  const buf = React.useRef(/* @__PURE__ */ new Map());
  const timer = React.useRef(null);
  const [tick, setTick] = React.useState(0);
  const flush = React.useCallback(() => {
    if (timer.current) return;
    const run = () => {
      timer.current = null;
      setTick((n) => n + 1);
    };
    if (reduced) timer.current = setTimeout(run, 1e3);
    else run();
  }, [reduced]);
  React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);
  const push = React.useCallback(
    (values, t = Date.now()) => {
      for (const [id, v] of Object.entries(values)) buf.current.set(id, trimWindow([...buf.current.get(id) ?? [], [t, v]], { windowMs, maxPoints }));
      flush();
    },
    [windowMs, maxPoints, flush]
  );
  const clear = React.useCallback(() => {
    buf.current.clear();
    setTick((n) => n + 1);
  }, []);
  const metaKey = meta.map((m) => `${m.id}|${m.name}|${m.unit}`).join();
  const series = React.useMemo(
    () => meta.map((m) => ({ ...m, points: buf.current.get(m.id) ?? [] })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [metaKey, tick]
  );
  return { series, push, clear, windowMs, maxPoints };
}
function useFrozen(value, frozen) {
  const held = React.useRef(value);
  if (!frozen) held.current = value;
  return held.current;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  trimWindow,
  useFrozen,
  useLiveSeries
});
//# sourceMappingURL=live.cjs.map