export type Point = [t: number, v: number | null];
/** Largest-Triangle-Three-Buckets downsampling of gap-free points. Keeps first and last. */
export declare function lttb(points: [number, number][], threshold: number): [number, number][];
/**
 * Downsample a series to about `maxPoints` points. `null` values are gaps: each contiguous
 * run is reduced separately (budget proportional to its length) and gaps are preserved.
 */
export declare function downsample(points: Point[], maxPoints: number): Point[];
