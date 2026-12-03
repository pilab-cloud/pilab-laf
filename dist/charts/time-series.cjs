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
var time_series_exports = {};
__export(time_series_exports, {
  SERIES_DASH: () => SERIES_DASH,
  SERIES_TONES: () => SERIES_TONES,
  TimeSeriesChart: () => TimeSeriesChart,
  formatUnit: () => formatUnit
});
module.exports = __toCommonJS(time_series_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_axis = require("@visx/axis");
var import_group = require("@visx/group");
var import_scale = require("@visx/scale");
var import_shape = require("@visx/shape");
var React = __toESM(require("react"), 1);
var import_cn = require("../cn.cjs");
var import_i18n = require("../i18n.cjs");
var import_charts = require("../messages/charts.en.cjs");
var import_utils = require("../utils.cjs");
var import_chart_motion = require("./chart-motion.cjs");
var import_chart_tooltip = require("./chart-tooltip.cjs");
var import_live = require("./live.cjs");
var import_lttb = require("./lttb.cjs");
var import_sync = require("./sync.cjs");
var import_zoom = require("./zoom.cjs");
const lafDefaults = { charts: import_charts.chartsEn };
const useLaf = () => (0, import_i18n.useLafDefaults)(lafDefaults);
const SERIES_TONES = ["text-primary", "text-ok", "text-warn", "text-danger"];
const SERIES_DASH = [void 0, "4 2", "1 3", "6 2 1 2"];
const MARGIN = { top: 8, bottom: 24, left: 56, right: 12, right2: 56 };
function formatUnit(f, unit, v) {
  const r = (n) => Math.round(n * 10) / 10;
  switch (unit) {
    case "%":
      return `${r(v)}%`;
    case "bytes":
      return f.bytes(v, { base: 1024 });
    case "bitrate":
      return f.bitrate(v);
    case "hz":
      return f.frequency(v);
    case "ms":
      return Math.abs(v) < 1e3 ? `${r(v)} ms` : f.duration(v);
    default:
      return Number.isInteger(v) ? String(v) : String(r(v));
  }
}
function useWidth(fixed) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(640);
  React.useEffect(() => {
    const el = ref.current;
    if (fixed !== void 0 || !el || typeof ResizeObserver === "undefined") return;
    const apply = () => el.clientWidth > 0 && setW(el.clientWidth);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixed]);
  return [ref, fixed ?? w];
}
function nearest(points, t) {
  let lo = 0;
  let hi = points.length - 1;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (points[mid][0] < t) lo = mid + 1;
    else hi = mid;
  }
  if (lo > 0 && Math.abs(points[lo - 1][0] - t) <= Math.abs(points[lo][0] - t)) return lo - 1;
  return lo;
}
function TimeSeriesChart({
  series: seriesProp,
  type = "line",
  range: rangeProp,
  onRangeChange,
  thresholds = [],
  hiddenSeries: hiddenProp,
  onHiddenSeriesChange,
  loading,
  legend = true,
  label,
  height = 240,
  width: widthProp,
  maxTableRows = 200,
  animate,
  tooltip = true,
  syncGroup,
  wheelZoom,
  live,
  labels: labelsProp,
  className
}) {
  const { format, locale, timeZone, t: laf } = useLaf();
  const l = { ...laf.components.charts.timeSeries, ...laf.components.charts.interactive, ...labelsProp };
  const uid = React.useId();
  const [wrap, width] = useWidth(widthProp);
  const [hidden, setHidden] = (0, import_utils.useControllableState)({ value: hiddenProp, defaultValue: [], onChange: onHiddenSeriesChange });
  const sync = (0, import_sync.useChartSync)(syncGroup);
  const [zoom, setZoom] = (0, import_utils.useControllableState)({
    value: rangeProp ?? (sync ? sync.range : void 0),
    defaultValue: null,
    onChange: (r) => {
      if (r) onRangeChange?.(r);
      sync?.publishRange(r);
    }
  });
  const liveOn = !!live;
  const windowMs = (typeof live === "object" ? live.windowMs : void 0) ?? 6e4;
  const [holding, setHolding] = React.useState(false);
  const [manualPause, setManualPause] = React.useState(false);
  const stickyPause = liveOn && (manualPause || zoom !== null);
  const paused = liveOn && (stickyPause || holding);
  const series = (0, import_live.useFrozen)(seriesProp, paused);
  const [localCursor, setCursor] = React.useState(null);
  const [sel, setSel] = React.useState(null);
  const [kbd, setKbd] = React.useState(false);
  const [showTable, setShowTable] = React.useState(false);
  const drag = React.useRef(null);
  const touches = React.useRef(/* @__PURE__ */ new Map());
  const pinch = React.useRef(null);
  const published = React.useRef(false);
  const anchor = React.useRef(null);
  const svgRef = React.useRef(null);
  const motion = (0, import_chart_motion.useChartMotion)(animate);
  const [legendEmph, setLegendEmph] = React.useState(null);
  const [ptrY, setPtrY] = React.useState(null);
  const tipId = `${uid}-tip`;
  (0, import_chart_tooltip.useTooltipDismiss)(localCursor !== null, wrap, () => (setCursor(null), setPtrY(null)));
  const sig = React.useMemo(
    () => `${type}|${hidden.join()}|${zoom?.from}-${zoom?.to}|${series.map((s) => `${s.id}:${s.points.length}:${s.points.reduce((a, p) => a + (p[1] ?? 0) * (p[0] % 97 + 1), 0)}`).join()}`,
    [series, hidden, zoom, type]
  );
  const tweenProgress = (0, import_chart_motion.useTweenProgress)(sig, motion);
  const progress = liveOn ? 1 : tweenProgress;
  const settled = React.useRef(/* @__PURE__ */ new Map());
  const fromPx = React.useRef(/* @__PURE__ */ new Map());
  const lastSig = React.useRef(sig);
  if (lastSig.current !== sig) {
    fromPx.current = settled.current;
    lastSig.current = sig;
  }
  const rendered = /* @__PURE__ */ new Map();
  const lerp = (id, to) => {
    const f = fromPx.current.get(id);
    const out = progress < 1 && f && f.length === to.length ? to.map((v, i) => f[i] + (v - f[i]) * progress) : to;
    rendered.set(id, out);
    return out;
  };
  React.useLayoutEffect(() => {
    settled.current = rendered;
  });
  const full = React.useMemo(() => {
    let from = Infinity;
    let to = -Infinity;
    for (const s of series) {
      for (const [t] of s.points) {
        if (t < from) from = t;
        if (t > to) to = t;
      }
    }
    return from <= to ? { from, to: to === from ? to + 1 : to } : null;
  }, [series]);
  const liveDomain = liveOn && !paused && full ? { from: Math.max(full.from, full.to - windowMs), to: full.to } : null;
  const domain = zoom ?? liveDomain ?? full;
  const remote = sync?.remoteCursor ?? null;
  const cursor = localCursor ?? (remote !== null && domain && remote >= domain.from && remote <= domain.to ? remote : null);
  React.useEffect(() => {
    if (localCursor === null && !published.current) return;
    published.current = localCursor !== null;
    sync?.publishCursor(localCursor);
  }, [localCursor, sync?.publishCursor]);
  const syncRef = React.useRef(sync);
  syncRef.current = sync;
  React.useEffect(() => () => void (published.current && syncRef.current?.publishCursor(null)), []);
  const zoomed = !!zoom && !!full && (zoom.from > full.from || zoom.to < full.to);
  const shown = React.useMemo(() => series.filter((s) => !hidden.includes(s.id)), [series, hidden]);
  const stacked = type === "stacked-area";
  const units = React.useMemo(() => {
    const u = [];
    for (const s of shown) if (!u.includes(s.unit)) u.push(s.unit);
    return stacked ? u.slice(0, 1) : u;
  }, [shown, stacked]);
  const axisOf = (u) => stacked ? 0 : Math.min(Math.max(units.indexOf(u), 0), 1);
  const dual = !stacked && units.length > 1;
  const innerW = Math.max(width - MARGIN.left - (dual ? MARGIN.right2 : MARGIN.right), 10);
  const innerH = Math.max(height - MARGIN.top - MARGIN.bottom, 10);
  const visible = React.useMemo(
    () => shown.map((s) => domain ? s.points.filter(([t]) => t >= domain.from && t <= domain.to) : s.points),
    [shown, domain]
  );
  const stamps = React.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const pts of visible) for (const [t] of pts) set.add(t);
    return [...set].sort((a, b) => a - b);
  }, [visible]);
  const lookups = React.useMemo(() => visible.map((pts) => new Map(pts)), [visible]);
  const stackedRows = React.useMemo(() => {
    if (!stacked) return null;
    const step = Math.max(1, Math.ceil(stamps.length / (innerW * 2)));
    const ts = stamps.filter((_, i) => i % step === 0 || i === stamps.length - 1);
    return ts.map((t) => {
      let acc = 0;
      const layers = lookups.map((m) => {
        const y0 = acc;
        acc += m.get(t) ?? 0;
        return [y0, acc];
      });
      return { t, layers };
    });
  }, [stacked, stamps, lookups, innerW]);
  const lines = React.useMemo(() => stacked ? [] : visible.map((pts) => (0, import_lttb.downsample)(pts, Math.max(Math.floor(innerW), 3))), [stacked, visible, innerW]);
  const x = React.useMemo(() => (0, import_scale.scaleLinear)({ domain: [domain?.from ?? 0, domain?.to ?? 1], range: [0, innerW] }), [domain, innerW]);
  const ys = React.useMemo(() => {
    return [0, 1].map((axis) => {
      let min = Infinity;
      let max = -Infinity;
      shown.forEach((s, i) => {
        if (axisOf(s.unit) !== axis) return;
        if (stacked) {
          for (const row of stackedRows ?? []) max = Math.max(max, row.layers[i][1]);
          min = Math.min(min, 0);
        } else for (const [, v] of visible[i]) if (v !== null) min = Math.min(min, v), max = Math.max(max, v);
      });
      if (axis === 0) for (const th of thresholds) min = Math.min(min, th.value), max = Math.max(max, th.value);
      if (!Number.isFinite(max)) min = 0, max = 1;
      const lo = Math.min(min, 0);
      const hi = max <= lo ? lo + 1 : max + (max - lo) * 0.05;
      return (0, import_scale.scaleLinear)({ domain: [lo, hi], range: [innerH, 0], nice: true });
    });
  }, [shown, visible, stackedRows, thresholds, innerH, type, stacked, units]);
  const tickT = React.useMemo(() => {
    const span = domain ? domain.to - domain.from : 0;
    const dtf = new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      ...span > 2 * 864e5 ? { month: "short", day: "numeric" } : span < 12e4 ? { second: "2-digit" } : {}
    });
    return (v) => dtf.format(v);
  }, [domain, locale, timeZone]);
  const fullT = React.useMemo(() => {
    const dtf = new Intl.DateTimeFormat(locale, { timeZone, dateStyle: "medium", timeStyle: "medium" });
    return (v) => dtf.format(v);
  }, [locale, timeZone]);
  const clampT = (px) => domain ? Math.min(domain.to, Math.max(domain.from, x.invert(px))) : 0;
  const localX = (e) => {
    const rect = svgRef.current?.getBoundingClientRect();
    return e.clientX - (rect?.left ?? 0) - MARGIN.left;
  };
  const localY = (e) => e.clientY - (svgRef.current?.getBoundingClientRect().top ?? 0) - MARGIN.top;
  const applySel = (r) => {
    if (r && r.to > r.from) setZoom({ from: r.from, to: r.to });
    setSel(null);
    anchor.current = null;
  };
  const latest = React.useRef({ domain, full, x, setZoom });
  latest.current = { domain, full, x, setZoom };
  React.useEffect(() => {
    const el = svgRef.current;
    if (!wheelZoom || !el) return;
    const onWheel = (e) => {
      const { domain: d, full: f, x: sx } = latest.current;
      if (!d || !f) return;
      e.preventDefault();
      const px = e.clientX - el.getBoundingClientRect().left - MARGIN.left;
      latest.current.setZoom((0, import_zoom.zoomAt)(d, f, Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 2e-3)), sx.invert(px)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });
  const onPointerDown = (e) => {
    if (!domain || e.button > 0) return;
    const px = localX(e);
    if (wheelZoom && e.pointerType === "touch") {
      touches.current.set(e.pointerId, e.clientX);
      if (touches.current.size === 2) {
        const [a, b] = [...touches.current.values()];
        pinch.current = { dist: Math.max(Math.abs(a - b), 1), range: domain };
        drag.current = null;
        setSel(null);
        return;
      }
    }
    const panning = !!full && (e.shiftKey || e.pointerType === "touch" && zoomed);
    drag.current = { anchor: clampT(px), moved: false, pan: panning ? { x0: px, range: domain } : void 0 };
    setCursor(clampT(px));
    setPtrY(localY(e));
    setKbd(false);
    try {
      svgRef.current?.setPointerCapture?.(e.pointerId);
    } catch {
    }
  };
  const onPointerMove = (e) => {
    if (!domain || !stamps.length) return;
    if (touches.current.has(e.pointerId)) {
      touches.current.set(e.pointerId, e.clientX);
      const p = pinch.current;
      if (p && full && touches.current.size === 2) {
        const [a, b] = [...touches.current.values()];
        const mid = p.range.from + (p.range.to - p.range.from) * ((a + b) / 2 - (svgRef.current?.getBoundingClientRect().left ?? 0) - MARGIN.left) / innerW;
        setZoom((0, import_zoom.zoomAt)(p.range, full, p.dist / Math.max(Math.abs(a - b), 1), mid));
        return;
      }
    }
    const pan = drag.current?.pan;
    if (pan && full) {
      const dx = localX(e) - pan.x0;
      if (Math.abs(dx) > 3) drag.current.moved = true;
      if (drag.current.moved) setZoom((0, import_zoom.panBy)(pan.range, full, -dx / innerW * (pan.range.to - pan.range.from)));
      return;
    }
    const t = clampT(localX(e));
    setCursor(t);
    setPtrY(localY(e));
    setKbd(false);
    const d = drag.current;
    if (d) {
      if (Math.abs(x(t) - x(d.anchor)) > 3) d.moved = true;
      if (d.moved) setSel({ from: Math.min(d.anchor, t), to: Math.max(d.anchor, t) });
    }
  };
  const onPointerUp = (e) => {
    touches.current.delete(e.pointerId);
    if (touches.current.size < 2) pinch.current = null;
    const d = drag.current;
    drag.current = null;
    if (d?.pan) return;
    if (d?.moved && sel) applySel(sel);
    else setSel(null);
  };
  const onKeyDown = (e) => {
    if (!stamps.length) return;
    if (domain && full && !e.ctrlKey && !e.metaKey) {
      const key = e.key;
      let next = null;
      if (key === "+" || key === "=") next = (0, import_zoom.zoomAt)(domain, full, 0.5, cursor ?? void 0);
      else if (key === "-" || key === "_") next = (0, import_zoom.zoomAt)(domain, full, 2, cursor ?? void 0);
      else if (e.altKey && (key === "ArrowLeft" || key === "ArrowRight")) next = (0, import_zoom.panBy)(domain, full, (key === "ArrowLeft" ? -0.2 : 0.2) * (domain.to - domain.from));
      else if (e.altKey && key === "Home") {
        resetZoom();
        e.preventDefault();
        return;
      }
      if (next) {
        setZoom(next);
        e.preventDefault();
        return;
      }
    }
    const cur = cursor ?? stamps[0];
    const idx = nearest(stamps.map((t) => [t, 0]), cur);
    const go = (i) => {
      const t = stamps[Math.min(stamps.length - 1, Math.max(0, i))];
      if (e.shiftKey) {
        anchor.current ??= cur;
        setSel({ from: Math.min(anchor.current, t), to: Math.max(anchor.current, t) });
      }
      setCursor(t);
      setPtrY(null);
      setKbd(true);
      e.preventDefault();
    };
    if (e.key === "ArrowRight") go(cursor === null ? 0 : idx + 1);
    else if (e.key === "ArrowLeft") go(cursor === null ? stamps.length - 1 : idx - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(stamps.length - 1);
    else if (e.key === "Enter" && sel) {
      applySel(sel);
      e.preventDefault();
    } else if (e.key === "Escape") {
      setSel(null);
      setCursor(null);
      setPtrY(null);
      anchor.current = null;
    }
  };
  const onKeyUp = (e) => {
    if (e.key === "Shift") anchor.current = null;
  };
  function resetZoom() {
    setManualPause(false);
    if (liveOn) setZoom(null);
    else if (full) setZoom({ ...full });
    sync?.publishRange(null);
  }
  const toggle = (id) => setHidden(hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id]);
  const unitFor = (u) => (v) => formatUnit(format, u, v);
  const axisUnit = (axis) => units[axis] ?? units[0] ?? "count";
  const tip = React.useMemo(() => {
    if (cursor === null || !stamps.length) return null;
    const t = stamps[nearest(stamps.map((s) => [s, 0]), cursor)];
    const rows = shown.map((s, i) => {
      const pts = visible[i];
      let v = null;
      if (pts.length) {
        const p = pts[nearest(pts, t)];
        const tol = pts.length > 1 ? (pts[pts.length - 1][0] - pts[0][0]) / (pts.length - 1) : Infinity;
        v = Math.abs(p[0] - t) <= tol ? p[1] : null;
      }
      return { s, i, v };
    });
    return { t, rows };
  }, [cursor, stamps, shown, visible]);
  const nearestId = tip && ptrY !== null && !stacked ? tip.rows.reduce((best, r) => {
    if (r.v === null) return best;
    const d = Math.abs(ys[axisOf(r.s.unit)](r.v) - ptrY);
    return !best || d < best.d ? { id: r.s.id, d } : best;
  }, null)?.id : void 0;
  const emph = legendEmph ?? nearestId ?? null;
  const tipCtx = tip ? {
    point: { label: fullT(tip.t), x: tip.t },
    index: stamps.indexOf(tip.t),
    series: tip.rows.map((r) => ({ id: r.s.id, name: r.s.name, value: r.v, formatted: r.v === null ? "\u2013" : formatUnit(format, r.s.unit, r.v), tone: SERIES_TONES[series.indexOf(r.s) % 4] }))
  } : null;
  const tipOn = !!tipCtx && tooltip !== false;
  const tipText = tip ? `${fullT(tip.t)}: ${tip.rows.map((r) => `${r.s.name} ${r.v === null ? "\u2013" : formatUnit(format, r.s.unit, r.v)}`).join(", ")}` : "";
  const tableRows = stamps.length > maxTableRows ? stamps.filter((_, i) => i % Math.ceil(stamps.length / maxTableRows) === 0) : stamps;
  const tableId = `${uid}-table`;
  const hintId = `${uid}-hint`;
  const zoomHintId = `${uid}-zoomhint`;
  const empty = !loading && (!domain || series.every((s) => s.points.length === 0));
  const tipLeft = tip ? MARGIN.left + x(tip.t) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { "aria-label": label, "aria-busy": loading || void 0, "data-animate": motion.enabled ? "on" : "off", className: (0, import_cn.cn)("m-0 grid grid-cols-1 gap-2", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: wrap, className: "relative min-w-0", style: { height, ...(0, import_chart_motion.motionVars)(motion) }, children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-label": l.loading, className: "size-full animate-pulse rounded-sm bg-muted-bg" }) : empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid size-full place-items-center text-sm text-muted", children: l.noData }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "svg",
        {
          ref: svgRef,
          width,
          height,
          role: "img",
          "aria-label": label,
          "aria-describedby": tipOn ? `${hintId} ${zoomHintId} ${tipId}` : `${hintId} ${zoomHintId}`,
          tabIndex: 0,
          className: "touch-none text-muted select-none focus-visible:outline-2 focus-visible:outline-primary",
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel: onPointerUp,
          onDoubleClick: () => (zoomed || zoom !== null) && resetZoom(),
          onPointerEnter: (e) => e.pointerType !== "touch" && setHolding(true),
          onFocus: () => setHolding(true),
          onPointerLeave: (e) => {
            if (!drag.current && e.pointerType !== "touch") setCursor(null), setPtrY(null), setHolding(false);
          },
          onKeyDown,
          onKeyUp,
          onBlur: () => {
            setHolding(false);
            setKbd(false);
            anchor.current = null;
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_group.Group, { left: MARGIN.left, top: MARGIN.top, children: [
            ys[0].ticks(4).map((tv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: 0, x2: innerW, y1: ys[0](tv), y2: ys[0](tv), stroke: "var(--border)" }, tv)),
            thresholds.map((th) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "line",
              {
                "data-threshold": th.tone,
                x1: 0,
                x2: innerW,
                y1: ys[0](th.value),
                y2: ys[0](th.value),
                stroke: "currentColor",
                strokeDasharray: "6 3",
                className: th.tone === "danger" ? "text-danger" : "text-warn"
              },
              `${th.tone}-${th.value}`
            )),
            stacked ? shown.map((s, i) => {
              const rows = stackedRows ?? [];
              const lo = lerp(`${s.id}:lo`, rows.map((d) => ys[0](d.layers[i][0])));
              const hi = lerp(`${s.id}:hi`, rows.map((d) => ys[0](d.layers[i][1])));
              const enter = (0, import_chart_motion.entryAnim)(motion, "reveal", i);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_shape.Area,
                {
                  data: rows,
                  x: (d) => x(d.t),
                  y0: (_, k) => lo[k],
                  y1: (_, k) => hi[k],
                  fill: "currentColor",
                  fillOpacity: 0.45,
                  stroke: "currentColor",
                  className: (0, import_cn.cn)(SERIES_TONES[series.indexOf(s) % 4], (0, import_chart_motion.tweenClass)(motion), enter.className, emph !== null && emph !== s.id && "opacity-40"),
                  style: enter.style
                },
                s.id
              );
            }) : shown.map((s, i) => {
              const si = series.indexOf(s);
              const ys_ = ys[axisOf(s.unit)];
              const tone = SERIES_TONES[si % 4];
              const py = lerp(s.id, lines[i].map((d) => d[1] === null ? 0 : ys_(d[1])));
              const enter = (0, import_chart_motion.entryAnim)(motion, "reveal", i);
              const fade = (0, import_chart_motion.entryAnim)(motion, "fade", i);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { className: (0, import_cn.cn)(tone, (0, import_chart_motion.tweenClass)(motion), enter.className, emph !== null && emph !== s.id && "opacity-30"), style: enter.style, "data-series": s.id, children: [
                type === "area" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_shape.Area,
                  {
                    data: lines[i],
                    defined: (d) => d[1] !== null,
                    x: (d) => x(d[0]),
                    y0: ys_(Math.max(ys_.domain()[0], 0)),
                    y1: (_, k) => py[k],
                    fill: "currentColor",
                    fillOpacity: 0.15,
                    className: fade.className,
                    style: fade.style
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_shape.LinePath,
                  {
                    data: lines[i],
                    defined: (d) => d[1] !== null,
                    x: (d) => x(d[0]),
                    y: (_, k) => py[k],
                    stroke: "currentColor",
                    strokeWidth: emph === s.id ? 2.5 : 1.5,
                    strokeDasharray: SERIES_DASH[si % 4]
                  }
                )
              ] }, s.id);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisBottom, { top: innerH, scale: x, numTicks: Math.max(2, Math.floor(innerW / 90)), tickFormat: (v) => tickT(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { fill: "currentColor", fontSize: 10, textAnchor: "middle" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisLeft, { scale: ys[0], numTicks: 4, tickFormat: (v) => unitFor(axisUnit(0))(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { fill: "currentColor", fontSize: 10, textAnchor: "end", dy: "0.33em" } }),
            dual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_axis.AxisRight, { left: innerW, scale: ys[1], numTicks: 4, tickFormat: (v) => unitFor(axisUnit(1))(v), stroke: "var(--border-strong)", tickStroke: "var(--border-strong)", tickLabelProps: { fill: "currentColor", fontSize: 10, textAnchor: "start", dy: "0.33em" } }),
            sel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { "data-brush": true, x: x(sel.from), y: 0, width: Math.max(x(sel.to) - x(sel.from), 1), height: innerH, fill: "currentColor", fillOpacity: 0.15, className: "text-primary" }),
            tip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { pointerEvents: "none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: x(tip.t), x2: x(tip.t), y1: 0, y2: innerH, stroke: "var(--border-strong)" }),
              tip.rows.map(
                (r) => r.v !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: x(tip.t), cy: stacked ? ys[0](stackedRows?.find((row) => row.t === tip.t)?.layers[r.i]?.[1] ?? r.v) : ys[axisOf(r.s.unit)](r.v), r: 3, fill: "currentColor", className: SERIES_TONES[series.indexOf(r.s) % 4] }, r.s.id)
              )
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: hintId, className: "sr-only", children: l.keyboardHint }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { id: zoomHintId, className: "sr-only", children: l.zoomHint }),
      tipOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chart_tooltip.ChartTooltipFor, { option: tooltip, ctx: tipCtx, x: tipLeft, y: MARGIN.top + 4, id: tipId, container: wrap, placement: "side" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", "aria-live": "polite", children: kbd ? tipText : "" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted", children: [
      legend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": l.legend, className: "flex flex-wrap gap-x-3 gap-y-1", children: series.map((s, si) => {
        const on = !hidden.includes(s.id);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(React.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            "aria-pressed": on,
            onPointerEnter: () => setLegendEmph(s.id),
            onPointerLeave: () => setLegendEmph(null),
            onFocus: () => setLegendEmph(s.id),
            onBlur: () => setLegendEmph(null),
            onClick: () => toggle(s.id),
            className: (0, import_cn.cn)("inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-0 bg-transparent p-0 text-xs text-muted hover:text-fg", !on && "opacity-50 line-through"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "16", height: "4", "aria-hidden": true, className: SERIES_TONES[si % 4], children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "0", x2: "16", y1: "2", y2: "2", stroke: "currentColor", strokeWidth: "2", strokeDasharray: SERIES_DASH[si % 4] }) }),
              s.name
            ]
          }
        ) }, s.id);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ms-auto inline-flex items-center gap-3", children: [
        liveOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { "data-live": paused ? "paused" : "running", className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: (0, import_cn.cn)("size-2 rounded-full", paused ? "bg-muted" : "bg-ok") }),
          paused ? l.paused : l.live,
          stickyPause ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "cursor-pointer border-0 bg-transparent p-0 text-xs text-primary hover:underline", onClick: resetZoom, children: l.resume }) : !paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "cursor-pointer border-0 bg-transparent p-0 text-xs text-primary hover:underline", onClick: () => setManualPause(true), children: l.pause })
        ] }),
        zoomed && !liveOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "cursor-pointer border-0 bg-transparent p-0 text-xs text-primary hover:underline", onClick: resetZoom, children: l.resetZoom }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-expanded": showTable, "aria-controls": tableId, className: "cursor-pointer border-0 bg-transparent p-0 text-xs text-primary hover:underline", onClick: () => setShowTable((v) => !v), children: showTable ? l.hideData : l.showData })
      ] })
    ] }),
    showTable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: tableId, tabIndex: 0, role: "region", "aria-label": `${label} \u2014 ${l.showData}`, className: "max-h-60 overflow-auto rounded-md border border-line", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full border-collapse text-start font-mono text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { className: "sr-only", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { className: "sticky top-0 bg-surface", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", className: "px-2 py-1 text-start font-medium", children: l.time }),
        shown.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", className: "px-2 py-1 text-end font-medium", children: s.name }, s.id))
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: tableRows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-t border-line", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "row", className: "px-2 py-1 text-start font-normal text-subtle", children: fullT(t) }),
        shown.map((s, i) => {
          const v = lookups[i].get(t);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-2 py-1 text-end", children: v === null || v === void 0 ? "\u2013" : formatUnit(format, s.unit, v) }, s.id);
        })
      ] }, t)) })
    ] }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SERIES_DASH,
  SERIES_TONES,
  TimeSeriesChart,
  formatUnit
});
//# sourceMappingURL=time-series.cjs.map