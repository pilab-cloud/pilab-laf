"use client";
import * as React from "react";
import { usePrefersReducedMotion } from "./chart-motion.js";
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
  const reduced = usePrefersReducedMotion();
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
export {
  trimWindow,
  useFrozen,
  useLiveSeries
};
//# sourceMappingURL=live.js.map