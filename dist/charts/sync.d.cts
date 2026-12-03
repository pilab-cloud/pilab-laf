import * as React from "react";
import type { ChartRange } from "./time-series.cjs";
/** Charts below it that share a `syncGroup` (default `"default"`) share crosshair and zoom range. */
export declare function ChartSyncProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export interface ChartSync {
    /** Crosshair time set by another chart in the group (null when this chart owns it or nobody hovers). */
    remoteCursor: number | null;
    range: ChartRange | null;
    publishCursor: (t: number | null) => void;
    publishRange: (r: ChartRange | null) => void;
}
/** Join a sync group. Returns `null` outside a `ChartSyncProvider` or when `group` is `false`. */
export declare function useChartSync(group?: string | false): ChartSync | null;
