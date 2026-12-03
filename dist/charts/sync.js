"use client";
import { jsx } from "react/jsx-runtime";
import * as React from "react";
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
  return /* @__PURE__ */ jsx(Ctx.Provider, { value, children });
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
export {
  ChartSyncProvider,
  useChartSync
};
//# sourceMappingURL=sync.js.map