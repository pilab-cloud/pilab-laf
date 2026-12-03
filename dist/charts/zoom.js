const MIN_SPAN = 1;
function clampRange(r, full) {
  const span = Math.min(Math.max(r.to - r.from, MIN_SPAN), full.to - full.from);
  const from = Math.min(Math.max(r.from, full.from), full.to - span);
  return { from, to: from + span };
}
function zoomAt(r, full, factor, at = (r.from + r.to) / 2) {
  const span = Math.max((r.to - r.from) * factor, MIN_SPAN);
  const k = r.to === r.from ? 0.5 : (at - r.from) / (r.to - r.from);
  const from = at - span * k;
  return clampRange({ from, to: from + span }, full);
}
function panBy(r, full, dt) {
  return clampRange({ from: r.from + dt, to: r.to + dt }, full);
}
const sameRange = (a, b) => a && b ? a.from === b.from && a.to === b.to : a === b;
export {
  MIN_SPAN,
  clampRange,
  panBy,
  sameRange,
  zoomAt
};
//# sourceMappingURL=zoom.js.map