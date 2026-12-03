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
var chart_motion_exports = {};
__export(chart_motion_exports, {
  easeOut: () => easeOut,
  entryAnim: () => entryAnim,
  motionVars: () => motionVars,
  tweenClass: () => tweenClass,
  useChartMotion: () => useChartMotion,
  usePrefersReducedMotion: () => usePrefersReducedMotion,
  useTweenProgress: () => useTweenProgress,
  useTweenedNumbers: () => useTweenedNumbers
});
module.exports = __toCommonJS(chart_motion_exports);
var React = __toESM(require("react"), 1);
const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(cb) {
  const m = typeof window !== "undefined" ? window.matchMedia?.(QUERY) : void 0;
  m?.addEventListener?.("change", cb);
  return () => m?.removeEventListener?.("change", cb);
}
function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribe,
    () => typeof window !== "undefined" && !!window.matchMedia?.(QUERY)?.matches,
    () => false
  );
}
function useChartMotion(animate = true) {
  const reduced = usePrefersReducedMotion();
  const o = typeof animate === "object" ? animate : {};
  const { duration = 600, easing = "cubic-bezier(0.2, 0.7, 0.2, 1)", stagger = 40 } = o;
  const enabled = animate !== false && !reduced;
  return React.useMemo(() => ({ enabled, duration, easing, stagger }), [enabled, duration, easing, stagger]);
}
function motionVars(m) {
  return m.enabled ? { "--laf-dur": `${m.duration}ms`, "--laf-ease": m.easing } : void 0;
}
function entryAnim(m, kind, i = 0) {
  if (!m.enabled) return {};
  return { className: `laf-anim laf-anim-${kind}`, style: { "--laf-delay": `${Math.min(i * m.stagger, 800)}ms` } };
}
const tweenClass = (m) => m.enabled ? "laf-tween" : void 0;
const easeOut = (t) => 1 - (1 - t) ** 3;
function useTweenProgress(sig, m) {
  const [state, setState] = React.useState({ sig, p: 1 });
  let p = state.p;
  if (state.sig !== sig) {
    p = m.enabled ? 0 : 1;
    setState({ sig, p });
  }
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!m.enabled || typeof requestAnimationFrame === "undefined") return;
    const dur = Math.max(1, m.duration * 0.6);
    const start = performance.now();
    let id = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setState((s) => s.sig === sig ? { sig, p: easeOut(t) } : s);
      if (t < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [sig, m.enabled, m.duration]);
  return m.enabled ? p : 1;
}
function useTweenedNumbers(target, m) {
  const key = target.join(",");
  const [cur, setCur] = React.useState(target);
  const curRef = React.useRef(target);
  React.useEffect(() => {
    const to = key === "" ? [] : key.split(",").map(Number);
    const from = curRef.current;
    if (!m.enabled || from.length !== to.length || typeof requestAnimationFrame === "undefined") {
      curRef.current = to;
      setCur(to);
      return;
    }
    const dur = Math.max(1, m.duration * 0.6);
    const start = performance.now();
    let id = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = easeOut(t);
      const next = to.map((v, i) => from[i] + (v - from[i]) * e);
      curRef.current = next;
      setCur(next);
      if (t < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [key, m.enabled, m.duration]);
  return m.enabled && cur.length === target.length ? cur : target;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  easeOut,
  entryAnim,
  motionVars,
  tweenClass,
  useChartMotion,
  usePrefersReducedMotion,
  useTweenProgress,
  useTweenedNumbers
});
//# sourceMappingURL=chart-motion.cjs.map