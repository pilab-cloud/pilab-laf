import type { Point } from "./lttb.cjs";
import type { TimeSeries } from "./time-series.cjs";
export interface LiveOptions {
    /** Keep points newer than `latest - windowMs`. Default 60 000. */
    windowMs?: number;
    /** Hard cap per series. Default 600. */
    maxPoints?: number;
}
/** Drop points that fell out of the rolling window and enforce the cap. */
export declare function trimWindow(points: Point[], { windowMs, maxPoints }?: LiveOptions): Point[];
/**
 * Rolling-window series buffer for streaming data. `push` appends one sample per series; the returned `series`
 * can go straight into a chart. Under `prefers-reduced-motion` renders are throttled to once per second.
 */
export declare function useLiveSeries(meta: Omit<TimeSeries, "points">[], options?: LiveOptions): {
    series: TimeSeries[];
    push: (values: Record<string, number | null>, t?: number) => void;
    clear: () => void;
    windowMs: number;
    maxPoints: number;
};
/** Holds the value seen when `frozen` turned true until it turns false again. */
export declare function useFrozen<T>(value: T, frozen: boolean): T;
