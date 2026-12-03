import type { ChartRange } from "./time-series.cjs";
/** Narrowest window a zoom may reach, in ms. */
export declare const MIN_SPAN = 1;
/** Keep `r` inside `full` without changing its span (unless it is wider than `full`). */
export declare function clampRange(r: ChartRange, full: ChartRange): ChartRange;
/** Scale the window by `factor` (<1 zooms in) keeping the time `at` fixed on screen. */
export declare function zoomAt(r: ChartRange, full: ChartRange, factor: number, at?: number): ChartRange;
/** Shift the window by `dt` ms, stopping at the edges of `full`. */
export declare function panBy(r: ChartRange, full: ChartRange, dt: number): ChartRange;
export declare const sameRange: (a: ChartRange | null | undefined, b: ChartRange | null | undefined) => boolean;
